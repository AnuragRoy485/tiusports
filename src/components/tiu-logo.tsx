import Image from 'next/image';
import type { ImageProps } from 'next/image';

// Using a placeholder for the actual logo URL. 
// In a real application, you would host this image and use its URL.
const logoUrl = "https://i.ibb.co/L8LX1L6/image.png";

export function TiuLogo(props: Omit<ImageProps, 'src' | 'alt'>) {
  return (
    <Image
      src={logoUrl}
      alt="Techno India University Logo"
      width={200}
      height={200}
      {...props}
    />
  );
}
