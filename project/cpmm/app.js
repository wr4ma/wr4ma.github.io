const APPS_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbyc5lfTjkFqCpjRB70Wq_4ack9Nq6ZyBqP3pa-JRB7sEs-JKQ9nzBYaIpqwNox97XAA/exec';
const STORAGE_KEY = 'mm_auth_admin_key';

let allUsers = [];

const loginView = document.getElementById('login-view');
const dashboardView = document.getElementById('dashboard-view');
const sessionActions = document.getElementById('session-actions');
const loginForm = document.getElementById('login-form');
const loginError = document.getElementById('login-error');
const adminKeyInput = document.getElementById('admin-key');
const usersTbody = document.getElementById('users-tbody');
const logsTbody = document.getElementById('logs-tbody');
const searchInput = document.getElementById('search-input');
const editModal = document.getElementById('edit-modal');

const newRoleSelect = document.getElementById('new-role');
const newUserInput = document.getElementById('new-user');
const newPassInput = document.getElementById('new-pass');
const passLabel = document.getElementById('pass-label');

newRoleSelect.addEventListener('change', () => {
  const isTrial = newRoleSelect.value === 'Trial';
  if (isTrial) {
    newUserInput.required = false;
    newUserInput.placeholder = 'Otomatis sama dengan Kode Trial';
    passLabel.textContent = 'KODE TRIAL (= PASSWORD)';
    newPassInput.placeholder = 'Kosongkan = Auto Generate (TRIAL-XXXXXX)';
  } else {
    newUserInput.required = true;
    newUserInput.placeholder = 'Username driver';
    passLabel.textContent = 'PASSWORD';
    newPassInput.placeholder = 'Kosongkan = Auto Generate';
  }
});

function showToast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.classList.remove('hidden');
  clearTimeout(el._timer);
  el._timer = setTimeout(() => el.classList.add('hidden'), 3200);
}

function getAdminKey() {
  return sessionStorage.getItem(STORAGE_KEY) || '';
}

async function apiCall(payload) {
  const key = getAdminKey();
  if (!key) throw new Error('Sesi belum login.');

  const body = Object.assign({ admin_key: key }, payload);
  const res = await fetch(APPS_SCRIPT_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
    body: JSON.stringify(body)
  });
  const data = await res.json();
  if (!data.ok) {
    throw new Error(data.message || data.error || 'Permintaan gagal');
  }
  return data;
}

async function loadUsers() {
  usersTbody.innerHTML = '<tr><td colspan="7" class="empty">Sinkronisasi data...</td></tr>';
  try {
    const data = await apiCall({ action: 'list' });
    allUsers = data.users || [];
    updateStats(allUsers);
    renderUsers();
  } catch (err) {
    usersTbody.innerHTML = `<tr><td colspan="7" class="empty danger">${escapeHtml(err.message)}</td></tr>`;
    throw err;
  }
}

function updateStats(users) {
  const total = users.length;
  const trial = users.filter(u => u.role.toLowerCase() === 'trial').length;
  const member = users.filter(u => ['lord', 'user'].includes(u.role.toLowerCase())).length;
  const bound = users.filter(u => u.device_id && u.device_id.trim() !== '').length;

  document.getElementById('stat-total').textContent = total;
  document.getElementById('stat-member').textContent = member;
  document.getElementById('stat-trial').textContent = trial;
  document.getElementById('stat-bound').textContent = bound;
}

function formatExpireDisplay(val) {
  if (!val) return '<span class="accent">LIFETIME</span>';
  if (/^\d+$/.test(val)) {
    return `<span class="cyan">${escapeHtml(val)} Hari (Belum Login)</span>`;
  }
  const expMs = Date.parse(val.replace(' ', 'T') + '+07:00');
  if (!isNaN(expMs) && Date.now() > expMs) {
    return `<span class="danger">${escapeHtml(val)} (EXPIRED)</span>`;
  }
  return escapeHtml(val);
}

function formatLastActive(val) {
  if (!val) return '<span style="color:var(--muted)">Belum pernah buka</span>';
  return escapeHtml(val);
}

