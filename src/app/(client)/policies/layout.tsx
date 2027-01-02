import PolicySidebar from "@/components/clients/policies/PolicySidebar";
import { ReactNode } from "react";

export default function PolicyLayout({
    children,
}: {
    children: ReactNode;
}) {
    return (
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-4 py-8 sm:px-6 lg:grid-cols-[260px_1fr] lg:px-8">

            {/* SIDEBAR BÊN TRÁI */}
            <aside>
                <PolicySidebar />
            </aside>

            {/* NỘI DUNG BÊN PHẢI */}
            <main className="min-w-0">
                {children}
            </main>

        </div>
    );
}