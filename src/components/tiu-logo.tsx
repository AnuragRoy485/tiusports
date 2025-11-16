// This component is no longer used in page.tsx and can be considered deprecated.
// Using a standard img tag to bypass Next.js image optimization issues.

// The props for this component are now based on HTML `<img>` attributes.
export function TiuLogo(props: React.ImgHTMLAttributes<HTMLImageElement>) {
  const logoUrl = 'https://i.ibb.co/L8LX1L6/image.png';

  // Defaulting width and height for the logo to fit in the header.
  const { width = 48, height = 48, ...rest } = props;

  return (
    <img
      src={logoUrl}
      alt="Techno India University Logo"
      width={width}
      height={height}
      {...rest}
    />
  );
}

    