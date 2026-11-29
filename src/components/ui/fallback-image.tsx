"use client";

import { useState } from "react";

interface FallbackImageProps {
    alt: string;
    className?: string;
    fallbackSrc: string;
    loading?: "eager" | "lazy";
    src: string;
}

export function FallbackImage({
    alt,
    className,
    fallbackSrc,
    loading = "lazy",
    src
}: FallbackImageProps) {
    const [imageSrc, setImageSrc] = useState(src);

    return (
        <img
            alt={alt}
            className={className}
            loading={loading}
            onError={() => {
                if (imageSrc !== fallbackSrc) {
                    setImageSrc(fallbackSrc);
                }
            }}
            src={imageSrc}
        />
    );
}