function renderUsers() {
  const q = searchInput.value.trim().toLowerCase();
  const filtered = allUsers.filter(u =>
    u.user.toLowerCase().includes(q) ||
    u.password.toLowerCase().includes(q) ||
    u.role.toLowerCase().includes(q) ||
    u.device_id.toLowerCase().includes(q)
  );

  if (filtered.length === 0) {
    usersTbody.innerHTML = '<tr><td colspan="7" class="empty">Tidak ada data akun.</td></tr>';
    return;
  }

  usersTbody.innerHTML = filtered.map(u => {
    const roleLow = u.role.toLowerCase();
    const isBanned = roleLow === 'banned' || roleLow === 'suspended';
    const isLord = roleLow === 'lord';
    const isTrial = roleLow === 'trial';
    const badgeClass = isBanned ? 'badge-blocked' : 'badge-active';
    const nameClass = isLord ? 'accent' : (isTrial ? 'cyan' : '');
    const devText = u.device_id ? escapeHtml(u.device_id) : '<span style="color:var(--muted)">[BELUM TERIKAT]</span>';

    return `
      <tr>
        <td><strong class="${nameClass}">${escapeHtml(u.user)}</strong></td>
        <td>${escapeHtml(u.password)}</td>
        <td><span class="badge ${badgeClass}">${escapeHtml(u.role)}</span></td>
        <td>${devText}</td>
        <td>${formatExpireDisplay(u.expire_date)}</td>
        <td>${formatLastActive(u.last_active)}</td>
        <td class="actions-cell">
          <button class="btn btn-ghost btn-sm" onclick="copyCreds('${escapeAttr(u.user)}', '${escapeAttr(u.password)}', '${escapeAttr(u.role)}')">COPY</button>
          <button class="btn btn-cyan btn-sm" onclick="openEdit('${escapeAttr(u.user)}')">EDIT</button>
          <button class="btn btn-ghost btn-sm" onclick="resetDevice('${escapeAttr(u.user)}')">RESET HP</button>
          <button class="btn btn-danger btn-sm" onclick="deleteUser('${escapeAttr(u.user)}')">HAPUS</button>
        </td>
      </tr>
    `;
  }).join('');
}

window.copyCreds = function(user, pass, role) {
  const text = role.toLowerCase() === 'trial'
    ? `Kode Trial: ${pass}`
    : `User: ${user}\nPassword: ${pass}`;
  navigator.clipboard.writeText(text);
  showToast('Disalin ke clipboard!');
};

window.openEdit = function(userKey) {
  const u = allUsers.find(item => item.user === userKey);
  if (!u) return;
  document.getElementById('edit-target-user').value = u.user;
  document.getElementById('edit-user-label').textContent = u.user;
  document.getElementById('edit-user').value = u.user;
  document.getElementById('edit-pass').value = u.password;
  document.getElementById('edit-role').value = u.role;
  document.getElementById('edit-expire').value = u.expire_date || '';
  editModal.classList.remove('hidden');
};

window.resetDevice = async function(user) {
  if (!confirm(`Reset Device ID untuk ${user}? Akun bisa login ulang di HP lain.`)) return;
  try {
    await apiCall({ action: 'reset_device', user: user });
    showToast('Device ID berhasil di-reset.');
    loadUsers();
  } catch (err) {
    showToast('Gagal: ' + err.message);
  }
};

window.deleteUser = async function(user) {
  if (!confirm(`Hapus permanen akun ${user}?`)) return;
  try {
    await apiCall({ action: 'delete', user: user });
    showToast('Akun dihapus.');
    loadUsers();
  } catch (err) {
    showToast('Gagal: ' + err.message);
  }
};

loginForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  loginError.classList.add('hidden');
  const key = adminKeyInput.value.trim();
  sessionStorage.setItem(STORAGE_KEY, key);

  try {
    await loadUsers();
    loginView.classList.add('hidden');
    dashboardView.classList.remove('hidden');
    sessionActions.classList.remove('hidden');
  } catch (err) {
    sessionStorage.removeItem(STORAGE_KEY);
    loginError.textContent = err.message;
    loginError.classList.remove('hidden');
  }
});

