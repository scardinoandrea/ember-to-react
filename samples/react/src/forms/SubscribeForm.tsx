import { useActionState } from 'react';
import { saveSubscriber } from './api';

async function subscribe(_previous: string, formData: FormData): Promise<string> {
  const email = String(formData.get('email') ?? '');
  if (!email.includes('@')) return 'Enter a valid email';
  await saveSubscriber(email);
  return `Subscribed ${email}`;
}

export function SubscribeForm() {
  const [message, formAction, isPending] = useActionState(subscribe, '');

  return (
    <form action={formAction}>
      <input name="email" type="email" aria-label="Email" />
      <button type="submit" disabled={isPending}>
        Subscribe
      </button>
      <p>{message}</p>
    </form>
  );
}
