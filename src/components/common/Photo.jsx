import React from "react";
import photos from "../data/photos.json";

/**
 * A picture in several widths, so the browser downloads one that fits.
 * `name` is a file in src/assets without its ending (see scripts/photos.mjs),
 * and `sizes` says how wide it is shown.
 */
const Photo = ({ name, alt, sizes, ...rest }) => {
  const photo = photos[name];
  // The hidden mobile projects pass the address of an original picture.
  if (!photo) return <img {...rest} src={name} alt={alt} />;

  const { height, widths } = photo;
  const url = (width) => `/photos/${name}-${width}.webp`;
  const largest = widths[widths.length - 1];

  // `src` comes last: some browsers start the download as soon as it is set.
  return (
    <img
      {...rest}
      alt={alt}
      width={largest}
      height={height}
      sizes={sizes}
      srcSet={widths.map((width) => `${url(width)} ${width}w`).join(", ")}
      src={url(largest)}
    />
  );
};

export default Photo;
