import {
    AlertCircle,
    BadgeCheck,
    Database,
    Eye,
    FileKey2,
    Info,
    LockKeyhole,
    Mail,
    MapPin,
    Phone,
    ShieldCheck,
    UserRound,
} from "lucide-react";

const sections = [
    {
        id: "pham-vi",
        number: "01",
        title: "Phạm vi áp dụng",
        icon: Info,
        paragraphs: [
            "Chính sách này giải thích cách Yến Sào Kiều Oanh thu thập, sử dụng, lưu trữ và bảo vệ thông tin khi quý khách truy cập website, đăng nhập, trò chuyện hoặc mua hàng.",
            "Chính sách áp dụng cho các chức năng hiện có trên website. Khi website bổ sung tính năng mới có thu thập thông tin khác, chúng tôi sẽ cập nhật chính sách để quý khách dễ dàng theo dõi.",
        ],
    },
    {
        id: "du-lieu",
        number: "02",
        title: "Thông tin chúng tôi thu thập",
        icon: Database,
        paragraphs: [
            "Khi đăng nhập bằng email hoặc số điện thoại, website nhận email hoặc số điện thoại, mật khẩu và thông tin tài khoản cần thiết để xác nhận đúng chủ tài khoản.",
            "Khi đăng nhập bằng Google, website nhận tên, địa chỉ email và ảnh đại diện từ Google để tạo hoặc xác định tài khoản. Google có thể xử lý thông tin theo chính sách riêng của Google.",
            "Sau khi đăng nhập thành công, website lưu trạng thái đăng nhập trên trình duyệt để quý khách không phải đăng nhập lại mỗi lần truy cập. Một số thông tin tài khoản cơ bản có thể được lưu cùng trạng thái này.",
            "Khi quý khách cung cấp họ tên, số điện thoại, địa chỉ giao hàng, phương thức thanh toán hoặc nội dung đơn hàng, website sử dụng những thông tin này để xử lý mua hàng và giao hàng.",
            "Nội dung trò chuyện, phản hồi hoặc yêu cầu hỗ trợ có thể được lưu để liên hệ, tư vấn và giải quyết yêu cầu của quý khách.",
        ],
    },
    {
        id: "muc-dich",
        number: "03",
        title: "Mục đích sử dụng thông tin",
        icon: BadgeCheck,
        paragraphs: [
            "Xác nhận đúng tài khoản, phân biệt khách hàng và tài khoản quản lý, duy trì trạng thái đăng nhập và bảo vệ quyền truy cập.",
            "Xử lý yêu cầu đăng nhập, tư vấn, hỗ trợ khách hàng, giao hàng, thanh toán và các hoạt động liên quan đến đơn hàng.",
            "Liên hệ xác nhận thông tin giao dịch, phản hồi khiếu nại, cung cấp thông tin về đơn hàng và hỗ trợ xử lý sự cố.",
            "Cải thiện chất lượng website, trải nghiệm mua sắm và tính năng trò chuyện; ngăn chặn hành vi giả mạo, truy cập trái phép hoặc lạm dụng website.",
            "Tuân thủ yêu cầu của pháp luật hoặc cơ quan nhà nước có thẩm quyền khi có căn cứ hợp lệ.",
        ],
    },
    {
        id: "chia-se",
        number: "04",
        title: "Chia sẻ và cung cấp thông tin",
        icon: UserRound,
        paragraphs: [
            "Yến Sào Kiều Oanh không bán thông tin cá nhân của quý khách.",
            "Thông tin chỉ được cung cấp cho đơn vị hoặc bên thứ ba khi cần thiết để thực hiện dịch vụ, ví dụ: dịch vụ xác nhận tài khoản, thanh toán, vận chuyển hoặc hỗ trợ trò chuyện.",
            "Các bên nhận dữ liệu phải sử dụng thông tin trong phạm vi cần thiết, bảo vệ dữ liệu và tuân thủ quy định pháp luật hoặc thỏa thuận bảo mật.",
            "Thông tin có thể được cung cấp cho cơ quan nhà nước có thẩm quyền khi có yêu cầu hợp pháp, hoặc để bảo vệ quyền lợi hợp pháp của Yến Sào Kiều Oanh và các bên liên quan.",
        ],
    },
    {
        id: "luu-tru",
        number: "05",
        title: "Thời gian lưu trữ",
        icon: FileKey2,
        paragraphs: [
            "Thông tin tài khoản và dữ liệu giao dịch được lưu trữ trong thời gian cần thiết để cung cấp dịch vụ, xử lý yêu cầu, giải quyết khiếu nại và tuân thủ nghĩa vụ pháp luật.",
            "Trạng thái đăng nhập được lưu trên trình duyệt. Quý khách có thể đăng xuất hoặc xóa dữ liệu trình duyệt để loại bỏ trạng thái đăng nhập và thông tin người dùng đã lưu trên thiết bị.",
            "Sau khi hết mục đích lưu trữ hoặc khi có yêu cầu hợp lệ, dữ liệu sẽ được xóa, hủy hoặc vô hiệu hóa theo khả năng thực tế và quy định pháp luật.",
            "Một số dữ liệu có thể phải được lưu lâu hơn để thực hiện nghĩa vụ kế toán, thuế, điều tra hoặc giải quyết tranh chấp.",
        ],
    },
    {
        id: "bao-mat",
        number: "06",
        title: "Biện pháp bảo mật",
        icon: LockKeyhole,
        paragraphs: [
            "Website áp dụng các biện pháp bảo vệ phù hợp để hạn chế truy cập trái phép, lộ dữ liệu hoặc thay đổi dữ liệu.",
            "Mật khẩu đăng nhập được sử dụng để xác nhận tài khoản và không được lưu trong dữ liệu đăng nhập trên trình duyệt. Quý khách vẫn phải tự bảo vệ mật khẩu, thiết bị và tài khoản của mình.",
            "Trạng thái đăng nhập được lưu trên trình duyệt nên quý khách không nên sử dụng thiết bị công cộng hoặc chia sẻ thông tin trình duyệt với người khác.",
            "Không có phương thức bảo mật nào tuyệt đối. Nếu phát hiện sự cố, Yến Sào Kiều Oanh sẽ phối hợp xử lý, thông báo cho cơ quan chức năng và khách hàng khi cần thiết theo quy định.",
        ],
    },
    {
        id: "quyen",
        number: "07",
        title: "Quyền của khách hàng",
        icon: Eye,
        paragraphs: [
            "Quý khách có quyền yêu cầu xem, cập nhật hoặc chỉnh sửa thông tin cá nhân do mình cung cấp trong phạm vi tính năng hiện có của website.",
            "Quý khách có quyền yêu cầu xóa tài khoản hoặc dữ liệu cá nhân khi phù hợp với pháp luật và không xung đột với nghĩa vụ lưu trữ bắt buộc.",
            "Quý khách có quyền phản ánh hoặc khiếu nại về việc thu thập, sử dụng hoặc bảo vệ thông tin cá nhân.",
            "Yến Sào Kiều Oanh có thể yêu cầu xác nhận đúng chủ tài khoản trước khi xử lý yêu cầu xem, chỉnh sửa hoặc xóa thông tin để bảo vệ tài khoản và quyền lợi của quý khách.",
        ],
    },
    {
        id: "trang-thai-dang-nhap",
        number: "08",
        title: "Trạng thái đăng nhập và dịch vụ bên thứ ba",
        icon: ShieldCheck,
        paragraphs: [
            "Website lưu trạng thái đăng nhập trên trình duyệt để quý khách không phải đăng nhập lại và để duy trì trải nghiệm sử dụng.",
            "Quý khách có thể xóa thông tin trình duyệt hoặc đăng xuất để loại bỏ trạng thái đăng nhập và thông tin đã lưu trên thiết bị. Việc xóa thông tin có thể làm quý khách phải đăng nhập lại.",
            "Đăng nhập bằng Google có thể khiến Google xử lý thông tin theo chính sách bảo mật và điều khoản của Google. Yến Sào Kiều Oanh chỉ nhận các thông tin cần thiết để xác nhận hoặc tạo tài khoản.",
            "Nếu website tích hợp dịch vụ thanh toán, vận chuyển, thống kê hoặc trò chuyện bên thứ ba trong tương lai, chính sách này sẽ được cập nhật để nêu rõ thông tin nào được chia sẻ.",
        ],
    },
    {
        id: "thay-doi",
        number: "09",
        title: "Cập nhật chính sách",
        icon: AlertCircle,
        paragraphs: [
            "Yến Sào Kiều Oanh có thể cập nhật chính sách này khi thay đổi tính năng, quy trình xử lý dữ liệu, nhà cung cấp dịch vụ hoặc yêu cầu pháp luật.",
            "Phiên bản mới sẽ được công bố trên website cùng ngày cập nhật. Với thay đổi quan trọng, chúng tôi có thể thông báo thêm bằng thông báo trên website hoặc kênh liên hệ phù hợp.",
            "Việc tiếp tục sử dụng website sau khi chính sách được cập nhật được xem là quý khách đã biết và chấp nhận phiên bản mới trong phạm vi pháp luật cho phép.",
        ],
    },
];

