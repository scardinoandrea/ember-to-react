import { useState } from 'react';

export function Signup() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  return (
    <>
      <input
        type="email"
        aria-label="Email"
        value={email}
        onChange={(event) => setEmail(event.target.value)}
      />
      <label>
        <input
          type="checkbox"
          checked={subscribed}
          onChange={(event) => setSubscribed(event.target.checked)}
        />
        Send me updates
      </label>
      <p>
        {email} {subscribed ? 'will' : 'will not'} get updates
      </p>
    </>
  );
}
