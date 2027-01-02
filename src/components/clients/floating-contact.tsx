
"use client";

import { Phone, Mail, MapPin, MessageCircle } from "lucide-react";
import { useRouter } from "next/navigation";

type AccountType = "client" | "system_user" | null;

type FloatingContactProps = {
  accountType: AccountType;
};

export default function FloatingContact({
  accountType,
}: FloatingContactProps) {
  const router = useRouter();

  const phone = "0900000000";
  const email = "example@gmail.com";
  const address = "Địa chỉ cửa hàng của bạn";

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
      href: `mailto:${email}`,
      icon: <Mail size={21} />,
      color: "bg-red-600",
    },
    {
      name: "Địa chỉ",
      href: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`,
      icon: <MapPin size={21} />,
      color: "bg-blue-500",
    },
  ];

  return (
    <div className="fixed right-2 top-1/2 z-[999] flex -translate-y-1/2 flex-col gap-2 sm:right-5 sm:gap-3">
      {contacts.map((item) => (
        <button
          key={item.name}
          type="button"
          onClick={item.onClick}
          title={item.name}
          aria-label={item.name}
          className={`${item.color} flex h-10 w-10 items-center justify-center rounded-full text-white shadow-lg transition-all duration-300 hover:scale-110 hover:shadow-xl sm:h-12 sm:w-12`}
        >
          {item.icon}
        </button>
      ))}
    </div>
  );
}
