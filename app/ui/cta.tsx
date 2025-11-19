'use client'
import {PhoneIcon} from '@heroicons/react/24/solid'
import eitaaIcon from "@/public/icons/eitaa-colorful.svg"
import Image from 'next/image'
import { useState, useEffect } from 'react'

export default function CTA(){
    const [isExpanded, setIsExpanded] = useState(true);
    const [isNearFooter, setIsNearFooter] = useState(false);
    
    const handleClick = () => {
        if (typeof window !== 'undefined' && window.gtag) {
          window.gtag('event', 'click_phone', {
            event_category: 'contact',
            event_label: 'تماس با دکتر حسینی',
          });
        }
    };
    
    // Detect when user is near footer
    useEffect(() => {
        const handleScroll = () => {
            const windowHeight = window.innerHeight;
            const documentHeight = document.documentElement.scrollHeight;
            const scrollTop = window.scrollY || document.documentElement.scrollTop;
            const scrollBottom = scrollTop + windowHeight;
            
            // If within 200px of bottom, consider it "near footer"
            const distanceFromBottom = documentHeight - scrollBottom;
            setIsNearFooter(distanceFromBottom < 200);
        };
        
        window.addEventListener('scroll', handleScroll);
        handleScroll(); // Check on mount
        
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);
    
    return(
        <div 
            className={`
                fixed z-50 right-1/2 translate-x-1/2 flex items-center gap-2 
                transition-all duration-300
                ${isNearFooter ? 'bottom-32 md:bottom-36 opacity-70' : 'bottom-4 md:bottom-6 opacity-100'}
            `}
            onMouseEnter={() => setIsExpanded(true)}
            onMouseLeave={() => setIsExpanded(false)}
        >
            {/* Main CTA Container - Glassmorphism Design */}
            <div className={`
                flex items-center gap-3 rounded-full
                backdrop-blur-md bg-white/80 md:bg-white/90
                border border-white/50 shadow-2xl
                px-3 md:px-4 py-2 md:py-3
                transition-all duration-300
                ${isExpanded ? 'px-4 md:px-6' : 'px-3 md:px-4'}
            `}>
                {/* Phone Button - Primary Action */}
                <a 
                    onClick={handleClick} 
                    href="tel:09931434970" 
                    className='
                        relative rounded-full p-3 md:p-4
                        bg-gradient-to-br from-amber-500 to-amber-600
                        shadow-lg hover:shadow-xl
                        hover:scale-110 active:scale-95
                        transition-all duration-300
                        animate-[pulse-glow_2s_ease-in-out_infinite]
                        group
                    '
                    aria-label="تماس با دکتر حسینی"
                >
                    <PhoneIcon className='size-5 md:size-6 text-white'/>
                    {/* Pulse ring effect */}
                    <span className='absolute inset-0 rounded-full bg-amber-400 animate-ping opacity-75'></span>
                </a>
                
                {/* Text Content - Expandable */}
                <div className={`
                    overflow-hidden transition-all duration-300
                    ${isExpanded ? 'max-w-xs opacity-100' : 'max-w-0 opacity-0 md:max-w-xs md:opacity-100'}
                `}>
                    <div className='whitespace-nowrap'>
                        <p className='text-xs md:text-sm font-bold text-gray-800 mb-0.5'>
                            مشاوره نیاز دارید؟
                        </p>
                        <a 
                            onClick={handleClick} 
                            href="tel:09931434970" 
                            className='text-xs md:text-sm font-semibold text-amber-600 hover:text-amber-700 hover:underline block'
                        >
                            همین الان تماس بگیرید!
                        </a>
                    </div>
                </div>
            </div>
            
            {/* Secondary Action - Eitaa */}
            <a 
                rel="noopener" 
                title="کانال ایتا" 
                target="_blank" 
                href="https://web.eitaa.com/#@rah_sefid" 
                className='
                    rounded-full p-3 md:p-4
                    backdrop-blur-md bg-white/80 md:bg-white/90
                    border border-white/50 shadow-xl
                    hover:scale-110 active:scale-95
                    transition-all duration-300
                    hover:bg-emerald-50/50
                w-12 h-12 md:w-14 md:h-14 flex items-center justify-center
                '
                aria-label="کانال ایتای دکتر حسینی"
            >
                <Image alt='کانال ایتای دکتر حسینی' src={eitaaIcon} className='size-5 md:size-6'/>
            </a>
        </div>
    )
}