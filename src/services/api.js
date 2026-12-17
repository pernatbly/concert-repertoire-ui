const SERVER_URL_KEY = 'concert_server_url';

export const getServerUrl = () => {
  try {
    return localStorage.getItem(SERVER_URL_KEY) || 'http://localhost:8000';
  } catch {
    return 'http://localhost:8000';
  }
};

export const setServerUrl = (url) => {
  try {
    localStorage.setItem(SERVER_URL_KEY, url);
  } catch {
    console.warn('localStorage unavailable');
  }
};

export async function fetchAfisha() {
  const base = getServerUrl();
  const res = await fetch(`${base}/api/afisha`);
  if (!res.ok) throw new Error(`Ошибка загрузки афиши: ${res.status}`);
  return res.json();
}

export async function saveAfisha(afisha) {
  const base = getServerUrl();
  const res = await fetch(`${base}/api/afisha`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(afisha),
  });
  if (!res.ok) throw new Error(`Ошибка сохранения афиши: ${res.status}`);
  return res.json();
}

export async function fetchGroupInfo() {
  const base = getServerUrl();
  const res = await fetch(`${base}/api/group-info`);
  if (!res.ok) throw new Error(`Ошибка загрузки информации: ${res.status}`);
  return res.json();
}

export async function saveGroupInfo(info) {
  const base = getServerUrl();
  const res = await fetch(`${base}/api/group-info`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(info),
  });
  if (!res.ok) throw new Error(`Ошибка сохранения информации: ${res.status}`);
  return res.json();
}
