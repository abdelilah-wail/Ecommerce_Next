import { cn } from '@/lib/utils'
import Link from 'next/link'
import React from 'react'

const Logo = ({className , spanDesign }:{className?:string, spanDesign?:string}) => {
    return (
        <Link href={"/"} className="inline-flex">
            <h2 className={cn("text-2xl text-text_blue font-black tracking-wider uppercase hover:text-primary_blue hoverEffect group font-sans",className)}>
                <span className={cn('text-primary_blue group-hover:text-text_blue hoverEffect ',spanDesign)}>DZ</span> Shopify
            </h2>
        </Link>
    )
}

export default Logo
