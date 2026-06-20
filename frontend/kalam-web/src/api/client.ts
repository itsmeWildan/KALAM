import axios from 'axios';

// Gunakan environment variable VITE_API_URL, fallback ke localhost
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5256/api/v1';

export const apiClient = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});
