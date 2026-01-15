import type { Metadata } from "next";
import { Inter } from "next/font/google"; // Professional typography
import "./globals.css";
import InstitutionFooter from "@/components/InstitutionFooter";
import Navigation from "@/components/Navigation";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
    title: "Big Data Query | Data Science & Transparency Studio",
    description: "Building high-utility computational tools for regulatory and financial datasets.",
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="en">
            <body className={`${inter.className} antialiased`}>
                <Navigation />
                {children}
                <InstitutionFooter />
            </body>
        </html>
    );
}