import React from 'react'
import { getBrands, getCategories } from '@/sanity/queries';
import Shop from '@/components/Shop';
import { categories } from '@/assets/assets';

const ShopPage = async () => {
    const categories = await getCategories();
    const brands = await getBrands();
    return (
        <div>
            <Shop categories={categories} brands={brands} />
        </div>
    )
}

export default ShopPage
