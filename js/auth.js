(function () {
  const { apiGet, apiPost, setToken, getToken } = window.KaitoAPI;
  let currentUser = null;

  function getCurrentUser() {
    return currentUser;
  }

  async function refreshUser() {
    if (!getToken()) {
      currentUser = null;
      return null;
    }
    try {
      currentUser = await apiGet('me');
      return currentUser;
    } catch (_) {
      setToken('');
      currentUser = null;
      return null;
    }
  }

  async function register(username, email, password) {
    const res = await apiPost('register', { username, email, password });
    setToken(res.data.token);
    currentUser = res.data.user;
    return currentUser;
  }

  async function login(username, password) {
    const res = await apiPost('login', { username, password });
    setToken(res.data.token);
    currentUser = res.data.user;
    return currentUser;
  }

  async function logout() {
    try {
      if (getToken()) await apiPost('logout');
    } finally {
      setToken('');
      currentUser = null;
    }
  }

  async function changePassword(old_password, new_password) {
    return apiPost('change_password', { old_password, new_password });
  }

  window.KaitoAuth = { getCurrentUser, refreshUser, register, login, logout, changePassword };
})();
