"use client";
import { Plus, List, Funnel, Image as ImageIcon, Search, Trash2, Minus, MoreVertical, ChevronDown, Check, ShoppingCart, } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { Drawer, Input, Tree } from "antd";
import { SearchOutlined } from "@mui/icons-material";
import DirectionsRunOutlinedIcon from '@mui/icons-material/DirectionsRunOutlined';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import MoreVertIcon from "@mui/icons-material/MoreVert";
import {
    Radio,
    RadioGroup,
    FormControlLabel,
    IconButton,
} from "@mui/material";

import { usePosStore } from "@/store/pos.store";
import { apiFetch } from "@/lib/api";

interface PosProduct {
    id: number;
    id_category: number | null;
    ma: string;
    name: string;
    price: number;
    images: string;
    stock: number;
    brand: string;
    location: string;
}

interface ApiCategory {
    id: number;
    id_parent: number | null;
    ten_danh_muc: string;
    trang_thai?: number;
}

interface TreeNodeItem {
    title: string;
    key: string;
    children?: TreeNodeItem[];
}
const sellers = [
    "tramy",
    "Hoàng - Kinh Doanh",
    "Hương - Kế Toán",
];
const salesTypes = [
    "👨‍💼 Bán Hàng Trực Tiếp",
    "🛒 Bán Hàng Online",
];


