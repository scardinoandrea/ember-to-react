// @ts-nocheck: ember-modifier is not an installed sample dependency, so its types cannot resolve.
import { modifier } from 'ember-modifier';

// #region show
export default modifier((element: HTMLElement, [onResize]: [(width: number) => void]) => {
  const observer = new ResizeObserver(([entry]) => {
    if (entry) onResize(entry.contentRect.width);
  });
  observer.observe(element);
  return () => observer.disconnect();
});
// #endregion
