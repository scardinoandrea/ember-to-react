export async function saveSubscriber(email: string): Promise<void> {
  const response = await fetch('/api/subscribers', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email }),
  });
  if (!response.ok) throw new Error(`Request failed: ${response.status}`);
}
