import { Product } from '@/sanity.types'
import Image from 'next/image'
import { urlFor } from '../sanity/lib/image';
import Link from 'next/link';
import { Flame, StarIcon } from 'lucide-react';
import AddToWishList from './AddToWishList';
import { SubTitle } from './ui/Text';
import PriceView from './PriceView';
import AddToCArdButton from './AddToCArdButton';

const ProductCard = ({ product }: { product: Product }) => {
    return (
        <div className="text-sm border border-dark_blue/20 rounded-md bg-white group">
            <div className="relative group overflow-hidden bg-shop_light_bg">
                {product?.images &&
                    <Link href={`/product/${product?.slug?.current}`}>
                        <Image src={urlFor(product?.images[0]).url()} alt='Product' loading='lazy' width={700} height={700} className={`w-full h-64 object-contain overflow-hidden transition-transform bg-shop_light_bg duration-500 hoverEffect ${product?.stock !== 0 ? 'group-hover:scale-105' : 'opacity-50'}`} />
                    </Link>
                }
                <AddToWishList product={product} className="" />
                {product?.status === 'sale' &&
                    <p className="absolute top-2 left-2 z-10 text-xs border border-darkColor/50 px-2 rounded-full group-hover:border-shop_light_green/70  group-hover:text-shop_light_green/70  hoverEffect">
                        Sale!
                    </p>
                }
                {product?.status === 'new' &&
                    <p className="absolute top-2 left-2 z-10 text-xs border border-darkColor/50 px-2 rounded-full group-hover:border-blue-600 group-hover:text-blue-600 hoverEffect">
                        New!
                    </p>
                }
                {product?.status === 'hot' &&
                    <Link href={"/deal"} className="absolute top-2 left-2 z-10 text-xs border border-darkColor/50 px-2 rounded-full group-hover:border-shop_orange group-hover:text-shop_orange hoverEffect">
                        <Flame
                            size={18}
                            fill="#fb6c0B"
                            className="text-shop_orange/50 group-hover:text-shop_orange hoverEffect" />
                    </Link>
                }

            </div>
            <div className="p-3 space-y-2">
                {/* Categories */}
                {product?.categories && <p className="uppercase line-clamp-1 text-xs text-shop_light_text">{product?.categories?.map((cat) => cat).join(', ')}</p>}
                {/* Name */}
                <Link href={`/product/${product?.slug?.current}`}>
                    <SubTitle className="text-sm line-clamp-1 text-shop_lighter_green">
                        <div className="text-blue-950">{product?.name}</div>
                    </SubTitle>
                </Link>
                {/* Reviews */}
                <div className="flex items-center gap-3 ">
                    <div className="flex items-center gap-0.5 ">
                        {[...Array(5)].map((_, index) => (
                            <StarIcon size={13} key={index} className={index < 4 ? 'text-primary_blue' : 'text-secondary_blue'}
                                fill={index < 4 ? '#2563EB' : '#E0EAFF'}
                            />
                        ))}
                    </div>
                    <p className="text-lightColor text-xs tracking-wide">5 Reviews</p>
                </div>
                {/* Stock */}
                <div className="flex items-center gap-2.5">
                    <p className="font-medium">In Stock</p>
                    <p className={` ${product?.stock === 0 ? 'text-red-600' : 'text-primary_blue font-semibold'}`}>{(product?.stock as number) > 0 ? product?.stock : 'Out of Stock'}</p>
                </div>
                {/* Price  */}
                <div className="space-y-2">
                    <PriceView
                        price={product?.price}
                        discount={product?.discount}
                        className="text-sm"
                    />
                    <AddToCArdButton product={product} className="w-[95%] md:w-36  " />
                </div>
            </div>
        </div>
    )
}

export default ProductCard
