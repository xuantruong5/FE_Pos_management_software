"use client";

import { Checkout, formatVND } from "./types";

type CheckoutProps = {
    checkout: Checkout;
    setCheckout: (value: Checkout) => void;
    total: number;
    finishOrder: () => void;
    cartLength: number;
    setCartStep: (step: "cart" | "checkout" | "success") => void;
};

export default function CheckoutForm({
    checkout,
    setCheckout,
    total,
    finishOrder,
    cartLength,
    setCartStep,
}: CheckoutProps) {
    return (
        <div className="flex flex-1 flex-col overflow-y-auto bg-white">
            <div className="flex-1 space-y-5 px-5 py-5">

                <div>
                    <label className="mb-2 block text-sm font-semibold text-zinc-800">
                        Tên người nhận
                    </label>

                    <input
                        type="text"
                        value={checkout.name}
                        onChange={(e) =>
                            setCheckout({
                                ...checkout,
                                name: e.target.value,
                            })
                        }
                        placeholder="Nhập tên người nhận"
                        className="w-full rounded-xl border border-zinc-200 px-4 py-3 text-sm outline-none focus:border-[#c85a32]"
                    />
                </div>

                <div>
                    <label className="mb-2 block text-sm font-semibold text-zinc-800">
                        Số điện thoại
                    </label>

                    <input
                        type="tel"
                        value={checkout.phone}
                        onChange={(e) =>
                            setCheckout({
                                ...checkout,
                                phone: e.target.value,
                            })
                        }
                        placeholder="Nhập số điện thoại"
                        className="w-full rounded-xl border border-zinc-200 px-4 py-3 text-sm outline-none focus:border-[#c85a32]"
                    />
                </div>

                <div className="space-y-3">
                    <label className="block text-sm font-bold text-zinc-800">
                        Địa chỉ giao hàng
                    </label>

                    <input
                        type="text"
                        value={checkout.address}
                        onChange={(e) =>
                            setCheckout({
                                ...checkout,
                                address: e.target.value,
                            })
                        }
                        placeholder="Số nhà, tên đường..."
                        className="w-full rounded-xl border border-zinc-200 px-4 py-3.5 text-sm outline-none focus:border-[#c85a32]"
                    />

                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                        <div>
                            <label className="mb-1.5 block text-xs font-semibold text-zinc-500">
                                Tỉnh / Thành phố
                            </label>

                            <select
                                value={checkout.province}
                                onChange={(e) =>
                                    setCheckout({
                                        ...checkout,
                                        province: e.target.value,
                                        district: "",
                                    })
                                }
                                className="w-full rounded-xl border border-zinc-200 bg-white px-3 py-3 text-sm"
                            >
                                <option value="">Chọn tỉnh/thành</option>
                                <option value="Đắk Lắk">Đắk Lắk</option>
                                <option value="Đà Nẵng">Đà Nẵng</option>
                                <option value="Hồ Chí Minh">TP. Hồ Chí Minh</option>
                                <option value="Hà Nội">Hà Nội</option>
                            </select>
                        </div>

                        <div>
                            <label className="mb-1.5 block text-xs font-semibold text-zinc-500">
                                Quận / Huyện
                            </label>

                            <select
                                value={checkout.district}
                                onChange={(e) =>
                                    setCheckout({
                                        ...checkout,
                                        district: e.target.value,
                                    })
                                }
                                disabled={!checkout.province}
                                className="w-full rounded-xl border border-zinc-200 bg-white px-3 py-3 text-sm disabled:bg-zinc-50"
                            >
                                <option value="">Chọn quận/huyện</option>

                                {checkout.province === "Đắk Lắk" && (
                                    <>
                                        <option value="Huyện Ea Súp">Huyện Ea Súp</option>
                                        <option value="TP. Buôn Ma Thuột">TP. Buôn Ma Thuột</option>
                                        <option value="Huyện Krông Pắc">Huyện Krông Pắc</option>
                                    </>
                                )}

                                {checkout.province === "Đà Nẵng" && (
                                    <>
                                        <option value="Hải Châu">Hải Châu</option>
                                        <option value="Thanh Khê">Thanh Khê</option>
                                        <option value="Sơn Trà">Sơn Trà</option>
                                        <option value="Ngũ Hành Sơn">Ngũ Hành Sơn</option>
                                    </>
                                )}

                                {checkout.province === "Hồ Chí Minh" && (
                                    <>
                                        <option value="Quận 1">Quận 1</option>
                                        <option value="Quận 3">Quận 3</option>
                                        <option value="Bình Thạnh">Bình Thạnh</option>
                                    </>
                                )}

                                {checkout.province === "Hà Nội" && (
                                    <>
                                        <option value="Ba Đình">Ba Đình</option>
                                        <option value="Hoàn Kiếm">Hoàn Kiếm</option>
                                        <option value="Cầu Giấy">Cầu Giấy</option>
                                    </>
                                )}
                            </select>
                        </div>
                    </div>

                    <p className="text-xs text-zinc-400">
                        ⓘ Vui lòng nhập chính xác địa chỉ để giao hàng thuận tiện.
                    </p>
                </div>

                <div>
                    <label className="mb-3 block text-sm font-bold text-zinc-800">
                        Phương thức thanh toán
                    </label>

                    <div className="space-y-2">
                        {[
                            { value: "COD", label: "Tiền mặt khi nhận hàng" },
                            { value: "Bank", label: "Chuyển khoản ngân hàng" },
                            { value: "MoMo", label: "MoMo" },
                            { value: "VNPAY", label: "VNPAY" },
                        ].map((method) => {
                            const selected = checkout.payment === method.value;

                            return (
                                <label
                                    key={method.value}
                                    className={`flex cursor-pointer items-center gap-3 rounded-xl border px-3 py-3 ${
                                        selected
                                            ? "border-[#c85a32] bg-[#fdf6f0]"
                                            : "border-zinc-200 bg-white"
                                    }`}
                                >
                                    <input
                                        type="radio"
                                        name="payment"
                                        value={method.value}
                                        checked={selected}
                                        onChange={() =>
                                            setCheckout({
                                                ...checkout,
                                                payment: method.value as Checkout["payment"],
                                            })
                                        }
                                        className="h-4 w-4 accent-[#c85a32]"
                                    />

                                    <span className="text-sm text-zinc-800">
                                        {method.label}
                                    </span>
                                </label>
                            );
                        })}
                    </div>
                </div>
            </div>

            <div className="sticky bottom-0 border-t border-zinc-100 bg-white px-5 pb-5 pt-4">
                <div className="mb-4 flex items-center justify-between rounded-xl bg-zinc-50 px-4 py-4">
                    <span className="text-sm text-zinc-500">
                        Tổng thanh toán
                    </span>

                    <span className="text-lg font-bold text-[#c85a32]">
                        {formatVND(total)}
                    </span>
                </div>

                <button
                    onClick={finishOrder}
                    disabled={cartLength === 0}
                    className="w-full rounded-full bg-[#c85a32] py-3.5 text-sm font-bold text-white hover:bg-[#a84724] disabled:opacity-50"
                >
                    Xác nhận đặt hàng
                </button>

                <button
                    onClick={() => setCartStep("cart")}
                    className="mt-2 w-full rounded-full border border-zinc-200 py-3 text-sm font-semibold text-zinc-700 hover:bg-zinc-50"
                >
                    Quay lại giỏ hàng
                </button>
            </div>
        </div>
    );
}