"use client";
import React, { useEffect, useState } from 'react'
import HomeCategory from './HomeCategory';
import { productType } from '@/constants/data';
import { client } from '@/sanity/lib/client';
import { AnimatePresence, motion } from "motion/react"
import { Loader2 } from 'lucide-react';
import NoProductAvailable from './NoProductsAvailable';
import ProductCard from './ProductCard';
import { Product } from '@/sanity.types';

const ProductsGrid = () => {
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(false);
    const [selectedCategory, setSelectedCategory] = useState(productType[0]?.title || '');

    const query = `*[_type == "product" && variant == $variant ] | order(name desc){ ...,"categories":categories[]->title}`;

    const params = { variant: selectedCategory.toLowerCase() };

    useEffect(() => {
        setLoading(true);
        const fetchData = async () => {
            try {
                const response = await client.fetch(query, params);
                setProducts(response);
            } catch (error) {
                console.log('Error fetching products:', error);
            } finally {
                setLoading(false);
            }
        }
        fetchData();
    }, [selectedCategory])
    return (
        <div>
            <HomeCategory selectedCategory={selectedCategory} setSelectedCategory={setSelectedCategory} />
            {loading ? (
                <div className="flex flex-col items-center justify-center py-10 min-h-80 gap-4 bg-gray-100 w-full mt-10 ">
                    <div className="space-x-2 flex items-center text-blue-600 ">
                        <Loader2 className="w-5 h-5 animate-spin" />
                        <span>Products is Loading ....</span>
                    </div>
                </div>
            ) : (
                products?.length ?
                    (<div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5  gap-2.5 mt-10">
                        {products?.map((product)=>(
                            <AnimatePresence key={product?._id}>
                                <motion.div layout initial={{ opacity:0.2}} animate={{opacity:1}} exit={{opacity:0}}>
                                    <div>
                                        <ProductCard product={product} />
                                    </div>
                                </motion.div>
                            </AnimatePresence>
                        ))}
                    </div>) : (
                        <div>
                            <NoProductAvailable selectedCategory={selectedCategory} />
                        </div>)
            )}
        </div>
    )
}

export default ProductsGrid
