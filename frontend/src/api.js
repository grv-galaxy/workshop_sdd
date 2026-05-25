// src/api.js

const API_BASE = import.meta.env.VITE_API_URL || 'http://127.0.0.1:5000/api';

export const getSpots = async () => {
  const res = await fetch(`${API_BASE}/spots`);
  if (!res.ok) throw new Error('Failed to fetch spots');
  return await res.json();
};

export const createSpot = async (spot) => {
  const res = await fetch(`${API_BASE}/spots`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(spot),
  });
  if (!res.ok) throw new Error('Failed to create spot');
  return await res.json();
};

export const updateSpot = async (id, data) => {
  const res = await fetch(`${API_BASE}/spots/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error('Failed to update spot');
  return await res.json();
};

export const deleteSpot = async (id) => {
  const res = await fetch(`${API_BASE}/spots/${id}`, {
    method: 'DELETE',
  });
  if (!res.ok) throw new Error('Failed to delete spot');
  return true;
};
