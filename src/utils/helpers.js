export function normalizeEmail(email) {
  return String(email || '').trim().toLowerCase();
}

export function createId() {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

export function isBlank(value) {
  return !value || value.trim().length === 0;
}

export function medicationDetail(item) {
  return [item.dose, item.time, item.frequency, item.instructions].filter(Boolean).join(' • ');
}

export function completion(medications, history) {
  const total = medications.length;
  const completed = medications.filter((m) => m.done).length;
  const pending = total - completed;
  const percent = total === 0 ? 0 : Math.round((completed / total) * 100);
  const today = new Date().toISOString().slice(0, 10);
  const todayTakes = history.filter((h) => h.dateKey === today).length;

  return { total, completed, pending, percent, historyCount: history.length, todayTakes };
}
