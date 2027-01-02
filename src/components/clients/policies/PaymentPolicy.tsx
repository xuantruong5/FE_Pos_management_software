"use client";

import { useState } from "react";
import {  Banknote, Check, Copy, CreditCard, Info, PackageCheck, ShoppingCart, Smartphone, WalletCards,} from "lucide-react";

const MB_ACCOUNT_NUMBER = "0813559551";
const MB_ACCOUNT_NAME = "TRẦN XUÂN TRƯỜNG";

type CopyTarget = "number" | "name";

export default function PaymentPolicy() {
    const [copied, setCopied] = useState<CopyTarget | null>(null);
    const [copyError, setCopyError] = useState("");

    const copyText = async (target: CopyTarget, text: string) => {
        try {
            await navigator.clipboard.writeText(text);
            setCopyError("");
            setCopied(target);
            window.setTimeout(() => setCopied(null), 1800);
        } catch {
            setCopied(null);
            setCopyError("Không thể sao chép. Quý khách vui lòng bôi đen và sao chép thủ công.");
        }
    };

    return (
        <article className="overflow-hidden rounded-2xl border border-[#ead8cf] bg-white shadow-[0_12px_45px_-30px_rgba(120,53,15,0.45)]">
            <header className="relative overflow-hidden bg-gradient-to-br from-[#a84724] via-[#c85a32] to-[#df7650] px-5 py-8 text-white sm:px-8 sm:py-10">
                <div className="absolute -right-16 -top-20 h-56 w-56 rounded-full border border-white/15" />
                <div className="absolute -bottom-24 right-24 h-56 w-56 rounded-full bg-white/10" />
                <div className="relative max-w-3xl">
                    <div className="mb-4 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-orange-100">
                        <WalletCards className="h-4 w-4" />
                        Mua hàng & thanh toán
                    </div>
                    <h1 className="text-3xl font-bold leading-tight sm:text-4xl">
                        Điều khoản và thanh toán
                    </h1>
                    <p className="mt-4 max-w-2xl text-sm leading-7 text-orange-50/90 sm:text-base">
                        Hướng dẫn đặt hàng, kiểm tra sản phẩm và các hình thức thanh toán
                        hiện có tại Yến Sào Kiều Oanh.
                    </p>
                </div>
            </header>

            <div className="px-5 py-6 sm:px-8 sm:py-8">
                <div className="mb-8 flex gap-3 rounded-xl border border-blue-200 bg-blue-50 px-4 py-4 text-sm leading-6 text-blue-950">
                    <Info className="mt-0.5 h-5 w-5 shrink-0 text-blue-600" />
                    <p>
                        Trước khi đặt hàng, quý khách vui lòng kiểm tra kỹ sản phẩm, số lượng,
                        địa chỉ nhận hàng, tổng tiền và hình thức thanh toán. Sau khi đặt hàng,
                        Yến Sào Kiều Oanh sẽ liên hệ xác nhận nếu cần thiết.
                    </p>
                </div>

                <div className="mb-10 rounded-2xl border border-[#f1ddd4] bg-[#fdf8f5] p-5">
                    <h2 className="text-sm font-bold uppercase tracking-[0.14em] text-[#b94d27]">
                        Nội dung chính
                    </h2>
                    <div className="mt-4 grid gap-2 sm:grid-cols-2">
                        {[
                            ["A", "Hướng dẫn mua hàng", "huong-dan-mua-hang"],
                            ["B", "Chính sách đổi hàng", "chinh-sach-doi-hang"],
                            ["C", "Phương thức thanh toán", "phuong-thuc-thanh-toan"],
                        ].map(([letter, title, id]) => (
                            <a
                                key={id}
                                href={`#${id}`}
                                className="group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-zinc-600 transition hover:bg-white hover:text-[#c85a32]"
                            >
                                <span className="text-xs font-bold text-[#c85a32]">{letter}</span>
                                <span className="flex-1">{title}</span>
                                <span className="text-zinc-300 transition group-hover:translate-x-1 group-hover:text-[#c85a32]">
                                    →
                                </span>
                            </a>
                        ))}
                    </div>
                </div>

                <div className="space-y-5">
                    <section
                        id="huong-dan-mua-hang"
                        className="scroll-mt-28 rounded-2xl border border-zinc-200 p-5 sm:p-6"
                    >
                        <div className="flex items-start gap-4">
                            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#fdf1ec] text-[#c85a32]">
                                <ShoppingCart className="h-5 w-5" />
                            </span>
                            <div>
                                <p className="text-xs font-bold tracking-[0.16em] text-[#c85a32]">A</p>
                                <h2 className="mt-1 text-xl font-bold text-zinc-900">
                                    Hướng dẫn mua hàng
                                </h2>
                            </div>
                        </div>

                        <div className="mt-5 grid gap-4 border-t border-zinc-100 pt-5 sm:grid-cols-2">
                            <div className="rounded-xl bg-zinc-50 p-4">
                                <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#c85a32]">
                                    Bước 1
                                </p>
                                <h3 className="mt-2 font-bold text-zinc-900">Chọn sản phẩm</h3>
                                <p className="mt-2 text-sm leading-7 text-zinc-600">
                                    Chọn sản phẩm quý khách muốn mua, kiểm tra mô tả, giá và số lượng,
                                    sau đó nhấn “Thêm vào giỏ”.
                                </p>
                            </div>
                            <div className="rounded-xl bg-zinc-50 p-4">
                                <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#c85a32]">
                                    Bước 2
                                </p>
                                <h3 className="mt-2 font-bold text-zinc-900">Kiểm tra giỏ hàng</h3>
                                <p className="mt-2 text-sm leading-7 text-zinc-600">
                                    Mở giỏ hàng để kiểm tra lại sản phẩm, số lượng và tổng tiền.
                                    Quý khách có thể tăng, giảm hoặc xóa sản phẩm trước khi thanh toán.
                                </p>
                            </div>
                            <div className="rounded-xl bg-zinc-50 p-4">
                                <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#c85a32]">
                                    Bước 3
                                </p>
                                <h3 className="mt-2 font-bold text-zinc-900">Nhập thông tin nhận hàng</h3>
                                <p className="mt-2 text-sm leading-7 text-zinc-600">
                                    Nhấn “Thanh toán”, sau đó nhập họ tên người nhận, số điện thoại,
                                    địa chỉ giao hàng và tỉnh/thành, quận/huyện nếu có.
                                </p>
                            </div>
                            <div className="rounded-xl bg-zinc-50 p-4">
                                <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#c85a32]">
                                    Bước 4
                                </p>
                                <h3 className="mt-2 font-bold text-zinc-900">Chọn thanh toán và đặt hàng</h3>
                                <p className="mt-2 text-sm leading-7 text-zinc-600">
                                    Chọn COD, chuyển khoản MB Bank, MoMo hoặc VNPAY, kiểm tra lại tổng tiền
                                    rồi nhấn đặt hàng. Yến Sào Kiều Oanh sẽ liên hệ xác nhận khi cần.
                                </p>
                            </div>
                        </div>
                    </section>

                    <section
                        id="chinh-sach-doi-hang"
                        className="scroll-mt-28 rounded-2xl border border-zinc-200 p-5 sm:p-6"
                    >
                        <div className="flex items-start gap-4">
                            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#fdf1ec] text-[#c85a32]">
                                <PackageCheck className="h-5 w-5" />
                            </span>
                            <div>
                                <p className="text-xs font-bold tracking-[0.16em] text-[#c85a32]">B</p>
                                <h2 className="mt-1 text-xl font-bold text-zinc-900">
                                    Chính sách đổi hàng
                                </h2>
                            </div>
                        </div>
                        <div className="mt-5 space-y-3.5 border-t border-zinc-100 pt-5 text-sm leading-7 text-zinc-600">
                            <p>
                                Yến Sào Kiều Oanh cam kết giao đúng sản phẩm, đúng số lượng và có chất lượng
                                phù hợp với thông tin công bố. Quý khách vui lòng kiểm tra kiện hàng khi nhận.
                            </p>
                            <p>
                                Nếu phát hiện hàng bị lỗi, trầy xước, móp méo, khác loại, sai số lượng hoặc
                                không đúng đơn hàng, quý khách vui lòng liên hệ ngay và không tự ý sử dụng
                                hoặc làm mất tem, bao bì nếu có.
                            </p>
                            <p>
                                Để được hướng dẫn đổi hoặc trả, quý khách cần cung cấp hình ảnh/video sản phẩm,
                                bao bì, tem nhãn và thông tin đơn hàng. Yến Sào Kiều Oanh sẽ xác minh rồi
                                thông báo phương án xử lý phù hợp.
                            </p>
                            <p>
                                Các trường hợp đổi/trả do khách hàng không còn nhu cầu hoặc đặt nhầm cần
                                được xem xét riêng; sản phẩm phải còn nguyên vẹn, chưa sử dụng và có đầy đủ
                                bao bì, tem mác nếu có.
                            </p>
                        </div>
                    </section>

                    <section
                        id="phuong-thuc-thanh-toan"
                        className="scroll-mt-28 rounded-2xl border border-zinc-200 p-5 sm:p-6"
                    >
                        <div className="flex items-start gap-4">
                            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#fdf1ec] text-[#c85a32]">
                                <CreditCard className="h-5 w-5" />
                            </span>
                            <div>
                                <p className="text-xs font-bold tracking-[0.16em] text-[#c85a32]">C</p>
                                <h2 className="mt-1 text-xl font-bold text-zinc-900">
                                    Phương thức thanh toán
                                </h2>
                            </div>
                        </div>

                        <div className="mt-5 grid gap-4 border-t border-zinc-100 pt-5 sm:grid-cols-2">
                            <div className="rounded-xl border border-zinc-200 p-4">
                                <Banknote className="h-6 w-6 text-[#c85a32]" />
                                <h3 className="mt-3 font-bold text-zinc-900">
                                    Tiền mặt khi nhận hàng (COD)
                                </h3>
                                <p className="mt-2 text-sm leading-7 text-zinc-600">
                                    Quý khách thanh toán tiền mặt cho nhân viên giao hàng khi nhận được đơn.
                                    Hãy kiểm tra sản phẩm và giữ lại hóa đơn hoặc xác nhận giao hàng nếu có.
                                </p>
                            </div>

                            <div className="rounded-xl border border-zinc-200 p-4">
                                <CreditCard className="h-6 w-6 text-[#c85a32]" />
                                <h3 className="mt-3 font-bold text-zinc-900">
                                    Chuyển khoản MB Bank
                                </h3>
                                <p className="mt-2 text-sm leading-7 text-zinc-600">
                                    Chọn “Chuyển khoản ngân hàng” khi đặt hàng, sau đó chuyển khoản đúng số tiền
                                    vào tài khoản MB Bank dưới đây. Nội dung chuyển khoản nên ghi tên người đặt
                                    hàng và số điện thoại để thuận tiện xác nhận.
                                </p>
                            </div>

                            <div className="rounded-xl border border-zinc-200 p-4">
                                <Smartphone className="h-6 w-6 text-[#c85a32]" />
                                <h3 className="mt-3 font-bold text-zinc-900">Ví MoMo</h3>
                                <p className="mt-2 text-sm leading-7 text-zinc-600">
                                    Chọn MoMo khi đặt hàng. Quý khách thực hiện thanh toán theo hướng dẫn
                                    hiển thị trên website và giữ lại thông tin xác nhận giao dịch.
                                </p>
                            </div>

                            <div className="rounded-xl border border-zinc-200 p-4">
                                <WalletCards className="h-6 w-6 text-[#c85a32]" />
                                <h3 className="mt-3 font-bold text-zinc-900">VNPAY</h3>
                                <p className="mt-2 text-sm leading-7 text-zinc-600">
                                    Chọn VNPAY khi đặt hàng. Quý khách thực hiện thanh toán theo hướng dẫn
                                    hiển thị trên website và giữ lại thông tin xác nhận giao dịch.
                                </p>
                            </div>
                        </div>

                        <div className="mt-5 rounded-2xl border border-[#f1ddd4] bg-[#fdf8f5] p-5">
                            <div className="flex items-center gap-3">
                                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#c85a32] text-white">
                                    <CreditCard className="h-5 w-5" />
                                </span>
                                <div>
                                    <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#c85a32]">
                                        Tài khoản nhận tiền
                                    </p>
                                    <h3 className="mt-1 font-bold text-zinc-900">MB Bank</h3>
                                </div>
                            </div>

                            <div className="mt-4 grid gap-3 sm:grid-cols-2">
                                <div className="rounded-xl bg-white p-4">
                                    <p className="text-xs font-medium text-zinc-500">Số tài khoản</p>
                                    <div className="mt-2 flex items-center justify-between gap-3">
                                        <strong className="break-all text-lg text-zinc-900">
                                            {MB_ACCOUNT_NUMBER}
                                        </strong>
                                        <button
                                            type="button"
                                            onClick={() => copyText("number", MB_ACCOUNT_NUMBER)}
                                            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-zinc-200 text-zinc-500 transition hover:border-[#c85a32] hover:text-[#c85a32]"
                                            aria-label="Sao chép số tài khoản MB"
                                        >
                                            {copied === "number" ? (
                                                <Check className="h-4 w-4 text-emerald-600" />
                                            ) : (
                                                <Copy className="h-4 w-4" />
                                            )}
                                        </button>
                                    </div>
                                </div>

                                <div className="rounded-xl bg-white p-4">
                                    <p className="text-xs font-medium text-zinc-500">Tên chủ tài khoản</p>
                                    <div className="mt-2 flex items-center justify-between gap-3">
                                        <strong className="break-words text-sm text-zinc-900">
                                            {MB_ACCOUNT_NAME}
                                        </strong>
                                        <button
                                            type="button"
                                            onClick={() => copyText("name", MB_ACCOUNT_NAME)}
                                            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-zinc-200 text-zinc-500 transition hover:border-[#c85a32] hover:text-[#c85a32]"
                                            aria-label="Sao chép tên chủ tài khoản"
                                        >
                                            {copied === "name" ? (
                                                <Check className="h-4 w-4 text-emerald-600" />
                                            ) : (
                                                <Copy className="h-4 w-4" />
                                            )}
                                        </button>
                                    </div>
                                </div>
                            </div>

                            {copyError && (
                                <p className="mt-3 text-sm text-red-600">{copyError}</p>
                            )}

                            <p className="mt-4 text-sm leading-7 text-zinc-600">
                                Sau khi chuyển khoản, quý khách vui lòng giữ lại ảnh xác nhận giao dịch
                                và liên hệ Yến Sào Kiều Oanh để được xác nhận đơn hàng.
                            </p>
                        </div>
                    </section>
                </div>

                <div className="mt-8 rounded-2xl border border-[#f1ddd4] bg-[#fff8f3] px-5 py-6 text-[#573526] shadow-sm sm:px-6">
                    <h2 className="font-bold text-[#a84724]">
                        Lưu ý khi thanh toán
                    </h2>

                    <p className="mt-2 text-sm leading-7 text-[#795b4d]">
                        Quý khách chỉ chuyển khoản vào tài khoản MB Bank có tên chủ tài khoản
                        “TRẦN XUÂN TRƯỜNG” được công bố trên trang này. Nếu có thay đổi tài khoản,
                        Yến Sào Kiều Oanh sẽ thông báo trước trên website.
                    </p>
                </div>
            </div>
        </article>
    );
}
