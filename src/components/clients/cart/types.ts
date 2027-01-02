export type Product = {
    id: string;
    name: string;
    category: string;
    section: "bird-nest" | "gift" | "grocery";
    price: number;
    image: string;
    desc: string;
    contents?: string[];
};

export type CartItem = {
    id: string;
    qty: number;
};

export type CartStep = "cart" | "checkout" | "success";

export type Checkout = {
    name: string;
    phone: string;
    address: string;
    province: string;
    district: string;
    payment: "COD" | "Bank" | "MoMo" | "VNPAY";
};

export const formatVND = (amount: number) =>
    new Intl.NumberFormat("vi-VN", {
        style: "currency",
        currency: "VND",
    }).format(amount);