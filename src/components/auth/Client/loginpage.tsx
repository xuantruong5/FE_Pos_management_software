"use client";

import { useState } from "react";
import { Eye, EyeOff, Gift, ShoppingBasket } from "lucide-react";
import { useGoogleLogin } from "@react-oauth/google";
import { apiFetch } from "@/lib/api";

export default function LoginPage() {
    const [mode, setMode] = useState<"login" | "register">("login");
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirm, setShowConfirm] = useState(false);
    const [message, setMessage] = useState("");

    const [loading, setLoading] = useState(false);

    const submit = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        const data = new FormData(event.currentTarget);

        if (mode === "register") {
            const password = String(data.get("password") ?? "");
            const confirmPassword = String(data.get("confirmPassword") ?? "");

            if (password.length < 6) {
                setMessage("Mật khẩu phải có ít nhất 6 ký tự.");
                return;
            }

            if (password !== confirmPassword) {
                setMessage("Mật khẩu xác nhận không khớp.");
                return;
            }

            setMessage("Chức năng đăng ký chưa kết nối API.");
            return;
        }

        const email = String(data.get("identifier") ?? "").trim();
        const password = String(data.get("password") ?? "");

        if (!email || !password) {
            setMessage("Vui lòng nhập email và mật khẩu.");
            return;
        }

        try {
            setLoading(true);
            setMessage("");

            // BƯỚC 1: Thử đăng nhập Admin / Nhân viên
            try {
                const systemResult = await apiFetch<{
                    status: boolean;
                    message: string;
                    token: string;
                    user: any;
                }>("login", {
                    method: "POST",
                    body: JSON.stringify({
                        email,
                        password,
                    }),
                });

                if (systemResult.status) {
                    localStorage.setItem("system_token", systemResult.token);
                    localStorage.setItem(
                        "system_user",
                        JSON.stringify(systemResult.user)
                    );

                    // Tạm thời chuyển vào trang quản lý.
                    // Phần phân biệt Admin/Nhân viên sẽ dựa trên role.
                    window.location.href = "/";
                    return;
                }
            } catch (error: any) {
                // Chỉ thử Client khi SystemUser trả về 401.
                if (error?.status !== 401) {
                    throw error;
                }
            }

            // BƯỚC 2: Thử đăng nhập khách hàng
            const clientResult = await apiFetch<{
                status: boolean;
                message: string;
                token: string;
                user: any;
            }>("client/login", {
                method: "POST",
                body: JSON.stringify({
                    email,
                    password,
                }),
            });

            if (clientResult.status) {
                localStorage.setItem("token", clientResult.token);
                localStorage.setItem( "user", JSON.stringify(clientResult.user) );
                window.location.href = "/";
            } else {
                setMessage(clientResult.message);
            }

        } catch (error) {
            setMessage(
                error instanceof Error
                    ? error.message
                    : "Tài khoản hoặc mật khẩu không chính xác."
            );
        } finally {
            setLoading(false);
        }
    };

    const changeMode = (nextMode: "login" | "register") => {
        setMode(nextMode);
        setMessage("");
    };
    const googleLogin = useGoogleLogin({
        onSuccess: async (tokenResponse) => {
            try {
                const googleResponse = await fetch(
                    "https://www.googleapis.com/oauth2/v3/userinfo",
                    {
                        headers: {
                            Authorization: `Bearer ${tokenResponse.access_token}`,
                        },
                    }
                );

                const googleUser = await googleResponse.json();

                const result = await apiFetch<{
                    status: boolean;
                    message: string;
                    token: string;
                    user: any;
                }>("login/google", {
                    method: "POST",
                    body: JSON.stringify({
                        name: googleUser.name,
                        email: googleUser.email,
                        photo: googleUser.picture,
                    }),
                });

                if (result.status) {
                    localStorage.setItem("token", result.token);
                    window.location.href = "/";
                }
            } catch (error) {
                setMessage(
                    error instanceof Error
                        ? error.message
                        : "Đăng nhập Google thất bại."
                );
            }
        },
        onError: () => {
            setMessage("Đăng nhập Google thất bại.");
        },
    });

    return (
        <main className="min-h-screen bg-white text-zinc-900">
            <header className="border-b border-zinc-100 bg-white/95">
                <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:h-20 sm:px-6 lg:px-8">
                    <a href="/" className="flex items-center gap-2.5">
                        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#c85a32] text-white sm:h-10 sm:w-10 sm:rounded-2xl">
                            <ShoppingBasket className="h-5 w-5" />
                        </span>
                        <span>
                            <strong className="block text-sm leading-none sm:text-lg">Tạp Hóa Cô Ba</strong>
                            <small className="mt-1 hidden text-[11px] text-zinc-500 sm:block">Tạp hóa &amp; Giỏ bánh kẹo</small>
                        </span>
                    </a>
                    <a href="/" className="text-sm font-medium text-zinc-600 transition hover:text-[#c85a32]">
                        ← Về cửa hàng
                    </a>
                </div>
            </header>

            <div className="mx-auto grid min-h-[calc(100vh-80px)] max-w-7xl items-center gap-8 px-4 py-8 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:py-12">
                <section className="hidden overflow-hidden rounded-[32px] border border-[#f5d2bf] bg-[#fdf6f2] p-10 lg:col-span-7 lg:block xl:p-14">
                    <div className="max-w-xl">
                        <p className="text-xs font-bold uppercase tracking-widest text-[#c85a32]">
                            Giao nhanh trong 2 giờ · Đủ đầy mỗi ngày
                        </p>
                        <h2 className="mt-4 font-serif text-4xl font-bold leading-tight xl:text-5xl">
                            Yến sào &amp; giỏ quà tươm tất, chuẩn nhà làm.
                        </h2>
                        <p className="mt-5 max-w-lg text-sm leading-7 text-zinc-600">
                            Đầy đủ yến sào tinh chế, giỏ bánh kẹo và set quà biếu Tết sang trọng.
                            Gói quà chỉn chu, giao nhanh tận tay người thân.
                        </p>
                    </div>

                    <div className="mt-10 grid grid-cols-2 gap-4">
                        <div className="rounded-2xl bg-white p-5 shadow-sm">
                            <Gift className="h-6 w-6 text-[#c85a32]" />
                            <p className="mt-3 font-bold">Gói quà theo yêu cầu</p>
                            <p className="mt-1 text-sm text-zinc-500">Thiệp, ruy băng và bao bì chỉn chu.</p>
                        </div>
                        <div className="rounded-2xl bg-white p-5 shadow-sm">
                            <ShoppingBasket className="h-6 w-6 text-[#c85a32]" />
                            <p className="mt-3 font-bold">Tạp hóa đủ đầy</p>
                            <p className="mt-1 text-sm text-zinc-500">Sản phẩm quen thuộc, giao nhanh.</p>
                        </div>
                    </div>
                </section>

                <section className="lg:col-span-5">
                    <div className="mx-auto w-full max-w-md rounded-[28px] border border-zinc-100 bg-white p-5 shadow-[0_18px_60px_rgba(24,24,27,0.08)] sm:p-8">
                        <div className="mb-7 grid grid-cols-2 rounded-full bg-[#fdf6f2] p-1">
                            {(["login", "register"] as const).map((item) => (
                                <button
                                    key={item}
                                    type="button"
                                    onClick={() => changeMode(item)}
                                    className={`rounded-full py-2.5 text-sm font-medium transition ${mode === item
                                        ? "bg-white text-zinc-900 shadow-sm"
                                        : "text-zinc-500 hover:text-zinc-900"
                                        }`}
                                >
                                    {item === "login" ? "Đăng nhập" : "Đăng ký"}
                                </button>
                            ))}
                        </div>

                        <div className="mb-6">
                            <h1 className="font-serif text-3xl font-bold">
                                {mode === "login" ? "Đăng nhập" : "Tạo tài khoản"}
                            </h1>
                            <p className="mt-2 text-sm leading-relaxed text-zinc-500">
                                {mode === "login"
                                    ? "Chào mừng bạn quay lại. Đăng nhập để theo dõi đơn hàng và ưu đãi."
                                    : "Đăng ký thành viên để nhận ưu đãi và đặt hàng nhanh hơn."}
                            </p>
                        </div>

                        <form onSubmit={submit} className="space-y-4">
                            {mode === "register" && (
                                <div>
                                    <label htmlFor="fullName" className="mb-1.5 block text-sm font-medium">Họ và tên</label>
                                    <input id="fullName" name="fullName" required placeholder="Nguyễn Văn A" className="w-full rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-3 text-sm outline-none transition focus:border-[#d96f43] focus:bg-white" />
                                </div>
                            )}

                            <div>
                                <label htmlFor="identifier" className="mb-1.5 block text-sm font-medium">Email hoặc số điện thoại</label>
                                <input id="identifier" name="identifier" required placeholder="name@example.com hoặc 09xx..." className="w-full rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-3 text-sm outline-none transition focus:border-[#d96f43] focus:bg-white" />
                            </div>

                            <div>
                                <div className="mb-1.5 flex items-center justify-between">
                                    <label htmlFor="password" className="text-sm font-medium">Mật khẩu</label>
                                    {mode === "login" && (
                                        <button type="button" onClick={() => setMessage("Chức năng khôi phục mật khẩu sẽ được kết nối API sau.")} className="text-xs font-medium text-[#c85a32]">
                                            Quên mật khẩu?
                                        </button>
                                    )}
                                </div>
                                <div className="relative">
                                    <input id="password" name="password" required minLength={mode === "register" ? 6 : undefined} type={showPassword ? "text" : "password"} placeholder="••••••••" className="w-full rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-3 pr-12 text-sm outline-none transition focus:border-[#d96f43] focus:bg-white" />
                                    <button type="button" onClick={() => setShowPassword((value) => !value)} className="absolute right-4 top-1/2 -translate-y-1/2 text-zinc-400" aria-label={showPassword ? "Ẩn mật khẩu" : "Hiện mật khẩu"}>
                                        {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                                    </button>
                                </div>
                            </div>

                            {mode === "register" && (
                                <div>
                                    <label htmlFor="confirmPassword" className="mb-1.5 block text-sm font-medium">Xác nhận mật khẩu</label>
                                    <div className="relative">
                                        <input id="confirmPassword" name="confirmPassword" required type={showConfirm ? "text" : "password"} placeholder="Nhập lại mật khẩu" className="w-full rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-3 pr-12 text-sm outline-none transition focus:border-[#d96f43] focus:bg-white" />
                                        <button type="button" onClick={() => setShowConfirm((value) => !value)} className="absolute right-4 top-1/2 -translate-y-1/2 text-zinc-400" aria-label={showConfirm ? "Ẩn mật khẩu xác nhận" : "Hiện mật khẩu xác nhận"}>
                                            {showConfirm ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                                        </button>
                                    </div>
                                </div>
                            )}

                            {mode === "login" ? (
                                <label className="flex items-center gap-2 text-xs text-zinc-500">
                                    <input type="checkbox" name="remember" className="h-4 w-4 accent-[#c85a32]" />
                                    Ghi nhớ đăng nhập
                                </label>
                            ) : (
                                <label className="flex items-start gap-2 text-xs leading-relaxed text-zinc-500">
                                    <input type="checkbox" required className="mt-0.5 h-4 w-4 accent-[#c85a32]" />
                                    <span>Tôi đồng ý với <a href="#" className="font-medium text-[#c85a32]">Điều khoản dịch vụ</a> và <a href="#" className="font-medium text-[#c85a32]">Chính sách bảo mật</a>.</span>
                                </label>
                            )}

                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full rounded-xl bg-zinc-900 py-3 text-sm font-semibold text-white transition hover:bg-[#c85a32] disabled:cursor-not-allowed disabled:opacity-60"
                            >
                                {loading
                                    ? "Đang đăng nhập..."
                                    : mode === "login"
                                        ? "Đăng nhập"
                                        : "Đăng ký tài khoản"}
                            </button>
                        </form>

                        <div className="my-6 flex items-center gap-3">
                            <span className="h-px flex-1 bg-zinc-200" />
                            <span className="text-xs text-zinc-400">Hoặc tiếp tục với</span>
                            <span className="h-px flex-1 bg-zinc-200" />
                        </div>

                        <button type="button"
                            onClick={() => googleLogin()}
                            className="flex w-full items-center justify-center gap-3 rounded-xl border border-zinc-200 bg-white py-3 text-sm font-medium text-zinc-700 transition hover:border-zinc-300 hover:bg-zinc-50"  >
                            <svg className="h-5 w-5" viewBox="0 0 24 24" aria-hidden="true">
                                <path fill="#4285F4" d="M21.6 12.23c0-.71-.06-1.4-.18-2.06H12v3.89h5.38a4.6 4.6 0 0 1-2 3.02v2.53h3.24c1.9-1.75 2.98-4.33 2.98-7.38Z" />
                                <path fill="#34A853" d="M12 22c2.71 0 4.98-.9 6.63-2.39l-3.24-2.53c-.9.6-2.05.96-3.39.96-2.61 0-4.82-1.76-5.61-4.13H3.04v2.61A10 10 0 0 0 12 22Z" />
                                <path fill="#FBBC05" d="M6.39 13.91A6.02 6.02 0 0 1 6.07 12c0-.66.11-1.31.32-1.91V7.48H3.04A10 10 0 0 0 2 12c0 1.63.39 3.17 1.04 4.52l3.35-2.61Z" />
                                <path fill="#EA4335" d="M12 5.96c1.47 0 2.79.51 3.83 1.5l2.88-2.88A9.65 9.65 0 0 0 12 2a10 10 0 0 0-8.96 5.48l3.35 2.61C7.18 7.72 9.39 5.96 12 5.96Z" />
                            </svg>
                            {mode === "login" ? "Đăng nhập với Google" : "Đăng ký với Google"}
                        </button>

                        <p className="mt-6 text-center text-sm text-zinc-500">
                            {mode === "login" ? "Chưa có tài khoản?" : "Đã có tài khoản?"}
                            <button
                                type="button"
                                onClick={() => changeMode(mode === "login" ? "register" : "login")}
                                className="ml-1 font-medium text-[#c85a32]"
                            >
                                {mode === "login" ? "Đăng ký ngay" : "Đăng nhập ngay"}
                            </button>
                        </p>

                        {message && (
                            <div className="mt-5 rounded-xl border border-[#f5d2bf] bg-[#fdf6f2] p-3 text-sm text-[#a84320]">
                                {message}
                            </div>
                        )}
                    </div>
                </section>
            </div>
        </main>
    );
}
