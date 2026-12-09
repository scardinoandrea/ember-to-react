// Every copy action goes through copyText (architecture 3.7, M-04): build-time strings only,
// hidden and control characters stripped first.
const HIDDEN =
  // eslint-disable-next-line no-control-regex, no-misleading-character-class -- the point is to remove these characters.
  /[\u0000-\u0008\u000B-\u001F\u007F-\u009F\u00AD\u061C\u180E\u200B-\u200F\u202A-\u202E\u2060-\u2064\u2066-\u206F\uFEFF\uFE00-\uFE0F\uFFF9-\uFFFB]|\uDB40[\uDC00-\uDC7F]|\uDB40[\uDD00-\uDDEF]/g;

export function sanitizeForClipboard(text: string): string {
  return text.replace(HIDDEN, '');
}

export async function copyText(text: string): Promise<boolean> {
  const clean = sanitizeForClipboard(text);
  try {
    await navigator.clipboard.writeText(clean);
    return true;
  } catch {
    return false;
  }
}
