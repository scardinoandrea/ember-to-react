import { Suspense, use } from 'react';

interface Props {
  src: string;
  alt: string;
  width: number;
  height: number;
}

// #region show
// One promise per URL, created outside render so every render gets the same one.
const loading = new Map<string, Promise<void>>();

function preloadImage(src: string): Promise<void> {
  let promise = loading.get(src);
  if (!promise) {
    promise = new Promise((resolve) => {
      const image = new Image();
      image.onload = () => resolve();
      image.onerror = () => resolve(); // a broken image should not crash the page
      image.src = src;
    });
    loading.set(src, promise);
  }
  return promise;
}

function ReadyImage({ src, alt, width, height }: Props) {
  use(preloadImage(src));
  return <img src={src} alt={alt} width={width} height={height} />;
}

export function Photo(props: Props) {
  // An empty SVG with the same width and height holds the space while the image loads.
  const placeholder = <svg width={props.width} height={props.height} aria-hidden="true" />;
  return (
    <Suspense fallback={placeholder}>
      <ReadyImage {...props} />
    </Suspense>
  );
}
// #endregion