document.getElementById('add-form').addEventListener('submit', async (e) => {
  e.preventDefault();
  const role = newRoleSelect.value;
  const pass = newPassInput.value.trim();
  const user = role === 'Trial' ? (newUserInput.value.trim() || pass) : newUserInput.value.trim();

  const payload = {
    action: 'add',
    user: user,
    password: pass,
    role: role,
    expire_date: document.getElementById('new-days').value.trim()
  };

  try {
    const res = await apiCall(payload);
    showToast(role === 'Trial' ? `Kode Trial dibuat: ${res.password}` : `Akun ${res.user} (${role}) dibuat (Pass: ${res.password})`);
    e.target.reset();
    newRoleSelect.dispatchEvent(new Event('change'));
    loadUsers();
  } catch (err) {
    showToast('Gagal: ' + err.message);
  }
});

document.getElementById('edit-form').addEventListener('submit', async (e) => {
  e.preventDefault();
  const payload = {
    action: 'update',
    target_user: document.getElementById('edit-target-user').value,
    user: document.getElementById('edit-user').value.trim(),
    password: document.getElementById('edit-pass').value.trim(),
    role: document.getElementById('edit-role').value,
    expire_date: document.getElementById('edit-expire').value.trim()
  };
  try {
    await apiCall(payload);
    editModal.classList.add('hidden');
    showToast('Data diperbarui.');
    loadUsers();
  } catch (err) {
    showToast('Gagal: ' + err.message);
  }
});

document.getElementById('btn-close-modal').onclick = () => editModal.classList.add('hidden');
document.getElementById('btn-cancel-modal').onclick = () => editModal.classList.add('hidden');
document.getElementById('btn-refresh').onclick = () => loadUsers();
document.getElementById('btn-logout').onclick = () => {
  sessionStorage.removeItem(STORAGE_KEY);
  location.reload();
};

document.getElementById('btn-load-logs').onclick = async () => {
  logsTbody.innerHTML = '<tr><td colspan="6" class="empty">Memuat log...</td></tr>';
  try {
    const data = await apiCall({ action: 'logs' });
    const logs = data.logs || [];
    if (logs.length === 0) {
      logsTbody.innerHTML = '<tr><td colspan="6" class="empty">Belum ada log.</td></tr>';
      return;
    }
    logsTbody.innerHTML = logs.map(l => `
      <tr>
        <td>${escapeHtml(l.timestamp)}</td>
        <td class="cyan">${escapeHtml(l.user)}</td>
        <td>${escapeHtml(l.role)}</td>
        <td>${escapeHtml(l.device_id)}</td>
        <td><span class="badge ${l.result === 'AUTHORIZED' ? 'badge-active' : 'badge-blocked'}">${escapeHtml(l.result)}</span></td>
        <td>${escapeHtml(l.app_version || '-')}</td>
      </tr>
    `).join('');
  } catch (err) {
    logsTbody.innerHTML = `<tr><td colspan="6" class="empty danger">${escapeHtml(err.message)}</td></tr>`;
  }
};

searchInput.addEventListener('input', renderUsers);

function escapeHtml(str) {
  return String(str).replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
}

function escapeAttr(str) {
  return String(str).replace(/'/g, "\\'");
}

(function initAscii() {
  const canvas = document.getElementById('ascii-bg');
  const ctx = canvas.getContext('2d');
  const chars = '01アイウエオカキクケコMODEMAGER#*$%';
  let cols = 0;
  let drops = [];

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    cols = Math.floor(canvas.width / 16);
    drops = Array(cols).fill(1);
  }
  window.addEventListener('resize', resize);
  resize();

  setInterval(() => {
    ctx.fillStyle = 'rgba(6, 9, 8, 0.12)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = '#00f0ff';
    ctx.font = '13px JetBrains Mono, monospace';
    for (let i = 0; i < drops.length; i++) {
      const ch = chars[Math.floor(Math.random() * chars.length)];
      ctx.fillText(ch, i * 16, drops[i] * 16);
      if (drops[i] * 16 > canvas.height && Math.random() > 0.975) drops[i] = 0;
      drops[i]++;
    }
  }, 65);
})();

if (sessionStorage.getItem(STORAGE_KEY)) {
  loginView.classList.add('hidden');
  dashboardView.classList.remove('hidden');
  sessionActions.classList.remove('hidden');
  loadUsers().catch(() => {
    sessionStorage.removeItem(STORAGE_KEY);
    loginView.classList.remove('hidden');
    dashboardView.classList.add('hidden');
    sessionActions.classList.add('hidden');
  });
}
