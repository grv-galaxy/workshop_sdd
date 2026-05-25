import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

const API_BASE_URL = "http://127.0.0.1:5000/api";

const ParkingContext = createContext(null);

async function request(path, options = {}) {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    headers: {
      "Content-Type": "application/json",
      ...(options.headers || {}),
    },
    ...options,
  });

  if (!response.ok) {
    let message = "Parking API request failed.";
    try {
      const body = await response.json();
      message = body.error || message;
    } catch {
      message = response.statusText || message;
    }
    throw new Error(message);
  }

  return response.json();
}

export function ParkingProvider({ children }) {
  const [spots, setSpots] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchSpots = useCallback(async () => {
    try {
      setLoading(true);
      setError("");
      const data = await request("/spots");
      setSpots(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  const addSpot = useCallback(async (spot) => {
    const created = await request("/spots", {
      method: "POST",
      body: JSON.stringify({
        number: spot.number,
        rate: Number(spot.rate),
        reserved: Boolean(spot.reserved),
      }),
    });
    setSpots((current) => [...current, created]);
    return created;
  }, []);

  const updateSpot = useCallback(async (id, updates) => {
    const updated = await request(`/spots/${id}`, {
      method: "PUT",
      body: JSON.stringify(updates),
    });
    setSpots((current) =>
      current.map((spot) => (spot.id === updated.id ? updated : spot)),
    );
    return updated;
  }, []);

  const deleteSpot = useCallback(async (id) => {
    await request(`/spots/${id}`, {
      method: "DELETE",
    });
    setSpots((current) => current.filter((spot) => spot.id !== id));
  }, []);

  const reserveSpot = useCallback(
    async (id) =>
      updateSpot(id, {
        reserved: true,
        start_time: new Date().toISOString(),
      }),
    [updateSpot],
  );

  useEffect(() => {
    fetchSpots();
  }, [fetchSpots]);

  const value = useMemo(
    () => ({
      spots,
      loading,
      error,
      fetchSpots,
      addSpot,
      updateSpot,
      deleteSpot,
      reserveSpot,
    }),
    [addSpot, deleteSpot, error, fetchSpots, loading, reserveSpot, spots, updateSpot],
  );

  return (
    <ParkingContext.Provider value={value}>{children}</ParkingContext.Provider>
  );
}

export function useParking() {
  const context = useContext(ParkingContext);
  if (!context) {
    throw new Error("useParking must be used within ParkingProvider.");
  }
  return context;
}

export { API_BASE_URL, ParkingContext };
