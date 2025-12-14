"use client"
import { Category, Product } from '@/sanity.types';
import { useRouter } from 'next/navigation';
import React, { useEffect, useState } from 'react'
import { Button } from './ui/button';
import { client } from '@/sanity/lib/client';
import { Loader2 } from 'lucide-react';
import NoProductAvailable from './NoProductsAvailable';
import { AnimatePresence , motion} from 'motion/react';
import ProductCard from './ProductCard';
interface Props {
  categories: Category[];
  slug: string;
}

const CategoryProducts = ({categories , slug}:Props) => {
    const [currentSlug, setCurrentSlug] = useState(slug);
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(false);
    const router = useRouter();

    const handleCategoryChange = (slug: string) => {
        if(slug === currentSlug) return;
        setCurrentSlug(slug);
        router.push(`/category/${slug}`);
    }

    const fetchProducts = async (categorySlug: string) => {
        setLoading(true);
        try {
            const query = `*[_type == 'product' && references(*[_type == 'category' && slug.current == $categorySlug]._id)] | order(name asc){
            ...,"categories":categories[]->title}` ;
            const data = await client.fetch(query, {categorySlug});
            setProducts(data);
        } catch (error) {
            console.log('Error fetching products:', error);
            setProducts([]);
        } finally {
            setLoading(false);
        }
    }
    useEffect(() => {
      fetchProducts(currentSlug)
    }, [router])

  return (
    <div className="py-5 flex flex-col md:flex-row items-start gap-5 ">
        <div className="flex flex-col md:min-w-40 border rounded-md">
            {categories?.map((item)=>(
                <Button key={item?._id} className={`bg-transparent border-0 p-2 rounded-md  text-text_blue shadow-none hover:text-primary_blue hover:bg-secondary_blue font-semibold border-b last:border-b-0 capitalize  hoverEffect ${currentSlug === item?.slug?.current ? 'text-primary_blue bg-secondary_blue border-primary_blue/40 border-2' : ''}`}  onClick={()=>handleCategoryChange(item?.slug?.current)}>
                    <p>{item?.title}</p>
                </Button>
            ))}
        </div>
        <div className="flex-1 ">
            {loading ? (<div className="flex flex-col items-center justify-center py-10 min-h-80 gap-4 w-full mt-10 ">
                    <div className="space-x-2 flex items-center text-blue-600 ">
                        <Loader2 className="w-5 h-5 animate-spin" />
                        <span>Products is Loading ....</span>
                    </div>
                </div>)
                : products.length > 0 ? ( <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-2.5">
                    {products.map((product:Product)=>(
                        <AnimatePresence key={product?._id}>
                            <motion.div layout initial={{ opacity:0.2}} animate={{opacity:1}} exit={{opacity:0}}>
                                <ProductCard product={product}  />
                            </motion.div>
                        </AnimatePresence>
                    ))}
                </div>)
                : (<NoProductAvailable selectedCategory={currentSlug}  className="mt-0 w-full"/>)}
        </div>
    </div>
  )
}

export default CategoryProducts
