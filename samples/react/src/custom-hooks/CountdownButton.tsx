import { useCountdown } from './useCountdown';

export function CountdownButton() {
  const countdown = useCountdown(10);

  return (
    <>
      <p>{countdown.remaining} s left</p>
      <button type="button" onClick={countdown.reset}>
        Restart
      </button>
    </>
  );
}
