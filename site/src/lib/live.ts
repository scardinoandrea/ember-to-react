// Polite live region shared by copy buttons, tabs and search (design 6 #8).
let timer: ReturnType<typeof setTimeout> | undefined;

export function announce(message: string): void {
  const el = document.getElementById('live');
  if (!el) return;
  el.textContent = '';
  clearTimeout(timer);
  // Re-set on the next tick so repeated messages are read again.
  timer = setTimeout(() => {
    el.textContent = message;
  }, 50);
}
