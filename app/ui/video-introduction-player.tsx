'use client';

import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { PlayIcon, PauseIcon } from '@heroicons/react/24/solid';
import introductionImage from '@/public/img/introduction-image.webp';

interface VideoIntroductionPlayerProps {
    ariaLabel: string;
    autoPlayOnView?: boolean;
}

export default function VideoIntroductionPlayer({ ariaLabel, autoPlayOnView = false }: VideoIntroductionPlayerProps) {
    const [isPlaying, setIsPlaying] = useState(false);
    const videoRef = useRef<HTMLVideoElement>(null);
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!autoPlayOnView) {
            // Original behavior: play on first click anywhere
            const attemptPlay = () => {
                if (videoRef.current) {
                    const a = videoRef.current.play();
                    if (a !== undefined) {
                        a.then(() => {
                            setIsPlaying(true);
                            document.removeEventListener('click', attemptPlay);
                        }).catch(() => {});
                    }
                }
            };
            document.addEventListener('click', attemptPlay);
            return () => { document.removeEventListener('click', attemptPlay); };
        }

        // New behavior: autoplay when scrolled into view
        if (!containerRef.current || !('IntersectionObserver' in window)) return;

        const observer = new IntersectionObserver(
            (entries) => {
                for (const entry of entries) {
                    if (entry.isIntersecting && entry.intersectionRatio >= 0.7) {
                        // Element is 70%+ visible — try to autoplay
                        if (videoRef.current && !isPlaying) {
                            videoRef.current.muted = false;
                            videoRef.current.play()
                                .then(() => setIsPlaying(true))
                                .catch(() => {
                                    // Autoplay with sound blocked — try muted
                                    if (videoRef.current) {
                                        videoRef.current.muted = true;
                                        videoRef.current.play()
                                            .then(() => setIsPlaying(true))
                                            .catch(() => {});
                                    }
                                });
                        }
                    }
                }
            },
            { threshold: [0.7] }
        );

        observer.observe(containerRef.current);
        return () => observer.disconnect();
    }, [autoPlayOnView, isPlaying]);

    const togglePlay = () => {
        if (!videoRef.current) return;
        if (isPlaying) {
            videoRef.current.pause();
            setIsPlaying(false);
        } else {
            videoRef.current.muted = false;
            videoRef.current.play().then(() => setIsPlaying(true)).catch(() => {});
        }
    };

    return (
        <div ref={containerRef} className="relative w-full h-[300px] md:h-[400px] overflow-hidden">
            <video
                ref={videoRef}
                controls={isPlaying}
                playsInline
                poster="/img/introduction-image.webp"
                className={`absolute inset-0 w-full h-full object-cover z-0 transition-opacity duration-700 ${isPlaying ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
                aria-label={ariaLabel}
            >
                <source src="/videos/introduction-video-480.webm" type="video/webm" />
                <source src="/videos/introduction-video-480.mp4" type="video/mp4" />
                <track kind="captions" src="/videos/introduction-video-fa.vtt" srcLang="fa" label="فارسی" default />
                Your browser does not support the video tag.
            </video>

            {/* Thumbnail overlay — always rendered, toggled via CSS */}
            <div className={`absolute inset-0 cursor-pointer group z-10 transition-opacity duration-700 ${isPlaying ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}
                 onClick={togglePlay}>
                <Image
                    src={introductionImage}
                    alt={ariaLabel}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 640px"
                    priority
                    placeholder="blur"
                />
                <div className="absolute inset-0 flex items-center justify-center z-20">
                    <div className="bg-white/80 p-5 rounded-full shadow-2xl group-hover:bg-white transition-all duration-300 group-hover:scale-110">
                        <PlayIcon className="size-12 md:size-16 text-emerald-600 drop-shadow-lg" />
                    </div>
                </div>
                <div className="absolute inset-0 bg-linear-to-t from-black/40 to-transparent z-10"></div>
            </div>

            {/* Play/pause button when playing */}
            {isPlaying && (
                <button
                    onClick={togglePlay}
                    className="absolute top-3 right-3 z-30 p-2 bg-black/40 text-white rounded-full hover:bg-black/60 transition-colors"
                    aria-label={isPlaying ? 'توقف' : 'پخش'}
                >
                    <PauseIcon className="size-5" />
                </button>
            )}
        </div>
    );
}
