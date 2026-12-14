import React, { useState } from "react";

/* Base skeleton block: a soft shimmering placeholder shaped by className.
   tone="dark" keeps the dark look regardless of theme (used by the admin panel). */
export const Skeleton = ({ className = "", tone }) => (
  <div aria-hidden="true" className={`skeleton-block ${tone === "dark" ? "skeleton-dark" : ""} ${className}`} />
);

/* Image that shows a skeleton until it has loaded, then fades in. */
export const SkeletonImage = ({ src, alt = "", className = "", imgClassName = "", ...rest }) => {
  const [loadedSrc, setLoadedSrc] = useState(null);
  const [failedSrc, setFailedSrc] = useState(null);
  const loaded = loadedSrc === src;
  const failed = failedSrc === src;

  return (
    <div className={`relative overflow-hidden ${className}`}>
      {!loaded && !failed && <Skeleton className="absolute inset-0 rounded-none" />}
      {src && !failed && (
        <img
          src={src}
          alt={alt}
          onLoad={() => setLoadedSrc(src)}
          onError={() => setFailedSrc(src)}
          className={`transition-[opacity,transform] duration-500 ${loaded ? "opacity-100" : "opacity-0"} ${imgClassName}`}
          {...rest}
        />
      )}
    </div>
  );
};

export default Skeleton;
