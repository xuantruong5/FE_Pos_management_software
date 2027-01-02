
"use client";

import { Phone, Mail, MapPin, MessageCircle } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";

type AccountType = "client" | "system_user" | null;

type FloatingContactProps = {
    accountType: AccountType;
};

export default function FloatingContact({
    accountType,
}: FloatingContactProps) {
    const router = useRouter();

    const phone = "0813559551";
    const email = "xuantruong081205@gmail.com";

    const [showPhone, setShowPhone] = useState(false);

    // Tọa độ cửa hàng
    const latitude = 13.079444;
    const longitude = 107.891250;

    const contacts = [
        {
            name: "Điện thoại",
            href: `tel:${phone}`,
            icon: <Phone size={21} />,
            color: "bg-red-600",
        },
        {
            name: "Chat tư vấn",
            icon: <MessageCircle size={22} />,
            color: "bg-emerald-600",
            onClick: () => {
                if (accountType === "client") {
                    router.push("/chat/client");
                } else if (accountType === "system_user") {
                    router.push("/chat/admin");
                } else {
                    router.push("/auth/Client/login");
                }
            },
        },
        {
            name: "Email",
            href: `mailto:${email}?subject=${encodeURIComponent("Khách hàng liên hệ tư vấn")}`,
            icon: <Mail size={21} />,
            color: "bg-red-600",
        },
        {
            name: "Địa chỉ",
            href: `https://www.google.com/maps?q=${latitude},${longitude}`,
            icon: <MapPin size={21} />,
            color: "bg-blue-500",
        },
    ];


    return (
        <>
            <div className="fixed right-2 top-1/2 z-[999] flex -translate-y-1/2 flex-col gap-2 sm:right-5 sm:gap-3">
                {contacts.map((item) => (
                    <button
                        key={item.name}
                        type="button"
                        onClick={() => {
                            if (item.name === "Điện thoại") {
                                setShowPhone(true);
                            } else if (item.onClick) {
                                item.onClick();
                            } else if (item.href) {
                                window.open(item.href, "_blank");
                            }
                        }}
                        title={item.name}
                        aria-label={item.name}
                        className={`${item.color} flex h-10 w-10 items-center justify-center rounded-full text-white shadow-lg transition-all hover:scale-110 sm:h-12 sm:w-12`}
                    >
                        {item.icon}
                    </button>
                ))}
            </div>

            {showPhone && (
                <div
                    className="fixed inset-0 z-[1000] flex items-center justify-center bg-black/40 p-4"
                    onClick={() => setShowPhone(false)}
                >
                    <div
                        className="w-full max-w-sm rounded-2xl bg-white p-6 text-center shadow-2xl"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <Phone className="mx-auto mb-3 h-10 w-10 text-red-600" />

                        <h3 className="text-lg font-bold text-zinc-900">
                            Liên hệ với chúng tôi
                        </h3>

                        <a
                            href={`tel:${phone}`}
                            className="my-4 block text-2xl font-bold text-blue-600"
                        >
                            {phone}
                        </a>

                        <a
                            href={`tel:${phone}`}
                            className="block rounded-xl bg-green-600 py-3 font-semibold text-white hover:bg-green-700"
                        >
                            <Phone className="mr-2 inline h-4 w-4" />
                            Gọi ngay
                        </a>

                        <button
                            onClick={() => setShowPhone(false)}
                            className="mt-3 w-full rounded-xl bg-zinc-100 py-3 text-sm font-medium text-zinc-700"
                        >
                            Đóng
                        </button>
                    </div>
                </div>
            )}
        </>
    );

}
