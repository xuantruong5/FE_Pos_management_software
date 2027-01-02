
import {
  AlertTriangle,
  BadgeCheck,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  FileText,
  Gavel,
  Info,
  LockKeyhole,
  Scale,
  ShoppingCart,
  Users,
} from "lucide-react";

const sections = [
  {
    id: "pham-vi",
    number: "01",
    title: "Cơ sở pháp lý và phạm vi áp dụng",
    icon: Scale,
    paragraphs: [
      "Chính sách này được xây dựng trên cơ sở Luật Thương mại điện tử, Luật Thương mại, pháp luật về bảo vệ quyền lợi người tiêu dùng, quảng cáo, chất lượng sản phẩm, hàng hóa, dữ liệu, an ninh mạng và các quy định khác có liên quan.",
      "Nội dung áp dụng cho hoạt động mua bán, đặt hàng, thanh toán, giao hàng, phản ánh, khiếu nại và các hoạt động thương mại điện tử được thực hiện trên website của Yến Sào Kiều Oanh.",
      "Trong trường hợp có thay đổi của pháp luật hoặc văn bản hướng dẫn mới, quy định mới có hiệu lực sẽ được áp dụng; nội dung chính sách sẽ được cập nhật để phù hợp.",
    ],
  },
  {
    id: "nguyen-tac",
    number: "02",
    title: "Nguyên tắc hoạt động",
    icon: BadgeCheck,
    paragraphs: [
      "Các bên tham gia giao dịch có quyền tự do thỏa thuận trong khuôn khổ pháp luật, không vi phạm điều cấm, không trái đạo đức xã hội và phải thực hiện đúng quyền, nghĩa vụ đã cam kết.",
      "Website vận hành trên nguyên tắc minh bạch, trung thực, an toàn, không phân biệt đối xử, bảo đảm cân bằng quyền lợi giữa khách hàng, người bán và các bên liên quan.",
      "Thông tin về giá, hàng hóa, dịch vụ, khuyến mại, thanh toán, giao hàng, đổi trả và hoàn tiền phải được công khai rõ ràng, dễ hiểu và không gây nhầm lẫn.",
    ],
  },
  {
    id: "hanh-vi-cam",
    number: "03",
    title: "Hành vi bị cấm",
    icon: AlertTriangle,
    paragraphs: [
      "Nghiêm cấm lừa đảo, lừa dối, giả mạo thông tin, thao túng giao dịch hoặc sử dụng website để chiếm đoạt tài sản.",
      "Nghiêm cấm kinh doanh hoặc tạo điều kiện kinh doanh hàng cấm, hàng giả, hàng xâm phạm quyền sở hữu trí tuệ, hàng nhập lậu, hàng không rõ nguồn gốc hoặc xuất xứ, hàng quá hạn sử dụng và hàng hóa vi phạm quy định về chất lượng.",
      "Nghiêm cấm đăng tải thông tin gian dối về công dụng, xuất xứ, chất lượng, giá cả, khuyến mại, bảo hành hoặc các nội dung khác liên quan đến hàng hóa và dịch vụ.",
    ],
  },
  {
    id: "thong-tin-dat-hang",
    number: "04",
    title: "Công khai thông tin và quy trình đặt hàng",
    icon: ShoppingCart,
    paragraphs: [
      "Website phải hiển thị rõ chủ quản, chính sách bảo mật, quyền và nghĩa vụ của các bên, phương thức tiếp nhận và giải quyết phản ánh, yêu cầu hoặc khiếu nại.",
      "Trước khi đặt hàng, khách hàng có thể rà soát và sửa đổi hàng hóa, số lượng, chủng loại, phương thức giao hàng, thời hạn giao hàng, khuyến mại, tổng số tiền phải thanh toán và phương thức thanh toán.",
      "Tổng số tiền phải thể hiện rõ trị giá hàng hóa, thuế, chi phí vận chuyển và các chi phí khác nếu có. Khách hàng phải thể hiện sự đồng ý với nội dung giao dịch trước khi hoàn tất đặt hàng.",
      "Sau khi đặt hàng, nội dung thỏa thuận giao kết hợp đồng phải được lưu trữ và có khả năng truy cập từ tài khoản hoặc thông tin xác nhận đơn hàng của khách hàng.",
    ],
  },
  {
    id: "trach-nhiem",
    number: "05",
    title: "Trách nhiệm của website và người bán",
    icon: Users,
    paragraphs: [
      "Website có trách nhiệm công bố đầy đủ, chính xác và rõ ràng các điều kiện giao dịch, kiểm tra, rà soát, gỡ bỏ hoặc xử lý kịp thời khi phát hiện hoặc nhận được phản ánh về hành vi vi phạm.",
      "Thông tin về sản phẩm, chất lượng, nhãn hàng hóa, nguồn gốc, xuất xứ, ngày sản xuất, hạn sử dụng và các thông tin bắt buộc phải được công khai đúng quy định.",
      "Người bán phải cung cấp thông tin xác thực, giấy tờ chứng minh điều kiện kinh doanh nếu ngành nghề yêu cầu, thông tin chất lượng và hồ sơ liên quan khi cơ quan nhà nước có thẩm quyền yêu cầu.",
      "Khi phát hiện hàng hóa có khuyết tật hoặc cung cấp không đúng nội dung đã công bố, website và người bán phải phối hợp thu hồi, xử lý, thông báo cho khách hàng và bồi thường thiệt hại theo quy định.",
    ],
  },
  {
    id: "quyen-loi",
    number: "06",
    title: "Bảo vệ quyền lợi khách hàng và xử lý khiếu nại",
    icon: ClipboardCheck,
    paragraphs: [
      "Khách hàng có quyền tiếp cận thông tin giao dịch, phản ánh, yêu cầu hoặc khiếu nại và theo dõi tiến trình xử lý từ tài khoản hoặc kênh chăm sóc khách hàng.",
      "Khiếu nại phải được tiếp nhận kịp thời, xử lý trên cơ sở chứng cứ, dữ liệu giao dịch điện tử và quy định pháp luật; không phân biệt đối xử và không chỉ dựa trên cơ chế tự động.",
      "Website phải thông báo ngay việc tiếp nhận khiếu nại, quy trình xử lý và kết quả. Trường hợp cần thiết, quyết định phải có sự giám sát của con người.",
      "Tranh chấp có thể được giải quyết bằng thương lượng, hòa giải, trọng tài thương mại, tòa án hoặc phương thức giải quyết tranh chấp khác theo pháp luật.",
    ],
  },
  {
    id: "livestream",
    number: "07",
    title: "Livestream và tiếp thị liên kết khi áp dụng",
    icon: LockKeyhole,
    paragraphs: [
      "Nếu website sử dụng livestream bán hàng, quy chế hoạt động phải công khai; người livestream phải được xác thực danh tính; nội dung quảng cáo phải đúng sự thật và phù hợp với văn bản xác nhận nếu pháp luật yêu cầu.",
      "Không được sử dụng ngôn ngữ, hình ảnh, trang phục hoặc hành vi trái đạo đức xã hội, thuần phong mỹ tục; không được cung cấp thông tin gian dối hoặc gây nhầm lẫn.",
      "Nếu website sử dụng dịch vụ tiếp thị liên kết, tổ chức cung cấp và người tiếp thị phải xác thực danh tính, từ chối liên kết với hàng hóa, dịch vụ vi phạm pháp luật hoặc nền tảng bị cơ quan nhà nước công khai vi phạm.",
      "Các quy định này chỉ áp dụng khi website thực hiện livestream bán hàng hoặc tiếp thị liên kết.",
    ],
  },
  {
    id: "xu-ly-vi-pham",
    number: "08",
    title: "Xử lý vi phạm",
    icon: Gavel,
    paragraphs: [
      "Hành vi vi phạm có thể bị xử phạt vi phạm hành chính, chặn truy cập, tạm ngừng chức năng giao dịch, gỡ bỏ nội dung, tạm ngừng hoặc chấm dứt tài khoản.",
      "Cơ quan có thẩm quyền có thể yêu cầu khôi phục quyền lợi của các bên, buộc thực hiện biện pháp khắc phục hậu quả và bồi thường thiệt hại theo quy định.",
      "Nếu hành vi có dấu hiệu tội phạm, vụ việc sẽ được xem xét xử lý hình sự theo pháp luật. Website cũng có trách nhiệm phối hợp cơ quan nhà nước trong điều tra, kiểm tra và xử lý.",
    ],
  },
  {
    id: "hieu-luc",
    number: "09",
    title: "Hiệu lực và cập nhật chính sách",
    icon: FileText,
    paragraphs: [
      "Luật Thương mại điện tử được Quốc hội thông qua ngày 10/12/2025 và có hiệu lực từ ngày 01/07/2026.",
      "Website thương mại điện tử được xác nhận thông báo hoặc đăng ký trước ngày luật có hiệu lực được tiếp tục hoạt động theo nội dung đã xác nhận đến hết ngày 30/06/2027.",
      "Chính sách hoạt động này có hiệu lực kể từ ngày công bố trên website. Yến Sào Kiều Oanh có thể cập nhật nội dung khi pháp luật, quy trình vận hành hoặc điều kiện giao dịch thay đổi.",
    ],
  },
];

