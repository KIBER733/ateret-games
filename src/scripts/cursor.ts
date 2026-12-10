// Перемикання курсора: 'custom' (з UI Kit) або 'system' (системний браузера)
export type CursorMode = 'custom' | 'system';

export function setCursor(mode: CursorMode) {
  if (mode === 'system') document.documentElement.dataset.cursor = 'system';
  else delete document.documentElement.dataset.cursor;
  try { localStorage.setItem('cursor', mode); } catch {}
}

export function getCursor(): CursorMode {
  return document.documentElement.dataset.cursor === 'system' ? 'system' : 'custom';
}
