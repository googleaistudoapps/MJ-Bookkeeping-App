import type { Metadata } from "next";
import "./globals.css";
import { AuthProvider } from "@/contexts/AuthContext";
import { ToastProvider } from "@/contexts/ToastContext";

export const metadata: Metadata = {
    title: "MJ Bookkeeping - Smart Financial Dashboard",
    description: "AI-powered bookkeeping dashboard for small business accounting. Track expenses, manage transactions, and get real-time financial insights.",
    keywords: ["bookkeeping", "accounting", "small business", "finance", "dashboard"],
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
            <body className="min-h-screen bg-gray-50 antialiased">
                <AuthProvider>
                    <ToastProvider>
                        {children}
                    </ToastProvider>
                </AuthProvider>
            </body>
        </html>
    );
}

