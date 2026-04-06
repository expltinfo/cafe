// ── Brew & Co Auth ──────────────────────────────────────────────
// Replace with your Render backend URL after deploying
const API_URL = 'https://https://cafe-backend-crjq.onrender.com';

const ADMIN_CONTACTS = ['admin@brewandco.com', '0000000000'];

function isAdmin(contact) { return ADMIN_CONTACTS.includes(contact.trim()); }

// Send OTP — calls real backend
async function sendOTP(contact) {
  const res = await fetch(`${API_URL}/send-otp`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ contact })
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'Failed to send OTP');
  return data;
}

// Verify OTP — calls real backend
async function verifyOTP(contact, otp) {
  const res = await fetch(`${API_URL}/verify-otp`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ contact, otp })
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'Invalid OTP');
  return data;
}

// Session management
function saveSession(contact, role) {
  localStorage.setItem('brew_user', JSON.stringify({ contact, role, loggedIn: true }));
}

function getSession() {
  const s = localStorage.getItem('brew_user');
  return s ? JSON.parse(s) : null;
}

function logout() {
  localStorage.removeItem('brew_user');
  window.location.href = 'login.html';
}

function requireLogin(role) {
  const session = getSession();
  if (!session || !session.loggedIn) { window.location.href = 'login.html'; return null; }
  if (role && session.role !== role) {
    window.location.href = session.role === 'admin' ? 'admin.html' : 'user-dashboard.html';
    return null;
  }
  return session;
}

// Order storage
function saveOrder(order) {
  const orders = JSON.parse(localStorage.getItem('brew_orders') || '[]');
  orders.push(order);
  localStorage.setItem('brew_orders', JSON.stringify(orders));
}

function getAllOrders() { return JSON.parse(localStorage.getItem('brew_orders') || '[]'); }

function getUserOrders(contact) { return getAllOrders().filter(o => o.contact === contact); }