export default function PrivacyPolicy() {
    return (
        <article className="overflow-hidden rounded-2xl border border-[#ead8cf] bg-white shadow-[0_12px_45px_-30px_rgba(120,53,15,0.45)]">
            <header className="relative overflow-hidden bg-gradient-to-br from-[#a84724] via-[#c85a32] to-[#dc7650] px-5 py-8 text-white sm:px-8 sm:py-10">
                <div className="absolute -right-16 -top-20 h-56 w-56 rounded-full border border-white/15" />
                <div className="absolute -bottom-24 right-24 h-56 w-56 rounded-full bg-white/10" />
                <div className="relative max-w-3xl">
                    <div className="mb-4 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-orange-100">
                        <ShieldCheck className="h-4 w-4" />
                        Bảo vệ dữ liệu cá nhân
                    </div>
                    <h1 className="text-3xl font-bold leading-tight sm:text-4xl">
                        Chính sách bảo mật
                    </h1>
                    <p className="mt-4 max-w-2xl text-sm leading-7 text-orange-50/90 sm:text-base">
                        Cách Yến Sào Kiều Oanh thu thập, sử dụng, lưu trữ và bảo vệ thông tin
                        khi quý khách sử dụng website và các chức năng hiện có.
                    </p>
                </div>
            </header>

            <div className="px-5 py-6 sm:px-8 sm:py-8">
                {/* <div className="mb-8 flex gap-3 rounded-xl border border-blue-200 bg-blue-50 px-4 py-4 text-sm leading-6 text-blue-950">
          <Info className="mt-0.5 h-5 w-5 shrink-0 text-blue-600" />
          <p>
            Chính sách này được viết theo chức năng hiện có của website.
            Khi website bổ sung đăng ký tài khoản, quản lý hồ sơ, thanh toán trực tuyến
            hoặc dịch vụ bên thứ ba mới, nội dung chính sách sẽ được cập nhật phù hợp.
          </p>
        </div> */}

                <div className="mb-10 rounded-2xl border border-[#f1ddd4] bg-[#fdf8f5] p-5">
                    <h2 className="text-sm font-bold uppercase tracking-[0.14em] text-[#b94d27]">
                        Nội dung chính
                    </h2>
                    <div className="mt-4 grid gap-2 sm:grid-cols-2">
                        {sections.map((section) => (
                            <a
                                key={section.id}
                                href={`#${section.id}`}
                                className="group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-zinc-600 transition hover:bg-white hover:text-[#c85a32]"
                            >
                                <span className="text-xs font-bold text-[#c85a32]">
                                    {section.number}
                                </span>
                                <span className="flex-1">{section.title}</span>
                                <span className="text-zinc-300 transition group-hover:translate-x-1 group-hover:text-[#c85a32]">
                                    →
                                </span>
                            </a>
                        ))}
                    </div>
                </div>

                <div className="space-y-5">
                    {sections.map((section) => {
                        const Icon = section.icon;

                        return (
                            <section
                                key={section.id}
                                id={section.id}
                                className="scroll-mt-28 rounded-2xl border border-zinc-200 bg-white p-5 transition hover:border-[#e5bba8] hover:shadow-[0_8px_30px_-24px_rgba(120,53,15,0.55)] sm:p-6"
                            >
                                <div className="flex items-start gap-4">
                                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#fdf1ec] text-[#c85a32]">
                                        <Icon className="h-5 w-5" />
                                    </span>
                                    <div className="min-w-0">
                                        <p className="text-xs font-bold tracking-[0.16em] text-[#c85a32]">
                                            {section.number}
                                        </p>
                                        <h2 className="mt-1 text-xl font-bold text-zinc-900">
                                            {section.title}
                                        </h2>
                                    </div>
                                </div>

                                <div className="mt-5 space-y-3.5 border-t border-zinc-100 pt-5">
                                    {section.paragraphs.map((paragraph) => (
                                        <p
                                            key={paragraph}
                                            className="flex gap-2.5 text-sm leading-7 text-zinc-600"
                                        >
                                            <BadgeCheck className="mt-1.5 h-4 w-4 shrink-0 text-[#c85a32]" />
                                            <span>{paragraph}</span>
                                        </p>
                                    ))}
                                </div>
                            </section>
                        );
                    })}
                </div>

                <div className="mt-8 rounded-2xl border border-[#f1ddd4] bg-gradient-to-br from-[#fffaf7] to-[#fdf1e9] px-5 py-6 text-[#573526] shadow-sm sm:px-6">
                    <h2 className="text-lg font-bold text-[#a84724]">
                        Thông tin liên hệ
                    </h2>

                    <p className="mt-2 text-sm leading-6 text-[#795b4d]">
                        Nếu quý khách có thắc mắc, phản hồi hoặc yêu cầu về dữ liệu cá nhân,
                        vui lòng liên hệ Yến Sào Kiều Oanh:
                    </p>

                    <div className="mt-5 grid gap-3 text-sm sm:grid-cols-2">
                        <div className="flex items-start gap-3 rounded-xl border border-[#f1ddd4] bg-white/80 px-4 py-3">
                            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#c85a32]" />
                            <span className="break-words text-[#684838]">
                                Thôn 14, Xã Eale, Tỉnh Dak Lak, Việt Nam
                            </span>
                        </div>

                        <a
                            href="tel:0813559551"
                            className="flex items-center gap-3 rounded-xl border border-[#f1ddd4] bg-white/80 px-4 py-3 text-[#684838] transition hover:border-[#d99b7f] hover:bg-[#fff3ec] hover:text-[#b94d27]"
                        >
                            <Phone className="h-4 w-4 shrink-0 text-[#c85a32]" />
                            0813559551
                        </a>

                        <a
                            href="mailto:xuantruong081205@gmail.com"
                            className="flex min-w-0 items-center gap-3 rounded-xl border border-[#f1ddd4] bg-white/80 px-4 py-3 text-[#684838] transition hover:border-[#d99b7f] hover:bg-[#fff3ec] hover:text-[#b94d27] sm:col-span-2"
                        >
                            <Mail className="h-4 w-4 shrink-0 text-[#c85a32]" />
                            <span className="min-w-0 break-all">
                                xuantruong081205@gmail.com
                            </span>
                        </a>
                    </div>
                </div>
            </div>
        </article>
    );
}
