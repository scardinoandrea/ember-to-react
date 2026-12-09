interface Props {
  src: string;
  alt: string;
  width: number;
  height: number;
}

// width and height let the browser reserve the space before the file arrives.
export function Avatar({ src, alt, width, height }: Props) {
  return <img src={src} alt={alt} width={width} height={height} loading="lazy" decoding="async" />;
}
