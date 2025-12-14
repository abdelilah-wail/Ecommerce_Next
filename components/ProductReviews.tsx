"use client"
import React, { useState } from "react";
import { StarIcon } from "lucide-react";

const ProductReviews = () => {
    const [activeTab, setActiveTab] = useState("description");

    const reviews = [
        {
            name: "Duc Pham",
            date: "July 21, 2021",
            rating: 5,
            text:
                "I am 6 feet tall and 220 lbs. This shirt fit me perfectly in the chest and shoulders...",
        },
        {
            name: "Kenneth R. Myers",
            date: "July 21, 2021",
            rating: 4,
            text:
                "The shirt was not the fabric I believed it to be. It says Classic Fit but was made like the older versions...",
        },
        {
            name: "Mike Addington",
            date: "July 21, 2021",
            rating: 5,
            text:
                "Real authentic genuine quality however it fit me like an XL size when In fact I'm L. Beware",
        },
    ];

    return (
        <div className="w-full max-w-3xl  p-4">
            {/* Tabs */}
            <div className="flex border rounded-2xl overflow-hidden mb-6 bg-gray-100">
                {[
                    { id: "description", label: "Description" },
                    { id: "additional", label: "Additional Information" },
                    { id: "reviews", label: "Reviews" },
                ].map((tab) => (
                    <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        className={`flex-1 py-3 text-center text-sm font-medium transition-all ${activeTab === tab.id
                            ? "bg-white shadow text-black"
                            : "text-gray-500 hover:bg-gray-200"
                            }`}
                    >
                        {tab.label}
                    </button>
                ))}
            </div>

            {/* Content */}
            {activeTab === "description" && (
                <div className="space-y-4 text-gray-700">
                    <p>
                        In ducimus quod sed eum repellendus ea fugiat. Pariatur et illo at iure
                        harum. Molestiae a itaque voluptas explicabo praesentium.
                    </p>
                    <p>
                        Quam in facere soluta consequatur voluptatem beatae asperiores. Qui quia
                        itaque illo eos quibusdam voluptatem et.
                    </p>
                </div>
            )}

            {activeTab === "additional" && (
                <div className="text-gray-700 space-y-4">
                    <div className="flex justify-between border-b py-2">
                        <span className="font-medium">Weight</span>
                        <span>190 kg</span>
                    </div>
                    <div className="flex justify-between border-b py-2">
                        <span className="font-medium">Dimensions</span>
                        <span>3 × 72 × 109 cm</span>
                    </div>
                </div>
            )}

            {activeTab === "reviews" && (
                <div className="space-y-6">
                    {reviews.map((r, i) => (
                        <div key={i} className="border-b pb-4">
                            <div className="flex items-center gap-2">
                                {/* Rating stars */}
                                {Array.from({ length: r.rating }).map((_, index) => (
                                    <StarIcon
                                        key={index}
                                        size={12}
                                        className={index < 4 ? 'text-primary_blue' : 'text-secondary_blue'}
                                        fill={index < 4 ? '#2563EB' : '#E0EAFF'}
                                    />
                                ))}
                                <span className="font-semibold">{r.name}</span>
                                <span className="text-gray-500 text-sm">- {r.date}</span>
                            </div>
                            <p className="text-gray-700 mt-2 text-sm">{r.text}</p>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}


export default ProductReviews;