const Normalsale = () => {
    const [openaddCustomer, setOpenaddCustomer] = useState(false);
    const [activeTab, setActiveTab] = useState<"general" | "invoice">("general");
    const [avatar, setAvatar] = useState<string | null>(null);
    const [taxCode, setTaxCode] = useState("");
    const [openFilter, setOpenFilter] = useState(false);
    const [checkedKeys, setCheckedKeys] = useState<React.Key[]>([]);
    const [appliedCategoryKeys, setAppliedCategoryKeys] = useState<React.Key[]>([]);
    const [expandedKeys, setExpandedKeys] = useState<React.Key[]>([]);
    const [categorySearch, setCategorySearch] = useState("");
    const [products, setProducts] = useState<PosProduct[]>([]);
    const [rawCategories, setRawCategories] = useState<ApiCategory[]>([]);
    const [loadingProducts, setLoadingProducts] = useState(true);
    const [loadError, setLoadError] = useState("");

    useEffect(() => {
        const apiOrigin = (process.env.NEXT_PUBLIC_API_URL || "")
            .replace(/\/api\/?$/, "")
            .replace(/\/$/, "");

        Promise.all([
            apiFetch<{ success?: boolean; status?: boolean; message?: string; data?: ApiCategory[] }>("product-category"),
            apiFetch<{
                success?: boolean;
                status?: boolean;
                message?: string;
                data?: {
                    id: number;
                    id_category: number | null;
                    ten_san_pham: string;
                    ma_san_pham: string;
                    hinh_anh: string | null;
                    gia_ban: string | number | null;
                    trang_thai: number;
                    ten_thuong_hieu: string | null;
                }[];
                inventory?: { id_product: number; id_location?: number | null; ten_vi_tri?: string | null; so_luong_ton: string | number }[];
            }>("products"),
        ])
            .then(([catRes, prodRes]) => {
                setRawCategories(catRes.data ?? []);

                const stockMap = new Map<number, number>();
                const locationMap = new Map<number, string[]>();
                (prodRes.inventory ?? []).forEach((inv) => {
                    stockMap.set(inv.id_product, (stockMap.get(inv.id_product) ?? 0) + Number(inv.so_luong_ton || 0));
                    if (inv.ten_vi_tri) {
                        const list = locationMap.get(inv.id_product) ?? [];
                        if (!list.includes(inv.ten_vi_tri)) list.push(inv.ten_vi_tri);
                        locationMap.set(inv.id_product, list);
                    }
                });

                const mapped = (prodRes.data ?? [])
                    .filter((p) => p.trang_thai === 1)
                    .map((p) => {
                        const img = !p.hinh_anh
                            ? ""
                            : p.hinh_anh.startsWith("http") || p.hinh_anh.startsWith("/")
                                ? p.hinh_anh
                                : apiOrigin
                                    ? `${apiOrigin}/${p.hinh_anh.replace(/^\//, "")}`
                                    : p.hinh_anh;
                        return {
                            id: p.id,
                            id_category: p.id_category,
                            ma: p.ma_san_pham || "",
                            name: p.ten_san_pham || "",
                            price: Number(p.gia_ban || 0),
                            images: img,
                            stock: stockMap.get(p.id) ?? 0,
                            brand: p.ten_thuong_hieu || "",
                            location: (locationMap.get(p.id) ?? []).join(", "),
                        };
                    });

                setProducts(mapped);
            })
            .catch((err) => {
                setLoadError(err instanceof Error ? err.message : "Không thể tải dữ liệu");
            })
            .finally(() => setLoadingProducts(false));
    }, []);

    const treeData = useMemo<TreeNodeItem[]>(() => {
        const keyword = categorySearch.trim().toLowerCase();
        if (keyword) {
            return rawCategories
                .filter((c) => c.trang_thai !== 0 && c.ten_danh_muc.toLowerCase().includes(keyword))
                .map((c) => ({ title: c.ten_danh_muc, key: String(c.id) }));
        }
        const build = (parentId: number | null = null): TreeNodeItem[] =>
            rawCategories
                .filter((c) => c.trang_thai !== 0 && c.id_parent === parentId)
                .map((c) => {
                    const children = build(c.id);
                    return children.length
                        ? { title: c.ten_danh_muc, key: String(c.id), children }
                        : { title: c.ten_danh_muc, key: String(c.id) };
                });
        return [{ title: "Tất Cả", key: "0", children: [{} as any] }, ...build()];
    }, [rawCategories, categorySearch]);

    const filteredProducts = useMemo(() => {
        if (appliedCategoryKeys.length === 0 || appliedCategoryKeys.includes("0")) {
            return products;
        }
        const keySet = new Set(appliedCategoryKeys.map(String));
        return products.filter((p) => p.id_category !== null && keySet.has(String(p.id_category)));
    }, [products, appliedCategoryKeys]);

    const productAreaRef = useRef<HTMLDivElement>(null);
    const [itemsPerPage, setItemsPerPage] = useState(21);
    const [currentPage, setCurrentPage] = useState(1);
    useEffect(() => {
        const calculateItemsPerPage = () => {
            if (!productAreaRef.current) return;
            const width = productAreaRef.current.clientWidth;
            const height = productAreaRef.current.clientHeight;
            const CARD_WIDTH = 152;
            const CARD_HEIGHT = 162;
            const cols = Math.max(
                1,
                Math.floor(width / CARD_WIDTH)
            );
            const rows = Math.max(
                1,
                Math.floor(height / CARD_HEIGHT)
            );
            setItemsPerPage(cols * rows);
        };
        calculateItemsPerPage();
        window.addEventListener("resize", calculateItemsPerPage);
        return () => {
            window.removeEventListener(
                "resize",
                calculateItemsPerPage
            );
        };
    }, []);
    const totalPages = Math.max(1, Math.ceil(filteredProducts.length / itemsPerPage));
    const currentProducts = filteredProducts.slice(
        (currentPage - 1) * itemsPerPage,
        currentPage * itemsPerPage
    );
    const getAllExpandableKeys = (nodes: any[]): React.Key[] => { // cua loc
        let keys: React.Key[] = [];

        nodes.forEach((node) => {
            if (node.children?.length) {
                keys.push(node.key);
                keys.push(...getAllExpandableKeys(node.children));
            }
        });

        return keys;
    };

    const getAllKeys = (nodes: any[]): React.Key[] => { // cua loc
        let keys: React.Key[] = [];

        nodes.forEach((node) => {
            if (node.key) keys.push(node.key);

            if (node.children?.length) {
                keys.push(...getAllKeys(node.children));
            }
        });

        return keys;
    };

    const allKeys = getAllKeys(treeData).filter((k) => k !== "0"); // cua loc


    const addProduct = usePosStore((s) => s.addProduct); // chọn sản phẩm 
    const currentInvoiceId = usePosStore(
        (s) => s.currentInvoiceId
    ); // chọn sản phẩm 

    const invoices = usePosStore((s) => s.invoices);

    const currentInvoice = invoices.find(
        (inv) => inv.id === currentInvoiceId
    );
    const {
        removeProduct,
        updateQuantity,
    } = usePosStore();



    const [openMenu, setOpenMenu] = useState<number | null>(null); // của danh sách đơn hàng chọn 
    const [showNote, setShowNote] = useState<number[]>([]);
    const [focusId, setFocusId] = useState<number | null>(null); // hiệu ứng note


    const [openDetail, setOpenDetail] = useState(false); // chi tiết 
    const [selectedItem, setSelectedItem] = useState<any>(null);
    const [detailQty, setDetailQty] = useState(1); // chi tiết 

    const [openPayment, setOpenPayment] = useState(false); // thanh toán 
    const [discount, setDiscount] = useState(0);
    const [paymentMethod, setPaymentMethod] = useState("cash");
    const [customerPaid, setCustomerPaid] = useState(0);
    const [showSellerDropdown, setShowSellerDropdown] = useState(false);// mo cho nguoi ban
    const [selectedSeller, setSelectedSeller] = useState("tramy"); // mo cho nguoi ban 
    const [showPaymentDropdown, setShowPaymentDropdown] = useState(false); // cho ban truc tiep hay gian tiep 
    const [selectedSalesType, setSelectedSalesType] = useState<string | null>(null);// cho ban truc tiep hay gian tiep 
    const [showChannelModal, setShowChannelModal] = useState(false);

    const [currentTime, setCurrentTime] = useState(new Date()); // lấy ngày giờ
    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentTime(new Date());
        }, 1000);

        return () => clearInterval(timer);
    }, []); // lấy ngày giờ 

    const formattedDateTime = currentTime.toLocaleString("vi-VN", { // format lại 
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
    });



    const totalQuantity =
        currentInvoice?.items.reduce(
            (sum, item) => sum + item.quantity,
            0
        ) || 0; // tổng số lượng sản phẩm trong hóa đơn

    const totalAmount = currentInvoice?.total || 0;
    const payableAmount = Math.max(0, totalAmount - discount);
    const changeAmount = Math.max(0, customerPaid - payableAmount);

    const cashSuggestions = useMemo(() => {
        if (payableAmount <= 0) return [0];
        const candidates = [
            payableAmount,
            Math.ceil(payableAmount / 10000) * 10000,
            10000,
            20000,
            50000,
            100000,
            200000,
            500000,
            Math.ceil(payableAmount / 100000) * 100000,
            Math.ceil(payableAmount / 500000) * 500000,
        ].filter((v) => v >= payableAmount);
        return Array.from(new Set(candidates)).sort((a, b) => a - b).slice(0, 6);
    }, [payableAmount]);




    return (
        <div
            style={{
                display: "flex",
                gap: "12px",
                height: "83vh",
                padding: "10px",

            }}
        >
            {/* Left */}
            <div
                style={{
                    flex: 2,
                    minHeight: 0,
                    display: "flex",
                    flexDirection: "column",
                    gap: "12px",
                }}
            >
                {/* Card 1 */}
                <div
                    style={{
                        flex: 1,
                        minHeight: 0,
                        overflowY: "auto",
                        background: "#fff",
                        borderRadius: "12px",
                        padding: "16px",
                    }}
                >
                    {currentInvoice?.items.map((item, index) => (
                        <div
                            key={item.id}
                            style={{
                                background: "#fff",
                                border: "1px solid #dcdfe4",
                                borderRadius: "16px",
                                padding: "14px 18px",
                                marginBottom: "12px",
                                boxShadow:
                                    "0 1px 2px rgba(0,0,0,0.04), 0 4px 12px rgba(0,0,0,0.06)",
                            }}
                        >
                            {/* Dòng trên */}
                            <div
                                style={{
                                    display: "flex",
                                    justifyContent: "space-between",
                                    alignItems: "center",
                                }}
                            >
                                <div
                                    style={{
                                        display: "flex",
                                        alignItems: "center",
                                        gap: "16px",
                                    }}
                                >

                                    <span
                                        style={{
                                            minWidth: "20px",
                                            fontSize: "19px",
                                        }}
                                    >
                                        {index + 1}
                                    </span>

                                    {/* Xóa */}
                                    <button
                                        onClick={() =>
                                            removeProduct(currentInvoice.id, item.id)
                                        }
                                        style={{
                                            border: "none",
                                            background: "transparent",
                                            cursor: "pointer",
                                        }}
                                    >
                                        <Trash2 size={25} />
                                    </button>

                                    {/* Mã SP */}
                                    <span
                                        style={{
                                            minWidth: "120px",
                                            fontSize: "19px",
                                        }}
                                    >
                                        {item.ma}
                                    </span>

                                    {/* Tên SP */}
                                    <span
                                        style={{
                                            fontSize: "19px",
                                            paddingLeft: "30px",
                                        }}
                                    >
                                        {item.name}
                                    </span>
                                </div>

                                {/* Icon bên phải */}
                                <div
                                    style={{
                                        display: "flex",
                                        alignItems: "center",
                                        gap: "12px",
                                        position: "relative",
                                    }}
                                >
                                    <Plus
                                        size={20}
                                        style={{ cursor: "pointer" }}
                                    />
                                    <div style={{ position: "relative" }}>
                                        <button
                                            onClick={() =>
                                                setOpenMenu(
                                                    openMenu === item.id ? null : item.id
                                                )
                                            }
                                            style={{
                                                width: "32px",
                                                height: "32px",
                                                borderRadius: "50%",
                                                border: "none",
                                                background:
                                                    openMenu === item.id
                                                        ? "#e5e7eb"
                                                        : "transparent",
                                                cursor: "pointer",
                                                display: "flex",
                                                alignItems: "center",
                                                justifyContent: "center",
                                            }}
                                        >
                                            <MoreVertical size={20} />
                                        </button>

                                        {openMenu === item.id && (
                                            <div
                                                style={{
                                                    position: "absolute",
                                                    top: "40px",
                                                    right: 0,
                                                    background: "#fff",
                                                    borderRadius: "12px",
                                                    minWidth: "180px",
                                                    boxShadow:
                                                        "0 4px 12px rgba(0,0,0,0.15)",
                                                    padding: "8px 0",
                                                    zIndex: 1000,
                                                }}
                                            >
                                                <div
                                                    onClick={() => {
                                                        setShowNote((prev) =>
                                                            prev.includes(item.id)
                                                                ? prev.filter((id) => id !== item.id)
                                                                : [...prev, item.id]
                                                        );

                                                        setOpenMenu(null);
                                                    }}
                                                    style={{
                                                        padding: "12px 16px",
                                                        cursor: "pointer",
                                                        display: "flex",
                                                        alignItems: "center",
                                                        gap: "12px",
                                                    }}
                                                >
                                                    ✏️ <span>Ghi chú</span>
                                                </div>



                                                <div
                                                    onClick={() => {
                                                        setSelectedItem(item);
                                                        setDetailQty(item.quantity);
                                                        setOpenDetail(true);
                                                        setOpenMenu(null);
                                                    }}
                                                    style={{
                                                        padding: "12px 16px",
                                                        cursor: "pointer",
                                                        display: "flex",
                                                        alignItems: "center",
                                                        gap: "12px",
                                                    }}
                                                >
                                                    ℹ️ <span>Xem chi tiết</span>
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>

                            {/* Dòng dưới */}
                            <div
                                style={{
                                    display: "flex",
                                    justifyContent: "space-between",
                                    alignItems: "center",
                                    marginTop: "12px",
                                    paddingLeft: "80px",
                                }}
                            >
                                {/* Số lượng */}
                                <div
                                    style={{
                                        display: "flex",
                                        alignItems: "center",
                                        gap: "16px",
                                        padding: "8px 12px",
                                        borderRadius: "6px",
                                        width: "fit-content",
                                    }}
                                >
                                    <button
                                        onClick={() =>
                                            updateQuantity(
                                                currentInvoice.id,
                                                item.id,
                                                item.quantity - 1
                                            )
                                        }
                                        style={{
                                            width: "32px",
                                            height: "32px",
                                            borderRadius: "50%",
                                            border: "none",
                                            background: "#e5e7eb",
                                            display: "flex",
                                            alignItems: "center",
                                            justifyContent: "center",
                                            cursor: "pointer",
                                        }}
                                    >
                                        <Minus size={16} color="#666" />
                                    </button>

                                    <span
                                        style={{
                                            minWidth: "40px",
                                            textAlign: "center",
                                            fontSize: "18px",
                                            borderBottom: "1px solid #d1d5db",
                                            paddingBottom: "2px",
                                        }}
                                    >
                                        {item.quantity}
                                    </span>

                                    <button
                                        onClick={() =>
                                            updateQuantity(
                                                currentInvoice.id,
                                                item.id,
                                                item.quantity + 1
                                            )
                                        }
                                        style={{
                                            width: "32px",
                                            height: "32px",
                                            borderRadius: "50%",
                                            border: "none",
                                            background: "#e5e7eb",
                                            display: "flex",
                                            alignItems: "center",
                                            justifyContent: "center",
                                            cursor: "pointer",
                                        }}
                                    >
                                        <Plus size={16} color="#666" />
                                    </button>
                                </div>

                                {/* Giá */}
                                <div
                                    style={{
                                        display: "flex",
                                        alignItems: "center",
                                        gap: "80px",
                                    }}
                                >
                                    <span
                                        style={{
                                            minWidth: "90px",
                                            textAlign: "right",
                                        }}
                                    >
                                        {item.price.toLocaleString()}
                                    </span>

                                    <strong
                                        style={{
                                            minWidth: "90px",
                                            textAlign: "right",
                                        }}
                                    >
                                        {(item.price * item.quantity).toLocaleString()}
                                    </strong>
                                </div>

                            </div>
                            {showNote.includes(item.id) && (
                                <div
                                    style={{
                                        marginTop: "20px",
                                        paddingLeft: "80px",

                                    }}
                                >
                                    <input
                                        type="text"
                                        placeholder="Ghi chú..."
                                        onFocus={() => setFocusId(item.id)}
                                        onBlur={() => setFocusId(null)}
                                        style={{
                                            width: "100%",
                                            padding: "12px",
                                            border:
                                                focusId === item.id
                                                    ? "1px solid #3b82f6"
                                                    : "none",

                                            borderRadius: "8px",
                                            outline: "none",
                                        }}
                                    />
                                </div>
                            )}
                        </div>
                    ))}
                </div>

                {/* Card 2 */}
                <div
                    style={{
                        height: "80px",
                        flexShrink: 0,
                        background: "#fff",
                        borderRadius: "12px",
                        padding: "16px",
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
                    }}
                >
                    <input
                        type="text"
                        placeholder="📝 Ghi chú đơn hàng"
                        style={{
                            flex: 1,
                            height: "40px",
                            border: "1px  #d1d5db",
                            borderRadius: "8px",
                            padding: "0 12px",
                            outline: "none",
                        }}
                    />
                    <div
                        style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "30px",
                            minWidth: "350px",
                            justifyContent: "flex-end",
                        }}
                    >
                        <span>Tổng tiền hàng</span>

                        <span
                            style={{
                                minWidth: "30px",
                                textAlign: "center",
                                fontSize: "20px",
                            }}
                        >
                            {totalQuantity}
                        </span>

                        <span
                            style={{
                                minWidth: "120px",
                                textAlign: "right",
                                fontWeight: 700,
                                fontSize: "25px",
                            }}
                        >
                            {currentInvoice?.total.toLocaleString("vi-VN")} ₫
                        </span>
                    </div>
                </div>
            </div>

            {/* Right */}
            <div
                style={{
                    flex: 1,
                    background: "#fff",
                    borderRadius: "12px",
                    padding: "16px",
                    display: "flex",
                    flexDirection: "column",
                    boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
                }}
            >
                <div style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "12px",
                    marginBottom: "15px"
                }}>
                    <div style={{
                        flex: 1,
                        display: "flex",
                        alignItems: "center",
                        background: "#f3f4f6",
                        borderRadius: "10px",
                        padding: "0 10px",
                        height: "48px",
                    }}>
                        <Search size={18} color="#6b7280" />
                        <input
                            type="text"
                            placeholder="Tìm khách hàng (F4)"
                            style={{
                                flex: 1,
                                border: "none",
                                outline: "none",
                                background: "transparent",
                                marginLeft: "8px",
                                fontSize: "14px",
                            }}
                        />
                        <button
                            onClick={() => setOpenaddCustomer(true)}
                            style={{
                                width: "32px",
                                height: "32px",
                                borderRadius: "50%",
                                border: "none",
                                background: "#e5e7eb",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                cursor: "pointer",

                            }}
                        >
                            <Plus size={18} />
                        </button>
                        {openaddCustomer && (
                            <div
                                className="fixed inset-0 bg-black/30 flex items-center justify-center z-[9999]"
                                onClick={() => setOpenaddCustomer(false)}
                            >
                                <div
                                    style={{
                                        width: "1250px",
                                        height: "750px",
                                        background: "#fff",
                                        borderRadius: "16px",
                                        position: "relative",
                                        overflow: "hidden",
                                    }}
                                    onClick={(e) => e.stopPropagation()}
                                >
                                    {/* Header */}
                                    <div className="flex justify-between items-center px-8 py-6 border-b">
                                        <div>
                                            <span className="text-[20px] font-semibold">
                                                Thêm khách hàng
                                            </span>
                                            <span className="mx-2 text-gray-400">|</span>
                                            <span className="text-gray-500">
                                                Chi nhánh tạo: Chi nhánh trung tâm
                                            </span>
                                        </div>

                                        <button
                                            onClick={() => setOpenaddCustomer(false)}
                                            className="text-3xl text-gray-500 hover:text-black 
                                                text-3xl
                                                text-gray-500
                                                hover:text-red-500
                                                hover:rotate-90
                                                transition-all
                                                duration-300"
                                        >
                                            ×
                                        </button>
                                    </div>

                                    {/* Tabs */}
                                    <div style={{
                                        display: "flex",
                                        borderBottom: "1px solid #e5e5e5",
                                    }}>
                                        <button
                                            onClick={() => setActiveTab("general")}
                                            style={{
                                                padding: "16px 24px",
                                                border: "none",
                                                background: "transparent",
                                                color:
                                                    activeTab === "general"
                                                        ? "#1677ff"
                                                        : "#555",
                                                borderBottom:
                                                    activeTab === "general"
                                                        ? "2px solid #1677ff"
                                                        : "2px solid transparent",
                                                cursor: "pointer",
                                                fontSize: "16px",
                                            }}>
                                            Thông tin chung
                                        </button>

                                        <button
                                            onClick={() => setActiveTab("invoice")}
                                            style={{
                                                padding: "16px 24px",
                                                border: "none",
                                                background: "transparent",
                                                color:
                                                    activeTab === "invoice"
                                                        ? "#1677ff"
                                                        : "#555",
                                                borderBottom:
                                                    activeTab === "invoice"
                                                        ? "2px solid #1677ff"
                                                        : "2px solid transparent",
                                                cursor: "pointer",
                                                fontSize: "16px",
                                            }}>
                                            Thông tin xuất hóa đơn
                                        </button>
                                    </div>


                                    {/* Content */}
                                    <div style={{ padding: "30px" }}>
                                        {activeTab === "general" ? (
                                            <div
                                                style={{
                                                    display: "flex",
                                                    gap: "40px",
                                                }}
                                            >
                                                {/* Avatar */}
                                                <div
                                                    style={{
                                                        width: "180px",
                                                        display: "flex",
                                                        flexDirection: "column",
                                                        alignItems: "center",
                                                    }}
                                                >
                                                    <div
                                                        style={{
                                                            width: "120px",
                                                            height: "120px",
                                                            borderRadius: "50%",
                                                            background: "#eee",
                                                            overflow: "hidden",
                                                            display: "flex",
                                                            alignItems: "center",
                                                            justifyContent: "center",
                                                        }}
                                                    >
                                                        {avatar ? (
                                                            <img
                                                                src={avatar}
                                                                alt="avatar"
                                                                style={{
                                                                    width: "100%",
                                                                    height: "100%",
                                                                    objectFit: "cover",
                                                                }}
                                                            />
                                                        ) : (
                                                            <span style={{ fontSize: "50px" }}>👤</span>
                                                        )}
                                                    </div>

                                                    <input
                                                        type="file"
                                                        accept="image/*"
                                                        id="avatar-upload"
                                                        style={{ display: "none" }}
                                                        onChange={(e) => {
                                                            const file = e.target.files?.[0];
                                                            if (!file) return;

                                                            setAvatar(URL.createObjectURL(file));
                                                        }}
                                                    />

                                                    <button
                                                        onClick={() =>
                                                            document
                                                                .getElementById("avatar-upload")
                                                                ?.click()
                                                        }
                                                        className="
                                                            mt-5
                                                            px-5
                                                            py-2
                                                            border
                                                            border-blue-500
                                                            text-blue-500
                                                            rounded-lg
                                                            transition-all
                                                            duration-300
                                                            hover:bg-blue-500
                                                            hover:text-white
                                                            hover:shadow-lg
                                                            hover:-translate-y-1"
                                                    >
                                                        Chọn ảnh
                                                    </button>
                                                </div>

                                                {/* Form */}
                                                <div className="flex-1 grid grid-cols-2 gap-x-12 gap-y-6">

                                                    <div>

                                                        <label className="font-medium">

                                                            Mã khách hàng

                                                        </label>

                                                        <input

                                                            className="w-full border-b outline-none py-2"

                                                            placeholder="Mã mặc định"

                                                        />

                                                    </div>



                                                    <div>

                                                        <label className="font-medium">Nhóm</label>

                                                        <input

                                                            className="w-full border-b outline-none py-2"

                                                        />

                                                    </div>



                                                    <div>

                                                        <label className="font-medium">

                                                            Tên khách hàng

                                                        </label>

                                                        <input

                                                            className="w-full border-b outline-none py-2"

                                                            placeholder="Bắt buộc"

                                                        />

                                                    </div>



                                                    <div>

                                                        <label className="font-medium">

                                                            Ngày sinh

                                                        </label>

                                                        <input

                                                            type="date"

                                                            className="w-full border-b outline-none py-2"

                                                        />

                                                    </div>



                                                    <div>

                                                        <label className="font-medium">

                                                            Điện thoại

                                                        </label>

                                                        <input

                                                            className="w-full border-b outline-none py-2"

                                                        />

                                                    </div>



                                                    <div>

                                                        <label className="font-medium">

                                                            Email

                                                        </label>

                                                        <input

                                                            className="w-full border-b outline-none py-2"

                                                        />

                                                    </div>



                                                    <div>

                                                        <label className="font-medium">

                                                            Địa chỉ

                                                        </label>

                                                        <input

                                                            className="w-full border-b outline-none py-2"

                                                            placeholder="Số nhà, tòa nhà, ngõ, đường"

                                                        />

                                                    </div>



                                                    <div>

                                                        <label className="font-medium">

                                                            Facebook

                                                        </label>

                                                        <input

                                                            className="w-full border-b outline-none py-2"

                                                        />

                                                    </div>



                                                    <div>

                                                        <label className="font-medium">

                                                            Khu vực

                                                        </label>

                                                        <input

                                                            className="w-full border-b outline-none py-2"

                                                            placeholder="Chọn Tỉnh/TP - Quận/Huyện"

                                                        />

                                                    </div>



                                                    <div>

                                                        <label className="font-medium">

                                                            Ghi chú

                                                        </label>

                                                        <input

                                                            className="w-full border-b outline-none py-2"

                                                        />

                                                    </div>



                                                    <div>

                                                        <label className="font-medium">

                                                            Phường xã

                                                        </label>

                                                        <input

                                                            className="w-full border-b outline-none py-2"

                                                            placeholder="Chọn Phường/Xã"

                                                        />

                                                    </div>

                                                </div>
                                            </div>
                                        ) : (
                                            <div
                                                style={{
                                                    display: "grid",
                                                    gridTemplateColumns: "1fr 1fr",
                                                    gap: "24px 50px",
                                                }}
                                            >
                                                <div>
                                                    <label
                                                        style={{
                                                            display: "block",
                                                            marginBottom: "10px",
                                                            fontWeight: 600,
                                                        }}
                                                    >
                                                        Loại khách hàng
                                                    </label>

                                                    <div
                                                        style={{
                                                            display: "flex",
                                                            gap: "25px",
                                                        }}
                                                    >
                                                        <label>
                                                            <input
                                                                type="radio"
                                                                name="customerType"
                                                                defaultChecked
                                                            />{" "}
                                                            Cá nhân
                                                        </label>

                                                        <label>
                                                            <input
                                                                type="radio"
                                                                name="customerType"
                                                            />{" "}
                                                            Tổ chức/Hộ kinh doanh
                                                        </label>
                                                    </div>
                                                </div>

                                                <div></div>

                                                <div className="flex items-center gap-4">
                                                    <label className="w-36 font-medium text-gray-700">
                                                        Tên người mua
                                                    </label>
                                                    <input
                                                        className="flex-1 border-b outline-none py-2"
                                                        placeholder="Nhập tên người mua"
                                                    />
                                                </div>

                                                <div className="flex items-center gap-4">
                                                    <label className="w-36 font-medium text-gray-700">
                                                        Số CMND/CCCD
                                                    </label>
                                                    <input
                                                        className="flex-1 border-b outline-none py-2"
                                                        placeholder="Nhập CCCD/CMND"
                                                    />
                                                </div>

                                                <div className="flex items-center gap-4">
                                                    <label className="w-36 font-medium text-gray-700">
                                                        Mã số thuế
                                                    </label>

                                                    <div className="flex flex-1 gap-2">
                                                        <input
                                                            className="flex-1 border-b outline-none py-2"
                                                            placeholder="Nhập mã số thuế"
                                                            value={taxCode}
                                                            onChange={(e) => setTaxCode(e.target.value)}
                                                        />

                                                        <button
                                                            disabled={!taxCode.trim()}
                                                            className={`px-3 py-2 rounded-md text-white transition
                                                                    ${taxCode.trim()
                                                                    ? "bg-blue-500 hover:bg-blue-600 cursor-pointer"
                                                                    : "bg-gray-300 cursor-not-allowed"
                                                                }`}
                                                        >
                                                            Tra cứu MST
                                                        </button>
                                                    </div>
                                                </div>

                                                <div className="flex items-center gap-4">
                                                    <label className="w-36 font-medium text-gray-700">
                                                        Số hộ chiếu
                                                    </label>
                                                    <input
                                                        className="flex-1 border-b outline-none py-2"
                                                        placeholder="Nhập số hộ chiếu"
                                                    />
                                                </div>

                                                <div className="flex items-start gap-4">
                                                    <label className="w-36 font-medium text-gray-700 mt-2">
                                                        Địa chỉ
                                                    </label>
                                                    <textarea
                                                        className="flex-1 border-b outline-none"
                                                        placeholder="Nhập địa chỉ"
                                                        style={{
                                                            height: "70px",
                                                            resize: "none",
                                                        }}
                                                    />
                                                </div>

                                                <div className="flex items-center gap-4">
                                                    <label className="w-36 font-medium text-gray-700">
                                                        Email
                                                    </label>
                                                    <input
                                                        className="flex-1 border-b outline-none py-2"
                                                        placeholder="email@example.com"
                                                    />
                                                </div>

                                                <div className="flex items-center gap-4">
                                                    <label className="w-36 font-medium text-gray-700">
                                                        Tỉnh/Thành phố
                                                    </label>
                                                    <input
                                                        className="flex-1 border-b outline-none py-2"
                                                        placeholder="Chọn Tỉnh/Thành phố"
                                                    />
                                                </div>

                                                <div className="flex items-center gap-4">
                                                    <label className="w-36 font-medium text-gray-700">
                                                        Số điện thoại
                                                    </label>
                                                    <input
                                                        className="flex-1 border-b outline-none py-2"
                                                        placeholder="Nhập số điện thoại"
                                                    />
                                                </div>

                                                <div className="flex items-center gap-4">
                                                    <label className="w-36 font-medium text-gray-700">
                                                        Phường/Xã
                                                    </label>
                                                    <input
                                                        className="flex-1 border-b outline-none py-2"
                                                        placeholder="Chọn Phường/Xã"
                                                    />
                                                </div>

                                                <div className="flex items-center gap-4">
                                                    <label className="w-36 font-medium text-gray-700">
                                                        Tên ngân hàng
                                                    </label>
                                                    <select className="flex-1 border-b outline-none py-2 bg-transparent">
                                                        <option>Chọn ngân hàng</option>
                                                    </select>
                                                </div>

                                                <div></div>

                                                <div className="flex items-center gap-4">
                                                    <label className="w-36 font-medium text-gray-700">
                                                        STK ngân hàng
                                                    </label>
                                                    <input
                                                        className="flex-1 border-b outline-none py-2"
                                                        placeholder="Nhập số tài khoản"
                                                    />
                                                </div>

                                            </div>
                                        )}
                                    </div>

                                    {/* Footer */}
                                    <div className="absolute bottom-8 right-10 flex gap-4">
                                        <button
                                            onClick={() => setOpenaddCustomer(false)}
                                            className="px-8 py-3 border border-blue-500 text-blue-500 rounded-lg transition-all
                                                duration-300
                                                hover:bg-blue-50
                                                hover:shadow-md
                                                hover:-translate-y-0.5"
                                        >
                                            Bỏ qua
                                        </button>

                                        <button className="px-10 py-3 bg-blue-600 text-white rounded-lg   transition-all
                                            duration-300
                                            hover:bg-blue-700
                                            hover:shadow-xl
                                            hover:scale-105
                                            active:scale-95 ">
                                            Lưu
                                        </button>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                    <List
                        size={22}
                        style={{ cursor: "pointer" }}
                        onClick={() => setOpenFilter(true)}
                    />
                    <Drawer
                        title={
                            <span
                                style={{
                                    fontSize: "22px",
                                    fontWeight: "bold",
                                }}
                            >
                                Lọc theo nhóm hàng
                            </span>
                        }
                        placement="right"
                        size="large"
                        open={openFilter}
                        onClose={() => setOpenFilter(false)}
                        closable={{
                            placement: "end",
                        }}

                    >
                        <div className="flex flex-col h-full">
                            <div className="flex items-center gap-6">
                                <label className="font-medium text-lg min-w-[120px]">
                                    Nhóm hàng
                                </label>

                                <Input
                                    value={categorySearch}
                                    onChange={(e) => setCategorySearch(e.target.value)}
                                    placeholder="Tìm nhóm hàng"
                                    prefix={<SearchOutlined className="text-gray-400" />}
                                    style={{
                                        width: "100%",
                                        height: "40px",
                                        border: "none",
                                        boxShadow: "none",
                                        borderRadius: "12px",
                                        backgroundColor: "#F3F4F6",
                                        fontSize: "18px",
                                        paddingLeft: "10px",
                                    }}
                                />
                            </div>
                            <div className="flex-1 overflow-y-auto custom-tree">
                                <Tree
                                    checkable
                                    treeData={treeData}
                                    showLine={false}
                                    checkedKeys={checkedKeys}
                                    expandedKeys={expandedKeys}
                                    onCheck={(checked, info) => {
                                        let keys = checked as React.Key[];

                                        // Click "Tất Cả"
                                        if (info.node.key === "0") {
                                            if (info.checked) {
                                                setCheckedKeys(["0", ...allKeys]);
                                            } else {
                                                setCheckedKeys([]);
                                            }
                                            return;
                                        }

                                        // Nếu tất cả nhóm khác đều được chọn
                                        const isAllSelected = allKeys.every((k) =>
                                            keys.includes(k)
                                        );

                                        if (isAllSelected) {
                                            setCheckedKeys(["0", ...allKeys]);
                                        } else {
                                            setCheckedKeys(keys.filter((k) => k !== "0"));
                                        }
                                    }}

                                    onExpand={(keys, info) => {
                                        if (info.node.key === "0") {
                                            if (info.expanded) {
                                                setExpandedKeys([
                                                    "0",
                                                    ...getAllExpandableKeys(treeData),
                                                ]);
                                            } else {
                                                setExpandedKeys([]);
                                            }
                                        } else {
                                            setExpandedKeys(keys);
                                        }
                                    }}


                                />
                            </div>
                            <div className="border-t pt-5 flex justify-between items-center">
                                <button className=" flex items-center gap-2 text-blue-600 font-medium text-lg "
                                    onClick={() => { setCheckedKeys([]); setAppliedCategoryKeys([]); setCurrentPage(1); }}>
                                    <Trash2 size={20} />
                                    Xóa chọn tất cả
                                </button>

                                <div className="flex gap-4">
                                    <button
                                        className="px-8 py-3 border border-blue-500 text-blue-600 rounded-xl text-lg"
                                        onClick={() => setOpenFilter(false)}
                                    >
                                        Bỏ qua
                                    </button>

                                    <button
                                        onClick={() => { setAppliedCategoryKeys(checkedKeys); setCurrentPage(1); setOpenFilter(false); }}
                                        className="px-8 py-3 bg-blue-600 text-white rounded-xl text-lg"
                                    >
                                        Xong
                                    </button>
                                </div>
                            </div>
                        </div>

                    </Drawer>

                    <Funnel
                        size={22}
                        style={{ cursor: "pointer" }}
                    />

                    <ImageIcon
                        size={22}
                        style={{ cursor: "pointer" }}
                    />
                </div>

                {/* <div style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "8px"
                }}
            >
                    <div style={{
                        padding: "8px 12px",
                        background: "#f3f4f6",
                        borderRadius: "8px",
                        cursor: "pointer",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                    }}
                >
                    

                    </div>

                </div> */}



                <div
                    ref={productAreaRef}
                    style={{
                        flex: 1,
                        overflowY: "hidden",
                    }}
                >
                    {loadingProducts ? (
                        <div className="py-10 text-center text-gray-500">Đang tải sản phẩm...</div>
                    ) : loadError ? (
                        <div className="py-10 text-center text-red-500">{loadError}</div>
                    ) : currentProducts.length === 0 ? (
                        <div className="py-10 text-center text-gray-400">Không có sản phẩm nào</div>
                    ) : (
                    <div style={{
                        display: "grid",
                        gridTemplateColumns: "repeat(auto-fill, minmax(140px, 1fr))",
                        gap: "12px",
                    }}
                    >
                        {currentProducts.map((item) => (
                            <div key={item.id}
                                onClick={() =>
                                    addProduct(currentInvoiceId!, {
                                        id: item.id,
                                        ma: item.ma,
                                        name: item.name,
                                        price: item.price,
                                        images: item.images,
                                    })
                                }
                                style={{

                                    padding: "10px",
                                    border: "1px solid #e5e7eb",
                                    borderRadius: "8px",
                                    height: "150px",
                                    display: "flex",
                                    flexDirection: "column",
                                    cursor: "pointer",
                                }}>
                                {item.images ? (
                                    <img
                                        src={item.images}
                                        alt={item.name}
                                        style={{
                                            width: "60px",
                                            height: "60px",
                                            objectFit: "cover",
                                        }}
                                    />
                                ) : (
                                    <div className="w-[60px] h-[60px] rounded bg-gray-100 flex items-center justify-center text-gray-400">
                                        <ImageIcon size={24} />
                                    </div>
                                )}
                                <div
                                    style={{
                                        flex: 1,
                                        overflow: "hidden",
                                        display: "-webkit-box",
                                        WebkitLineClamp: 2,
                                        WebkitBoxOrient: "vertical",
                                    }}
                                >{item.name}</div>
                                <div style={{ color: "#1976d2", fontWeight: "bold" }}>
                                    {item.price.toLocaleString("vi-VN")}
                                </div>
                            </div>
                        ))}
                    </div>
                    )}
                </div>
                <div
                    style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        marginTop: "15px",
                        gap: "20px",
                    }}
                >
                    {/* Pagination */}
                    <div
                        style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "12px",
                        }}
                    >
                        <button
                            onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                            style={{
                                width: "30px",
                                height: "30px",
                                borderRadius: "50%",
                                border: "none",
                                background: "#f1f1f1",
                                cursor: "pointer",
                                fontSize: "14px",
                            }}
                        >
                            ◀
                        </button>

                        <span
                            style={{
                                fontSize: "19px",
                            }}
                        >
                            {currentPage}/{totalPages}
                        </span>

                        <button
                            onClick={() =>
                                setCurrentPage((p) => Math.min(totalPages, p + 1))
                            }
                            style={{
                                width: "30px",
                                height: "30px",
                                borderRadius: "50%",
                                border: "none",
                                background: "#f1f1f1",
                                cursor: "pointer",
                                fontSize: "14px",
                            }}
                        >
                            ▶
                        </button>
                    </div>

                    {/* Button thanh toán */}
                    <button
                        onClick={() => {
                            setDiscount(0);
                            setPaymentMethod("cash");
                            setCustomerPaid(totalAmount);
                            setOpenPayment(true);
                        }}
                        style={{
                            flex: 1,
                            maxWidth: "500px",
                            height: "55px",
                            border: "none",
                            borderRadius: "14px",
                            background: "#1976d2",
                            color: "#fff",
                            fontSize: "26px",
                            fontWeight: "bold",
                            cursor: "pointer",
                        }}
                    >
                        THANH TOÁN
                    </button>
                </div>
                {openPayment && (
                    <div
                        // onClick={() => setOpenPayment(false)}
                        style={{
                            position: "fixed",
                            inset: 0,
                            background: "rgba(0,0,0,0.3)",
                            zIndex: 9999,
                            display: "flex",
                            justifyContent: "flex-end",
                        }}
                    >
                        <div
                            onClick={(e) => e.stopPropagation()}
                            style={{
                                width: "560px",
                                height: "100vh",
                                background: "#fff",
                                display: "flex",
                                flexDirection: "column",
                            }}
                        >
                            {/* Header */}
                            <div
                                style={{
                                    padding: "18px 24px",
                                    borderBottom: "1px dashed #ddd",
                                    display: "flex",
                                    justifyContent: "space-between",
                                    alignItems: "center",
                                }}
                            >
                                <div style={{
                                    display: "flex",
                                    alignItems: "center",
                                    gap: "12px",
                                }}
                                >
                                    <div style={{
                                        position: "relative",
                                    }}>
                                        <div
                                            onClick={() => setShowSellerDropdown(!showSellerDropdown)}
                                            style={{
                                                display: "flex",
                                                alignItems: "center",
                                                gap: "6px",
                                                cursor: "pointer",
                                                padding: "8px 12px",
                                                background: "#f3f4f6",
                                                borderRadius: "8px",
                                            }}
                                        >


                                            <span style={{ fontSize: "15px" }}>
                                                {selectedSeller}
                                            </span>
                                            <ChevronDown
                                                size={16}
                                                color="#666"
                                            />
                                        </div>
                                        {showSellerDropdown && (
                                            <div
                                                style={{
                                                    position: "absolute",
                                                    top: "110%",
                                                    left: 0,
                                                    width: "260px",
                                                    background: "#fff",
                                                    borderRadius: "8px",
                                                    boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
                                                    padding: "10px",
                                                    zIndex: 1000,
                                                }}
                                            >
                                                {/* Search */}
                                                <div
                                                    style={{
                                                        display: "flex",
                                                        alignItems: "center",
                                                        border: "1px solid #d1d5db",
                                                        borderRadius: "6px",
                                                        padding: "8px",
                                                        marginBottom: "10px",
                                                    }}
                                                >
                                                    <input
                                                        type="text"
                                                        placeholder="Tìm người bán"
                                                        style={{
                                                            flex: 1,
                                                            border: "none",
                                                            outline: "none",
                                                        }}
                                                    />
                                                    <Search size={18} color="#666" />
                                                </div>

                                                {/* Danh sách */}
                                                {sellers.map((seller) => (
                                                    <div
                                                        key={seller}
                                                        onClick={() => {
                                                            setSelectedSeller(seller);
                                                            setShowSellerDropdown(false);
                                                        }}
                                                        style={{
                                                            display: "flex",
                                                            justifyContent: "space-between",
                                                            alignItems: "center",
                                                            padding: "12px",
                                                            borderRadius: "6px",
                                                            cursor: "pointer",
                                                            background:
                                                                selectedSeller === seller
                                                                    ? "#dbeafe"
                                                                    : "transparent",
                                                        }}
                                                    >
                                                        <span>{seller}</span>

                                                        {selectedSeller === seller && (
                                                            <Check size={18} color="#2563eb" />
                                                        )}
                                                    </div>
                                                ))}
                                            </div>
                                        )}

                                    </div>
                                    <div style={{
                                        position: "relative",
                                    }}>
                                        <div
                                            onClick={() => setShowPaymentDropdown(!showPaymentDropdown)}
                                            style={{
                                                display: "flex",
                                                gap: "6px",
                                                cursor: "pointer",
                                                padding: "8px 12px",
                                                background: "#f3f4f6",
                                                borderRadius: "8px",
                                            }}
                                        >
                                            <DirectionsRunOutlinedIcon />

                                            <ChevronDown
                                                size={16}
                                                color="#666"
                                            />
                                        </div>
                                        {showPaymentDropdown && (
                                            <div
                                                style={{
                                                    position: "absolute",
                                                    top: "110%",
                                                    left: 0,
                                                    width: "260px",
                                                    background: "#fff",
                                                    borderRadius: "8px",
                                                    boxShadow:
                                                        "0 4px 12px rgba(0,0,0,0.15)",
                                                    padding: "10px",
                                                    zIndex: 1000,
                                                }}
                                            >
                                                {/* Search */}
                                                <div
                                                    style={{
                                                        display: "flex",
                                                        alignItems: "center",
                                                        border: "1px solid #d1d5db",
                                                        borderRadius: "6px",
                                                        padding: "8px",
                                                        marginBottom: "10px",
                                                    }}
                                                >
                                                    <input
                                                        type="text"
                                                        placeholder="Tìm kênh bán"
                                                        style={{
                                                            flex: 1,
                                                            border: "none",
                                                            outline: "none",
                                                        }}
                                                    />
                                                    <Search size={18} color="#666" />
                                                </div>

                                                {salesTypes.map((type) => (
                                                    <div
                                                        key={type}
                                                        onClick={() => {
                                                            setSelectedSalesType(type);
                                                            setShowPaymentDropdown(false);
                                                        }}
                                                        style={{
                                                            display: "flex",
                                                            justifyContent: "space-between",
                                                            alignItems: "center",
                                                            padding: "12px",
                                                            borderRadius: "6px",
                                                            cursor: "pointer",
                                                            background:
                                                                selectedSalesType === type
                                                                    ? "#dbeafe"
                                                                    : "transparent",
                                                        }}
                                                    >
                                                        <span>{type}</span>


                                                        {selectedSalesType === type && (
                                                            <Check
                                                                size={18}
                                                                color="#2563eb"
                                                            />
                                                        )}
                                                    </div>
                                                ))}
                                                <div
                                                    onClick={() => {
                                                        setShowChannelModal(true);
                                                        setShowPaymentDropdown(false);
                                                    }}
                                                    style={{
                                                        marginTop: "10px",
                                                        padding: "12px",
                                                        textAlign: "center",
                                                        background: "#f3f4f6",
                                                        borderRadius: "6px",
                                                        cursor: "pointer",
                                                        fontWeight: 500,
                                                    }}
                                                >
                                                    + Thêm kênh bán
                                                </div>


                                            </div>

                                        )}
                                    </div>
                                    {showChannelModal && (
                                        <div
                                            style={{
                                                position: "fixed",
                                                inset: 0,
                                                background: "rgba(0,0,0,0.45)",
                                                display: "flex",
                                                justifyContent: "center",
                                                alignItems: "center",
                                                zIndex: 9999,
                                            }}
                                        >
                                            <div
                                                style={{
                                                    width: "640px",
                                                    background: "#fff",
                                                    borderRadius: "20px",
                                                    padding: "28px 36px",
                                                    position: "relative",
                                                    boxShadow: "0 8px 24px rgba(0,0,0,0.15)",
                                                }}
                                            >
                                                {/* Nút đóng */}
                                                <button
                                                    onClick={() => setShowChannelModal(false)}
                                                    style={{
                                                        position: "absolute",
                                                        top: "16px",
                                                        right: "20px",
                                                        border: "none",
                                                        background: "transparent",
                                                        fontSize: "34px",
                                                        color: "#8c8c8c",
                                                        cursor: "pointer",
                                                        lineHeight: 1,
                                                    }}
                                                >
                                                    ×
                                                </button>

                                                {/* Tiêu đề */}
                                                <h2
                                                    style={{
                                                        margin: 0,
                                                        marginBottom: "30px",
                                                        fontSize: "18px",
                                                        fontWeight: 600,
                                                        color: "#222",
                                                    }}
                                                >
                                                    Thêm kênh bán
                                                </h2>

                                                {/* Body */}
                                                <div
                                                    style={{
                                                        display: "flex",
                                                        gap: "24px",
                                                    }}
                                                >
                                                    {/* Icon */}
                                                    <div
                                                        style={{
                                                            width: "96px",
                                                            height: "96px",
                                                            border: "1px dashed #cfcfcf",
                                                            borderRadius: "4px",
                                                            display: "flex",
                                                            justifyContent: "center",
                                                            alignItems: "center",
                                                            flexShrink: 0,
                                                        }}
                                                    >
                                                        <ShoppingCartIcon
                                                            style={{
                                                                fontSize: "60px",
                                                                color: "#111827",
                                                            }}
                                                        />
                                                    </div>

                                                    {/* Form */}
                                                    <div
                                                        style={{
                                                            flex: 1,
                                                        }}
                                                    >
                                                        {/* Tên */}
                                                        <div
                                                            style={{
                                                                display: "flex",
                                                                alignItems: "center",
                                                                marginBottom: "26px",
                                                            }}
                                                        >
                                                            <div
                                                                style={{
                                                                    width: "80px",
                                                                    fontSize: "16px",
                                                                    fontWeight: 600,
                                                                    color: "#333",
                                                                }}
                                                            >
                                                                Tên
                                                            </div>

                                                            <input
                                                                placeholder=""
                                                                style={{
                                                                    flex: 1,
                                                                    border: "none",
                                                                    borderBottom: "2px solid #1976d2",
                                                                    outline: "none",
                                                                    fontSize: "15px",
                                                                    padding: "8px 0",
                                                                }}
                                                            />
                                                        </div>

                                                        {/* Mô tả */}
                                                        <div
                                                            style={{
                                                                display: "flex",
                                                                alignItems: "center",
                                                            }}
                                                        >
                                                            <div
                                                                style={{
                                                                    width: "80px",
                                                                    fontSize: "16px",
                                                                    fontWeight: 600,
                                                                    color: "#333",
                                                                }}
                                                            >
                                                                Mô tả
                                                            </div>

                                                            <input
                                                                placeholder=""
                                                                style={{
                                                                    flex: 1,
                                                                    border: "none",
                                                                    borderBottom: "1px solid #d9d9d9",
                                                                    outline: "none",
                                                                    fontSize: "15px",
                                                                    padding: "8px 0",
                                                                }}
                                                            />
                                                        </div>
                                                    </div>
                                                </div>

                                                {/* Footer */}
                                                <div
                                                    style={{
                                                        display: "flex",
                                                        justifyContent: "flex-end",
                                                        gap: "18px",
                                                        marginTop: "48px",
                                                    }}
                                                >
                                                    <button
                                                        onClick={() => setShowChannelModal(false)}
                                                        style={{
                                                            width: "118px",
                                                            height: "44px",
                                                            border: "1px solid #1976d2",
                                                            background: "#fff",
                                                            color: "#1976d2",
                                                            borderRadius: "10px",
                                                            fontSize: "16px",
                                                            fontWeight: 500,
                                                            cursor: "pointer",
                                                        }}
                                                    >
                                                        Bỏ qua
                                                    </button>

                                                    <button
                                                        style={{
                                                            width: "118px",
                                                            height: "44px",
                                                            border: "none",
                                                            background: "#1976d2",
                                                            color: "#fff",
                                                            borderRadius: "10px",
                                                            fontSize: "16px",
                                                            fontWeight: 500,
                                                            cursor: "pointer",
                                                        }}
                                                    >
                                                        Lưu
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    )}
                                </div>
                                <span
                                    style={{
                                        fontSize: "18px",
                                        color: "#666",
                                        marginLeft: "70px",
                                        fontWeight: "bold",
                                    }}
                                >
                                    {formattedDateTime}
                                </span>







                                <button
                                    onClick={() => setOpenPayment(false)}
                                    style={{
                                        border: "none",
                                        background: "none",
                                        fontSize: "28px",
                                        cursor: "pointer",
                                    }}
                                >
                                    ×
                                </button>
                            </div>

                            {/* Body */}
                            <div
                                style={{
                                    flex: 1,
                                    padding: "24px",
                                    overflowY: "auto",
                                }}
                            >
                                <h2
                                    style={{
                                        fontSize: "25px",
                                        marginBottom: "30px",
                                        fontWeight: 700,
                                    }}
                                >
                                    Khách lẻ
                                </h2>

                                {/* Tổng tiền */}
                                <div
                                    style={{
                                        display: "flex",
                                        justifyContent: "space-between",
                                        marginBottom: "18px",
                                        fontSize: "18px",
                                    }}
                                >
                                    <div style={{ display: "flex", gap: "28px" }}>
                                        <span>Tổng tiền hàng</span>
                                        <span>{totalQuantity}</span>
                                    </div>
                                    <span>{totalAmount.toLocaleString("en-US")}</span>
                                </div>

                                {/* Giảm giá */}
                                <div
                                    style={{
                                        display: "flex",
                                        justifyContent: "space-between",
                                        alignItems: "center",
                                        marginBottom: "18px",
                                        fontSize: "18px",
                                    }}
                                >
                                    <span>Giảm giá</span>

                                    <input
                                        type="text"
                                        value={discount ? discount.toLocaleString("en-US") : ""}
                                        placeholder="0"
                                        onChange={(e) => {
                                            const val = Number(e.target.value.replace(/\D/g, "")) || 0;
                                            const nextDiscount = Math.min(val, totalAmount);
                                            setDiscount(nextDiscount);
                                            setCustomerPaid(Math.max(0, totalAmount - nextDiscount));
                                        }}
                                        style={{
                                            width: "120px",
                                            border: "none",
                                            borderBottom: "1px solid #ccc",
                                            outline: "none",
                                            textAlign: "right",
                                            fontSize: "20px",
                                            padding: "4px 0",
                                            background: "transparent",
                                        }}
                                    />
                                </div>

                                {/* Khách cần trả */}
                                <div
                                    style={{
                                        display: "flex",
                                        justifyContent: "space-between",
                                        marginBottom: "20px",
                                        fontSize: "18px",
                                    }}
                                >
                                    <strong>Khách cần trả</strong>
                                    <strong
                                        style={{
                                            color: "#1677ff",
                                            fontSize: "25px",
                                        }}
                                    >
                                        {payableAmount.toLocaleString("en-US")}
                                    </strong>
                                </div>

                                {/* Khách thanh toán */}
                                <div style={{ marginBottom: "25px" }}>
                                    <div
                                        style={{
                                            display: "flex",
                                            justifyContent: "space-between",
                                            alignItems: "center",
                                            fontSize: "18px",
                                        }}
                                    >
                                        <strong>Khách thanh toán</strong>

                                        <input
                                            type="text"
                                            value={customerPaid ? customerPaid.toLocaleString("en-US") : ""}
                                            placeholder="0"
                                            onChange={(e) => {
                                                const val = Number(e.target.value.replace(/\D/g, "")) || 0;
                                                setCustomerPaid(val);
                                            }}
                                            style={{
                                                width: "180px",
                                                border: "none",
                                                borderBottom: "1px solid #ccc",
                                                textAlign: "right",
                                                fontSize: "26px",
                                                outline: "none",
                                            }}
                                        />
                                    </div>
                                </div>

                                {/* Phương thức */}
                                <div
                                    style={{
                                        display: "flex",
                                        justifyContent: "space-between",
                                        alignItems: "center",
                                        paddingTop: "10px",
                                        marginLeft: "40px",
                                        paddingBottom: "20px",
                                        
                                    }}
                                >
                                    <RadioGroup
                                        row
                                        value={paymentMethod}
                                        onChange={(e) => {
                                            const next = e.target.value;
                                            setPaymentMethod(next);
                                            if (next !== "cash") setCustomerPaid(payableAmount);
                                        }}
                                    >
                                        <FormControlLabel
                                            value="cash"
                                            control={<Radio size="medium" />}
                                            label="Tiền mặt"
                                        />
                                        <FormControlLabel
                                            value="bank"
                                            control={<Radio size="medium" />}
                                            label="Chuyển khoản"
                                        />
                                        <FormControlLabel
                                            value="card"
                                            control={<Radio size="medium" />}
                                            label="Thẻ"
                                        />
                                        <FormControlLabel
                                            value="wallet"
                                            control={<Radio size="medium" />}
                                            label="Ví"
                                        />
                                    </RadioGroup>

                                    <IconButton size="small">
                                        <MoreVertIcon />
                                    </IconButton>
                                </div>

                                {/* Nút tiền nhanh */}
                                {paymentMethod === "cash" && (
                                    <>
                                        <div
                                            style={{
                                                background: "#f5f5f5",
                                                borderRadius: "10px",
                                                padding: "16px",
                                                display: "flex",
                                                flexWrap: "wrap",
                                                gap: "12px",
                                            }}
                                        >
                                            {cashSuggestions.map((money) => {
                                                const active = customerPaid === money;
                                                return (
                                                    <button
                                                        key={money}
                                                        type="button"
                                                        onClick={() => setCustomerPaid(money)}
                                                        style={{
                                                            padding: "10px 24px",
                                                            border: `1px solid ${active ? "#1677ff" : "#d9d9d9"}`,
                                                            borderRadius: "999px",
                                                            background: active ? "#1677ff" : "#fff",
                                                            color: active ? "#fff" : "#111827",
                                                            fontWeight: active ? 600 : 400,
                                                            cursor: "pointer",
                                                            fontSize: "18px",
                                                        }}
                                                    >
                                                        {money.toLocaleString("en-US")}
                                                    </button>
                                                );
                                            })}
                                        </div>

                                        {/* Tiền thừa trả khách */}
                                        <div
                                            style={{
                                                display: "flex",
                                                justifyContent: "space-between",
                                                alignItems: "center",
                                                marginTop: "20px",
                                                fontSize: "18px",
                                            }}
                                        >
                                            <span>Tiền thừa trả khách</span>
                                            <span style={{ fontSize: "20px", fontWeight: 500 }}>
                                                {changeAmount.toLocaleString("en-US")}
                                            </span>
                                        </div>
                                    </>
                                )}
                            </div>

                            {/* Footer */}
                            <div
                                style={{
                                    padding: "20px 24px",
                                    borderTop: "1px solid #eee",
                                }}
                            >
                                <button
                                    style={{
                                        width: "100%",
                                        height: "60px",
                                        background: "#1677ff",
                                        color: "#fff",
                                        border: "none",
                                        borderRadius: "14px",
                                        fontSize: "22px",
                                        fontWeight: 700,
                                        cursor: "pointer",
                                    }}
                                >
                                    THANH TOÁN
                                </button>
                            </div>
                        </div>
                    </div>
                )}
                {openDetail && selectedItem && (() => {
                    const detailProduct = products.find((p) => p.id === selectedItem.id);
                    const stockCount = detailProduct?.stock ?? selectedItem.stock ?? 0;
                    const brandName = detailProduct?.brand || selectedItem.brand || "";
                    const locationName = detailProduct?.location || selectedItem.location || "";

                    return (
                        <div
                            onClick={() => setOpenDetail(false)}
                            style={{
                                position: "fixed",
                                inset: 0,
                                background: "rgba(0,0,0,0.3)",
                                zIndex: 9999,
                                display: "flex",
                                justifyContent: "flex-end",
                            }}
                        >
                            <div
                                onClick={(e) => e.stopPropagation()}
                                style={{
                                    width: "960px",
                                    maxWidth: "100vw",
                                    height: "100vh",
                                    background: "#fff",
                                    display: "flex",
                                    flexDirection: "column",
                                    borderTopLeftRadius: "16px",
                                    borderBottomLeftRadius: "16px",
                                    overflow: "hidden",
                                    boxShadow: "0 8px 24px rgba(0,0,0,0.15)",
                                }}
                            >
                                {/* Header */}
                                <div
                                    style={{
                                        padding: "20px 36px",
                                        display: "flex",
                                        justifyContent: "space-between",
                                        alignItems: "center",
                                    }}
                                >
                                    <h2 style={{ margin: 0, fontSize: "24px", fontWeight: 600 }}>
                                        {selectedItem.name}
                                    </h2>

                                    <button
                                        onClick={() => setOpenDetail(false)}
                                        className="text-3xl text-gray-500 hover:text-red-500 hover:rotate-90 transition-all duration-300"
                                    >
                                        ×
                                    </button>
                                </div>

                                {/* Tabs */}
                                <div
                                    style={{
                                        display: "flex",
                                        gap: "36px",
                                        padding: "0 36px",
                                        borderBottom: "1px solid #eee",
                                    }}
                                >
                                    <div
                                        style={{
                                            padding: "12px 0",
                                            color: "#1677ff",
                                            borderBottom: "2px solid #1677ff",
                                            fontWeight: 600,
                                        }}
                                    >
                                        Thông tin chung
                                    </div>
                                    <div style={{ padding: "12px 0", color: "#999" }}>
                                        Mô tả chi tiết
                                    </div>
                                </div>

                                {/* Body */}
                                <div
                                    style={{
                                        flex: 1,
                                        overflowY: "auto",
                                        display: "flex",
                                        gap: "44px",
                                        padding: "36px",
                                    }}
                                >
                                    <div style={{ width: "280px", textAlign: "center", flexShrink: 0 }}>
                                        {selectedItem.images ? (
                                            <img
                                                src={selectedItem.images}
                                                alt={selectedItem.name}
                                                style={{ width: "100%", maxHeight: "280px", objectFit: "contain" }}
                                            />
                                        ) : (
                                            <div className="w-full h-[240px] rounded-lg bg-gray-100 flex items-center justify-center text-gray-400">
                                                <ImageIcon size={48} />
                                            </div>
                                        )}
                                        <div style={{ marginTop: "16px", fontSize: "12px", color: "#999" }}>
                                            {selectedItem.ma}
                                        </div>
                                    </div>

                                    <div style={{ flex: 1 }}>
                                        <div style={{ display: "flex", alignItems: "center", gap: "24px", marginBottom: "24px" }}>
                                            <span style={{ fontSize: "18px", fontWeight: 600 }}>Giá bán:</span>
                                            <span style={{ color: "#1677ff", fontSize: "24px", fontWeight: 700 }}>
                                                {Number(selectedItem.price).toLocaleString("en-US")}
                                            </span>
                                        </div>

                                        <div style={{ display: "flex", alignItems: "center", gap: "14px", marginBottom: "28px" }}>
                                            <span style={{ width: "95px", fontWeight: 600 }}>Số lượng:</span>

                                            <button
                                                type="button"
                                                onClick={() => { if (detailQty > 1) setDetailQty(detailQty - 1); }}
                                                style={{
                                                    width: "34px",
                                                    height: "34px",
                                                    borderRadius: "50%",
                                                    border: "1px solid #ddd",
                                                    background: "#f5f5f5",
                                                    cursor: "pointer",
                                                }}
                                            >
                                                -
                                            </button>

                                            <input
                                                value={detailQty}
                                                readOnly
                                                style={{
                                                    width: "56px",
                                                    textAlign: "center",
                                                    border: "none",
                                                    borderBottom: "1px solid #ddd",
                                                    fontSize: "18px",
                                                    outline: "none",
                                                }}
                                            />

                                            <button
                                                type="button"
                                                onClick={() => setDetailQty(detailQty + 1)}
                                                style={{
                                                    width: "34px",
                                                    height: "34px",
                                                    borderRadius: "50%",
                                                    border: "1px solid #ddd",
                                                    background: "#f5f5f5",
                                                    cursor: "pointer",
                                                }}
                                            >
                                                +
                                            </button>

                                            <span><b>Tồn:</b> {stockCount}</span>
                                            <span style={{ color: "#ddd" }}>|</span>
                                            <span><b>Có thể bán:</b> {stockCount}</span>
                                        </div>

                                        <div style={{ padding: "16px 0", borderBottom: "1px dashed #ddd", display: "flex" }}>
                                            <div style={{ width: "120px", fontWeight: 600 }}>Thương hiệu:</div>
                                            <div>{brandName}</div>
                                        </div>

                                        <div style={{ padding: "16px 0", borderBottom: "1px dashed #ddd", display: "flex" }}>
                                            <div style={{ width: "120px", fontWeight: 600 }}>Vị trí:</div>
                                            <div>{locationName}</div>
                                        </div>
                                    </div>
                                </div>

                                {/* Footer */}
                                <div
                                    style={{
                                        borderTop: "1px solid #eee",
                                        padding: "16px 36px",
                                        display: "flex",
                                        justifyContent: "flex-end",
                                        gap: "12px",
                                    }}
                                >
                                    <button
                                        type="button"
                                        onClick={() => setOpenDetail(false)}
                                        style={{
                                            padding: "10px 28px",
                                            border: "1px solid #d9d9d9",
                                            background: "#fff",
                                            color: "#333",
                                            borderRadius: "8px",
                                            cursor: "pointer",
                                        }}
                                    >
                                        Bỏ qua
                                    </button>

                                    <button
                                        type="button"
                                        onClick={() => {
                                            if (currentInvoice) {
                                                updateQuantity(currentInvoice.id, selectedItem.id, detailQty);
                                            }
                                            setOpenDetail(false);
                                        }}
                                        style={{
                                            padding: "10px 36px",
                                            border: "none",
                                            background: "#1677ff",
                                            color: "#fff",
                                            borderRadius: "8px",
                                            cursor: "pointer",
                                        }}
                                    >
                                        Xong
                                    </button>
                                </div>
                            </div>
                        </div>
                    );
                })()}
            </div>
        </div>
    );
};

export default Normalsale;