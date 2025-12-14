import { assets } from '@/assets/assets'
import { ArrowRightIcon, ChevronRightIcon } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import React from 'react'
import CategoriesMarquee from './CategoriesMarquee'

const HomeBanner = () => {

    const currency = process.env.NEXT_PUBLIC_CURRENCY_SYMBOL || '$'

    return (
        <div className='mx-6 mt-20'>
             <div className='flex max-xl:flex-col gap-8 max-w-7xl mx-auto my-10'>
                <div className='relative flex-1 flex flex-col bg-secondary_blue rounded-3xl xl:min-h-100 group'>
                    <div className='p-5 sm:p-16'>
                        <div className='inline-flex items-center gap-3 bg-primary_blue text-white pr-4 p-1 rounded-full text-xs sm:text-sm'>
                            <span className='bg-blue-800 px-3 py-1 max-sm:ml-1 rounded-full text-white text-xs'>NEWS</span> Free Shipping on Orders Above $50! <ChevronRightIcon className='group-hover:ml-2 transition-all' size={16} />
                        </div>
                        <h2 className='text-3xl sm:text-5xl leading-[1.2] my-3 font-medium bg-gradient-to-r from-blue-950 to-primary_blue bg-clip-text text-transparent max-w-xs  sm:max-w-md '>
                            Gadgets you'll love. Prices you'll trust.
                        </h2>
                        <div className='text-slate-800 text-sm font-medium mt-4 sm:mt-8'>
                            <p className="font-bold">Starts from</p>
                            <p className='text-3xl text-primary_blue font-medium'>{currency}4.90</p>
                        </div>
                        <Link href={'/shop'}>
                            <button className='bg-secondary_blue border-2 border-primary_blue text-primary_blue text-sm font-semibold  py-2.5 px-7 sm:py-5 sm:px-12 mt-4 sm:mt-10 rounded-md hover:text-white  hover:bg-primary_blue hover:scale-103 active:scale-95 transition '>LEARN MORE</button>
                        </Link>
                    </div>
                    <Image className='sm:absolute bottom-0 -right-10 md:-right-10 w-full sm:max-w-xl ' src={assets.hero_model_img} alt="" />
                </div>
                <div className='flex flex-col md:flex-row xl:flex-col gap-5 w-full xl:max-w-sm text-sm text-slate-600'>
                    <div className='flex-1 flex items-center justify-between w-full  bg-[#C5E8E0] rounded-3xl p-6 px-8 group'>
                        <div>
                            <p className='text-3xl font-medium bg-gradient-to-r from-text_blue to-shop_light_green/40 bg-clip-text text-transparent max-w-40'>Best products</p>
                            <Link href={'/deal'} >
                                <p className='flex items-center gap-1 mt-4 text-text_blue font-semibold'>View more <ArrowRightIcon className='group-hover:ml-2 transition-all' size={18} /> </p>
                            </Link>
                        </div>
                        <Image className='w-35' src={assets.hero_product_img1} alt="" />
                    </div>
                    <div className='flex-1 flex items-center justify-between w-full bg-blue-200 rounded-3xl p-6 px-8 group'>
                        <div>
                            <p className='text-3xl font-medium bg-gradient-to-r from-slate-800 to-[#78B2FF] bg-clip-text text-transparent max-w-40'>20% discounts</p>
                            <Link href={'/deal'} >
                                <p className='flex items-center gap-1 mt-4 text-text_blue font-semibold'>View more <ArrowRightIcon className='group-hover:ml-2 transition-all' size={18} /> </p>
                            </Link>
                        </div>
                        <Image className='w-35' src={assets.hero_product_img2} alt="" />
                    </div>
                </div>
            </div>
            <CategoriesMarquee />
        </div>

    )
}

export default HomeBanner;
