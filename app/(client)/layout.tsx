import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import {
    ClerkProvider,
} from '@clerk/nextjs'

export const metadata: Metadata = {
    title: {
        template: "%s - DZ Shopify",
        default: "DZ Shopify",
    },
    description: "The best version of Shopify made for Algerian  E-commerce entrepreneurs.",
};


export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <ClerkProvider>
            <div className="flex flex-col min-h-screen">
                <Header />
                <main className="md:px-15 flex-1">
                    {children}
                </main>
                <Footer />
            </div>
        </ClerkProvider>
    );
}
