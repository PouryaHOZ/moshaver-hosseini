'use client';

import { useState } from 'react';
import Image from 'next/image';
import { PlayIcon } from '@heroicons/react/24/solid';
import introductionImage from '@/public/img/introduction-image.webp';

interface VideoIntroductionPlayerProps {
    ariaLabel: string;
}

export default function VideoIntroductionPlayer({ ariaLabel }: VideoIntroductionPlayerProps) {
    const [isPlaying, setIsPlaying] = useState(false);

    if (isPlaying) {
        return (
            <video
                autoPlay
                controls
                className="w-full h-[400px] md:h-[500px] object-cover relative z-0"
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
        );
    }

    return (
        <div
            className="relative w-full h-[400px] md:h-[500px] cursor-pointer group"
            onClick={() => setIsPlaying(true)}
        >
            <Image
                src={introductionImage}
                alt={ariaLabel}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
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
    );
}
