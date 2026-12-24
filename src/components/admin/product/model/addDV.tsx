"use client";

import React, { useRef, useState } from "react";
import { X, ChevronDown, ChevronUp, Plus, Tag, Image as ImageIcon, Info, AlignLeft, AlignCenter, AlignRight, AlignJustify, List, ListOrdered, IndentIncrease, Link, Bold, Italic, Underline, Pin, Trash2, Pencil,} from "lucide-react";

interface AddComboProps {
    onClose?: () => void;
    title?: string;
}

const AddDV = ({ onClose, title = "Tạo dịch vụ" }: AddComboProps) => {
    const [activeTab, setActiveTab] = useState<"info" | "description">("info");
    const [showPrice, setShowPrice] = useState(true);
    const [showUnit, setShowUnit] = useState(true);
    const [directSale, setDirectSale] = useState(true);

    // Hình ảnh
    const [images, setImages] = useState<{ id: string; file: File; url: string }[]>([]);
    const [mainImage, setMainImage] = useState<{ id: string; file: File; url: string } | null>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);

    // Thông tin cơ bản
    const [code, setCode] = useState("");
    const [barcode, setBarcode] = useState("");
    const [name, setName] = useState("");

    // Nhóm hàng
    const [showCategoryModal, setShowCategoryModal] = useState(false);
    const [categoryName, setCategoryName] = useState("");
    const [parentCategory, setParentCategory] = useState("");
    const [categories, setCategories] = useState<string[]>([]);
    const [selectedCategory, setSelectedCategory] = useState("");

    // Thương hiệu
    const [showBrandModal, setShowBrandModal] = useState(false);
    const [brandName, setBrandName] = useState("");
    const [brands, setBrands] = useState<string[]>([]);
    const [selectedBrand, setSelectedBrand] = useState("");

    // Giá vốn, giá bán
    const [costPrice, setCostPrice] = useState("0");
    const [price, setPrice] = useState("0");

    // Đơn vị tính
    const [baseUnit, setBaseUnit] = useState("");
    const [units, setUnits] = useState<
        { id: number; name: string; conversion: string; price: string; directSale: boolean }[]
    >([]);

    // Thuộc tính
    const [showAttributeModal, setShowAttributeModal] = useState(false);
    const [attributeName, setAttributeName] = useState("");
    const [attributes, setAttributes] = useState<string[]>([]);
    const [attributeRows, setAttributeRows] = useState<{ id: number; selected: string; value: string }[]>([
        { id: 1, selected: "", value: "" },
    ]);
    const [openAttributeDropdown, setOpenAttributeDropdown] = useState<number | null>(null);
    const [attributeRowIdForCreate, setAttributeRowIdForCreate] = useState<number | null>(null);

    // Chỉnh sửa & Xóa thuộc tính
    const [showEditAttributeModal, setShowEditAttributeModal] = useState(false);
    const [editingAttribute, setEditingAttribute] = useState("");
    const [editAttributeName, setEditAttributeName] = useState("");
    const [showDeleteAttributeModal, setShowDeleteAttributeModal] = useState(false);

    // Dropdown lưu thêm tùy chọn ở footer
    const [showSaveDropdown, setShowSaveDropdown] = useState(false);

    // Mô tả & Ghi chú
    const [formatStyle, setFormatStyle] = useState("Format");
    const descriptionEditorRef = useRef<HTMLDivElement>(null);
    const noteEditorRef = useRef<HTMLDivElement>(null);

    const handleFormat = (command: string, value: string | undefined = undefined) => {
        if (typeof document !== "undefined") {
            document.execCommand(command, false, value);
        }
    };

    const handleImages = (type: string, value: any) => {
        if (type === "add") {
            const files = Array.from(value as FileList).filter(
                (file) => file.type.startsWith("image/") && file.size <= 2 * 1024 * 1024
            );
            setImages((prev) => {
                const newImages = files.slice(0, 4 - prev.length).map((file) => ({
                    id: crypto.randomUUID(),
                    file,
                    url: URL.createObjectURL(file),
                }));
                const updated = [...prev, ...newImages];
                setMainImage((current) => current || updated[0] || null);
                return updated;
            });
        }
        if (type === "main") {
            setMainImage(value);
        }
        if (type === "delete") {
            setImages((prev) => {
                const updated = prev.filter((img) => img.id !== value);
                setMainImage((current) => (current?.id === value ? updated[0] || null : current));
                return updated;
            });
        }
    };

    return (
        <div className="fixed inset-0 z-[9999] bg-black/50 flex items-center justify-center p-4">
            <div className="bg-white w-full max-w-[1200px] h-[95vh] rounded-xl shadow-2xl flex flex-col overflow-hidden">
                {/* HEADER */}
                <div className="px-6 pt-4 shrink-0 bg-white">
                    <div className="flex items-center justify-between">
                        <h2 className="text-lg font-semibold text-gray-900">{title}</h2>
                        <button
                            type="button"
                            onClick={onClose}
                            className="p-1 text-gray-400 hover:text-gray-700 transition-colors"
                        >
                            <X size={20} />
                        </button>
                    </div>

                    {/* TABS */}
                    <div className="flex gap-8 mt-4 border-b border-gray-200">
                        <button
                            type="button"
                            onClick={() => setActiveTab("info")}
                            className={`pb-3 text-sm font-medium transition-colors ${
                                activeTab === "info"
                                    ? "text-blue-600 border-b-2 border-blue-600"
                                    : "text-gray-600 hover:text-gray-900"
                            }`}
                        >
                            Thông tin
                        </button>
                        <button
                            type="button"
                            onClick={() => setActiveTab("description")}
                            className={`pb-3 text-sm font-medium transition-colors ${
                                activeTab === "description"
                                    ? "text-blue-600 border-b-2 border-blue-600"
                                    : "text-gray-600 hover:text-gray-900"
                            }`}
                        >
                            Mô tả
                        </button>
                    </div>
                </div>

                {/* BODY */}
                <div className="flex-1 overflow-y-auto px-6 py-4">
                    {activeTab === "info" ? (
                        <>
                            {/* THÔNG TIN CƠ BẢN */}
                            <div className="grid grid-cols-1 lg:grid-cols-[1fr_1fr_240px] gap-x-5 gap-y-3 mb-5">
                                {/* MÃ HÀNG */}
                                <div>
                                    <label className="block text-[13px] text-gray-700 mb-1.5 font-normal">
                                        Mã hàng
                                    </label>
                                    <input
                                        type="text"
                                        value={code}
                                        onChange={(e) => setCode(e.target.value)}
                                        placeholder="Tự động"
                                        className="w-full h-[36px] px-3 border border-gray-300 rounded-lg text-sm outline-none focus:border-blue-500 transition-colors"
                                    />
                                </div>

                                {/* MÃ VẠCH */}
                                <div>
                                    <label className="block text-[13px] text-gray-700 mb-1.5 font-normal">
                                        Mã vạch
                                    </label>
                                    <input
                                        type="text"
                                        value={barcode}
                                        onChange={(e) => setBarcode(e.target.value)}
                                        placeholder="Nhập mã vạch"
                                        className="w-full h-[36px] px-3 border border-gray-300 rounded-lg text-sm outline-none focus:border-blue-500 transition-colors"
                                    />
                                </div>

                                {/* HÌNH ẢNH (Spans 3 rows) */}
                                <div className="lg:row-span-3 flex gap-2 h-[180px]">
                                    {/* KHUNG ẢNH CHÍNH */}
                                    <div className="flex-1 min-w-0 border border-dashed border-gray-300 rounded-lg bg-gray-50 relative overflow-hidden flex items-center justify-center">
                                        {mainImage ? (
                                            <>
                                                <img
                                                    src={mainImage.url}
                                                    className="w-full h-full object-contain p-1"
                                                    alt="Ảnh chính"
                                                />
                                                <button
                                                    type="button"
                                                    onClick={() => handleImages("delete", mainImage.id)}
                                                    className="absolute top-1.5 right-1.5 w-6 h-6 bg-white/90 hover:bg-white rounded-full shadow flex items-center justify-center text-gray-600 hover:text-red-600 transition-colors"
                                                    title="Xóa ảnh"
                                                >
                                                    <X size={14} />
                                                </button>
                                            </>
                                        ) : (
                                            <button
                                                type="button"
                                                onClick={() => fileInputRef.current?.click()}
                                                className="w-full h-full flex flex-col items-center justify-center p-3 hover:bg-gray-100/70 transition-colors"
                                            >
                                                <div className="w-10 h-10 rounded-full flex items-center justify-center mb-2">
                                                    <ImageIcon size={38} className="text-gray-300" />
                                                </div>
                                                <span className="text-xs font-medium border border-gray-300 rounded-md px-3 py-1.5 bg-white text-gray-700 shadow-sm">
                                                    Thêm ảnh
                                                </span>
                                                <span className="text-[11px] text-gray-500 mt-2">
                                                    Mỗi ảnh không quá 2 MB
                                                </span>
                                            </button>
                                        )}
                                    </div>

                                    {/* CỘT 4 Ô ẢNH THUMBNAIL */}
                                    <div className="w-[42px] shrink-0 flex flex-col justify-between">
                                        {[0, 1, 2, 3].map((index) => {
                                            const subImages = images.filter((img) => img.id !== mainImage?.id);
                                            const img = subImages[index];

                                            if (img) {
                                                return (
                                                    <div
                                                        key={img.id}
                                                        className="relative w-[42px] h-[40px] border border-gray-300 rounded-md overflow-hidden group bg-white"
                                                    >
                                                        <img
                                                            src={img.url}
                                                            className="w-full h-full object-cover"
                                                            alt={`Ảnh phụ ${index + 1}`}
                                                        />
                                                        <button
                                                            type="button"
                                                            onClick={() => handleImages("main", img)}
                                                            className="absolute bottom-0 right-0 bg-white/90 rounded-tl p-0.5 opacity-0 group-hover:opacity-100 text-blue-600 hover:text-blue-800"
                                                            title="Đặt làm ảnh chính"
                                                        >
                                                            <Pin size={11} />
                                                        </button>
                                                        <button
                                                            type="button"
                                                            onClick={() => handleImages("delete", img.id)}
                                                            className="absolute top-0 right-0 bg-white/90 rounded-bl p-0.5 opacity-0 group-hover:opacity-100 text-red-500 hover:text-red-700"
                                                            title="Xóa"
                                                        >
                                                            <X size={11} />
                                                        </button>
                                                    </div>
                                                );
                                            }

                                            return (
                                                <button
                                                    key={index}
                                                    type="button"
                                                    onClick={() => fileInputRef.current?.click()}
                                                    className="w-[42px] h-[40px] border border-gray-200 rounded-md bg-gray-50/80 flex items-center justify-center hover:bg-gray-100 transition-colors"
                                                    title="Thêm ảnh"
                                                >
                                                    <ImageIcon size={18} className="text-gray-300" />
                                                </button>
                                            );
                                        })}
                                    </div>

                                    {/* INPUT FILE ẨN */}
                                    <input
                                        ref={fileInputRef}
                                        type="file"
                                        accept="image/*"
                                        multiple
                                        className="hidden"
                                        onChange={(e) => {
                                            handleImages("add", e.target.files);
                                            e.target.value = "";
                                        }}
                                    />
                                </div>

                                {/* TÊN HÀNG */}
                                <div className="lg:col-span-2">
                                    <label className="block text-[13px] text-gray-700 mb-1.5 font-normal">
                                        Tên hàng
                                    </label>
                                    <input
                                        type="text"
                                        value={name}
                                        onChange={(e) => setName(e.target.value)}
                                        placeholder="Bắt buộc"
                                        className="w-full h-[36px] px-3 border border-gray-300 rounded-lg text-sm outline-none focus:border-blue-500 transition-colors"
                                    />
                                </div>

                                {/* NHÓM HÀNG */}
                                <div>
                                    <div className="flex justify-between items-center mb-1.5">
                                        <label className="text-[13px] text-gray-700 font-normal">
                                            Nhóm hàng
                                        </label>
                                        <button
                                            type="button"
                                            onClick={() => setShowCategoryModal(true)}
                                            className="text-blue-600 text-xs hover:underline font-medium"
                                        >
                                            Tạo mới
                                        </button>
                                    </div>
                                    <div className="relative">
                                        <select
                                            value={selectedCategory}
                                            onChange={(e) => setSelectedCategory(e.target.value)}
                                            className="w-full h-[38px] px-3 pr-8 border border-gray-300 rounded-lg text-sm outline-none focus:border-blue-500 bg-white appearance-none transition-colors"
                                        >
                                            <option value="">Chọn nhóm hàng (Bắt buộc)</option>
                                            {categories.map((item, index) => (
                                                <option key={index} value={item}>
                                                    {item}
                                                </option>
                                            ))}
                                        </select>
                                        <ChevronDown
                                            size={16}
                                            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
                                        />
                                    </div>
                                </div>

                                {/* THƯƠNG HIỆU */}
                                <div>
                                    <div className="flex justify-between items-center mb-1.5">
                                        <label className="text-[13px] text-gray-700 font-normal">
                                            Thương hiệu
                                        </label>
                                        <button
                                            type="button"
                                            onClick={() => setShowBrandModal(true)}
                                            className="text-blue-600 text-xs hover:underline font-medium"
                                        >
                                            Tạo mới
                                        </button>
                                    </div>
                                    <div className="relative">
                                        <select
                                            value={selectedBrand}
                                            onChange={(e) => setSelectedBrand(e.target.value)}
                                            className="w-full h-[38px] px-3 pr-8 border border-gray-300 rounded-lg text-sm outline-none focus:border-blue-500 bg-white appearance-none transition-colors"
                                        >
                                            <option value="">Chọn thương hiệu</option>
                                            {brands.map((item, index) => (
                                                <option key={index} value={item}>
                                                    {item}
                                                </option>
                                            ))}
                                        </select>
                                        <ChevronDown
                                            size={16}
                                            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
                                        />
                                    </div>
                                </div>
                            </div>

                            {/* 1. SECTION: GIÁ VỐN, GIÁ BÁN */}
                            <div className="border border-gray-200 rounded-lg mb-4 bg-white shadow-xs">
                                <div
                                    onClick={() => setShowPrice(!showPrice)}
                                    className="px-4 py-3 flex items-center justify-between cursor-pointer select-none"
                                >
                                    <h3 className="text-sm font-semibold text-gray-900">
                                        Giá vốn, giá bán
                                    </h3>
                                    {showPrice ? (
                                        <ChevronUp size={18} className="text-gray-500" />
                                    ) : (
                                        <ChevronDown size={18} className="text-gray-500" />
                                    )}
                                </div>

                                {showPrice && (
                                    <div className="px-4 pb-5 pt-1">
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-[550px]">
                                            <div>
                                                <label className="block text-[13px] text-gray-700 mb-1.5 font-normal">
                                                    Giá vốn
                                                </label>
                                                <input
                                                    type="number"
                                                    value={costPrice}
                                                    onChange={(e) => setCostPrice(e.target.value)}
                                                    className="w-full h-[36px] px-3 border border-gray-300 rounded-lg text-right text-sm outline-none focus:border-blue-500 transition-colors"
                                                />
                                            </div>

                                            <div>
                                                <div className="flex justify-between items-center mb-1.5">
                                                    <label className="text-[13px] text-gray-700 font-normal">
                                                        Giá bán
                                                    </label>
                                                    <button
                                                        type="button"
                                                        className="flex items-center gap-1.5 text-blue-600 text-xs hover:underline font-medium"
                                                    >
                                                        <Tag size={13} />
                                                        Thiết lập giá
                                                    </button>
                                                </div>
                                                <input
                                                    type="number"
                                                    value={price}
                                                    onChange={(e) => setPrice(e.target.value)}
                                                    className="w-full h-[36px] px-3 border border-gray-300 rounded-lg text-right text-sm outline-none focus:border-blue-500 transition-colors"
                                                />
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </div>

                            {/* 2. SECTION: QUẢN LÝ THEO ĐƠN VỊ TÍNH VÀ THUỘC TÍNH */}
                            <div className="border border-gray-200 rounded-lg mb-4 bg-white shadow-xs">
                                <div
                                    onClick={() => setShowUnit(!showUnit)}
                                    className="px-4 py-3 flex items-center justify-between cursor-pointer select-none"
                                >
                                    <h3 className="text-sm font-semibold text-gray-900">
                                        Quản lý theo đơn vị tính và thuộc tính
                                    </h3>
                                    {showUnit ? (
                                        <ChevronUp size={18} className="text-gray-500" />
                                    ) : (
                                        <ChevronDown size={18} className="text-gray-500" />
                                    )}
                                </div>

                                {showUnit && (
                                    <div className="px-4 pb-5 pt-1">
                                        {/* ĐƠN VỊ TÍNH */}
                                        <div className="mb-6">
                                            <h4 className="text-xs font-semibold text-gray-900 mb-1">
                                                Đơn vị tính
                                            </h4>
                                            <p className="text-xs text-gray-500 mb-4 leading-relaxed">
                                                Thêm đơn vị bán hoặc nhập như chai, lốc, thùng. Đặt công thức quy đổi để tính nhanh giá và tồn kho. Ví dụ: 1 lốc = 4 chai, 1 thùng = 20 lốc.
                                            </p>

                                            {/* TIÊU ĐỀ CỘT */}
                                            <div className="flex flex-wrap gap-4 mb-2">
                                                <span className="text-xs text-gray-700 w-[210px]">
                                                    Tên đơn vị cơ bản
                                                </span>
                                                <span className="text-xs text-gray-700 w-[120px]">
                                                    Giá bán
                                                </span>
                                                <span className="text-xs text-gray-700">
                                                    Bán trực tiếp
                                                </span>
                                            </div>

                                            {/* DÒNG ĐƠN VỊ CƠ BẢN */}
                                            <div className="flex flex-wrap items-center gap-3">
                                                <input
                                                    type="text"
                                                    placeholder="Nhập tên đơn vị cơ bản"
                                                    value={baseUnit}
                                                    onChange={(e) => setBaseUnit(e.target.value)}
                                                    className="w-[210px] h-[36px] px-3 border border-gray-300 rounded-lg text-sm outline-none focus:border-blue-500 transition-colors"
                                                />
                                                <input
                                                    type="number"
                                                    value={price}
                                                    onChange={(e) => setPrice(e.target.value)}
                                                    className="w-[120px] h-[36px] px-3 border border-gray-300 rounded-lg text-sm text-right outline-none focus:border-blue-500 transition-colors"
                                                />
                                                <label className="flex items-center gap-2 text-sm text-gray-800 cursor-pointer select-none">
                                                    <input
                                                        type="checkbox"
                                                        checked={directSale}
                                                        onChange={(e) => setDirectSale(e.target.checked)}
                                                        className="w-4 h-4 accent-blue-600 rounded"
                                                    />
                                                    <span>Bán trực tiếp</span>
                                                </label>
                                            </div>

                                            {/* DANH SÁCH ĐƠN VỊ QUY ĐỔI BỔ SUNG */}
                                            {units.map((unit) => (
                                                <div
                                                    key={unit.id}
                                                    className="flex flex-wrap items-end gap-3 mt-4 pt-4 border-t border-dashed border-gray-200"
                                                >
                                                    <div className="w-[210px]">
                                                        <label className="block text-xs text-gray-600 mb-1.5">
                                                            Tên đơn vị
                                                        </label>
                                                        <input
                                                            type="text"
                                                            placeholder="Tên đơn vị"
                                                            value={unit.name}
                                                            onChange={(e) =>
                                                                setUnits((prev) =>
                                                                    prev.map((item) =>
                                                                        item.id === unit.id
                                                                            ? { ...item, name: e.target.value }
                                                                            : item
                                                                    )
                                                                )
                                                            }
                                                            className="w-full h-[36px] px-3 border border-gray-300 rounded-lg text-sm outline-none focus:border-blue-500"
                                                        />
                                                    </div>

                                                    <span className="text-sm font-medium text-gray-600 mb-2">
                                                        =
                                                    </span>

                                                    <div className="w-[140px]">
                                                        <label className="block text-xs text-gray-600 mb-1.5">
                                                            Giá trị quy đổi
                                                        </label>
                                                        <div className="flex items-center border border-gray-300 rounded-lg h-[36px] px-2 bg-white">
                                                            <input
                                                                type="number"
                                                                min="0.01"
                                                                value={unit.conversion}
                                                                onChange={(e) =>
                                                                    setUnits((prev) =>
                                                                        prev.map((item) =>
                                                                            item.id === unit.id
                                                                                ? { ...item, conversion: e.target.value }
                                                                                : item
                                                                        )
                                                                    )
                                                                }
                                                                className="w-full text-sm text-right outline-none"
                                                            />
                                                            <span className="text-xs text-gray-600 ml-2 whitespace-nowrap">
                                                                {baseUnit || "Đơn vị"}
                                                            </span>
                                                        </div>
                                                    </div>

                                                    <div className="w-[120px]">
                                                        <label className="block text-xs text-gray-600 mb-1.5">
                                                            Giá bán
                                                        </label>
                                                        <input
                                                            type="number"
                                                            value={unit.price}
                                                            onChange={(e) =>
                                                                setUnits((prev) =>
                                                                    prev.map((item) =>
                                                                        item.id === unit.id
                                                                            ? { ...item, price: e.target.value }
                                                                            : item
                                                                    )
                                                                )
                                                            }
                                                            className="w-full h-[36px] px-3 border border-gray-300 rounded-lg text-sm text-right outline-none focus:border-blue-500"
                                                        />
                                                    </div>

                                                    <label className="flex items-center gap-2 text-sm h-[36px] text-gray-800 cursor-pointer select-none">
                                                        <input
                                                            type="checkbox"
                                                            checked={unit.directSale}
                                                            onChange={(e) =>
                                                                setUnits((prev) =>
                                                                    prev.map((item) =>
                                                                        item.id === unit.id
                                                                            ? { ...item, directSale: e.target.checked }
                                                                            : item
                                                                    )
                                                                )
                                                            }
                                                            className="w-4 h-4 accent-blue-600 rounded"
                                                        />
                                                        Bán trực tiếp
                                                    </label>

                                                    <button
                                                        type="button"
                                                        onClick={() =>
                                                            setUnits((prev) => prev.filter((item) => item.id !== unit.id))
                                                        }
                                                        className="ml-auto mb-2 text-gray-400 hover:text-red-500 transition-colors p-1"
                                                        title="Xóa đơn vị"
                                                    >
                                                        <Trash2 size={17} />
                                                    </button>
                                                </div>
                                            ))}

                                            {/* NÚT THÊM ĐƠN VỊ */}
                                            {baseUnit.trim() && (
                                                <button
                                                    type="button"
                                                    onClick={() => {
                                                        setUnits((prev) => [
                                                            ...prev,
                                                            {
                                                                id: Date.now() + Math.random(),
                                                                name: "",
                                                                conversion: "1",
                                                                price: price,
                                                                directSale: true,
                                                            },
                                                        ]);
                                                    }}
                                                    className="flex items-center gap-1.5 text-sm text-blue-600 hover:text-blue-700 font-medium mt-3"
                                                >
                                                    <Plus size={16} />
                                                    Thêm đơn vị
                                                </button>
                                            )}
                                        </div>

                                        {/* THUỘC TÍNH */}
                                        <div className="border-t border-gray-200 pt-5">
                                            <h4 className="text-xs font-semibold text-gray-900 mb-1">
                                                Thuộc tính
                                            </h4>
                                            <p className="text-xs text-gray-500 mb-4 leading-relaxed">
                                                Thêm đặc điểm như hương vị, dung tích, màu sắc
                                            </p>

                                            {/* DANH SÁCH DÒNG THUỘC TÍNH */}
                                            <div className="space-y-3">
                                                {attributeRows.map((row) => (
                                                    <div key={row.id} className="flex items-start gap-2">
                                                        {/* CHỌN THUỘC TÍNH DROPDOWN */}
                                                        <div className="relative w-[210px] shrink-0">
                                                            <button
                                                                type="button"
                                                                onClick={() =>
                                                                    setOpenAttributeDropdown(
                                                                        openAttributeDropdown === row.id ? null : row.id
                                                                    )
                                                                }
                                                                className={`w-full h-[36px] px-3 border rounded-lg flex items-center justify-between text-sm bg-white transition-colors ${
                                                                    openAttributeDropdown === row.id
                                                                        ? "border-blue-500"
                                                                        : "border-gray-300 hover:border-gray-400"
                                                                }`}
                                                            >
                                                                <span
                                                                    className={
                                                                        row.selected ? "text-gray-900" : "text-gray-500"
                                                                    }
                                                                >
                                                                    {row.selected || "Chọn thuộc tính"}
                                                                </span>
                                                                <ChevronDown
                                                                    size={16}
                                                                    className={`text-gray-400 transition-transform ${
                                                                        openAttributeDropdown === row.id ? "rotate-180" : ""
                                                                    }`}
                                                                />
                                                            </button>

                                                            {/* POPUP DROPDOWN */}
                                                            {openAttributeDropdown === row.id && (
                                                                <div className="absolute top-full left-0 mt-1 w-full bg-white border border-gray-200 rounded-lg shadow-xl z-50 overflow-hidden">
                                                                    <div className="max-h-[190px] overflow-y-auto">
                                                                        <button
                                                                            type="button"
                                                                            onClick={() => {
                                                                                setAttributeRows((prev) =>
                                                                                    prev.map((item) =>
                                                                                        item.id === row.id
                                                                                            ? { ...item, selected: "", value: "" }
                                                                                            : item
                                                                                    )
                                                                                );
                                                                                setOpenAttributeDropdown(null);
                                                                            }}
                                                                            className={`w-full px-4 py-2.5 flex items-center justify-between text-sm text-left hover:bg-gray-50 ${
                                                                                !row.selected ? "bg-blue-50" : ""
                                                                            }`}
                                                                        >
                                                                            <span>Chọn thuộc tính</span>
                                                                            {!row.selected && (
                                                                                <span className="text-blue-600 font-bold">✓</span>
                                                                            )}
                                                                        </button>

                                                                        {attributes.map((item, index) => {
                                                                            const isDuplicate = attributeRows.some(
                                                                                (other) =>
                                                                                    other.id !== row.id &&
                                                                                    other.selected === item
                                                                            );
                                                                            const isSelected = row.selected === item;

                                                                            return (
                                                                                <div
                                                                                    key={index}
                                                                                    className={`group flex items-center justify-between px-4 py-2.5 text-sm transition-colors ${
                                                                                        isDuplicate
                                                                                            ? "text-gray-300"
                                                                                            : "text-gray-800 hover:bg-blue-50"
                                                                                    } ${isSelected ? "bg-blue-50" : ""}`}
                                                                                >
                                                                                    <button
                                                                                        type="button"
                                                                                        disabled={isDuplicate}
                                                                                        onClick={() => {
                                                                                            if (isDuplicate) return;
                                                                                            setAttributeRows((prev) =>
                                                                                                prev.map((other) =>
                                                                                                    other.id === row.id
                                                                                                        ? {
                                                                                                              ...other,
                                                                                                              selected: item,
                                                                                                              value: "",
                                                                                                          }
                                                                                                        : other
                                                                                                )
                                                                                            );
                                                                                            setOpenAttributeDropdown(null);
                                                                                        }}
                                                                                        className="flex-1 text-left"
                                                                                    >
                                                                                        {item}
                                                                                    </button>

                                                                                    <div className="flex items-center justify-center w-6">
                                                                                        {isSelected && (
                                                                                            <span className="text-blue-600 font-bold group-hover:hidden">
                                                                                                ✓
                                                                                            </span>
                                                                                        )}
                                                                                        <button
                                                                                            type="button"
                                                                                            title="Sửa thuộc tính"
                                                                                            onClick={(e) => {
                                                                                                e.stopPropagation();
                                                                                                setEditingAttribute(item);
                                                                                                setEditAttributeName(item);
                                                                                                setOpenAttributeDropdown(null);
                                                                                                setShowEditAttributeModal(true);
                                                                                            }}
                                                                                            className="hidden group-hover:flex items-center justify-center text-blue-600 hover:text-blue-800"
                                                                                        >
                                                                                            <Pencil size={15} />
                                                                                        </button>
                                                                                    </div>
                                                                                </div>
                                                                            );
                                                                        })}
                                                                    </div>

                                                                    {/* TẠO THUỘC TÍNH MỚI */}
                                                                    <div className="border-t border-gray-100">
                                                                        <button
                                                                            type="button"
                                                                            onClick={() => {
                                                                                setAttributeRowIdForCreate(row.id);
                                                                                setAttributeName("");
                                                                                setOpenAttributeDropdown(null);
                                                                                setShowAttributeModal(true);
                                                                            }}
                                                                            className="w-full px-4 py-2.5 text-left text-sm text-blue-600 hover:bg-blue-50 font-medium transition-colors"
                                                                        >
                                                                            + Tạo thuộc tính mới
                                                                        </button>
                                                                    </div>
                                                                </div>
                                                             )}
                                                        </div>

                                                        {/* NHẬP GIÁ TRỊ THUỘC TÍNH */}
                                                        <div className="flex-1 flex h-[36px] border border-gray-300 rounded-lg overflow-hidden bg-white">
                                                            <input
                                                                type="text"
                                                                value={row.value}
                                                                onChange={(e) =>
                                                                    setAttributeRows((prev) =>
                                                                        prev.map((item) =>
                                                                            item.id === row.id
                                                                                ? { ...item, value: e.target.value }
                                                                                : item
                                                                        )
                                                                    )
                                                                }
                                                                placeholder="Nhập giá trị thuộc tính và enter"
                                                                disabled={!row.selected}
                                                                className="flex-1 min-w-0 px-3 text-sm outline-none disabled:bg-gray-100 placeholder:text-gray-400"
                                                            />
                                                            <button
                                                                type="button"
                                                                disabled={!row.selected}
                                                                className="px-3 text-xs border-l border-gray-200 text-gray-600 hover:bg-gray-50 disabled:bg-gray-100 disabled:text-gray-400 transition-colors"
                                                            >
                                                                Chọn nhanh
                                                            </button>
                                                        </div>

                                                        {/* XÓA DÒNG */}
                                                        {attributeRows.length > 1 && (
                                                            <button
                                                                type="button"
                                                                onClick={() =>
                                                                    setAttributeRows((prev) =>
                                                                        prev.filter((item) => item.id !== row.id)
                                                                    )
                                                                }
                                                                className="w-9 h-[36px] border border-gray-300 rounded-lg flex items-center justify-center text-gray-400 hover:text-red-500 hover:border-red-300 transition-colors"
                                                            >
                                                                <Trash2 size={16} />
                                                            </button>
                                                        )}
                                                    </div>
                                                ))}
                                            </div>

                                            {/* NÚT THÊM THUỘC TÍNH */}
                                            <button
                                                type="button"
                                                onClick={() =>
                                                    setAttributeRows((prev) => [
                                                        ...prev,
                                                        {
                                                            id: Date.now() + Math.random(),
                                                            selected: "",
                                                            value: "",
                                                        },
                                                    ])
                                                }
                                                className="flex items-center gap-1.5 text-blue-600 hover:text-blue-700 text-sm font-medium mt-3"
                                            >
                                                <Plus size={16} />
                                                Thêm thuộc tính
                                            </button>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </>
                    ) : (
                        /* TAB MÔ TẢ (Image 2) */
                        <div className="flex flex-col gap-5">
                            {/* KHUNG MÔ TẢ */}
                            <div className="border border-gray-200 rounded-lg overflow-hidden bg-white shadow-xs">
                                {/* TOOLBAR */}
                                <div className="min-h-[50px] bg-[#f4f5f7] border-b border-gray-200 flex items-center flex-wrap px-4 py-2 gap-2">
                                    <span className="text-sm font-semibold text-gray-800 mr-2">
                                        Mô tả
                                    </span>

                                    <div className="relative">
                                        <select
                                            value={formatStyle}
                                            onChange={(e) => {
                                                setFormatStyle(e.target.value);
                                                handleFormat("formatBlock", e.target.value);
                                            }}
                                            className="h-[32px] w-[130px] border border-gray-300 rounded-md px-2.5 pr-7 bg-white text-xs outline-none appearance-none"
                                        >
                                            <option value="Format">Format</option>
                                            <option value="p">Paragraph</option>
                                            <option value="h1">Heading 1</option>
                                            <option value="h2">Heading 2</option>
                                            <option value="h3">Heading 3</option>
                                        </select>
                                        <ChevronDown
                                            size={14}
                                            className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
                                        />
                                    </div>

                                    {/* BOLD, ITALIC, UNDERLINE */}
                                    <div className="flex items-center border border-gray-300 rounded-md overflow-hidden bg-white">
                                        <button
                                            type="button"
                                            onClick={() => handleFormat("bold")}
                                            className="w-[32px] h-[32px] flex items-center justify-center hover:bg-gray-100 text-gray-700 border-r border-gray-200"
                                            title="In đậm"
                                        >
                                            <Bold size={15} />
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => handleFormat("italic")}
                                            className="w-[32px] h-[32px] flex items-center justify-center hover:bg-gray-100 text-gray-700 border-r border-gray-200"
                                            title="In nghiêng"
                                        >
                                            <Italic size={15} />
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => handleFormat("underline")}
                                            className="w-[32px] h-[32px] flex items-center justify-center hover:bg-gray-100 text-gray-700"
                                            title="Gạch chân"
                                        >
                                            <Underline size={15} />
                                        </button>
                                    </div>

                                    {/* ALIGN */}
                                    <div className="flex items-center border border-gray-300 rounded-md overflow-hidden bg-white">
                                        <button
                                            type="button"
                                            onClick={() => handleFormat("justifyLeft")}
                                            className="w-[32px] h-[32px] flex items-center justify-center hover:bg-gray-100 text-gray-700 border-r border-gray-200"
                                            title="Căn trái"
                                        >
                                            <AlignLeft size={15} />
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => handleFormat("justifyCenter")}
                                            className="w-[32px] h-[32px] flex items-center justify-center hover:bg-gray-100 text-gray-700 border-r border-gray-200"
                                            title="Căn giữa"
                                        >
                                            <AlignCenter size={15} />
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => handleFormat("justifyRight")}
                                            className="w-[32px] h-[32px] flex items-center justify-center hover:bg-gray-100 text-gray-700 border-r border-gray-200"
                                            title="Căn phải"
                                        >
                                            <AlignRight size={15} />
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => handleFormat("justifyFull")}
                                            className="w-[32px] h-[32px] flex items-center justify-center hover:bg-gray-100 text-gray-700"
                                            title="Căn đều"
                                        >
                                            <AlignJustify size={15} />
                                        </button>
                                    </div>

                                    {/* LISTS & INDENT */}
                                    <div className="flex items-center border border-gray-300 rounded-md overflow-hidden bg-white">
                                        <button
                                            type="button"
                                            onClick={() => handleFormat("insertUnorderedList")}
                                            className="w-[32px] h-[32px] flex items-center justify-center hover:bg-gray-100 text-gray-700 border-r border-gray-200"
                                            title="Danh sách gạch đầu dòng"
                                        >
                                            <List size={15} />
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => handleFormat("insertOrderedList")}
                                            className="w-[32px] h-[32px] flex items-center justify-center hover:bg-gray-100 text-gray-700 border-r border-gray-200"
                                            title="Danh sách đánh số"
                                        >
                                            <ListOrdered size={15} />
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => handleFormat("indent")}
                                            className="w-[32px] h-[32px] flex items-center justify-center hover:bg-gray-100 text-gray-700"
                                            title="Thụt lề"
                                        >
                                            <IndentIncrease size={15} />
                                        </button>
                                    </div>

                                    {/* LINK & IMAGE */}
                                    <div className="flex items-center border border-gray-300 rounded-md overflow-hidden bg-white">
                                        <button
                                            type="button"
                                            onClick={() => {
                                                const url = prompt("Nhập liên kết:");
                                                if (url) handleFormat("createLink", url);
                                            }}
                                            className="w-[32px] h-[32px] flex items-center justify-center hover:bg-gray-100 text-gray-700 border-r border-gray-200"
                                            title="Chèn liên kết"
                                        >
                                            <Link size={15} />
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => {
                                                const url = prompt("Nhập đường dẫn hình ảnh:");
                                                if (url) handleFormat("insertImage", url);
                                            }}
                                            className="w-[32px] h-[32px] flex items-center justify-center hover:bg-gray-100 text-gray-700"
                                            title="Chèn hình ảnh"
                                        >
                                            <ImageIcon size={15} />
                                        </button>
                                    </div>
                                </div>

                                {/* EDITABLE AREA */}
                                <div
                                    ref={descriptionEditorRef}
                                    contentEditable
                                    suppressContentEditableWarning
                                    className="min-h-[190px] p-4 outline-none text-sm text-gray-800 bg-white"
                                />
                            </div>

                            {/* KHUNG MẪU GHI CHÚ */}
                            <div className="border border-gray-200 rounded-lg overflow-hidden bg-white shadow-xs">
                                <div className="h-[46px] bg-[#f4f5f7] border-b border-gray-200 flex items-center px-4">
                                    <h3 className="text-sm font-semibold text-gray-800">
                                        Mẫu ghi chú (hóa đơn, đặt hàng)
                                    </h3>
                                </div>

                                <div
                                    ref={noteEditorRef}
                                    contentEditable
                                    suppressContentEditableWarning
                                    className="min-h-[160px] p-4 outline-none text-sm text-gray-800 bg-white"
                                />
                            </div>
                        </div>
                    )}
                </div>

                {/* FOOTER */}
                <div className="border-t border-gray-200 px-6 py-3 flex items-center justify-between shrink-0 bg-white">
                    <label className="flex items-center gap-2 text-sm text-gray-800 cursor-pointer select-none">
                        <input
                            type="checkbox"
                            checked={directSale}
                            onChange={(e) => setDirectSale(e.target.checked)}
                            className="w-4 h-4 accent-blue-600 rounded"
                        />
                        <span>Bán trực tiếp</span>
                        <Info size={15} className="text-gray-400 hover:text-gray-600" />
                    </label>

                    <div className="flex items-center gap-2">
                        <button
                            type="button"
                            onClick={onClose}
                            className="h-[38px] px-4 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
                        >
                            Bỏ qua
                        </button>

                        {/* NÚT LƯU & TẠO THÊM HÀNG */}
                        <div className="relative flex items-center border border-gray-300 rounded-lg overflow-hidden bg-white shadow-xs">
                            <button
                                type="button"
                                className="h-[38px] px-4 text-sm font-medium text-gray-700 hover:bg-gray-50 border-r border-gray-300 transition-colors"
                            >
                                Lưu & Tạo thêm hàng
                            </button>
                            <button
                                type="button"
                                onClick={() => setShowSaveDropdown(!showSaveDropdown)}
                                className="h-[38px] px-2.5 flex items-center justify-center text-gray-600 hover:bg-gray-50 transition-colors"
                            >
                                <ChevronDown size={16} />
                            </button>

                            {showSaveDropdown && (
                                <div className="absolute bottom-full right-0 mb-1 w-[200px] bg-white border border-gray-200 rounded-lg shadow-lg py-1 z-50">
                                    <button
                                        type="button"
                                        onClick={() => setShowSaveDropdown(false)}
                                        className="w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-50"
                                    >
                                        Lưu & In mã vạch
                                    </button>
                                </div>
                            )}
                        </div>

                        {/* NÚT LƯU CHÍNH */}
                        <button
                            type="button"
                            className="h-[38px] px-5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-semibold shadow-xs transition-colors"
                        >
                            Lưu
                        </button>
                    </div>
                </div>

                {/* ================= MODALS PHỤ ================= */}

                {/* MODAL TẠO NHÓM HÀNG */}
                {showCategoryModal && (
                    <div className="fixed inset-0 z-[10000] bg-black/40 flex items-start justify-center pt-20 px-4">
                        <div className="bg-white w-full max-w-[500px] rounded-xl shadow-2xl overflow-hidden">
                            <div className="px-6 py-4 flex items-center justify-between border-b border-gray-100">
                                <h2 className="text-base font-semibold text-gray-900">Tạo nhóm hàng</h2>
                                <button
                                    type="button"
                                    onClick={() => setShowCategoryModal(false)}
                                    className="text-gray-400 hover:text-gray-600"
                                >
                                    <X size={20} />
                                </button>
                            </div>

                            <div className="px-6 py-5 space-y-4">
                                <div>
                                    <label className="block text-[13px] text-gray-700 mb-1.5 font-normal">
                                        Tên nhóm
                                    </label>
                                    <input
                                        autoFocus
                                        value={categoryName}
                                        onChange={(e) => setCategoryName(e.target.value)}
                                        className="w-full h-[36px] px-3 border border-blue-500 rounded-lg text-sm outline-none focus:ring-1 focus:ring-blue-500"
                                    />
                                </div>

                                <div>
                                    <label className="block text-[13px] text-gray-700 mb-1.5 font-normal">
                                        Nhóm cha
                                    </label>
                                    <select
                                        value={parentCategory}
                                        onChange={(e) => setParentCategory(e.target.value)}
                                        className="w-full h-[36px] px-3 border border-gray-300 rounded-lg text-sm outline-none focus:border-blue-500 bg-white"
                                    >
                                        <option value="">Chọn nhóm hàng</option>
                                        {categories.map((item, index) => (
                                            <option key={index} value={item}>
                                                {item}
                                            </option>
                                        ))}
                                    </select>
                                </div>
                            </div>

                            <div className="border-t border-gray-200 px-6 py-3 flex justify-end gap-2 bg-gray-50">
                                <button
                                    type="button"
                                    onClick={() => {
                                        setShowCategoryModal(false);
                                        setCategoryName("");
                                        setParentCategory("");
                                    }}
                                    className="px-4 h-[36px] border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-100 bg-white"
                                >
                                    Bỏ qua
                                </button>
                                <button
                                    type="button"
                                    onClick={() => {
                                        if (!categoryName.trim()) {
                                            alert("Vui lòng nhập tên nhóm hàng!");
                                            return;
                                        }
                                        const name = categoryName.trim();
                                        setCategories((prev) => [...prev, name]);
                                        setSelectedCategory(name);
                                        setCategoryName("");
                                        setParentCategory("");
                                        setShowCategoryModal(false);
                                    }}
                                    className="px-4 h-[36px] bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700"
                                >
                                    Lưu
                                </button>
                            </div>
                        </div>
                    </div>
                )}

                {/* MODAL TẠO THƯƠNG HIỆU */}
                {showBrandModal && (
                    <div className="fixed inset-0 z-[10000] bg-black/40 flex items-start justify-center pt-20 px-4">
                        <div className="bg-white w-full max-w-[450px] rounded-xl shadow-2xl overflow-hidden">
                            <div className="px-6 py-4 flex items-center justify-between border-b border-gray-100">
                                <h2 className="text-base font-semibold text-gray-900">Tạo thương hiệu</h2>
                                <button
                                    type="button"
                                    onClick={() => setShowBrandModal(false)}
                                    className="text-gray-400 hover:text-gray-600"
                                >
                                    <X size={20} />
                                </button>
                            </div>

                            <div className="px-6 py-5">
                                <label className="block text-[13px] text-gray-700 mb-1.5 font-normal">
                                    Tên thương hiệu
                                </label>
                                <input
                                    autoFocus
                                    value={brandName}
                                    onChange={(e) => setBrandName(e.target.value)}
                                    className="w-full h-[36px] px-3 border border-blue-500 rounded-lg text-sm outline-none focus:ring-1 focus:ring-blue-500"
                                />
                            </div>

                            <div className="border-t border-gray-200 px-6 py-3 flex justify-end gap-2 bg-gray-50">
                                <button
                                    type="button"
                                    onClick={() => {
                                        setShowBrandModal(false);
                                        setBrandName("");
                                    }}
                                    className="px-4 h-[36px] border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-100 bg-white"
                                >
                                    Bỏ qua
                                </button>
                                <button
                                    type="button"
                                    onClick={() => {
                                        if (!brandName.trim()) {
                                            alert("Vui lòng nhập tên thương hiệu!");
                                            return;
                                        }
                                        const name = brandName.trim();
                                        if (brands.includes(name)) {
                                            alert("Thương hiệu đã tồn tại!");
                                            return;
                                        }
                                        setBrands((prev) => [...prev, name]);
                                        setSelectedBrand(name);
                                        setBrandName("");
                                        setShowBrandModal(false);
                                    }}
                                    className="px-4 h-[36px] bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700"
                                >
                                    Lưu
                                </button>
                            </div>
                        </div>
                    </div>
                )}

                {/* MODAL TẠO THUỘC TÍNH */}
                {showAttributeModal && (
                    <div className="fixed inset-0 z-[10002] bg-black/40 flex items-start justify-center pt-20 px-4">
                        <div className="bg-white w-full max-w-[550px] rounded-xl shadow-2xl overflow-hidden">
                            <div className="px-6 py-4 flex items-center justify-between border-b border-gray-100">
                                <h2 className="text-base font-semibold text-gray-900">Tạo thuộc tính</h2>
                                <button
                                    type="button"
                                    onClick={() => {
                                        setShowAttributeModal(false);
                                        setAttributeName("");
                                    }}
                                    className="text-gray-400 hover:text-gray-600"
                                >
                                    <X size={20} />
                                </button>
                            </div>

                            <div className="px-6 py-5">
                                <label className="block text-[13px] text-gray-700 mb-1.5 font-normal">
                                    Tên thuộc tính
                                </label>
                                <input
                                    autoFocus
                                    value={attributeName}
                                    onChange={(e) => setAttributeName(e.target.value)}
                                    placeholder="Ví dụ: Hương vị, Dung tích, Màu sắc"
                                    className="w-full h-[36px] px-3 border border-blue-500 rounded-lg text-sm outline-none focus:ring-1 focus:ring-blue-500"
                                    onKeyDown={(e) => {
                                        if (e.key === "Enter") {
                                            const name = attributeName.trim();
                                            if (!name) return;
                                            if (attributes.includes(name)) {
                                                alert("Thuộc tính đã tồn tại!");
                                                return;
                                            }
                                            setAttributes((prev) => [...prev, name]);
                                            if (attributeRowIdForCreate) {
                                                setAttributeRows((prev) =>
                                                    prev.map((r) =>
                                                        r.id === attributeRowIdForCreate
                                                            ? { ...r, selected: name }
                                                            : r
                                                    )
                                                );
                                            }
                                            setAttributeName("");
                                            setShowAttributeModal(false);
                                        }
                                    }}
                                />
                            </div>

                            <div className="border-t border-gray-200 px-6 py-3 flex justify-end gap-2 bg-gray-50">
                                <button
                                    type="button"
                                    onClick={() => {
                                        setShowAttributeModal(false);
                                        setAttributeName("");
                                    }}
                                    className="px-4 h-[36px] border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-100 bg-white"
                                >
                                    Bỏ qua
                                </button>
                                <button
                                    type="button"
                                    onClick={() => {
                                        const name = attributeName.trim();
                                        if (!name) {
                                            alert("Vui lòng nhập tên thuộc tính!");
                                            return;
                                        }
                                        if (attributes.includes(name)) {
                                            alert("Thuộc tính đã tồn tại!");
                                            return;
                                        }
                                        setAttributes((prev) => [...prev, name]);
                                        if (attributeRowIdForCreate) {
                                            setAttributeRows((prev) =>
                                                prev.map((r) =>
                                                    r.id === attributeRowIdForCreate ? { ...r, selected: name } : r
                                                )
                                            );
                                        }
                                        setAttributeName("");
                                        setShowAttributeModal(false);
                                    }}
                                    className="px-4 h-[36px] bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700"
                                >
                                    Xong
                                </button>
                            </div>
                        </div>
                    </div>
                )}

                {/* MODAL SỬA THUỘC TÍNH */}
                {showEditAttributeModal && (
                    <div className="fixed inset-0 z-[10003] bg-black/40 flex items-start justify-center pt-20 px-4">
                        <div className="bg-white w-full max-w-[550px] rounded-xl shadow-2xl overflow-hidden">
                            <div className="px-6 py-4 flex items-center justify-between border-b border-gray-100">
                                <h2 className="text-base font-semibold text-gray-900">Sửa thuộc tính</h2>
                                <button
                                    type="button"
                                    onClick={() => {
                                        setShowEditAttributeModal(false);
                                        setEditAttributeName("");
                                    }}
                                    className="text-gray-400 hover:text-gray-600"
                                >
                                    <X size={20} />
                                </button>
                            </div>

                            <div className="px-6 py-5">
                                <label className="block text-[13px] text-gray-700 mb-1.5 font-normal">
                                    Tên thuộc tính
                                </label>
                                <input
                                    autoFocus
                                    value={editAttributeName}
                                    onChange={(e) => setEditAttributeName(e.target.value)}
                                    className="w-full h-[36px] px-3 border border-blue-500 rounded-lg text-sm outline-none focus:ring-1 focus:ring-blue-500"
                                />
                            </div>

                            <div className="border-t border-gray-200 px-6 py-3 flex items-center justify-between bg-gray-50">
                                <button
                                    type="button"
                                    onClick={() => setShowDeleteAttributeModal(true)}
                                    className="flex items-center gap-1.5 text-sm font-medium text-gray-600 hover:text-red-500"
                                >
                                    <Trash2 size={16} />
                                    Xóa
                                </button>

                                <div className="flex gap-2">
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setShowEditAttributeModal(false);
                                            setEditAttributeName("");
                                        }}
                                        className="px-4 h-[36px] border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-100 bg-white"
                                    >
                                        Bỏ qua
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            const name = editAttributeName.trim();
                                            if (!name) {
                                                alert("Vui lòng nhập tên thuộc tính!");
                                                return;
                                            }
                                            const duplicate = attributes.some(
                                                (item) =>
                                                    item !== editingAttribute &&
                                                    item.toLowerCase() === name.toLowerCase()
                                            );
                                            if (duplicate) {
                                                alert("Tên thuộc tính đã tồn tại!");
                                                return;
                                            }
                                            setAttributes((prev) =>
                                                prev.map((item) => (item === editingAttribute ? name : item))
                                            );
                                            setAttributeRows((prev) =>
                                                prev.map((item) =>
                                                    item.selected === editingAttribute
                                                        ? { ...item, selected: name }
                                                        : item
                                                )
                                            );
                                            setShowEditAttributeModal(false);
                                            setEditAttributeName("");
                                        }}
                                        className="px-4 h-[36px] bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700"
                                    >
                                        Xong
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {/* MODAL XÁC NHẬN XÓA THUỘC TÍNH */}
                {showDeleteAttributeModal && (
                    <div className="fixed inset-0 z-[10004] bg-black/40 flex items-center justify-center p-4">
                        <div className="bg-white w-full max-w-[480px] rounded-xl shadow-2xl overflow-hidden">
                            <div className="px-6 py-4 flex items-center justify-between border-b border-gray-100">
                                <h2 className="text-base font-semibold text-gray-900">Xóa thuộc tính</h2>
                                <button
                                    type="button"
                                    onClick={() => setShowDeleteAttributeModal(false)}
                                    className="text-gray-400 hover:text-gray-600"
                                >
                                    <X size={20} />
                                </button>
                            </div>

                            <div className="px-6 py-5">
                                <p className="text-sm text-gray-700">
                                    Bạn có chắc muốn xóa thuộc tính{" "}
                                    <span className="font-semibold">{editingAttribute}</span> không?
                                </p>
                            </div>

                            <div className="border-t border-gray-200 px-6 py-3 flex justify-end gap-2 bg-gray-50">
                                <button
                                    type="button"
                                    onClick={() => setShowDeleteAttributeModal(false)}
                                    className="px-4 h-[36px] border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-100 bg-white"
                                >
                                    Bỏ qua
                                </button>
                                <button
                                    type="button"
                                    onClick={() => {
                                        setAttributes((prev) =>
                                            prev.filter((item) => item !== editingAttribute)
                                        );
                                        setAttributeRows((prev) =>
                                            prev.map((item) =>
                                                item.selected === editingAttribute
                                                    ? { ...item, selected: "", value: "" }
                                                    : item
                                            )
                                        );
                                        setShowDeleteAttributeModal(false);
                                        setShowEditAttributeModal(false);
                                        setEditAttributeName("");
                                    }}
                                    className="px-4 h-[36px] bg-red-600 text-white rounded-lg text-sm font-medium hover:bg-red-700"
                                >
                                    Đồng ý
                                </button>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};
export default AddDV;
