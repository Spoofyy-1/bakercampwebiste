"use client";
import React, { useEffect, useState } from "react";

type ImgProps = React.ImgHTMLAttributes<HTMLImageElement> & {
  src: string;
  fallback?: string;
};

/** <img> that swaps to a fallback once if the primary source fails to load. */
export function Img({ src, fallback, alt = "", ...rest }: ImgProps) {
  const [cur, setCur] = useState(src);
  useEffect(() => setCur(src), [src]);
  return (
    <img
      src={cur}
      alt={alt}
      loading="lazy"
      onError={() => {
        if (fallback && cur !== fallback) setCur(fallback);
      }}
      {...rest}
    />
  );
}
