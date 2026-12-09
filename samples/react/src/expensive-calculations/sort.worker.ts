addEventListener('message', (event: MessageEvent<number[]>) => {
  postMessage([...event.data].sort((a, b) => a - b));
});
