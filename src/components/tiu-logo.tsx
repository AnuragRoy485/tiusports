import Image from 'next/image';
import type { ImageProps } from 'next/image';

const logoUrl = "https://i.ibb.co/L8LX1L6/image.png";

export function TiuLogo(props: Omit<ImageProps, 'src' | 'alt'>) {
  // Set appropriate width and height for the logo to fit in the header
  const { width = 48, height = 48, ...rest } = props;

  return (
    <Image
      src={logoUrl}
      alt="Techno India University Logo"
      width={width}
      height={height}
      {...rest}
    />
  );
}
