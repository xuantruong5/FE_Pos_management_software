"use client";

import CheckoutForm from "./checkout";
import CartSuccess from "./cartsuccess";
import {
    Product,
    CartItem,
    CartStep,
    Checkout,
    formatVND,
} from "./types";

type CartDrawerProps = {
    cart: CartItem[];
    products: Product[];
    cartOpen: boolean;
    setCartOpen: (value: boolean) => void;

    cartStep: CartStep;
    setCartStep: (value: CartStep) => void;

    changeQty: (id: string, amount: number) => void;

    promoInput: string;
    setPromoInput: (value: string) => void;
    promoMessage: string;
    applyPromo: () => void;

    subtotal: number;
    discount: number;
    shipping: number;
    total: number;

    checkout: Checkout;
    setCheckout: (value: Checkout) => void;
    finishOrder: () => void;
};

export default function CartDrawer({
    cart,
    products,
    cartOpen,
    setCartOpen,
    cartStep,
    setCartStep,
    changeQty,
    promoInput,
    setPromoInput,
    promoMessage,
    applyPromo,
    subtotal,
    discount,
    shipping,
    total,
    checkout,
    setCheckout,
    finishOrder,
}: CartDrawerProps) {
    if (!cartOpen) return null;

    return (
        <div
            className="fixed inset-0 z-[60] bg-black/40 backdrop-blur-sm"
            onClick={() => setCartOpen(false)}
        >
            <div
                className="absolute right-0 top-0 flex h-full w-full max-w-[410px] flex-col bg-white shadow-2xl"
                onClick={(e) => e.stopPropagation()}
            >
                {/* HEADER */}
                <div className="flex items-center justify-between border-b px-5 py-5">
                    <div>
                        <h2 className="text-base font-bold">
                            {cartStep === "cart"
                                ? "Giỏ hàng của bạn"
                                : cartStep === "checkout"
                                    ? "Thông tin thanh toán"
                                    : "Đặt hàng thành công"}
                        </h2>

                        <p className="mt-1 text-xs text-zinc-500">
                            {cart.length} sản phẩm
                        </p>
                    </div>

                    <button
                        onClick={() => {
                            setCartOpen(false);
                            setCartStep("cart");
                        }}
                        className="flex h-9 w-9 items-center justify-center rounded-full bg-zinc-100 text-xl hover:bg-zinc-200"
                    >
                        ×
                    </button>
                </div>

                {/* GIỎ HÀNG */}
                {cartStep === "cart" && (
                    <>
                        <div className="flex-1 overflow-y-auto px-5">
                            {cart.length === 0 ? (
                                <div className="flex h-full flex-col items-center justify-center text-zinc-400">
                                    <p className="text-4xl">🛒</p>
                                    <p className="mt-3 text-sm">
                                        Giỏ hàng đang trống
                                    </p>
                                </div>
                            ) : (
                                cart.map((item) => {
                                    const product = products.find(
                                        (p) => p.id === item.id
                                    );

                                    if (!product) return null;

                                    return (
                                        <div
                                            key={item.id}
                                            className="flex gap-3 border-b border-zinc-100 py-4"
                                        >
                                            <img
                                                src={product.image}
                                                alt={product.name}
                                                className="h-[72px] w-[72px] rounded-xl object-cover"
                                            />

                                            <div className="min-w-0 flex-1">
                                                <h3 className="line-clamp-2 text-sm font-semibold">
                                                    {product.name}
                                                </h3>

                                                <p className="mt-1 text-sm font-bold text-[#c85a32]">
                                                    {formatVND(product.price)}
                                                </p>

                                                <div className="mt-2 flex items-center gap-3">
                                                    <button
                                                        onClick={() => changeQty(item.id, -1)}
                                                        className="flex h-7 w-7 items-center justify-center rounded-full border border-zinc-200 text-zinc-600 hover:border-[#c85a32]"
                                                    >
                                                        −
                                                    </button>

                                                    <span className="text-sm">
                                                        {item.qty}
                                                    </span>

                                                    <button
                                                        onClick={() => changeQty(item.id, 1)}
                                                        className="flex h-7 w-7 items-center justify-center rounded-full border border-zinc-200 text-zinc-600 hover:border-[#c85a32]"
                                                    >
                                                        +
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    );
                                })
                            )}
                        </div>

                        {/* FOOTER GIỎ HÀNG */}
                        <div className="border-t border-zinc-200 bg-white px-5 pb-6 pt-4">
                            <div className="mb-4 flex gap-2">
                                <input
                                    value={promoInput}
                                    onChange={(e) => setPromoInput(e.target.value)}
                                    placeholder="MÃ GIẢM GIÁ"
                                    className="min-w-0 flex-1 rounded-xl border border-zinc-200 px-3 py-3 text-xs outline-none focus:border-[#c85a32]"
                                />

                                <button
                                    onClick={applyPromo}
                                    className="rounded-xl bg-zinc-900 px-4 text-sm font-semibold text-white hover:bg-zinc-700"
                                >
                                    Áp dụng
                                </button>
                            </div>

                            {promoMessage && (
                                <p className="mb-3 text-xs text-[#c85a32]">
                                    {promoMessage}
                                </p>
                            )}

                            <div className="space-y-2 text-sm">
                                <div className="flex justify-between text-zinc-600">
                                    <span>Tạm tính</span>
                                    <span>{formatVND(subtotal)}</span>
                                </div>

                                {discount > 0 && (
                                    <div className="flex justify-between text-green-600">
                                        <span>Giảm giá</span>
                                        <span>-{formatVND(discount)}</span>
                                    </div>
                                )}

                                <div className="flex justify-between text-zinc-600">
                                    <span>Phí giao hàng</span>
                                    <span>{formatVND(shipping)}</span>
                                </div>

                                <div className="flex justify-between border-t pt-3 text-base font-bold">
                                    <span>Tổng cộng</span>
                                    <span className="text-[#c85a32]">
                                        {formatVND(total)}
                                    </span>
                                </div>
                            </div>

                            <button
                                disabled={cart.length === 0}
                                onClick={() => setCartStep("checkout")}
                                className="mt-4 w-full rounded-full bg-[#c85a32] py-3.5 text-sm font-bold text-white transition hover:bg-[#a84724] disabled:cursor-not-allowed disabled:opacity-50"
                            >
                                Tiến hành thanh toán
                            </button>
                        </div>
                    </>
                )}

                {/* THANH TOÁN */}
                {cartStep === "checkout" && (
                    <CheckoutForm
                        checkout={checkout}
                        setCheckout={setCheckout}
                        total={total}
                        finishOrder={finishOrder}
                        cartLength={cart.length}
                        setCartStep={setCartStep}
                    />
                )}

                {/* ĐẶT HÀNG THÀNH CÔNG */}
                {cartStep === "success" && (
                    <CartSuccess
                        onContinue={() => {
                            setCartOpen(false);
                            setCartStep("cart");
                        }}
                    />
                )}
            </div>
        </div>
    );
}