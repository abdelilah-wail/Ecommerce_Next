import { productType } from '@/constants/data'
import Link from 'next/link'
import React from 'react'
interface Props {
    selectedCategory: string;
    setSelectedCategory: (tab: string) => void;
}
const HomeCategory = ({ selectedCategory, setSelectedCategory }: Props) => {
    return (
        <div className="flex items-center justify-between flex-wrap gap-5">
            <div className="flex items-center gap-3 text-sm font-semibold ">
                {productType?.map((item) => (
                    <button key={item?.title} className={` px-4 py-1.5 md:px-6 md:py-2 rounded-full hover:bg-primary_blue hover:border-primary_blue hover:text-white hoverEffect
                        ${selectedCategory=== item?.title ? 'bg-primary_blue text-white border-primary_blue':'bg-secondary_blue' } `}
                        onClick={()=> setSelectedCategory(item?.title)}>{item?.title}</button>
                ))}
            </div>
            <Link href={'/shop'} className="border border-primary_blue/20 text-text_blue px-4 py-1.5 md:px-6 md:py-2 rounded-full hover:bg-primary_blue hover:border-primary_blue hover:text-white hoverEffect">See All </Link>
        </div>
    )
}

export default HomeCategory
