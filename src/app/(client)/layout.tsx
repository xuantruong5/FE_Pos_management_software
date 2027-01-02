"use client";
import { useEffect, useState } from "react";
import Header from "@/components/clients/header";
import Footer from "@/components/clients/footer";
import FloatingContact from "@/components/clients/floating-contact";
type CartStep = "cart" | "checkout" | "success";
type AccountType = "client" | "system_user" | null;
export default function ClientLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const [search, setSearch] = useState("");
    const [cartOpen, setCartOpen] = useState(false);
    const [cartStep, setCartStep] = useState<CartStep>("cart");
    const [accountType, setAccountType] = useState<AccountType>(null);

    useEffect(() => {
        const systemToken = localStorage.getItem("system_token");
        const clientToken = localStorage.getItem("token");

        if (systemToken) {
            setAccountType("system_user");
        } else if (clientToken) {
            setAccountType("client");
        }
    }, []);

    return (
        <div className="flex min-h-screen flex-col bg-white">
            <Header
                search={search}
                setSearch={setSearch}
                itemCount={0}
                setCartOpen={setCartOpen}
                setCartStep={setCartStep}
                accountType={accountType}
            />

            <main className="flex-1">
                {children}
            </main>

            <Footer />

            <FloatingContact accountType={accountType} />
        </div>
    );
}