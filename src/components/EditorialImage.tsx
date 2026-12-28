import { useState, type ImgHTMLAttributes } from 'react';
import fallbackImage from '../assets/mushroom-illustration.svg';

interface EditorialImageProps extends ImgHTMLAttributes<HTMLImageElement> {
  src: string;
}

/** Usa una ilustración local si el servidor de imágenes no responde. */
export function EditorialImage({ src, ...imageProps }: EditorialImageProps) {
  const [imageSource, setImageSource] = useState(src || fallbackImage);

  return (
    <img
      {...imageProps}
      src={imageSource}
      onError={() => setImageSource(fallbackImage)}
    />
  );
}
