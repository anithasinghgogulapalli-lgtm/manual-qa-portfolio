(function (root, factory) {
  const auth = factory();
  if (typeof module !== 'undefined' && module.exports) module.exports = auth;
  else root.DemoAuth = auth;
})(globalThis, function () {
  const accounts = {
    'demo.qa@example.test': { password: 'QaDemo123!', locked: false },
    'locked.qa@example.test': { password: 'QaDemo123!', locked: true }
  };
  const messages = {
    EMAIL_REQUIRED: 'Email is required.',
    PASSWORD_REQUIRED: 'Password is required.',
    INVALID_EMAIL: 'Enter a valid email address.',
    INVALID_CREDENTIALS: 'Email or password is incorrect.',
    ACCOUNT_LOCKED: 'This demo account is locked.',
    SUCCESS: 'Signed in to the demo.'
  };
  function signIn(rawEmail, password) {
    const email = String(rawEmail ?? '').trim().toLowerCase();
    const secret = String(password ?? '');
    if (!email) return 'EMAIL_REQUIRED';
    if (!secret.trim()) return 'PASSWORD_REQUIRED';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return 'INVALID_EMAIL';
    const account = Object.hasOwn(accounts, email) ? accounts[email] : null;
    if (!account || account.password !== secret) return 'INVALID_CREDENTIALS';
    return account.locked ? 'ACCOUNT_LOCKED' : 'SUCCESS';
  }
  return { signIn, messages };
});
