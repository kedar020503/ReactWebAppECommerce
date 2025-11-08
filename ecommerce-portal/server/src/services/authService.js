const { comparePassword, createToken } = require('../utils/auth');

const ADMIN_EMAIL = process.env.ADMIN_EMAIL;
const ADMIN_PASSWORD_HASH = process.env.ADMIN_PASSWORD_HASH;

async function adminLogin({ email, password }) {
  if (!ADMIN_EMAIL || !ADMIN_PASSWORD_HASH) {
    throw new Error('Admin credentials are not configured');
  }

  if (email !== ADMIN_EMAIL) {
    throw new Error('Invalid credentials');
  }

  const valid = await comparePassword(password, ADMIN_PASSWORD_HASH);

  if (!valid) {
    throw new Error('Invalid credentials');
  }

  const token = createToken({ role: 'admin', adminEmail: email });

  return { email, token };
}

module.exports = {
  adminLogin,
};

