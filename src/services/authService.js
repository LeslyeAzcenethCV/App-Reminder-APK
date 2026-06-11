import { isBlank, normalizeEmail } from '../utils/helpers';
import { keyForProfile, readStorage, writeStorage } from './storage';

export function login({ email, password }) {
  if (isBlank(email) || isBlank(password)) {
    return { ok: false, message: 'Ingresa tu correo y contraseña.' };
  }

  if (!email.includes('@') || password.length < 4) {
    return { ok: false, message: 'Ingresa un correo válido y una contraseña de mínimo 4 caracteres.' };
  }

  const normalized = normalizeEmail(email);
  const savedProfile = readStorage(keyForProfile(normalized), null);
  const defaultName = 'Usuario Nuevo';

  return {
    ok: true,
    user: {
      name: savedProfile?.name || defaultName,
      email: normalized
    }
  };
}

export function saveUserProfile(email, profile) {
  writeStorage(keyForProfile(email), profile);
}
