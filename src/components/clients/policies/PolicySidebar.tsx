"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronRight, CreditCard, RotateCcw, ShieldCheck, Sparkles, Truck,} from "lucide-react";

const policies = [
    {
        name: "Chính Sách Hoạt Động",
        href: "/policies/operating",
        icon: Sparkles,
    },
    {
        name: "Chính Sách Bảo Mật",
        href: "/policies/privacy",
        icon: ShieldCheck,
    },
    {
        name: "Điều Khoản Thanh Toán",
        href: "/policies/payment",
        icon: CreditCard,
    },
    {
        name: "Chính sách vận chuyển",
        href: "/policies/shipping",
        icon: Truck,
    },
    {
        name: "Chính sách đổi trả",
        href: "/policies/returns",
        icon: RotateCcw,
    },
];

export default function PolicySidebar() {
    const pathname = usePathname();

    return (
        <aside className="h-fit overflow-hidden rounded-2xl border border-[#f1ddd4] bg-white shadow-[0_10px_35px_-22px_rgba(120,53,15,0.35)]">
            <div className="relative overflow-hidden bg-gradient-to-br from-[#c85a32] to-[#a84724] px-5 py-5 text-white">
                <div className="absolute -right-5 -top-8 h-24 w-24 rounded-full border border-white/20" />
                <div className="absolute -bottom-10 right-10 h-20 w-20 rounded-full bg-white/10" />
                <div className="relative">
                    <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-orange-100">
                        Hỗ trợ khách hàng
                    </p>
                    <h3 className="mt-1.5 text-lg font-bold">
                        Cẩm nang yến sào
                    </h3>
                    <p className="mt-1.5 text-xs leading-5 text-orange-50/90">
                        Chính sách minh bạch, mua sắm an tâm.
                    </p>
                </div>
            </div>

            <nav
                className="grid gap-1.5 p-3 sm:grid-cols-2 lg:grid-cols-1"
                aria-label="Chính sách khách hàng"
            >
                {policies.map((item) => {
                    const isActive = pathname === item.href;
                    const Icon = item.icon;
                    return (
                        <Link
                            key={item.href}
                            href={item.href}
                            aria-current={isActive ? "page" : undefined}
                            className={`group flex items-center gap-3 rounded-xl px-3 py-3 text-sm transition-all duration-200 ${
                                isActive
                                    ? "bg-[#fdf1ec] font-semibold text-[#b94d27] shadow-[inset_3px_0_0_#c85a32]"
                                    : "text-zinc-600 hover:translate-x-1 hover:bg-orange-50/70 hover:text-[#c85a32]"
                            }`}
                        >
                            <span
                                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg transition ${
                                    isActive
                                        ? "bg-[#c85a32] text-white shadow-sm"
                                        : "bg-zinc-100 text-zinc-500 group-hover:bg-[#f7d9cc] group-hover:text-[#c85a32]"
                                }`}
                            >
                                <Icon className="h-4 w-4" />
                            </span>

                            <span className="min-w-0 flex-1 leading-5">
                                {item.name}
                            </span>

                            <ChevronRight
                                className={`h-4 w-4 shrink-0 transition-transform ${
                                    isActive
                                        ? "text-[#c85a32]"
                                        : "text-zinc-300 group-hover:translate-x-0.5 group-hover:text-[#c85a32]"
                                }`}
                            />
                        </Link>
                    );
                })}
            </nav>
        </aside>
    );
}