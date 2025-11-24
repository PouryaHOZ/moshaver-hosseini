import React from 'react';

interface TopElementProps {
    data: {
        name: string;
        avatar: React.ElementType;
        acceptance: string;
    };
}

export default function TopElement({ data }: TopElementProps) {
    return (
        <div className="card-modern flex w-full md:w-80 justify-between items-center p-6 group hover:scale-105 transition-transform duration-300 relative overflow-hidden">
            {/* Decorative gradient background */}
            <div className="absolute inset-0 bg-gradient-to-br from-amber-50 to-emerald-50 opacity-0 group-hover:opacity-100 active:opacity-100 transition-opacity duration-300"></div>
            <div className="flex flex-col flex-1 relative z-10">
                <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-center text-gray-800 group-hover:text-amber-600 active:text-amber-600 transition-colors">{data.name}</h3>
                <h4 className="text-sm sm:text-base md:text-lg text-gray-600 mt-1 font-medium">{data.acceptance}</h4>
            </div>
            <div className="relative z-10">
                <div className="size-16 md:size-20 bg-gradient-to-br from-amber-400 to-emerald-500 rounded-full p-1 group-hover:scale-110 active:scale-110 transition-transform duration-300">
                    <div className="w-full h-full bg-white rounded-full flex items-center justify-center">
                        <data.avatar className="size-12 md:size-16 text-gray-400"/>
                    </div>
                </div>
            </div>
        </div>
    );
}
