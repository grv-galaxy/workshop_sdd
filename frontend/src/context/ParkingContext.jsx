import React, { createContext, useState, useEffect } from 'react';
import { getSpots, createSpot, updateSpot, deleteSpot } from '../api';
export const ParkingContext = createContext();

export const ParkingProvider = ({ children }) => {
  const [spots, setSpots] = useState([]);

  // Load spots from API on initial mount
  const fetchSpots = async () => {
    try {
      const data = await getSpots();
      setSpots(data);
    } catch (err) {
      console.error('Failed to fetch spots', err);
    }
  };

  // Reserve a spot with vehicle and duration (in hours)
  const reserveSpot = async (id, reservation) => {
    try {
      await updateSpot(id, { status: 'reserved', reservation });
      setSpots((prev) =>
        prev.map((s) => (s.id === id ? { ...s, status: 'reserved', reservation } : s))
      );
    } catch (err) {
      console.error('Failed to reserve spot', err);
    }
  };

  // Release a spot making it available again
  const releaseSpot = async (id) => {
    try {
      await updateSpot(id, { status: 'available', reservation: null });
      setSpots((prev) =>
        prev.map((s) => (s.id === id ? { ...s, status: 'available', reservation: null } : s))
      );
    } catch (err) {
      console.error('Failed to release spot', err);
    }
  };

  // Admin: add a new parking spot
  const addSpot = async ({ label, hourlyRate = 5 }) => {
    try {
      const newSpot = await createSpot({ label, hourly_rate: hourlyRate });
      setSpots((prev) => [...prev, newSpot]);
    } catch (err) {
      console.error('Failed to add spot', err);
    }
  };

  // Admin: remove a spot permanently
  const removeSpot = async (id) => {
    try {
      await deleteSpot(id);
      setSpots((prev) => prev.filter((s) => s.id !== id));
    } catch (err) {
      console.error('Failed to delete spot', err);
    }
  };

  // Admin: clear the reservation of a spot (make it available)
  const clearReservation = async (id) => {
    await releaseSpot(id);
  };

  // Admin: update hourly rate for a spot
  const updateRate = async (id, newRate) => {
    try {
      await updateSpot(id, { hourly_rate: newRate });
      setSpots((prev) =>
        prev.map((s) => (s.id === id ? { ...s, hourlyRate: newRate } : s))
      );
    } catch (err) {
      console.error('Failed to update rate', err);
    }
  };

  // Initial load and polling every 30 seconds
  useEffect(() => {
    fetchSpots();
    const interval = setInterval(fetchSpots, 30000);
    return () => clearInterval(interval);
  }, []);

  return (
    <ParkingContext.Provider
      value={{
        spots,
        fetchSpots,
        reserveSpot,
        releaseSpot,
        addSpot,
        removeSpot,
        clearReservation,
        updateRate,
      }}
    >
      {children}
    </ParkingContext.Provider>
  );
};
