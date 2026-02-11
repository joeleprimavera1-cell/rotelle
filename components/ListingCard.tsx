'use client';

import React from 'react';
import { Heart, MapPin, BadgeCheck } from 'lucide-react';
import Link from 'next/link';

interface Listing {
    id: string;
    title: string;
    price: number;
    category: string;
    condition: string;
    images: string[];
    location: string;
    seller: {
        id: string;
        name: string;
        verified: boolean;
    };
    description: string;
    size?: string;
    brand?: string;
    promoted?: boolean;
    postedDate: string;
}

interface ListingCardProps {
    listing: Listing;
}

export default function ListingCard({ listing }: ListingCardProps) {
    return (
        <Link href={`/product/${listing.id}`}>
            <div className="group bg-white rounded-2xl p-3 shadow-sm border border-gray-100 hover:shadow-md transition-all duration-300 cursor-pointer flex flex-col h-full">
                {/* Image Container */}
                <div className="relative aspect-square overflow-hidden rounded-xl mb-3 bg-gray-50">
                    <img
                        src={listing.images[0]}
                        alt={listing.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <button
                        className="absolute top-2 right-2 p-2 bg-white/90 backdrop-blur-sm rounded-full text-gray-400 hover:text-red-500 transition-colors shadow-sm"
                        onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                        }}
                    >
                        <Heart className="h-4 w-4" />
                    </button>
                    {listing.promoted && (
                        <span className="absolute top-2 left-2 px-2 py-1 bg-brand-500 text-white text-[10px] font-bold uppercase tracking-wider rounded-md shadow-sm">
                            In Evidenza
                        </span>
                    )}
                </div>

                {/* Content */}
                <div className="flex-1 flex flex-col">
                    <div className="flex justify-between items-start mb-1">
                        <span className="text-xs font-semibold text-brand-600 bg-brand-50 px-2 py-0.5 rounded-full">
                            {listing.category}
                        </span>
                        <span className="text-xs text-gray-400 font-medium">{listing.postedDate}</span>
                    </div>

                    <h3 className="font-semibold text-slate-900 mb-1 leading-snug line-clamp-2 group-hover:text-brand-700 transition-colors">
                        {listing.title}
                    </h3>

                    <div className="mt-auto pt-2">
                        <div className="flex justify-between items-end mb-2">
                            <span className="text-lg font-bold text-slate-900">€{listing.price}</span>
                            {listing.size && (
                                <span className="text-xs text-gray-500 border border-gray-200 px-1.5 py-0.5 rounded">
                                    Tg. {listing.size}
                                </span>
                            )}
                        </div>

                        <div className="flex items-center justify-between border-t border-gray-50 pt-2">
                            <div className="flex items-center text-xs text-gray-500">
                                <MapPin className="h-3 w-3 mr-1 text-gray-400" />
                                <span className="truncate max-w-[100px]">{listing.location}</span>
                            </div>
                            {listing.seller.verified && (
                                <div className="flex items-center text-xs text-brand-600" title="Venditore verificato">
                                    <BadgeCheck className="h-3.5 w-3.5" />
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </Link>
    );
}
