import React from 'react'
import Container from './Container'
import FooterTop from './FooterTop'
import Logo from './Logo'
import SocialMedia from './SocialMedia'
import { SubText, SubTitle } from './ui/Text';
import { quickLinksData } from '@/constants/data'
import Link from 'next/link'
import { categoriesData } from '../constants/data';
import { Input } from './ui/input'
import { Button } from './ui/button'


const Footer = () => {
    return (
        <footer className="bg-white border-t md:px-15 mt-5">
            <Container>
                <FooterTop />
                <div className="py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    <div className="space-y-4 ">
                        <Logo />
                        <SubText className="text-gray-600 text-sm">Discover curated furniture collections at Dz Shopify , blending style and comfort to elevate your living spaces.</SubText>
                        <SocialMedia className="bg-darkColor text-white" />
                    </div>
                    <div >
                        <SubTitle className="mb-6">Quick Links</SubTitle>
                        <ul className="space-y-3 mt-4">
                            {quickLinksData?.map((item) => (
                                <li key={item?.title}>
                                    <Link href={item?.href} className="hover:text-shop_light_green hoverEffect font-medium">
                                        {item?.title}
                                    </Link>
                                </li>

                            ))}
                        </ul>
                    </div>
                    <div >
                        <SubTitle className="mb-6">Categories</SubTitle>
                        <ul className="space-y-3 mt-4">
                            {categoriesData?.map((item) => (
                                <li key={item?.title}>
                                    <Link href={`/category/${item?.href}`} className="hover:text-shop_light_green hoverEffect font-medium">
                                        {item?.title}
                                    </Link>
                                </li>

                            ))}
                        </ul>
                    </div>
                    <div className="space-y-4">
                        <SubTitle>Newsletter</SubTitle>
                        <SubText>
                            Subscribe to our newsletter to get the latest updates on new products and upcoming sales.
                        </SubText>
                        <form className="space-y-3">
                            <Input placeholder='Enter your email' type='email' required />
                            <Button className="w-full bg-white text-primary_blue  border-2 border-primary_blue  hover:bg-primary_blue hover:text-white hoverEffect font-semibold">Subscribe</Button>
                        </form>
                    </div>
                </div>
                    <div className="py-6 border-t text-center tex-sm text-gray-600">
                        <div>
                            ©{new Date().getFullYear()}{""}
                             <Logo className="text-sm"/>
                            . All rights reserved.
                        </div>
                    </div>

            </Container>
        </footer>
    )
}

export default Footer
