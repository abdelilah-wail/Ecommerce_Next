'use client';
import { Product } from '@/sanity.types'
import React from 'react'
import { Button } from './ui/button'
import { ShoppingBag } from 'lucide-react'
import { cn } from '@/lib/utils'
import useStore from '@/store';
import toast from 'react-hot-toast';
import PriceFormatter from './PriceFormatter';
import QuantityButtons from './QuantityButtons';


interface Props {
    product: Product,
    className?: string
}
const AddToCArdButton = ({ product, className }: Props) => {
    const { addItem, getItemCount } = useStore();
    const itemCount = getItemCount(product._id);
    const isOutOfStock = product?.stock === 0;

    const handleAddToCart = () => {
        if ((product?.stock as number) > itemCount) {
            addItem(product);
            toast.success(`${product?.name?.substring(0, 12)}... Added to cart`)
        } else {
            toast.error(`${product?.name?.substring(0, 12)}... Out of stock`)
        }
    }
    return (
        <div className="w-full h-1/2 flex items-center">
            {itemCount ? (<div className="text-sm w-full">
                <div>
                    <span className="text-xs text-text_blue/70">Quantity</span>
                    <QuantityButtons product={product} className="w-full" />
                </div>
                <div className="flex items-center justify-between border-t pt-1">
                    <span className="text-xs font-semibold ">SubTotal : </span>
                    <PriceFormatter amount={product?.price ? product?.price * itemCount : 0 } />
                </div>
            </div>) :
                (<Button onClick={handleAddToCart} disabled={isOutOfStock}
                    className={cn('w-full  rounded-full bg-primary_blue hover:bg-blue-800 text-shop_light_bg shadow-none border border-shop_dark_green/80 font-semibold tracking-wide hover:text-white hoverEffect', className)}>
                    <ShoppingBag size={16} />
                    {isOutOfStock ? 'Out of Stock' : 'Add to Cart'}
                </Button>)}
        </div>
    )
}

export default AddToCArdButton
