'use client';

import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { PlayIcon } from '@heroicons/react/24/solid';
import introductionImage from '@/public/img/introduction-image.webp';

interface VideoIntroductionPlayerProps {
    ariaLabel: string;
}

export default function VideoIntroductionPlayer({ ariaLabel }: VideoIntroductionPlayerProps) {
    const [isPlaying, setIsPlaying] = useState(false);
    const videoRef = useRef<HTMLVideoElement>(null);

    useEffect(() => {
        const attemptPlay = () => {
            if (videoRef.current) {
                const a = videoRef.current.play()

                if (a !== undefined) {
                    try {
                        setIsPlaying(true);
                        document.removeEventListener('click', attemptPlay);
                    } catch (error) {
                        console.log("Playback prevented:", error);
                    }
                }
            }
        };

        // Listen for the first interaction anywhere on the page
        document.addEventListener('click', attemptPlay);

        // Cleanup listeners when component unmounts
        return () => {
            document.removeEventListener('click', attemptPlay);
        };
    }, [isPlaying]);

    return (
        <div className="relative w-full h-[400px] md:h-[500px] overflow-hidden">
            
            {/* 1. The Video Element */}
            {/* We do NOT use 'muted' or 'autoPlay' attributes. 
                We hide it with opacity until interaction happens, but it is in the DOM. */}
            <video
                ref={videoRef}
                controls={isPlaying}
                playsInline
                className={`
                    absolute inset-0 w-full h-full object-cover z-0 
                    transition-opacity duration-700 
                    ${isPlaying ? 'opacity-100' : 'opacity-0 pointer-events-none'}
                `}
                src="/videos/introduction-video-480.mp4"
                aria-label={ariaLabel}
            >
                <track
                    kind="captions"
                    src="/videos/introduction-video-fa.vtt"
                    srcLang="fa"
                    label="فارسی"
                    default
                />
                Your browser does not support the video tag.
            </video>

            {/* 2. The Thumbnail Overlay */}
            {/* Visible only when NOT playing */}
            {!isPlaying && (
                <div className="absolute inset-0 cursor-pointer group z-10">
                    <Image
                        src={introductionImage}
                        alt={ariaLabel}
                        fill
                        className="object-cover"
                        sizes="(max-width: 768px) 100vw, 640px"
                        priority
                        placeholder="blur"
                        quality={90}
                    />
                    
                    {/* Play Button Overlay */}
                    <div className="absolute inset-0 flex items-center justify-center z-20">
                        <div className="bg-white/30 backdrop-blur-md p-5 rounded-full shadow-2xl group-hover:bg-white/40 transition-all duration-300 group-hover:scale-110">
                            <PlayIcon className="size-12 md:size-16 text-white drop-shadow-lg" />
                        </div>
                    </div>
                    
                    {/* Gradient overlay */}
                    <div className="absolute inset-0 bg-linear-to-t from-black/40 to-transparent z-10"></div>
                </div>
            )}
        </div>
    );
}