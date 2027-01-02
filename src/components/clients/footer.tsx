
import { MapPin, Phone, Mail, ShieldCheck, Globe } from "lucide-react";

export default function Footer() {
  return (
    <footer className="mt-12 border-t border-zinc-200 bg-white">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 py-8 min-[480px]:grid-cols-2 sm:gap-10 sm:px-6 sm:py-10 lg:grid-cols-4 lg:px-8">
        {/* GIỚI THIỆU */}
        <div className="min-w-0">
          <h3 className="mb-4 text-base font-semibold text-zinc-800 sm:mb-5 sm:text-lg">
            Giới thiệu
          </h3>
          <p className="text-sm leading-6 text-zinc-600">
            YẾN SÀO KIỀU OANH - Chuyên cung cấp các sản phẩm
            yến sào cao cấp, set quà yến và các sản phẩm
            chất lượng. Mang đến những món quà sức khỏe,
            trao gửi yêu thương đến gia đình và người thân.
          </p>
          <div className="mt-5 flex items-center gap-2 text-[#c85a32]">
            <ShieldCheck className="h-9 w-9 shrink-0" />
            <div>
              <p className="text-sm font-bold">
                CAM KẾT CHẤT LƯỢNG
              </p>
              <p className="text-xs text-zinc-500">
                AN TOÀN - NGUYÊN CHẤT - UY TÍN - CHẤT LƯỢNG - TẬN TÂM
              </p>
            </div>
          </div>
        </div>

        {/* LIÊN KẾT */}
        <div className="min-w-0">
          <h3 className="mb-4 text-base font-semibold text-zinc-800 sm:mb-5 sm:text-lg">
            Liên kết
          </h3>

          <ul className="space-y-3 text-sm text-zinc-600">
            <li>
              <a href="#home" className="transition hover:text-[#c85a32]">
                Trang chủ
              </a>
            </li>
            <li>
              <a href="#section-bird-nest" className="transition hover:text-[#c85a32]">
                Set quà yến
              </a>
            </li>
            <li>
              <a href="#section-gifts" className="transition hover:text-[#c85a32]">
                Giỏ bánh kẹo & Quà biếu
              </a>
            </li>
            <li>
              <a href="#section-groceries" className="transition hover:text-[#c85a32]">
                Sản phẩm tạp hóa
              </a>
            </li>
            <li>
              <a href="#section-offers" className="transition hover:text-[#c85a32]">
                Chương trình khuyến mãi
              </a>
            </li>
          </ul>
        </div>

        {/* THÔNG TIN LIÊN HỆ */}
        <div className="min-w-0">
          <h3 className="mb-4 text-base font-semibold text-zinc-800 sm:mb-5 sm:text-lg">
            Thông tin liên hệ
          </h3>

          <div className="space-y-3 text-sm leading-6 text-zinc-600">
            <p className="font-medium text-zinc-700">
              YẾN SÀO KIỀU OANH
            </p>

            <div className="flex items-start gap-2">
              <MapPin className="mt-1 h-4 w-4 shrink-0 text-[#c85a32]" />
              <span className="min-w-0">
                Thôn 14, Xã Eale, Tỉnh Dak Lak, Việt Nam
              </span>
            </div>

            <div className="flex items-center gap-2">
              <Phone className="h-4 w-4 shrink-0 text-[#c85a32]" />
              <a href="tel:0813559551" className="hover:text-[#c85a32]">
                0813559551
              </a>
            </div>

            <div className="flex items-start gap-2">
              <Mail className="mt-1 h-4 w-4 shrink-0 text-[#c85a32]" />
              <a
                href="mailto:xuantruong081205@gmail.com"
                className="min-w-0 break-all hover:text-[#c85a32]"
              >
                xuantruong081205@gmail.com
              </a>
            </div>
          </div>
        </div>

        {/* FANPAGE */}
        <div className="min-w-0">
          <h3 className="mb-4 text-base font-semibold text-zinc-800 sm:mb-5 sm:text-lg">
            Fanpage
          </h3>

          <a href="#" target="_blank"  rel="noopener noreferrer" className="inline-flex max-w-full items-center gap-3 rounded-xl border border-zinc-100 p-3 transition hover:border-[#c85a32] hover:bg-orange-50">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#1877f2] text-white">
              <Globe className="h-6 w-6" />
            </span>
            <span className="min-w-0">
              <span className="block text-sm font-semibold text-zinc-800">
                YẾN SÀO KIỀU OANH
              </span>
              <span className="text-xs text-zinc-500">
                Theo dõi chúng tôi
              </span>
            </span>
          </a>
          <p className="mt-4 text-sm leading-6 text-zinc-500">
            Kết nối với chúng tôi để cập nhật sản phẩm mới,
            chương trình ưu đãi và những món quà hấp dẫn.
          </p>
        </div>
      </div>

      {/* COPYRIGHT */}
      <div className="border-t border-zinc-200">
        <div className="mx-auto max-w-7xl px-4 py-5 text-center text-xs leading-5 text-zinc-500 sm:px-6 sm:text-sm lg:px-8">
          Copyright © {new Date().getFullYear()} YẾN SÀO KIỀU OANH
          All rights reserved.
        </div>
      </div>
    </footer>
  );
}
