import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { FunnelProvider } from "@/context/FunnelContext";
import ConditionalContainer from "@/components/ConditionalContainer";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Web to App Funnel - Get Started Today",
  description: "Transform your goals with our guided onboarding experience",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
      </head>
      <body className={`${inter.variable} antialiased`} suppressHydrationWarning>
        <FunnelProvider>
          <ConditionalContainer>
            {children}
          </ConditionalContainer>
        </FunnelProvider>
      </body>
    </html>
  );
}

