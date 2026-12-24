"use client";

import React, { useState, useRef, useEffect } from "react";
import { Search, Plus, Copy, FileDown, List, Settings, CircleHelp, ChevronDown, ChevronRight, ChevronLeft, Calendar, Star, X, Check, ArrowLeftRight, SlidersHorizontal, Filter,} from "lucide-react";
import * as XLSX from "xlsx";

// 1. Cấu hình 25 cột theo đúng ảnh số 6 (cột trái 13, cột phải 12)
const ALL_COLUMNS_LEFT = [
    "Mã vận đơn",
    "Mã đặt hàng",
    "Mã hóa đơn",
    "Thời gian",
    "Thời gian tạo",
    "Ngày cập nhật",
    "Thời gian giao hàng",
    "Số ngày chờ",
    "Mã KH",
    "Khách hàng",
    "Điện thoại",
    "Địa chỉ",
    "Khu vực",
];

const ALL_COLUMNS_RIGHT = [
    "Phường/Xã",
    "Ngày sinh",
    "Đối tác giao hàng",
    "Người nhận đặt",
    "Người tạo",
    "Kênh bán",
    "Ghi chú",
    "Tổng tiền hàng",
    "Giảm giá",
    "Khách cần trả",
    "Khách đã trả",
    "Trạng thái",
];

// Cột mặc định được tích sẵn theo đúng Ảnh 1 và Ảnh 6
const DEFAULT_SELECTED_COLUMNS = [
    "Mã đặt hàng",
    "Thời gian",
    "Mã KH",
    "Khách hàng",
    "Khách cần trả",
    "Khách đã trả",
    "Trạng thái",
];

// Định nghĩa dữ liệu đơn hàng
interface OrderItem {
    id: string;
    starred: boolean;
    shippingCode: string; // Mã vận đơn
    orderCode: string; // Mã đặt hàng
    invoiceCode: string; // Mã hóa đơn
    orderTime: string; // Thời gian
    createdAt: string; // Thời gian tạo
    updatedAt: string; // Ngày cập nhật
    deliveryTime: string; // Thời gian giao hàng
    waitingDays: number; // Số ngày chờ
    customerCode: string; // Mã KH
    customerName: string; // Khách hàng
    phone: string; // Điện thoại
    address: string; // Địa chỉ
    region: string; // Khu vực
    ward: string; // Phường/Xã
    birthday: string; // Ngày sinh
    deliveryPartner: string; // Đối tác giao hàng
    receiver: string; // Người nhận đặt
    creator: string; // Người tạo
    channel: string; // Kênh bán
    note: string; // Ghi chú
    totalAmount: number; // Tổng tiền hàng
    discount: number; // Giảm giá
    amountDue: number; // Khách cần trả
    amountPaid: number; // Khách đã trả
    status: "Phiếu tạm" | "Hoàn thành" | "Đã hủy" | "Đang giao hàng" | "Đã xác nhận"; // Trạng thái
}

// 5 đơn hàng mẫu đúng chuẩn 100% theo Ảnh 1
const INITIAL_ORDERS: OrderItem[] = [
    {
        id: "1",
        starred: false,
        shippingCode: "VD000005",
        orderCode: "DH000005",
        invoiceCode: "HD000005",
        orderTime: "13/11/2026 23:39",
        createdAt: "13/11/2026 23:35",
        updatedAt: "13/11/2026 23:39",
        deliveryTime: "14/11/2026 10:00",
        waitingDays: 1,
        customerCode: "KH000005",
        customerName: "Anh Giang - Kim Mã",
        phone: "0912345678",
        address: "Số 12 Kim Mã",
        region: "Hà Nội - Ba Đình",
        ward: "Phường Kim Mã",
        birthday: "15/05/1990",
        deliveryPartner: "Giao hàng nhanh",
        receiver: "Nguyễn Thu Hà",
        creator: "Admin",
        channel: "Trực tiếp",
        note: "Giao giờ hành chính",
        totalAmount: 58000,
        discount: 0,
        amountDue: 58000,
        amountPaid: 0,
        status: "Phiếu tạm",
    },
    {
        id: "2",
        starred: false,
        shippingCode: "VD000004",
        orderCode: "DH000004",
        invoiceCode: "HD000004",
        orderTime: "13/11/2026 23:34",
        createdAt: "13/11/2026 23:30",
        updatedAt: "13/11/2026 23:34",
        deliveryTime: "13/11/2026 23:34",
        waitingDays: 0,
        customerCode: "KH000002",
        customerName: "Phạm Thu Hương",
        phone: "0987654321",
        address: "123 Nguyễn Trãi",
        region: "Hà Nội - Thanh Xuân",
        ward: "Phường Thượng Đình",
        birthday: "20/10/1995",
        deliveryPartner: "Viettel Post",
        receiver: "Trần Văn Nam",
        creator: "Admin",
        channel: "Facebook",
        note: "Đã chuyển khoản trước",
        totalAmount: 42000,
        discount: 0,
        amountDue: 42000,
        amountPaid: 42000,
        status: "Hoàn thành",
    },
    {
        id: "3",
        starred: false,
        shippingCode: "VD000003",
        orderCode: "DH000003",
        invoiceCode: "HD000003",
        orderTime: "13/11/2026 23:31",
        createdAt: "13/11/2026 23:28",
        updatedAt: "13/11/2026 23:31",
        deliveryTime: "13/11/2026 23:31",
        waitingDays: 0,
        customerCode: "KH000001",
        customerName: "Nguyễn Văn Hải",
        phone: "0901234567",
        address: "45 Lê Lợi",
        region: "Hà Nội - Hoàn Kiếm",
        ward: "Phường Tràng Tiền",
        birthday: "02/09/1988",
        deliveryPartner: "Shopee Xpress",
        receiver: "Nguyễn Thu Hà",
        creator: "Admin",
        channel: "Website",
        note: "Gói cẩn thận",
        totalAmount: 68000,
        discount: 10000,
        amountDue: 58000,
        amountPaid: 58000,
        status: "Hoàn thành",
    },
    {
        id: "4",
        starred: false,
        shippingCode: "VD000002",
        orderCode: "DH000002",
        invoiceCode: "HD000002",
        orderTime: "13/11/2026 23:29",
        createdAt: "13/11/2026 23:25",
        updatedAt: "13/11/2026 23:29",
        deliveryTime: "13/11/2026 23:29",
        waitingDays: 0,
        customerCode: "KH000004",
        customerName: "Anh Hoàng - Sài Gòn",
        phone: "0933221100",
        address: "78 Nguyễn Huệ",
        region: "TP HCM - Quận 1",
        ward: "Phường Bến Nghé",
        birthday: "12/12/1985",
        deliveryPartner: "GrabExpress",
        receiver: "Lê Quốc Bảo",
        creator: "Admin",
        channel: "Zalo",
        note: "Giao gấp buổi sáng",
        totalAmount: 235000,
        discount: 0,
        amountDue: 235000,
        amountPaid: 235000,
        status: "Hoàn thành",
    },
    {
        id: "5",
        starred: false,
        shippingCode: "VD000001",
        orderCode: "DH000001",
        invoiceCode: "HD000001",
        orderTime: "13/11/2026 23:26",
        createdAt: "13/11/2026 23:20",
        updatedAt: "13/11/2026 23:26",
        deliveryTime: "-",
        waitingDays: 0,
        customerCode: "KH000004",
        customerName: "Anh Hoàng - Sài Gòn",
        phone: "0933221100",
        address: "78 Nguyễn Huệ",
        region: "TP HCM - Quận 1",
        ward: "Phường Bến Nghé",
        birthday: "12/12/1985",
        deliveryPartner: "-",
        receiver: "Lê Quốc Bảo",
        creator: "Admin",
        channel: "Zalo",
        note: "Khách đổi ý hủy đơn",
        totalAmount: 235000,
        discount: 0,
        amountDue: 235000,
        amountPaid: 0,
        status: "Đã hủy",
    },
];

