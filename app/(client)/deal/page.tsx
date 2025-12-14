import Container from '@/components/Container';
import ProductCard from '@/components/ProductCard';
import { Title } from '@/components/ui/Text';
import { getDealProducts } from '@/sanity/queries';
import React from 'react'
import { Product } from '@/sanity.types';

const DealPage = async () => {
    const products = await getDealProducts();
    return (
        <div className="py-10">
            <Container>
                <Title className="mb-5 underline underline-offset-4 decoration-1 text-base uppercase tracking-wide ">
                    Hot Deals Of the Week
                </Title>
                <div className="grid grid-cols-2  md:grid-cols-3 lg:grid-cols-5 gap-2.5 ">
                    {products?.map((product) => (
                        // @ts-ignore
                        <ProductCard key={product?._id} product={product} />
                    ))}
                </div>
            </Container>
        </div>
    )
}

export default DealPage
