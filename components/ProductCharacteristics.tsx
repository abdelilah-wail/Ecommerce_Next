import { Product } from '@/sanity.types'
import { getBrand } from '@/sanity/queries';
import React from 'react'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from './ui/accordion';
import { type } from '../.next/dev/types/routes';

const ProductCharacteristics = async ({ product }: { product: Product | null | undefined }) => {
    const slug = product?.slug?.current;
    const brand = await getBrand(slug);
    return (
        <Accordion type="single" collapsible>
            <AccordionItem value="item-1">
                <AccordionTrigger><p className="text-sm font-semibold text-blue-950">{product?.name}: Characteristics</p></AccordionTrigger>
                <AccordionContent>
                    <p className="flex items-center justify-between">
                        Brand:{" "}
                        {brand && (
                            <span className="font-semibold tracking-wide">
                                {brand[0]?.brandName}
                            </span>
                        )}
                    </p>
                    <p className="flex items-center justify-between">
                        Collection:{" "}
                        <span className="font-semibold tracking-wide">2025</span>
                    </p>
                    <p className="flex items-center justify-between">
                        Type:{" "}
                        <span className="font-semibold tracking-wide">
                            {product?.variant}
                        </span>
                    </p>
                    <p className="flex items-center justify-between">
                        Stock:{" "}
                        <span className="font-semibold tracking-wide">
                            {product?.stock ? "Available" : "Out of Stock"}
                        </span>
                    </p>
                </AccordionContent>
            </AccordionItem>
        </Accordion>
    );
}

export default ProductCharacteristics