export default function OperatingPolicy() {
  return (
    <article className="mx-auto w-full min-w-0 max-w-6xl overflow-hidden rounded-xl border border-[#ead8cf] bg-white shadow-[0_12px_45px_-30px_rgba(120,53,15,0.45)] sm:rounded-2xl">

      {/* HEADER */}
      <header className="relative isolate overflow-hidden bg-gradient-to-br from-[#b94d27] via-[#c85a32] to-[#e17a50] px-4 py-7 text-white sm:px-6 sm:py-9 md:px-8 md:py-11 lg:px-10 lg:py-12">
        <div className="pointer-events-none absolute -right-16 -top-20 -z-10 h-48 w-48 rounded-full border border-white/15 sm:h-56 sm:w-56" />

        <div className="pointer-events-none absolute -bottom-24 right-4 -z-10 h-44 w-44 rounded-full bg-white/10 sm:right-24 sm:h-56 sm:w-56" />

        <div className="relative mx-auto max-w-4xl">
          <div className="mb-3 flex flex-wrap items-center gap-2 text-[10px] font-bold uppercase tracking-[0.15em] text-orange-100 sm:mb-4 sm:text-xs sm:tracking-[0.18em]">
            <BookOpen className="h-4 w-4 shrink-0" />
            Điều lệ thương mại điện tử
          </div>

          <h1 className="text-2xl font-bold leading-tight tracking-tight sm:text-3xl md:text-4xl lg:text-[42px]">
            Chính sách hoạt động
          </h1>

          <p className="mt-3 max-w-2xl text-xs leading-6 text-orange-50/90 sm:mt-4 sm:text-sm sm:leading-7 md:text-base">
            Quy tắc minh bạch về giao dịch, quyền và nghĩa vụ của các bên,
            bảo vệ quyền lợi khách hàng và xử lý vi phạm trên website
            Yến Sào Kiều Oanh.
          </p>
        </div>
      </header>

      {/* CONTENT */}
      <div className="px-3 py-5 sm:px-5 sm:py-7 md:px-7 md:py-8 lg:px-9 lg:py-10">

        {/* NOTICE */}
        {/* <div className="mb-6 flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 p-3.5 text-xs leading-6 text-amber-900 sm:mb-8 sm:p-4 sm:text-sm">
          <Info className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" />

          <p className="min-w-0">
            Đây là bản tóm lược các điều lệ cốt lõi của Luật Thương mại điện tử,
            được diễn giải để khách hàng dễ hiểu. Nội dung này không thay thế
            văn bản pháp luật chính thức hoặc tư vấn pháp lý chuyên sâu.
          </p>
        </div> */}

        {/* TABLE OF CONTENTS */}
        <div className="mb-7 rounded-xl border border-[#f1ddd4] bg-[#fdf8f5] p-3.5 sm:mb-9 sm:rounded-2xl sm:p-5 md:p-6">

          <div className="flex items-center gap-2">
            <BookOpen className="h-4 w-4 shrink-0 text-[#b94d27]" />

            <h2 className="text-xs font-bold uppercase tracking-[0.12em] text-[#b94d27] sm:text-sm sm:tracking-[0.14em]">
              Nội dung chính
            </h2>
          </div>

          <div className="mt-3 grid grid-cols-1 gap-1.5 sm:mt-4 sm:grid-cols-2 sm:gap-2 xl:grid-cols-3">
            {sections.map((section) => (
              <a
                key={section.id}
                href={`#${section.id}`}
                className="group flex min-w-0 items-center gap-2.5 rounded-lg px-2.5 py-3 text-xs text-zinc-600 transition-colors duration-200 hover:bg-white hover:text-[#c85a32] sm:gap-3 sm:px-3 sm:text-sm"
              >
                <span className="shrink-0 text-[11px] font-bold text-[#c85a32] sm:text-xs">
                  {section.number}
                </span>

                <span className="min-w-0 flex-1 leading-5">
                  {section.title}
                </span>

                <span className="shrink-0 text-zinc-300 transition-transform duration-200 group-hover:translate-x-1 group-hover:text-[#c85a32]">
                  →
                </span>
              </a>
            ))}
          </div>
        </div>

        {/* POLICY SECTIONS */}
        <div className="space-y-3.5 sm:space-y-4 md:space-y-5">
          {sections.map((section) => {
            const Icon = section.icon;

            return (
              <section
                key={section.id}
                id={section.id}
                className="scroll-mt-24 min-w-0 rounded-xl border border-zinc-200 bg-white p-3.5 transition-all duration-200 hover:border-[#e5bba8] hover:shadow-[0_8px_30px_-24px_rgba(120,53,15,0.55)] sm:scroll-mt-28 sm:rounded-2xl sm:p-5 md:p-6 lg:p-7"
              >
                {/* SECTION TITLE */}
                <div className="flex min-w-0 items-start gap-3 sm:gap-4">

                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#fdf1ec] text-[#c85a32] sm:h-11 sm:w-11 sm:rounded-xl">
                    <Icon className="h-4 w-4 sm:h-5 sm:w-5" />
                  </span>

                  <div className="min-w-0 flex-1">
                    <p className="text-[10px] font-bold tracking-[0.14em] text-[#c85a32] sm:text-xs sm:tracking-[0.16em]">
                      {section.number}
                    </p>

                    <h2 className="mt-1 break-words text-base font-bold leading-snug text-zinc-900 sm:text-lg md:text-xl">
                      {section.title}
                    </h2>
                  </div>
                </div>

                {/* SECTION PARAGRAPHS */}
                <div className="mt-4 space-y-3 border-t border-zinc-100 pt-4 sm:mt-5 sm:space-y-3.5 sm:pt-5">
                  {section.paragraphs.map((paragraph, index) => (
                    <p
                      key={index}
                      className="flex min-w-0 items-start gap-2 text-xs leading-6 text-zinc-600 sm:gap-2.5 sm:text-sm sm:leading-7"
                    >
                      <CheckCircle2 className="mt-1 h-3.5 w-3.5 shrink-0 text-[#c85a32] sm:h-4 sm:w-4" />

                      <span className="min-w-0 flex-1 break-words">
                        {paragraph}
                      </span>
                    </p>
                  ))}
                </div>
              </section>
            );
          })}
        </div>

        {/* IMPORTANT NOTICE */}
        <div className="mt-6 rounded-xl border border-[#f1ddd4] bg-[#fff8f3] px-4 py-5 text-[#573526] shadow-sm sm:mt-8 sm:rounded-2xl sm:px-5 sm:py-6 md:px-6">
          <div className="flex items-start gap-3">
            <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-[#c85a32]" />

            <div className="min-w-0 flex-1">
              <h2 className="text-sm font-bold text-[#a84724] sm:text-base">
                Lưu ý quan trọng
              </h2>

              <p className="mt-2 text-xs leading-6 text-[#795b4d] sm:text-sm sm:leading-7">
                Khi xảy ra tranh chấp, nội dung văn bản pháp luật chính thức,
                văn bản hướng dẫn của cơ quan nhà nước có thẩm quyền và điều kiện
                giao dịch đã công bố trên website sẽ được áp dụng để xác định quyền,
                nghĩa vụ và trách nhiệm của các bên.
              </p>
            </div>
          </div>
        </div>

      </div>
    </article>
  );
}
