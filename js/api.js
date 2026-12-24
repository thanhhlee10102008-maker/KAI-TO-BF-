(function () {
  const { API_URL, STORAGE_TOKEN_KEY } = window.KAITO_CONFIG;

  function getToken() {
    return localStorage.getItem(STORAGE_TOKEN_KEY) || '';
  }

  function setToken(token) {
    if (token) localStorage.setItem(STORAGE_TOKEN_KEY, token);
    else localStorage.removeItem(STORAGE_TOKEN_KEY);
  }

  async function apiGet(action, params = {}) {
    const url = new URL(API_URL);
    url.searchParams.set('action', action);
    const token = getToken();
    if (token) url.searchParams.set('token', token);
    Object.entries(params).forEach(([k, v]) => {
      if (v !== undefined && v !== null) url.searchParams.set(k, String(v));
    });

    const res = await fetch(url.toString(), { method: 'GET' });
    if (!res.ok) throw new Error('Không thể kết nối máy chủ (' + res.status + ').');
    const json = await res.json();
    if (!json.ok) throw new Error(json.error || 'Yêu cầu thất bại.');
    return json.data;
  }

  async function apiPost(action, payload = {}) {
    const body = Object.assign({ action }, payload);
    const token = getToken();
    if (token && !body.token) body.token = token;

    // Apps Script Web App nhận text/plain tốt nhất để tránh preflight CORS chặn
    const res = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(body)
    });
    if (!res.ok) throw new Error('Không thể kết nối máy chủ (' + res.status + ').');
    const json = await res.json();
    if (!json.ok) throw new Error(json.error || 'Thao tác thất bại.');
    return json;
  }

  window.KaitoAPI = { getToken, setToken, apiGet, apiPost };
})();
