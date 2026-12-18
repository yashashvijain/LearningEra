/* Shared form rules. The same functions run on the server in Phase 3. */

export function validateUsername(v: string) {
  const s = v.trim();
  if (!s) return "Choose a username.";
  if (s.length < 3 || s.length > 20) return "Use 3 to 20 characters.";
  if (!/^[a-zA-Z0-9._]+$/.test(s)) return "Use letters, numbers, dots or underscores only.";
  return undefined;
}

export function validateEmail(v: string) {
  const s = v.trim();
  if (!s) return "Enter your email address.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(s)) return "That doesn't look like an email address.";
  return undefined;
}

export function validateNewPassword(v: string) {
  if (!v) return "Choose a password.";
  if (v.length < 8) return "Use at least 8 characters.";
  if (!/[a-zA-Z]/.test(v) || !/\d/.test(v)) return "Include at least one letter and one number.";
  return undefined;
}

export function validatePassword(v: string) {
  return v ? undefined : "Enter your password.";
}
