 import "./globals.css";
 import React from "react";
 import { Toaster } from "react-hot-toast";
 const RootLayout = ({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) => {
    return <html lang="en">
        <body className="font-poppins antialiased">
            {children}
            <Toaster
                position="bottom-right"
                toastOptions={{
                    className: "toast-container",
                    duration: 3000,
                    style: {
                        background: "#2563EB",
                        color: "#fff",
                        borderRadius: "40px",
                        padding: "5px",
                    },
                }}
            />
        </body>
    </html>
}

export default RootLayout;
