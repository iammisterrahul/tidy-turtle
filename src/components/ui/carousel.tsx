'use client';

import React, { useEffect, useRef, useState, useCallback } from "react";
import Image from "next/image";

type ImageItem = {
    src: string;
    alt?: string;
};

type CarouselProps = {
    images: ImageItem[];
    interval?: number; // ms between auto-swipes
    autoPlay?: boolean;
    loop?: boolean;
    className?: string;
    showIndicators?: boolean;
    showControls?: boolean;
    pauseOnHover?: boolean;
};

export default function Carousel({
    images,
    interval = 3000,
    autoPlay = true,
    loop = true,
    className,
    showIndicators = true,
    showControls = true,
    pauseOnHover = true,
}: CarouselProps) {
    const [index, setIndex] = useState(0);
    const timerRef = useRef<number | null>(null);
    const containerRef = useRef<HTMLDivElement | null>(null);
    const isHoveringRef = useRef(false);
    const touchStartXRef = useRef<number | null>(null);
    const touchDeltaXRef = useRef(0);

    const clampIndex = useCallback(
        (i: number) => {
            if (loop) {
                const len = images.length;
                return ((i % len) + len) % len;
            }
            return Math.max(0, Math.min(images.length - 1, i));
        },
        [images.length, loop]
    );

    const next = useCallback(() => {
        setIndex((prev) => clampIndex(prev + 1));
    }, [clampIndex]);

    const prev = useCallback(() => {
        setIndex((prev) => clampIndex(prev - 1));
    }, [clampIndex]);

    // Auto-play
    useEffect(() => {
        if (!autoPlay || images.length <= 1) return;
        if (pauseOnHover && isHoveringRef.current) return;

        if (timerRef.current) {
            window.clearInterval(timerRef.current);
        }
        timerRef.current = window.setInterval(next, Math.max(1000, interval));

        return () => {
            if (timerRef.current) {
                window.clearInterval(timerRef.current);
                timerRef.current = null;
            }
        };
    }, [autoPlay, interval, images.length, next, pauseOnHover, index]);

    // Keyboard support
    useEffect(() => {
        const handler = (e: KeyboardEvent) => {
            if (!containerRef.current) return;
            const active = document.activeElement;
            const contains = containerRef.current.contains(active);
            if (!contains) return;

            if (e.key === "ArrowRight") {
                e.preventDefault();
                next();
            } else if (e.key === "ArrowLeft") {
                e.preventDefault();
                prev();
            }
        };
        window.addEventListener("keydown", handler);
        return () => window.removeEventListener("keydown", handler);
    }, [next, prev]);

    // Touch swipe
    const onTouchStart = (e: React.TouchEvent) => {
        touchStartXRef.current = e.touches[0].clientX;
        touchDeltaXRef.current = 0;
    };
    const onTouchMove = (e: React.TouchEvent) => {
        if (touchStartXRef.current == null) return;
        touchDeltaXRef.current = e.touches[0].clientX - touchStartXRef.current;
    };
    const onTouchEnd = () => {
        const dx = touchDeltaXRef.current;
        touchStartXRef.current = null;
        touchDeltaXRef.current = 0;
        const threshold = 40;
        if (dx > threshold) {
            prev();
        } else if (dx < -threshold) {
            next();
        }
    };

    // Hover pause
    const onMouseEnter = () => {
        isHoveringRef.current = true;
        if (timerRef.current) {
            window.clearInterval(timerRef.current);
            timerRef.current = null;
        }
    };
    const onMouseLeave = () => {
        isHoveringRef.current = false;
    };

    if (!images || images.length === 0) {
        return null;
    }

    return (
        <div
            ref={containerRef}
            className={["relative overflow-hidden", className].filter(Boolean).join(" ")}
            style={{
                width: "100%",
                height: "auto",
            }}
            onTouchStart={onTouchStart}
            onTouchMove={onTouchMove}
            onTouchEnd={onTouchEnd}
            onMouseEnter={pauseOnHover ? onMouseEnter : undefined}
            onMouseLeave={pauseOnHover ? onMouseLeave : undefined}
            aria-roledescription="carousel"
        >
            <div
                style={{
                    display: "flex",
                    transition: "transform 600ms ease",
                    transform: `translateX(-${index * 100}%)`,
                    willChange: "transform",
                }}
            >
                {images.map((img, i) => (
                    <div
                        key={`${img.src}-${i}`}
                        style={{
                            flex: "0 0 100%",
                            position: "relative",
                            userSelect: "none",
                            height: "100%", // Ensure it covers the height
                        }}
                        aria-hidden={i !== index}
                    >
                        <Image
                            src={img.src}
                            alt={img.alt ?? `Slide ${i + 1}`}
                            sizes="100vw"
                            width={1920}
                            height={1080}
                            className="object-cover w-full h-full" // Change to object-cover to maintain aspect ratio
                            draggable={false}
                        />
                    </div>
                ))}
            </div>

            {showControls && images.length > 1 && (
                <>
                    <button
                        type="button"
                        aria-label="Previous slide"
                        onClick={prev}
                        style={controlButtonStyle("left")}
                    >
                        ‹
                    </button>
                    <button
                        type="button"
                        aria-label="Next slide"
                        onClick={next}
                        style={controlButtonStyle("right")}
                    >
                        ›
                    </button>
                </>
            )}

            {showIndicators && images.length > 1 && (
                <div
                    className="absolute left-0 right-0 bottom-2 flex justify-center gap-2"
                    aria-label="Slide indicators"
                >
                    {images.map((_, i) => (
                        <button
                            key={`dot-${i}`}
                            type="button"
                            onClick={() => setIndex(i)}
                            aria-label={`Go to slide ${i + 1}`}
                            aria-current={i === index}
                            className={`w-2 h-2 rounded-full ring-1 ring-black/20 cursor-pointer ${
                                i === index ? "bg-white" : "bg-white/50"
                            }`}
                        />
                    ))}
                </div>
            )}
        </div>
    );
}

function controlButtonStyle(side: "left" | "right"): React.CSSProperties {
    return {
        position: "absolute",
        top: "50%",
        transform: "translateY(-50%)",
        [side]: 8,
        width: 36,
        height: 36,
        borderRadius: "50%",
        border: "none",
        background: "rgba(0,0,0,0.4)",
        color: "white",
        fontSize: 24,
        lineHeight: "36px",
        textAlign: "center",
        cursor: "pointer",
        backdropFilter: "blur(2px)",
        userSelect: "none",
    } as React.CSSProperties;
}