const OrderPage = () => {
    // Quản lý cột hiển thị (Ảnh 6)
    const [selectedColumns, setSelectedColumns] = useState<string[]>(DEFAULT_SELECTED_COLUMNS);
    const [showColumnDropdown, setShowColumnDropdown] = useState(false);

    // Dữ liệu đơn hàng
    const [orders, setOrders] = useState<OrderItem[]>(INITIAL_ORDERS);
    const [selectedOrderIds, setSelectedOrderIds] = useState<string[]>([]);
    const [starAll, setStarAll] = useState(false);

    // Sidebar thu phóng
    const [isSidebarOpen, setIsSidebarOpen] = useState(true);

    // Bộ lọc thời gian (Ảnh 1, 3, 4)
    const [timeType, setTimeType] = useState<"preset" | "custom">("preset");
    const [selectedPreset, setSelectedPreset] = useState("Tháng này");
    const [showPresetDropdown, setShowPresetDropdown] = useState(false);
    const [showCustomDateModal, setShowCustomDateModal] = useState(false);
    const [customStartDate, setCustomStartDate] = useState("13/11/2026");
    const [customEndDate, setCustomEndDate] = useState("13/11/2026");

    // Bộ lọc trạng thái (Ảnh 1, 2)
    const allStatuses = ["Phiếu tạm", "Đã xác nhận", "Đang giao hàng", "Hoàn thành", "Đã hủy"];
    const [selectedStatuses, setSelectedStatuses] = useState<string[]>([
        "Phiếu tạm",
        "Đang giao hàng",
        "Hoàn thành",
        "Đã xác nhận",
        "Đã hủy",
    ]);
    const [showStatusDropdown, setShowStatusDropdown] = useState(false);

    // Tìm kiếm (Ảnh 1, 5)
    const [searchTerm, setSearchTerm] = useState("");
    const [showSearchPopup, setShowSearchPopup] = useState(false);
    const [searchCode, setSearchCode] = useState("");
    const [searchProduct, setSearchProduct] = useState("");
    const [searchCustomer, setSearchCustomer] = useState("");

    // Bộ lọc phụ
    const [deliveryArea, setDeliveryArea] = useState("");
    const [paymentMethod, setPaymentMethod] = useState("");
    const [creator, setCreator] = useState("");
    const [deliveryPartner, setDeliveryPartner] = useState("");
    const [deliveryTimePreset, setDeliveryTimePreset] = useState("Toàn thời gian");

    // Phân trang
    const [pageSize, setPageSize] = useState(15);

    // Refs để click outside đóng dropdown
    const columnDropdownRef = useRef<HTMLDivElement>(null);
    const searchPopupRef = useRef<HTMLDivElement>(null);
    const presetDropdownRef = useRef<HTMLDivElement>(null);
    const statusDropdownRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleClickOutside = (e: MouseEvent) => {
            if (columnDropdownRef.current && !columnDropdownRef.current.contains(e.target as Node)) {
                setShowColumnDropdown(false);
            }
            if (searchPopupRef.current && !searchPopupRef.current.contains(e.target as Node)) {
                setShowSearchPopup(false);
            }
            if (presetDropdownRef.current && !presetDropdownRef.current.contains(e.target as Node)) {
                setShowPresetDropdown(false);
            }
            if (statusDropdownRef.current && !statusDropdownRef.current.contains(e.target as Node)) {
                setShowStatusDropdown(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    // Toggle cột (khi tích cái nào thì dưới hiện cái đó)
    const handleToggleColumn = (colName: string) => {
        setSelectedColumns((prev) => {
            if (prev.includes(colName)) {
                return prev.filter((c) => c !== colName);
            }
            return [...prev, colName];
        });
    };

    // Chọn tất cả / Bỏ chọn tất cả đơn hàng
    const handleSelectAll = (checked: boolean) => {
        if (checked) {
            setSelectedOrderIds(orders.map((o) => o.id));
        } else {
            setSelectedOrderIds([]);
        }
    };

    const handleSelectOrder = (id: string) => {
        setSelectedOrderIds((prev) =>
            prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
        );
    };

    // Đổi trạng thái gắn sao
    const handleToggleStar = (id: string) => {
        setOrders((prev) =>
            prev.map((o) => (o.id === id ? { ...o, starred: !o.starred } : o))
        );
    };

    // Lọc đơn hàng
    const filteredOrders = orders.filter((order) => {
        // Lọc trạng thái
        if (selectedStatuses.length > 0 && !selectedStatuses.includes(order.status)) {
            return false;
        }

        // Lọc từ ô tìm kiếm chính
        if (searchTerm.trim()) {
            const term = searchTerm.toLowerCase();
            const matchCode = order.orderCode.toLowerCase().includes(term);
            const matchCust = order.customerName.toLowerCase().includes(term);
            const matchCustCode = order.customerCode.toLowerCase().includes(term);
            const matchPhone = order.phone.includes(term);
            if (!matchCode && !matchCust && !matchCustCode && !matchPhone) return false;
        }

        // Lọc từ popup tìm kiếm nâng cao
        if (searchCode.trim() && !order.orderCode.toLowerCase().includes(searchCode.toLowerCase())) {
            return false;
        }
        if (searchCustomer.trim()) {
            const cTerm = searchCustomer.toLowerCase();
            const matchCust =
                order.customerName.toLowerCase().includes(cTerm) ||
                order.customerCode.toLowerCase().includes(cTerm) ||
                order.phone.includes(cTerm);
            if (!matchCust) return false;
        }

        return true;
    });

    // Tính tổng cho dòng tổng cộng
    const totalDue = filteredOrders.reduce((sum, o) => sum + o.amountDue, 0);
    const totalPaid = filteredOrders.reduce((sum, o) => sum + o.amountPaid, 0);
    const totalGoods = filteredOrders.reduce((sum, o) => sum + o.totalAmount, 0);
    const totalDiscount = filteredOrders.reduce((sum, o) => sum + o.discount, 0);

    // Xuất file Excel
    const handleExportExcel = () => {
        const dataToExport = filteredOrders.map((o) => {
            const row: Record<string, any> = {};
            selectedColumns.forEach((col) => {
                row[col] = getCellValue(o, col);
            });
            return row;
        });
        const worksheet = XLSX.utils.json_to_sheet(dataToExport);
        const workbook = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(workbook, worksheet, "DonHang");
        XLSX.writeFile(workbook, "Danh_sach_don_hang.xlsx");
    };

    // Render badge trạng thái
    const renderStatusBadge = (status: OrderItem["status"]) => {
        switch (status) {
            case "Phiếu tạm":
                return (
                    <span className="bg-[#fff7e6] text-[#d46b08] px-2.5 py-0.5 rounded text-xs font-medium border border-[#ffd591]">
                        Phiếu tạm
                    </span>
                );
            case "Hoàn thành":
                return (
                    <span className="bg-[#f6ffed] text-[#389e0d] px-2.5 py-0.5 rounded text-xs font-medium border border-[#b7eb8f]">
                        Hoàn thành
                    </span>
                );
            case "Đã hủy":
                return (
                    <span className="bg-[#fff1f0] text-[#cf1322] px-2.5 py-0.5 rounded text-xs font-medium border border-[#ffa39e]">
                        Đã hủy
                    </span>
                );
            case "Đang giao hàng":
                return (
                    <span className="bg-[#e6f7ff] text-[#096dd9] px-2.5 py-0.5 rounded text-xs font-medium border border-[#91d5ff]">
                        Đang giao hàng
                    </span>
                );
            case "Đã xác nhận":
                return (
                    <span className="bg-[#e6fffb] text-[#08979c] px-2.5 py-0.5 rounded text-xs font-medium border border-[#87e8de]">
                        Đã xác nhận
                    </span>
                );
            default:
                return status;
        }
    };

    // Lấy giá trị chuỗi của từng cột (cho export hoặc render)
    const getCellValue = (order: OrderItem, col: string) => {
        switch (col) {
            case "Mã vận đơn":
                return order.shippingCode;
            case "Mã đặt hàng":
                return order.orderCode;
            case "Mã hóa đơn":
                return order.invoiceCode;
            case "Thời gian":
                return order.orderTime;
            case "Thời gian tạo":
                return order.createdAt;
            case "Ngày cập nhật":
                return order.updatedAt;
            case "Thời gian giao hàng":
                return order.deliveryTime;
            case "Số ngày chờ":
                return order.waitingDays;
            case "Mã KH":
                return order.customerCode;
            case "Khách hàng":
                return order.customerName;
            case "Điện thoại":
                return order.phone;
            case "Địa chỉ":
                return order.address;
            case "Khu vực":
                return order.region;
            case "Phường/Xã":
                return order.ward;
            case "Ngày sinh":
                return order.birthday;
            case "Đối tác giao hàng":
                return order.deliveryPartner;
            case "Người nhận đặt":
                return order.receiver;
            case "Người tạo":
                return order.creator;
            case "Kênh bán":
                return order.channel;
            case "Ghi chú":
                return order.note;
            case "Tổng tiền hàng":
                return order.totalAmount.toLocaleString("vi-VN");
            case "Giảm giá":
                return order.discount.toLocaleString("vi-VN");
            case "Khách cần trả":
                return order.amountDue.toLocaleString("vi-VN");
            case "Khách đã trả":
                return order.amountPaid.toLocaleString("vi-VN");
            case "Trạng thái":
                return order.status;
            default:
                return "";
        }
    };

    // Render nội dung cell theo cột
    const renderCell = (order: OrderItem, col: string) => {
        if (col === "Trạng thái") {
            return renderStatusBadge(order.status);
        }
        if (col === "Mã đặt hàng") {
            return <span className="text-gray-900 font-medium hover:text-blue-600 cursor-pointer">{order.orderCode}</span>;
        }
        if (col === "Khách cần trả") {
            return <span className="font-medium text-gray-900">{order.amountDue.toLocaleString("vi-VN")}</span>;
        }
        if (col === "Khách đã trả") {
            return (
                <span className={order.amountPaid === 0 ? "text-red-500 font-medium" : "text-gray-900 font-medium"}>
                    {order.amountPaid.toLocaleString("vi-VN")}
                </span>
            );
        }
        if (col === "Tổng tiền hàng" || col === "Giảm giá") {
            return <span>{getCellValue(order, col)}</span>;
        }
        return <span className="text-gray-700">{getCellValue(order, col)}</span>;
    };

    // Căn lề của cột
    const getColAlign = (col: string) => {
        if (["Khách cần trả", "Khách đã trả", "Tổng tiền hàng", "Giảm giá"].includes(col)) {
            return "text-right";
        }
        if (["Trạng thái", "Số ngày chờ"].includes(col)) {
            return "text-center";
        }
        return "text-left";
    };

    return (
        <div className="min-h-screen bg-[#f0f2f5] p-3 text-sm">
            {/* ================= HEADER TRÊN CÙNG ================= */}
            <div className="bg-white rounded-t-xl px-5 py-3 border-b border-gray-200 flex flex-wrap items-center justify-between gap-3 shadow-xs">
                {/* TIÊU ĐỀ BÊN TRÁI */}
                <h1 className="text-xl font-bold text-gray-900">Đặt hàng</h1>

                {/* THANH TÌM KIẾM Ở GIỮA */}
                <div className="relative flex-1 max-w-[420px]" ref={searchPopupRef}>
                    <div className="relative flex items-center">
                        <Search size={17} className="absolute left-3 text-gray-400 pointer-events-none" />
                        <input
                            type="text"
                            placeholder="Theo mã phiếu đặt"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            onClick={() => setShowSearchPopup(true)}
                            className="w-full h-[38px] pl-9 pr-9 border border-gray-300 rounded-lg text-sm outline-none focus:border-blue-500 placeholder:text-gray-400"
                        />
                        <button
                            type="button"
                            onClick={() => setShowSearchPopup(!showSearchPopup)}
                            className="absolute right-2.5 p-1 text-gray-500 hover:text-blue-600"
                            title="Tìm kiếm nâng cao"
                        >
                            <ArrowLeftRight size={15} />
                        </button>
                    </div>

                    {/* POPUP TÌM KIẾM NÂNG CAO (Ảnh 5) */}
                    {showSearchPopup && (
                        <div className="absolute top-[44px] left-0 w-full bg-white rounded-xl shadow-2xl border border-gray-200 p-4 z-50">
                            <div className="space-y-3">
                                <input
                                    type="text"
                                    placeholder="Theo mã phiếu đặt"
                                    value={searchCode}
                                    onChange={(e) => setSearchCode(e.target.value)}
                                    className="w-full h-[36px] px-3 border border-gray-300 rounded-lg text-sm outline-none focus:border-blue-500"
                                />
                                <input
                                    type="text"
                                    placeholder="Theo mã, tên hàng"
                                    value={searchProduct}
                                    onChange={(e) => setSearchProduct(e.target.value)}
                                    className="w-full h-[36px] px-3 border border-gray-300 rounded-lg text-sm outline-none focus:border-blue-500"
                                />
                                <input
                                    type="text"
                                    placeholder="Theo mã, tên, số điện thoại khách hàng"
                                    value={searchCustomer}
                                    onChange={(e) => setSearchCustomer(e.target.value)}
                                    className="w-full h-[36px] px-3 border border-gray-300 rounded-lg text-sm outline-none focus:border-blue-500"
                                />
                            </div>
                            <div className="flex justify-end gap-2 mt-4">
                                <button
                                    type="button"
                                    onClick={() => {
                                        setSearchCode("");
                                        setSearchProduct("");
                                        setSearchCustomer("");
                                    }}
                                    className="px-4 h-[36px] border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50"
                                >
                                    Mở rộng
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setShowSearchPopup(false)}
                                    className="px-5 h-[36px] bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-semibold"
                                >
                                    Tìm kiếm
                                </button>
                            </div>
                        </div>
                    )}
                </div>

                {/* CÁC NÚT HÀNH ĐỘNG BÊN PHẢI */}
                <div className="flex items-center gap-2">
                    {/* + Đặt hàng */}
                    <button
                        type="button"
                        className="h-[38px] px-4 border border-blue-500 text-blue-600 bg-white hover:bg-blue-50 rounded-lg font-medium flex items-center gap-1.5 transition-colors"
                    >
                        <Plus size={18} />
                        <span>Đặt hàng</span>
                    </button>

                    {/* Gộp đơn */}
                    <button
                        type="button"
                        onClick={() => {
                            if (selectedOrderIds.length < 2) {
                                alert("Vui lòng chọn ít nhất 2 đơn hàng để gộp!");
                            } else {
                                alert(`Đang gộp ${selectedOrderIds.length} đơn hàng đã chọn!`);
                            }
                        }}
                        className="h-[38px] px-3.5 border border-gray-300 bg-white hover:bg-gray-50 rounded-lg text-gray-700 font-medium flex items-center gap-1.5 transition-colors"
                    >
                        <Copy size={16} />
                        <span>Gộp đơn</span>
                    </button>

                    {/* Xuất file */}
                    <button
                        type="button"
                        onClick={handleExportExcel}
                        className="h-[38px] px-3.5 border border-gray-300 bg-white hover:bg-gray-50 rounded-lg text-gray-700 font-medium flex items-center gap-1.5 transition-colors"
                    >
                        <FileDown size={17} />
                        <span>Xuất file</span>
                        <ChevronDown size={15} />
                    </button>

                    {/* NÚT CHỌN CỘT (Ảnh 6 - RẤT QUAN TRỌNG) */}
                    <div className="relative" ref={columnDropdownRef}>
                        <button
                            type="button"
                            onClick={() => setShowColumnDropdown(!showColumnDropdown)}
                            className={`w-[38px] h-[38px] border rounded-lg bg-white flex items-center justify-center transition-colors ${
                                showColumnDropdown ? "border-blue-500 text-blue-600" : "border-gray-300 text-gray-700 hover:bg-gray-50"
                            }`}
                            title="Tùy chỉnh cột hiển thị"
                        >
                            <List size={19} />
                        </button>

                        {/* POPUP CHỌN CỘT - ĐÚNG CHUẨN ẢNH SỐ 6 */}
                        {showColumnDropdown && (
                            <div className="absolute top-[44px] right-0 w-[420px] bg-white rounded-xl shadow-2xl border border-gray-200 z-[9999] p-4">
                                <div className="grid grid-cols-2 gap-x-6">
                                    {/* CỘT BÊN TRÁI (13 mục) */}
                                    <div className="space-y-2">
                                        {ALL_COLUMNS_LEFT.map((col) => {
                                            const isChecked = selectedColumns.includes(col);
                                            return (
                                                <label
                                                    key={col}
                                                    className="flex items-center gap-2.5 cursor-pointer text-[13px] text-gray-800 hover:text-black py-0.5 select-none"
                                                >
                                                    <input
                                                        type="checkbox"
                                                        checked={isChecked}
                                                        onChange={() => handleToggleColumn(col)}
                                                        className="w-4 h-4 rounded accent-blue-600 cursor-pointer"
                                                    />
                                                    <span>{col}</span>
                                                </label>
                                            );
                                        })}
                                    </div>

                                    {/* CỘT BÊN PHẢI (12 mục) */}
                                    <div className="space-y-2">
                                        {ALL_COLUMNS_RIGHT.map((col) => {
                                            const isChecked = selectedColumns.includes(col);
                                            return (
                                                <label
                                                    key={col}
                                                    className="flex items-center gap-2.5 cursor-pointer text-[13px] text-gray-800 hover:text-black py-0.5 select-none"
                                                >
                                                    <input
                                                        type="checkbox"
                                                        checked={isChecked}
                                                        onChange={() => handleToggleColumn(col)}
                                                        className="w-4 h-4 rounded accent-blue-600 cursor-pointer"
                                                    />
                                                    <span>{col}</span>
                                                </label>
                                            );
                                        })}
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Cài đặt */}
                    <button
                        type="button"
                        className="w-[38px] h-[38px] border border-gray-300 rounded-lg bg-white flex items-center justify-center text-gray-700 hover:bg-gray-50"
                    >
                        <Settings size={18} />
                    </button>

                    {/* Hướng dẫn */}
                    <button
                        type="button"
                        className="w-[38px] h-[38px] border border-gray-300 rounded-lg bg-white flex items-center justify-center text-gray-700 hover:bg-gray-50"
                    >
                        <CircleHelp size={18} />
                    </button>
                </div>
            </div>

            {/* ================= NỘI DUNG CHÍNH (SIDEBAR + BẢNG) ================= */}
            <div className="flex gap-3 mt-3 relative items-start">
                {/* ================= CỘT FILTER BÊN TRÁI (Ảnh 1, 2, 3, 4) ================= */}
                {isSidebarOpen && (
                    <aside className="w-[280px] shrink-0 bg-white rounded-xl border border-gray-200 p-4 space-y-5 shadow-xs relative">
                        {/* NÚT THU GỌN SIDEBAR */}
                        <button
                            type="button"
                            onClick={() => setIsSidebarOpen(false)}
                            className="absolute -right-3.5 top-5 w-7 h-7 bg-white border border-blue-500 rounded-full flex items-center justify-center text-blue-600 shadow-sm z-30 hover:bg-blue-50"
                            title="Thu gọn bộ lọc"
                        >
                            <ChevronLeft size={16} />
                        </button>

                        {/* 1. THỜI GIAN */}
                        <div>
                            <h3 className="font-semibold text-gray-900 mb-2.5 text-[13px]">Thời gian</h3>
                            <div className="space-y-2">
                                {/* Option 1: Preset popup (Ảnh 3) */}
                                <div className="relative" ref={presetDropdownRef}>
                                    <div className="flex items-center gap-2">
                                        <input
                                            type="radio"
                                            id="time-preset"
                                            name="time-type"
                                            checked={timeType === "preset"}
                                            onChange={() => setTimeType("preset")}
                                            className="w-4 h-4 accent-blue-600 cursor-pointer"
                                        />
                                        <button
                                            type="button"
                                            onClick={() => {
                                                setTimeType("preset");
                                                setShowPresetDropdown(!showPresetDropdown);
                                            }}
                                            className={`flex-1 h-[36px] px-3 border rounded-lg flex items-center justify-between text-xs bg-white ${
                                                timeType === "preset" ? "border-blue-500 text-gray-900" : "border-gray-300 text-gray-700"
                                            }`}
                                        >
                                            <span>{selectedPreset}</span>
                                            <ChevronRight size={15} className="text-gray-400" />
                                        </button>
                                    </div>

                                    {/* POPUP THỜI GIAN THEO DANH MỤC (Ảnh 3) */}
                                    {showPresetDropdown && (
                                        <div className="absolute top-0 left-full ml-2 w-[620px] bg-white rounded-xl shadow-2xl border border-gray-200 p-5 z-50">
                                            <div className="grid grid-cols-5 gap-4 text-xs">
                                                {/* Theo ngày */}
                                                <div>
                                                    <h4 className="font-semibold text-gray-800 mb-2.5">Theo ngày</h4>
                                                    <div className="space-y-1.5">
                                                        {["Hôm nay", "Hôm qua"].map((opt) => (
                                                            <button
                                                                key={opt}
                                                                type="button"
                                                                onClick={() => {
                                                                    setSelectedPreset(opt);
                                                                    setShowPresetDropdown(false);
                                                                }}
                                                                className={`w-full py-1.5 px-3 rounded-full border text-left transition-colors ${
                                                                    selectedPreset === opt
                                                                        ? "bg-blue-600 text-white border-blue-600 font-medium"
                                                                        : "border-gray-200 text-gray-700 hover:bg-gray-50"
                                                                }`}
                                                            >
                                                                {opt}
                                                            </button>
                                                        ))}
                                                    </div>
                                                </div>

                                                {/* Theo tuần */}
                                                <div>
                                                    <h4 className="font-semibold text-gray-800 mb-2.5">Theo tuần</h4>
                                                    <div className="space-y-1.5">
                                                        {["Tuần này", "Tuần trước", "7 ngày qua"].map((opt) => (
                                                            <button
                                                                key={opt}
                                                                type="button"
                                                                onClick={() => {
                                                                    setSelectedPreset(opt);
                                                                    setShowPresetDropdown(false);
                                                                }}
                                                                className={`w-full py-1.5 px-3 rounded-full border text-left transition-colors ${
                                                                    selectedPreset === opt
                                                                        ? "bg-blue-600 text-white border-blue-600 font-medium"
                                                                        : "border-gray-200 text-gray-700 hover:bg-gray-50"
                                                                }`}
                                                            >
                                                                {opt}
                                                            </button>
                                                        ))}
                                                    </div>
                                                </div>

                                                {/* Theo tháng */}
                                                <div>
                                                    <h4 className="font-semibold text-gray-800 mb-2.5">Theo tháng</h4>
                                                    <div className="space-y-1.5">
                                                        {[
                                                            "Tháng này",
                                                            "Tháng trước",
                                                            "Tháng này (âm lịch)",
                                                            "Tháng trước (âm lịch)",
                                                            "30 ngày qua",
                                                        ].map((opt) => (
                                                            <button
                                                                key={opt}
                                                                type="button"
                                                                onClick={() => {
                                                                    setSelectedPreset(opt);
                                                                    setShowPresetDropdown(false);
                                                                }}
                                                                className={`w-full py-1.5 px-2.5 rounded-full border text-left truncate transition-colors ${
                                                                    selectedPreset === opt
                                                                        ? "bg-blue-600 text-white border-blue-600 font-medium"
                                                                        : "border-gray-200 text-gray-700 hover:bg-gray-50"
                                                                }`}
                                                            >
                                                                {opt}
                                                            </button>
                                                        ))}
                                                    </div>
                                                </div>

                                                {/* Theo quý */}
                                                <div>
                                                    <h4 className="font-semibold text-gray-800 mb-2.5">Theo quý</h4>
                                                    <div className="space-y-1.5">
                                                        {["Quý này", "Quý trước"].map((opt) => (
                                                            <button
                                                                key={opt}
                                                                type="button"
                                                                onClick={() => {
                                                                    setSelectedPreset(opt);
                                                                    setShowPresetDropdown(false);
                                                                }}
                                                                className={`w-full py-1.5 px-3 rounded-full border text-left transition-colors ${
                                                                    selectedPreset === opt
                                                                        ? "bg-blue-600 text-white border-blue-600 font-medium"
                                                                        : "border-gray-200 text-gray-700 hover:bg-gray-50"
                                                                }`}
                                                            >
                                                                {opt}
                                                            </button>
                                                        ))}
                                                    </div>
                                                </div>

                                                {/* Theo năm */}
                                                <div>
                                                    <h4 className="font-semibold text-gray-800 mb-2.5">Theo năm</h4>
                                                    <div className="space-y-1.5">
                                                        {[
                                                            "Năm nay",
                                                            "Năm trước",
                                                            "Năm nay (âm lịch)",
                                                            "Năm trước (âm lịch)",
                                                        ].map((opt) => (
                                                            <button
                                                                key={opt}
                                                                type="button"
                                                                onClick={() => {
                                                                    setSelectedPreset(opt);
                                                                    setShowPresetDropdown(false);
                                                                }}
                                                                className={`w-full py-1.5 px-2.5 rounded-full border text-left truncate transition-colors ${
                                                                    selectedPreset === opt
                                                                        ? "bg-blue-600 text-white border-blue-600 font-medium"
                                                                        : "border-gray-200 text-gray-700 hover:bg-gray-50"
                                                                }`}
                                                            >
                                                                {opt}
                                                            </button>
                                                        ))}
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    )}
                                </div>

                                {/* Option 2: Tùy chỉnh lịch (Ảnh 4) */}
                                <div className="flex items-center gap-2">
                                    <input
                                        type="radio"
                                        id="time-custom"
                                        name="time-type"
                                        checked={timeType === "custom"}
                                        onChange={() => setTimeType("custom")}
                                        className="w-4 h-4 accent-blue-600 cursor-pointer"
                                    />
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setTimeType("custom");
                                            setShowCustomDateModal(true);
                                        }}
                                        className={`flex-1 h-[36px] px-3 border rounded-lg flex items-center justify-between text-xs bg-white ${
                                            timeType === "custom" ? "border-blue-500 text-gray-900" : "border-gray-300 text-gray-700"
                                        }`}
                                    >
                                        <span>Tùy chỉnh</span>
                                        <Calendar size={15} className="text-gray-400" />
                                    </button>
                                </div>
                            </div>
                        </div>

                        {/* 2. TRẠNG THÁI (Ảnh 1, 2) */}
                        <div className="relative" ref={statusDropdownRef}>
                            <h3 className="font-semibold text-gray-900 mb-2 text-[13px] flex items-center gap-1">
                                Trạng thái <span className="text-blue-600 font-bold">•</span>
                            </h3>

                            {/* Ô INPUT CHỨA TAGS (Ảnh 2) */}
                            <div
                                onClick={() => setShowStatusDropdown(!showStatusDropdown)}
                                className="min-h-[85px] p-2 border border-blue-500 rounded-lg cursor-pointer bg-white flex flex-wrap gap-1.5 items-start"
                            >
                                {selectedStatuses.slice(0, 3).map((st) => (
                                    <span
                                        key={st}
                                        className="bg-blue-600 text-white text-[11px] font-medium px-2 py-1 rounded flex items-center gap-1 shadow-2xs"
                                    >
                                        {st}
                                        <X
                                            size={12}
                                            className="hover:text-red-200"
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                setSelectedStatuses((prev) => prev.filter((s) => s !== st));
                                            }}
                                        />
                                    </span>
                                ))}

                                {selectedStatuses.length > 3 && (
                                    <span className="bg-[#e6f4ff] text-blue-600 text-[11px] font-medium px-2 py-1 rounded">
                                        +{selectedStatuses.length - 3} khác
                                    </span>
                                )}

                                <span className="text-gray-400 text-sm ml-1">|</span>
                            </div>

                            {/* DROPDOWN CHỌN TRẠNG THÁI (Ảnh 2) */}
                            {showStatusDropdown && (
                                <div className="absolute top-full left-0 mt-1 w-full bg-white rounded-lg shadow-xl border border-gray-200 py-1.5 z-50">
                                    {allStatuses.map((st) => {
                                        const isSelected = selectedStatuses.includes(st);
                                        return (
                                            <div
                                                key={st}
                                                onClick={() => {
                                                    setSelectedStatuses((prev) =>
                                                        prev.includes(st)
                                                            ? prev.filter((s) => s !== st)
                                                            : [...prev, st]
                                                    );
                                                }}
                                                className="px-3.5 py-2 flex items-center justify-between text-xs text-gray-800 hover:bg-gray-50 cursor-pointer"
                                            >
                                                <span>{st}</span>
                                                {isSelected && <Check size={16} className="text-blue-600 font-bold" />}
                                            </div>
                                        );
                                    })}
                                </div>
                            )}
                        </div>

                        {/* 3. KHU VỰC GIAO HÀNG */}
                        <div>
                            <h3 className="font-semibold text-gray-900 mb-1.5 text-[13px]">Khu vực giao hàng</h3>
                            <input
                                type="text"
                                placeholder="Chọn Tỉnh/TP - Quận/Huyện"
                                value={deliveryArea}
                                onChange={(e) => setDeliveryArea(e.target.value)}
                                className="w-full h-[36px] px-3 border border-gray-300 rounded-lg text-xs outline-none focus:border-blue-500 placeholder:text-gray-400"
                            />
                        </div>

                        {/* 4. PHƯƠNG THỨC THANH TOÁN */}
                        <div>
                            <h3 className="font-semibold text-gray-900 mb-1.5 text-[13px]">Phương thức thanh toán</h3>
                            <input
                                type="text"
                                placeholder="Chọn phương thức thanh toá..."
                                value={paymentMethod}
                                onChange={(e) => setPaymentMethod(e.target.value)}
                                className="w-full h-[36px] px-3 border border-gray-300 rounded-lg text-xs outline-none focus:border-blue-500 placeholder:text-gray-400"
                            />
                        </div>

                        {/* 5. NGƯỜI TẠO */}
                        <div>
                            <h3 className="font-semibold text-gray-900 mb-1.5 text-[13px]">Người tạo</h3>
                            <input
                                type="text"
                                placeholder="Chọn người tạo"
                                value={creator}
                                onChange={(e) => setCreator(e.target.value)}
                                className="w-full h-[36px] px-3 border border-gray-300 rounded-lg text-xs outline-none focus:border-blue-500 placeholder:text-gray-400"
                            />
                        </div>

                        {/* 6. ĐỐI TÁC GIAO HÀNG (Ảnh 3, 4) */}
                        <div>
                            <h3 className="font-semibold text-gray-900 mb-1.5 text-[13px]">Đối tác giao hàng</h3>
                            <input
                                type="text"
                                placeholder="Chọn đối tác giao hàng"
                                value={deliveryPartner}
                                onChange={(e) => setDeliveryPartner(e.target.value)}
                                className="w-full h-[36px] px-3 border border-gray-300 rounded-lg text-xs outline-none focus:border-blue-500 placeholder:text-gray-400"
                            />
                        </div>

                        {/* 7. THỜI GIAN GIAO HÀNG */}
                        <div>
                            <h3 className="font-semibold text-gray-900 mb-2 text-[13px]">Thời gian giao hàng</h3>
                            <div className="space-y-2">
                                <div className="flex items-center gap-2">
                                    <input
                                        type="radio"
                                        id="del-preset"
                                        name="del-time"
                                        defaultChecked
                                        className="w-4 h-4 accent-blue-600"
                                    />
                                    <button
                                        type="button"
                                        className="flex-1 h-[36px] px-3 border border-gray-300 rounded-lg flex items-center justify-between text-xs bg-white"
                                    >
                                        <span>{deliveryTimePreset}</span>
                                        <ChevronRight size={15} className="text-gray-400" />
                                    </button>
                                </div>
                                <div className="flex items-center gap-2">
                                    <input
                                        type="radio"
                                        id="del-custom"
                                        name="del-time"
                                        className="w-4 h-4 accent-blue-600"
                                    />
                                    <button
                                        type="button"
                                        className="flex-1 h-[36px] px-3 border border-gray-300 rounded-lg flex items-center justify-between text-xs bg-white text-gray-700"
                                    >
                                        <span>Tùy chỉnh</span>
                                        <Calendar size={15} className="text-gray-400" />
                                    </button>
                                </div>
                            </div>
                        </div>
                    </aside>
                )}

                {/* NÚT MỞ LẠI SIDEBAR KHI BỊ ẨN */}
                {!isSidebarOpen && (
                    <button
                        type="button"
                        onClick={() => setIsSidebarOpen(true)}
                        className="fixed left-3 top-24 w-8 h-8 bg-white border border-blue-500 rounded-full flex items-center justify-center text-blue-600 shadow-md z-30 hover:bg-blue-50"
                        title="Mở bộ lọc"
                    >
                        <ChevronRight size={18} />
                    </button>
                )}

                {/* ================= BẢNG DỮ LIỆU ĐƠN HÀNG ================= */}
                <div className="flex-1 min-w-0 bg-white rounded-xl border border-gray-200 overflow-hidden shadow-xs flex flex-col">
                    <div className="overflow-x-auto">
                        <table className="w-full border-collapse text-left text-[13px]">
                            {/* HEADER BẢNG */}
                            <thead>
                                <tr className="bg-[#f0f2f5] text-gray-700 font-semibold border-b border-gray-200 text-xs">
                                    {/* Cột chọn tất cả */}
                                    <th className="py-2.5 px-3 w-[40px] text-center">
                                        <input
                                            type="checkbox"
                                            checked={
                                                filteredOrders.length > 0 &&
                                                selectedOrderIds.length === filteredOrders.length
                                            }
                                            onChange={(e) => handleSelectAll(e.target.checked)}
                                            className="w-4 h-4 rounded accent-blue-600 cursor-pointer"
                                        />
                                    </th>

                                    {/* Cột gắn sao */}
                                    <th className="py-2.5 px-2 w-[35px] text-center">
                                        <Star
                                            size={16}
                                            onClick={() => setStarAll(!starAll)}
                                            className={`cursor-pointer ${
                                                starAll ? "text-amber-400 fill-amber-400" : "text-gray-400"
                                            }`}
                                        />
                                    </th>

                                    {/* CÁC CỘT ĐƯỢC CHỌN (HIỂN THỊ ĐỘNG THEO ẢNH 6) */}
                                    {selectedColumns.map((col) => (
                                        <th
                                            key={col}
                                            className={`py-2.5 px-3 whitespace-nowrap ${getColAlign(col)}`}
                                        >
                                            {col}
                                        </th>
                                    ))}
                                </tr>

                                {/* DÒNG TỔNG CỘNG THEO ĐÚNG ẢNH 1 */}
                                <tr className="bg-white border-b border-gray-200 font-bold text-gray-900 text-xs">
                                    <td colSpan={2}></td>
                                    {selectedColumns.map((col) => {
                                        if (col === "Khách cần trả") {
                                            return (
                                                <td key={col} className="py-2.5 px-3 text-right text-gray-900">
                                                    {totalDue.toLocaleString("vi-VN")}
                                                </td>
                                            );
                                        }
                                        if (col === "Khách đã trả") {
                                            return (
                                                <td key={col} className="py-2.5 px-3 text-right text-gray-900">
                                                    {totalPaid.toLocaleString("vi-VN")}
                                                </td>
                                            );
                                        }
                                        if (col === "Tổng tiền hàng") {
                                            return (
                                                <td key={col} className="py-2.5 px-3 text-right text-gray-900">
                                                    {totalGoods.toLocaleString("vi-VN")}
                                                </td>
                                            );
                                        }
                                        if (col === "Giảm giá") {
                                            return (
                                                <td key={col} className="py-2.5 px-3 text-right text-gray-900">
                                                    {totalDiscount.toLocaleString("vi-VN")}
                                                </td>
                                            );
                                        }
                                        return <td key={col}></td>;
                                    })}
                                </tr>
                            </thead>

                            {/* BODY BẢNG */}
                            <tbody>
                                {filteredOrders.length > 0 ? (
                                    filteredOrders.map((order) => {
                                        const isSelected = selectedOrderIds.includes(order.id);
                                        return (
                                            <tr
                                                key={order.id}
                                                className={`border-b border-gray-100 hover:bg-gray-50/80 transition-colors ${
                                                    isSelected ? "bg-blue-50/40" : ""
                                                }`}
                                            >
                                                {/* Checkbox dòng */}
                                                <td className="py-3 px-3 text-center">
                                                    <input
                                                        type="checkbox"
                                                        checked={isSelected}
                                                        onChange={() => handleSelectOrder(order.id)}
                                                        className="w-4 h-4 rounded accent-blue-600 cursor-pointer"
                                                    />
                                                </td>

                                                {/* Ngôi sao */}
                                                <td className="py-3 px-2 text-center">
                                                    <button
                                                        type="button"
                                                        onClick={() => handleToggleStar(order.id)}
                                                        className="text-gray-300 hover:text-amber-400"
                                                    >
                                                        <Star
                                                            size={16}
                                                            className={
                                                                order.starred
                                                                    ? "text-amber-400 fill-amber-400"
                                                                    : "text-gray-300"
                                                            }
                                                        />
                                                    </button>
                                                </td>

                                                {/* CÁC CỘT DỮ LIỆU ĐỘNG THEO CHECKBOX ẢNH 6 */}
                                                {selectedColumns.map((col) => (
                                                    <td
                                                        key={col}
                                                        className={`py-3 px-3 whitespace-nowrap ${getColAlign(col)}`}
                                                    >
                                                        {renderCell(order, col)}
                                                    </td>
                                                ))}
                                            </tr>
                                        );
                                    })
                                ) : (
                                    <tr>
                                        <td
                                            colSpan={selectedColumns.length + 2}
                                            className="py-12 text-center text-gray-400 text-sm"
                                        >
                                            Không tìm thấy đơn hàng phù hợp
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>

                    {/* ================= FOOTER PHÂN TRANG ================= */}
                    <div className="border-t border-gray-200 px-5 py-3 flex items-center justify-between bg-white text-xs text-gray-600">
                        <div className="flex items-center gap-2">
                            <span>Hiển thị</span>
                            <select
                                value={pageSize}
                                onChange={(e) => setPageSize(Number(e.target.value))}
                                className="h-[28px] px-2 border border-gray-300 rounded bg-white outline-none cursor-pointer"
                            >
                                <option value={10}>10 dòng</option>
                                <option value={15}>15 dòng</option>
                                <option value={20}>20 dòng</option>
                                <option value={50}>50 dòng</option>
                            </select>
                        </div>

                        <div>
                            Hiển thị 1 - {filteredOrders.length} trong {filteredOrders.length} đơn hàng
                        </div>
                    </div>
                </div>
            </div>

            {/* ================= MODAL LỊCH TÙY CHỈNH (Ảnh 4) ================= */}
            {showCustomDateModal && (
                <div className="fixed inset-0 z-[10000] bg-black/40 flex items-center justify-center p-4">
                    <div className="bg-white w-full max-w-[620px] rounded-2xl shadow-2xl overflow-hidden border border-gray-200">
                        {/* Header khoảng ngày */}
                        <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
                            <span className="text-sm font-medium text-gray-700">
                                Từ ngày: <strong className="text-gray-900">{customStartDate}</strong> - Đến ngày:{" "}
                                <strong className="text-gray-900">{customEndDate}</strong>
                            </span>
                            <button
                                type="button"
                                onClick={() => setShowCustomDateModal(false)}
                                className="text-gray-400 hover:text-gray-600"
                            >
                                <X size={18} />
                            </button>
                        </div>

                        {/* Lịch đôi 2 tháng */}
                        <div className="p-6 grid grid-cols-2 gap-8 text-xs">
                            {/* Tháng 11 - Trái */}
                            <div>
                                <div className="flex items-center justify-between mb-4">
                                    <button className="p-1 hover:bg-gray-100 rounded">
                                        <ChevronLeft size={16} />
                                    </button>
                                    <span className="font-semibold text-gray-800 text-sm">Tháng 11 2026</span>
                                    <button className="p-1 hover:bg-gray-100 rounded">
                                        <ChevronRight size={16} />
                                    </button>
                                </div>
                                <div className="grid grid-cols-7 gap-1 text-center font-medium text-gray-400 mb-2">
                                    <span>T2</span>
                                    <span>T3</span>
                                    <span>T4</span>
                                    <span>T5</span>
                                    <span>T6</span>
                                    <span>T7</span>
                                    <span>CN</span>
                                </div>
                                <div className="grid grid-cols-7 gap-1 text-center">
                                    <span className="py-1.5 text-gray-300">26</span>
                                    <span className="py-1.5 text-gray-300">27</span>
                                    <span className="py-1.5 text-gray-300">28</span>
                                    <span className="py-1.5 text-gray-300">29</span>
                                    <span className="py-1.5 text-gray-300">30</span>
                                    <span className="py-1.5 text-gray-300">31</span>
                                    <span className="py-1.5">1</span>
                                    <span className="py-1.5">2</span>
                                    <span className="py-1.5">3</span>
                                    <span className="py-1.5">4</span>
                                    <span className="py-1.5">5</span>
                                    <span className="py-1.5">6</span>
                                    <span className="py-1.5">7</span>
                                    <span className="py-1.5">8</span>
                                    <span className="py-1.5">9</span>
                                    <span className="py-1.5">10</span>
                                    <span className="py-1.5">11</span>
                                    <span className="py-1.5">12</span>
                                    <span className="py-1.5 bg-blue-600 text-white rounded-full font-bold">13</span>
                                    <span className="py-1.5">14</span>
                                    <span className="py-1.5">15</span>
                                </div>
                            </div>

                            {/* Tháng 11 - Phải */}
                            <div>
                                <div className="flex items-center justify-between mb-4">
                                    <button className="p-1 hover:bg-gray-100 rounded">
                                        <ChevronLeft size={16} />
                                    </button>
                                    <span className="font-semibold text-gray-800 text-sm">Tháng 11 2026</span>
                                    <button className="p-1 hover:bg-gray-100 rounded">
                                        <ChevronRight size={16} />
                                    </button>
                                </div>
                                <div className="grid grid-cols-7 gap-1 text-center font-medium text-gray-400 mb-2">
                                    <span>T2</span>
                                    <span>T3</span>
                                    <span>T4</span>
                                    <span>T5</span>
                                    <span>T6</span>
                                    <span>T7</span>
                                    <span>CN</span>
                                </div>
                                <div className="grid grid-cols-7 gap-1 text-center">
                                    <span className="py-1.5 text-gray-300">26</span>
                                    <span className="py-1.5 text-gray-300">27</span>
                                    <span className="py-1.5 text-gray-300">28</span>
                                    <span className="py-1.5 text-gray-300">29</span>
                                    <span className="py-1.5 text-gray-300">30</span>
                                    <span className="py-1.5 text-gray-300">31</span>
                                    <span className="py-1.5">1</span>
                                    <span className="py-1.5">2</span>
                                    <span className="py-1.5">3</span>
                                    <span className="py-1.5">4</span>
                                    <span className="py-1.5">5</span>
                                    <span className="py-1.5">6</span>
                                    <span className="py-1.5">7</span>
                                    <span className="py-1.5">8</span>
                                    <span className="py-1.5">9</span>
                                    <span className="py-1.5">10</span>
                                    <span className="py-1.5">11</span>
                                    <span className="py-1.5">12</span>
                                    <span className="py-1.5 bg-blue-600 text-white rounded-full font-bold">13</span>
                                    <span className="py-1.5">14</span>
                                    <span className="py-1.5">15</span>
                                    <span className="py-1.5">16</span>
                                    <span className="py-1.5">17</span>
                                    <span className="py-1.5">18</span>
                                    <span className="py-1.5">19</span>
                                    <span className="py-1.5">20</span>
                                    <span className="py-1.5">21</span>
                                    <span className="py-1.5">22</span>
                                </div>
                            </div>
                        </div>

                        {/* Footer modal lịch */}
                        <div className="border-t border-gray-100 px-6 py-3.5 flex items-center justify-between bg-gray-50/60">
                            <button
                                type="button"
                                onClick={() => {
                                    setCustomStartDate("13/11/2026");
                                    setCustomEndDate("13/11/2026");
                                }}
                                className="text-blue-600 font-medium text-xs hover:underline"
                            >
                                Hôm nay
                            </button>
                            <div className="flex gap-2">
                                <button
                                    type="button"
                                    onClick={() => setShowCustomDateModal(false)}
                                    className="px-4 h-[34px] border border-gray-300 rounded-lg text-xs font-medium text-gray-700 bg-white hover:bg-gray-50"
                                >
                                    Bỏ qua
                                </button>
                                <button
                                    type="button"
                                    onClick={() => {
                                        setShowCustomDateModal(false);
                                    }}
                                    className="px-4 h-[34px] bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-semibold"
                                >
                                    Áp dụng
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default OrderPage;
