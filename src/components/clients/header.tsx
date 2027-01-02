
"use client";

import { Search, ShoppingBasket, ShoppingBag, MessageCircle, LogIn, CircleUserRound, ChevronDown } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
type AccountType = "client" | "system_user" | null;
type HeaderProps = {
  search: string;
  setSearch: (value: string) => void;
  itemCount: number;
  setCartOpen: (value: boolean) => void;
  setCartStep: (value: "cart") => void;
  accountType: AccountType;
};

export default function Header({ search, setSearch, itemCount, setCartOpen, setCartStep, accountType, }: HeaderProps) {
  const router = useRouter();
  const [productMenuOpen, setProductMenuOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-zinc-100 bg-white/95 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-3 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-2 sm:h-20 sm:gap-4">
          {/* LOGO */}
          <a href="#home" className="flex min-w-0 shrink-0 items-center gap-2 sm:gap-2.5">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#c85a32] text-white sm:h-10 sm:w-10 sm:rounded-2xl">
              <ShoppingBasket className="h-5 w-5" />
            </span>

            <span className="min-w-0">
              <strong className="block whitespace-nowrap text-sm leading-none sm:text-lg">
                YẾN SÀO KIỀU OANH
              </strong>

              <small className="mt-1 hidden text-[11px] text-zinc-500 sm:block">
                Set Quà & Yến Chưng
              </small>
            </span>
          </a>

          {/* NAVIGATION */}
          <nav className="hidden items-center gap-5 text-sm font-medium text-zinc-600 lg:flex xl:gap-8">
            <a href="/" className="transition hover:text-[#c85a32]">
              Trang chủ
            </a>

            {/* MENU SẢN PHẨM */}
            <div className="group relative" onMouseLeave={() => setProductMenuOpen(false)}>
              <button onClick={() => setProductMenuOpen(!productMenuOpen)} className="flex items-center gap-1 py-2 transition hover:text-[#c85a32]" >
                Sản phẩm
                <ChevronDown
                  className={`h-4 w-4 transition-transform ${productMenuOpen ? "rotate-180" : ""
                    }`}
                />
              </button>

              {/* DANH MỤC CON */}
              <div className={`absolute left-0 top-full z-50 min-w-[170px] border border-zinc-200 bg-white shadow-lg ${productMenuOpen ? "block" : "hidden"} md:group-hover:block`}>
                <a href="/products/tinhche" onClick={() => setProductMenuOpen(false)} className="block border-b border-zinc-100 px-4 py-2 text-sm text-zinc-600 transition hover:bg-orange-50 hover:text-[#c85a32]">
                  Yến Tinh Chế
                </a>

                <a href="/products/yentho" onClick={() => setProductMenuOpen(false)} className="block border-b border-zinc-100 px-4 py-2 text-sm text-zinc-600 transition hover:bg-orange-50 hover:text-[#c85a32]">
                  Yến Thô
                </a>

                <a href="/products/chanyen" onClick={() => setProductMenuOpen(false)} className="block border-b border-zinc-100 px-4 py-2 text-sm text-zinc-600 transition hover:bg-orange-50 hover:text-[#c85a32]" >
                  Chân Tổ Yến
                </a>

                <a href="/products/yentuoi" onClick={() => setProductMenuOpen(false)} className="block px-4 py-2 text-sm text-zinc-600 transition hover:bg-orange-50 hover:text-[#c85a32]" >
                  Yến Tươi
                </a>
              </div>
            </div>

            <a href="#section-offers" className="transition hover:text-[#c85a32]">
              Giới Thiệu
            </a>
          </nav>

          {/* SEARCH + CART + ACCOUNT */}
          <div className="flex min-w-0 flex-1 items-center justify-end gap-2 sm:gap-3 lg:flex-initial">
            {/* SEARCH DESKTOP */}
            <label className="relative hidden w-full max-w-[270px] sm:block">
              <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
              <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Tìm sản phẩm..." className="w-full rounded-full border border-zinc-200 bg-zinc-50 py-2.5 pl-10 pr-4 text-sm outline-none transition focus:border-[#d96f43] focus:bg-white" />
            </label>

            {/* CART */}
            <button type="button" onClick={() => { setCartOpen(true); setCartStep("cart"); }}
              className="relative flex shrink-0 items-center gap-2 rounded-full bg-zinc-900 px-3 py-2.5 text-sm font-medium text-white transition hover:bg-[#c85a32] sm:px-4"  >
              <ShoppingBag className="h-4 w-4" />
              <span className="hidden sm:inline">Giỏ hàng</span>
              <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-white px-1 text-xs font-bold text-zinc-900">
                {itemCount}
              </span>
            </button>
            {/* CLIENT CHAT */}
            {/* {accountType === "client" && (
              <button type="button" onClick={() => router.push("/chat/client")} className="flex items-center gap-2 rounded-full bg-emerald-600 px-3 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-700">
                <MessageCircle className="h-4 w-4" />
                <span className="hidden xl:inline">Nhắn tin tư vấn</span>
              </button>
            )} */}

            {/* ADMIN CHAT */}
            {/* {accountType === "system_user" && (
              <button type="button" onClick={() => router.push("/chat/admin")} className="flex items-center gap-2 rounded-full bg-emerald-600 px-3 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-700" >
                <MessageCircle className="h-4 w-4" />
                <span className="hidden xl:inline">Tin nhắn khách hàng</span>
              </button>
            {/* ACCOUNT */}
            {accountType === null ? (
              <button type="button" onClick={() => router.push("/auth/Client/login")} className="flex shrink-0 items-center gap-2 rounded-full border border-[#c85a32] bg-[#c85a32] px-3 py-2.5 text-xs font-semibold text-white shadow-sm transition hover:bg-[#a84724] sm:px-5 sm:text-sm">
                <LogIn className="h-4 w-4" />
                Đăng nhập
              </button>
            ) : (
              <div title="Tài khoản" aria-label="Tài khoản đã đăng nhập" className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-zinc-800 sm:h-10 sm:w-10" >
                <CircleUserRound size={27} strokeWidth={2.5} />
              </div>
            )}
          </div>
        </div>


        {/* MOBILE MENU */}
        <nav className="flex items-center justify-center gap-6 border-t border-zinc-100 py-3 text-xs font-semibold text-zinc-600 lg:hidden">
          <a href="/" className="shrink-0 transition hover:text-[#c85a32]">
            Trang chủ
          </a>

          {/* SẢN PHẨM DROPDOWN */}
          <div className="relative">
            <button type="button" onClick={() => setProductMenuOpen(!productMenuOpen)}
              className={`flex shrink-0 items-center gap-1 transition ${productMenuOpen ? "text-[#c85a32]" : "text-zinc-600"}`} >
              Sản phẩm
              <ChevronDown className={`h-3.5 w-3.5 transition-transform ${productMenuOpen ? "rotate-180" : ""}`} />
            </button>

            {/* DANH MỤC CON */}
            {productMenuOpen && (
              <div className="absolute left-1/2 top-full z-50 mt-2 w-44 -translate-x-1/2 border border-zinc-200 bg-white shadow-lg">
                <a href="/products/tinhche" onClick={() => setProductMenuOpen(false)} className="block border-b border-zinc-100 px-4 py-3 text-sm font-normal text-zinc-600 hover:bg-orange-50 hover:text-[#c85a32]"  >
                  Yến Tinh Chế
                </a>

                <a href="/products/yentho" onClick={() => setProductMenuOpen(false)} className="block border-b border-zinc-100 px-4 py-3 text-sm font-normal text-zinc-600 hover:bg-orange-50 hover:text-[#c85a32]" >
                  Yến Thô
                </a>

                <a href="/products/chanyen" onClick={() => setProductMenuOpen(false)} className="block border-b border-zinc-100 px-4 py-3 text-sm font-normal text-zinc-600 hover:bg-orange-50 hover:text-[#c85a32]" >
                  Chân Tổ Yến
                </a>

                <a href="/products/yentuoi" onClick={() => setProductMenuOpen(false)} className="block px-4 py-3 text-sm font-normal text-zinc-600 hover:bg-orange-50 hover:text-[#c85a32]" >
                  Yến Tươi
                </a>
              </div>
            )}
          </div>
          <a href="#section-offers" className="shrink-0 transition hover:text-[#c85a32]" >
            Giới Thiệu
          </a>
        </nav>

        {/* MOBILE SEARCH */}
        {/* <label className="relative block pb-3 sm:hidden">
          <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />

          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Tìm gạo, sữa, giỏ bánh..." className="w-full rounded-full border border-zinc-200 bg-zinc-50 py-2.5 pl-10 pr-4 text-sm outline-none focus:border-[#d96f43] focus:bg-white" />
        </label> */}
      </div>
    </header>
  );
}
