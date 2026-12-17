// src/services/api.js
const SERVER_URL_KEY = 'concert_server_url';

export const getServerUrl = () => {
  try {
    return localStorage.getItem(SERVER_URL_KEY) || 'http://localhost:8080';
  } catch {
    return 'http://localhost:8080';
  }
};

export const setServerUrl = (url) => {
  try {
    localStorage.setItem(SERVER_URL_KEY, url);
  } catch {
    console.warn('localStorage unavailable');
  }
};