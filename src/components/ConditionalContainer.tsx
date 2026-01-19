"use client";

import { usePathname } from 'next/navigation';
import { ReactNode } from 'react';

export default function ConditionalContainer({ children }: { children: ReactNode }) {
    const pathname = usePathname();
    const isAdminRoute = pathname?.startsWith('/admin');

    // Admin routes: no container, full width
    if (isAdminRoute) {
        return <>{children}</>;
    }

    // Funnel routes: centered container with max-width
    return (
        <div className="min-h-screen flex items-center justify-center p-4">
            <div className="w-full max-w-lg">
                {children}
            </div>
        </div>
    );
}
