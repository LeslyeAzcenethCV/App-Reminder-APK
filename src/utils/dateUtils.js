export function nowText() {
  return new Date().toLocaleString();
}

export function todayKey() {
  return new Date().toISOString().slice(0, 10);
}

export function weekSummary(history) {
  const result = [];
  const today = new Date();

  for (let i = 6; i >= 0; i--) {
    const date = new Date(today);
    date.setDate(today.getDate() - i);
    const key = date.toISOString().slice(0, 10);
    const label = date.toLocaleDateString(undefined, { weekday: 'short' });
    const count = history.filter((item) => item.dateKey === key).length;
    result.push({ key, label, count });
  }

  return result;
}

export function nextDateForTime(timeValue) {
  const [hoursRaw, minutesRaw] = String(timeValue || '08:00').split(':');
  const hours = Number(hoursRaw);
  const minutes = Number(minutesRaw);
  const date = new Date();

  date.setHours(Number.isFinite(hours) ? hours : 8);
  date.setMinutes(Number.isFinite(minutes) ? minutes : 0);
  date.setSeconds(0);
  date.setMilliseconds(0);

  if (date <= new Date()) {
    date.setDate(date.getDate() + 1);
  }

  return date;
}
