
// "use client";
// import { useEffect, useMemo, useRef, useState } from "react";
// import { ArrowLeft, Check, CheckCircle2, Search, ShoppingBasket, ShoppingBag, X, Minus, Plus, LogIn, MessageCircle, MessagesSquare, } from "lucide-react";
// import { useRouter } from "next/navigation";
// import { getToken } from "@/lib/auth";

// type Product = {
//   id: string;
//   name: string;
//   category: string;
//   section: "bird-nest" | "gift" | "grocery";
//   price: number;
//   image: string;
//   desc: string;
//   contents?: string[];
// };

// type CartItem = {
//   id: string;
//   qty: number;
// };

// type Checkout = {
//   name: string;
//   phone: string;
//   address: string;
//   payment: "COD" | "Bank" | "MoMo" | "VNPAY";
// };

// type CartStep = "cart" | "checkout" | "success";

// const categories = [
//   "Tất cả",
//   "Set quà yến",
//   "Giỏ bánh kẹo & Quà biếu",
//   "Bánh kẹo - Snack",
//   "Gia vị & Nấu ăn",
//   "Đồ uống & Sữa",
//   "Gạo & Thực phẩm khô",
// ];

// const products: Product[] = [
//   {
//     id: "yen-01",
//     name: "Set Quà Yến Sào Cao Cấp",
//     category: "Set quà yến",
//     section: "bird-nest",
//     price: 1200000,
//     image: "https://quaqueviet.vn/upload/imgproduct/hop-qua-tang-yen-sao-thuong-hang.png",
//     desc: "Set quà yến sào cao cấp, thiết kế sang trọng, thích hợp làm quà biếu gia đình và đối tác.",
//     contents: ["Yến chưng", "Táo đỏ", "Hạt sen", "Hộp quà cao cấp"],
//   },
//   {
//     id: "yen-02",
//     name: "Set Quà Yến Sào Cao Cấp",
//     category: "Set quà yến",
//     section: "bird-nest",
//     price: 1200000,
//     image: "/images/banner/yen2.jpg",
//     desc: "Set quà yến sào cao cấp, thiết kế sang trọng, thích hợp làm quà biếu gia đình và đối tác.",
//     contents: ["Yến chưng", "Táo đỏ", "Hạt sen", "Hộp quà cao cấp"],
//   },
//   {
//     id: "yen-03",
//     name: "Set Quà Yến Sào Cao Cấp",
//     category: "Set quà yến",
//     section: "bird-nest",
//     price: 1200000,
//     image: "/images/banner/yen.jpg",
//     desc: "Set quà yến sào cao cấp, thiết kế sang trọng, thích hợp làm quà biếu gia đình và đối tác.",
//     contents: ["Yến chưng", "Táo đỏ", "Hạt sen", "Hộp quà cao cấp"],
//   },
//   {
//     id: "yen-04",
//     name: "Set Quà Yến Sào Cao Cấp",
//     category: "Set quà yến",
//     section: "bird-nest",
//     price: 1200000,
//     image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS6wNlmZYrv68lBIOV0PfVT0oPu2BeglmufbA2qRMPd5_fF0kdjS1p54jPV&s=10",
//     desc: "Set quà yến sào cao cấp, thiết kế sang trọng, thích hợp làm quà biếu gia đình và đối tác.",
//     contents: ["Yến chưng", "Táo đỏ", "Hạt sen", "Hộp quà cao cấp"],
//   },

//   {
//     id: "gq-01",
//     name: "Giỏ Bánh Tết Sum Vầy",
//     category: "Giỏ bánh kẹo & Quà biếu",
//     section: "gift",
//     price: 750000,
//     image: "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=800&q=85",
//     desc: "Giỏ bánh kẹo gói màng co và nơ lụa đỏ tươm tất, đầy ắp các loại bánh quy bơ, socola và trà thơm.",
//     contents: ["Bánh quy bơ Danisa", "Kẹo socola Ferrero Rocher", "Trà Oolong Bảo Lộc", "Mứt gừng dẻo"],
//   },
//   {
//     id: "gq-02",
//     name: "Giỏ Quà Thăm Bệnh An Lành",
//     category: "Giỏ bánh kẹo & Quà biếu",
//     section: "gift",
//     price: 580000,
//     image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=800&q=85",
//     desc: "Sự lựa chọn tinh tế và thiết thực để gửi lời chúc mau khỏe đến người thân, bạn bè.",
//     contents: ["Nước yến sào", "Bánh quy ít đường", "Sữa tươi", "Trà hoa cúc"],
//   },
//   {
//     id: "gq-03",
//     name: "Giỏ Bánh Kẹo Nhập Khẩu Cao Cấp",
//     category: "Giỏ bánh kẹo & Quà biếu",
//     section: "gift",
//     price: 980000,
//     image: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?auto=format&fit=crop&w=800&q=85",
//     desc: "Tuyển chọn bánh kẹo nổi tiếng từ châu Âu và Nhật Bản, đóng giỏ sang trọng.",
//     contents: ["Bánh quy Danisa", "Ferrero Rocher", "Bánh gạo Nhật", "Trà bá tước Anh"],
//   },
//   {
//     id: "gq-04",
//     name: "Hộp Quà Sức Khỏe Hạt & Mứt",
//     category: "Giỏ bánh kẹo & Quà biếu",
//     section: "gift",
//     price: 690000,
//     image: "https://images.unsplash.com/photo-1508061253366-f7da158b6d46?auto=format&fit=crop&w=800&q=85",
//     desc: "Hộp quà gồm hạt dinh dưỡng rang mộc và mứt trái cây ít ngọt.",
//     contents: ["Hạt điều", "Hạnh nhân", "Mứt cam", "Trà Oolong"],
//   },
//   {
//     id: "th-01",
//     name: "Gạo ST25 Túi 5kg",
//     category: "Gạo & Thực phẩm khô",
//     section: "grocery",
//     price: 185000,
//     image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=800&q=85",
//     desc: "Gạo thơm đặc sản hạt dài, nấu cơm dẻo mềm và ngọt hậu.",
//   },
//   {
//     id: "th-02",
//     name: "Dầu Ăn Thực Vật Neptune 1L",
//     category: "Gia vị & Nấu ăn",
//     section: "grocery",
//     price: 58000,
//     image: "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&w=800&q=85",
//     desc: "Dầu ăn thanh nhẹ, phù hợp chiên xào và giữ hương vị món ăn.",
//   },
//   {
//     id: "th-03",
//     name: "Thùng Mì Hảo Hảo Tôm Chua Cay",
//     category: "Gạo & Thực phẩm khô",
//     section: "grocery",
//     price: 122000,
//     image: "https://images.unsplash.com/photo-1612929633738-8fe44f7ec841?auto=format&fit=crop&w=800&q=85",
//     desc: "Sợi mì dai ngon hòa quyện cùng nước súp tôm chua cay đậm đà.",
//   },
//   {
//     id: "th-04",
//     name: "Nước Mắm Phú Quốc 500ml",
//     category: "Gia vị & Nấu ăn",
//     section: "grocery",
//     price: 65000,
//     image: "https://images.unsplash.com/photo-1518110925495-5fe2fda0442c?auto=format&fit=crop&w=800&q=85",
//     desc: "Nước mắm truyền thống từ cá cơm tươi, độ đạm tự nhiên cao.",
//   },
//   {
//     id: "th-05",
//     name: "Lốc Sữa Tươi Vinamilk 4x180ml",
//     category: "Đồ uống & Sữa",
//     section: "grocery",
//     price: 34000,
//     image: "https://images.unsplash.com/photo-1563636619-e9143da7973b?auto=format&fit=crop&w=800&q=85",
//     desc: "Sữa tươi giàu canxi và vitamin D3, thơm béo dịu nhẹ.",
//   },
//   {
//     id: "th-06",
//     name: "Lốc 6 Lon Coca-Cola",
//     category: "Đồ uống & Sữa",
//     section: "grocery",
//     price: 54000,
//     image: "https://images.unsplash.com/photo-1554866585-cd94860890b7?auto=format&fit=crop&w=800&q=85",
//     desc: "Nước giải khát có gas sảng khoái, ngon hơn khi uống lạnh.",
//   },
//   {
//     id: "th-07",
//     name: "Bánh Quy Bơ Danisa 454g",
//     category: "Bánh kẹo - Snack",
//     section: "grocery",
//     price: 138000,
//     image: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?auto=format&fit=crop&w=800&q=85",
//     desc: "Bánh quy bơ thơm ngậy, giòn tan chuẩn công thức Đan Mạch.",
//   },
//   {
//     id: "th-08",
//     name: "Socola Ferrero Rocher 16 viên",
//     category: "Bánh kẹo - Snack",
//     section: "grocery",
//     price: 189000,
//     image: "https://images.unsplash.com/photo-1549007994-cb92caebd54b?auto=format&fit=crop&w=800&q=85",
//     desc: "Socola sữa bọc ngoài nhân hạt phỉ nguyên hạt giòn bùi.",
//   },
// ];

// const formatVND = (amount: number) => new Intl.NumberFormat("vi-VN", { style: "currency", currency: "VND", }).format(amount);
// const CART_STORAGE_KEY = "back-hoa-xuan-mai-cart";
// export default function Home() {
//   const router = useRouter();
//   const [activeCategory, setActiveCategory] = useState("Tất cả");
//   const [search, setSearch] = useState("");
//   const [cart, setCart] = useState<CartItem[]>([]);
//   const [cartReady, setCartReady] = useState(false);
//   const [cartOpen, setCartOpen] = useState(false);
//   const [cartStep, setCartStep] = useState<CartStep>("cart");
//   const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
//   const [modalQty, setModalQty] = useState(1);
//   const [promoApplied, setPromoApplied] = useState(false);
//   const [promoInput, setPromoInput] = useState("");
//   const [promoMessage, setPromoMessage] = useState("");

//   const [toast, setToast] = useState("");

//   const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

//   const [checkout, setCheckout] = useState<Checkout>({ name: "", phone: "", address: "", payment: "COD", });


//   type AccountType = "client" | "system_user" | null;
//   const [accountType, setAccountType] = useState<AccountType>(null);
//   useEffect(() => {
//     const systemToken = localStorage.getItem("system_token");
//     const clientToken = localStorage.getItem("token");
//     if (systemToken) {
//       setAccountType("system_user");
//     } else if (clientToken) {
//       setAccountType("client");
//     } else {
//       setAccountType(null);
//     }
//   }, []);

//   // Đọc giỏ hàng từ localStorage khi mở trang
//   useEffect(() => {
//     try {
//       const savedCart = localStorage.getItem(CART_STORAGE_KEY);
//       if (savedCart) {
//         const parsed: unknown = JSON.parse(savedCart);

//         if (Array.isArray(parsed)) {
//           const validCart = parsed.filter(
//             (item): item is CartItem =>
//               item &&
//               typeof item.id === "string" &&
//               products.some((product) => product.id === item.id) &&
//               Number.isInteger(item.qty) &&
//               item.qty > 0
//           );

//           setCart(validCart);
//         }
//       }
//     } catch {
//       localStorage.removeItem(CART_STORAGE_KEY);
//     } finally {
//       setCartReady(true);
//     }
//   }, []);

//   // Lưu giỏ hàng mỗi khi có thay đổi
//   useEffect(() => {
//     if (!cartReady) return;

//     localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
//   }, [cart, cartReady]);

//   // Đóng modal/drawer bằng phím ESC và khóa cuộn nền
//   useEffect(() => {
//     const isOverlayOpen = cartOpen || !!selectedProduct;

//     document.body.style.overflow = isOverlayOpen ? "hidden" : "";

//     const handleKeyDown = (event: KeyboardEvent) => {
//       if (event.key === "Escape") {
//         setCartOpen(false);
//         setSelectedProduct(null);
//       }
//     };

//     if (isOverlayOpen) {
//       window.addEventListener("keydown", handleKeyDown);
//     }

//     return () => {
//       document.body.style.overflow = "";
//       window.removeEventListener("keydown", handleKeyDown);
//     };
//   }, [cartOpen, selectedProduct]);

//   // Dọn timer toast
//   useEffect(() => {
//     return () => {
//       if (toastTimer.current) {
//         clearTimeout(toastTimer.current);
//       }
//     };
//   }, []);

//   const showToast = (message: string) => {
//     setToast(message);

//     if (toastTimer.current) {
//       clearTimeout(toastTimer.current);
//     }

//     toastTimer.current = setTimeout(() => {
//       setToast("");
//     }, 2400);
//   };

//   const filtered = useMemo(() => {
//     const query = search.trim().toLowerCase();

//     return products.filter((product) => {
//       const matchCategory =
//         activeCategory === "Tất cả" ||
//         product.category === activeCategory;

//       const matchSearch =
//         !query ||
//         `${product.name} ${product.desc}`
//           .toLowerCase()
//           .includes(query);

//       return matchCategory && matchSearch;
//     });
//   }, [activeCategory, search]);
//   const birdNestProducts = filtered.filter((product) => product.section === "bird-nest");
//   const gifts = filtered.filter((product) => product.section === "gift");
//   const groceries = filtered.filter((product) => product.section === "grocery");

//   const itemCount = cart.reduce((sum, item) => sum + item.qty, 0);

//   const subtotal = cart.reduce((sum, item) => {
//     const product = products.find((p) => p.id === item.id);

//     return sum + (product?.price || 0) * item.qty;
//   }, 0);

//   const discount = promoApplied ? Math.round(subtotal * 0.1) : 0;

//   const shipping =
//     subtotal === 0 || subtotal - discount >= 300000 ? 0 : 25000;

//   const total = subtotal - discount + shipping;

//   const phoneValid = /^0\d{9}$/.test(checkout.phone.trim());

//   const addToCart = (id: string, qty = 1) => {
//     setCart((current) => {
//       const existing = current.find((item) => item.id === id);

//       if (existing) {
//         return current.map((item) =>
//           item.id === id
//             ? { ...item, qty: item.qty + qty }
//             : item
//         );
//       }

//       return [...current, { id, qty }];
//     });

//     showToast("Đã thêm vào giỏ hàng");
//   };

//   const changeQty = (id: string, delta: number) => {
//     setCart((current) =>
//       current
//         .map((item) =>
//           item.id === id
//             ? { ...item, qty: item.qty + delta }
//             : item
//         )
//         .filter((item) => item.qty > 0)
//     );
//   };

//   const applyPromo = () => {
//     if (promoInput.trim().toUpperCase() === "TAPHOA10") {
//       setPromoApplied(true);
//       setPromoMessage("Đã áp dụng mã TAPHOA10 thành công.");
//     } else {
//       setPromoApplied(false);
//       setPromoMessage("Mã giảm giá không hợp lệ.");
//     }
//   };

//   const finishOrder = () => {
//     if (
//       !checkout.name.trim() ||
//       !phoneValid ||
//       !checkout.address.trim() ||
//       !cart.length
//     ) {
//       return;
//     }

//     // Đây là bước hoàn tất giao diện demo.
//     // Cần gọi API Laravel tại đây để lưu đơn hàng thực tế.
//     setCart([]);
//     setPromoApplied(false);
//     setPromoInput("");
//     setPromoMessage("");
//     setCartStep("success");
//   };

//   const closeCart = () => {
//     setCartOpen(false);

//     if (cartStep === "success") {
//       setCartStep("cart");
//     }
//   };

//   const updateCheckout = (field: keyof Checkout, value: string) => {
//     setCheckout((current) => ({
//       ...current,
//       [field]: value,
//     }));
//   };

//   const openProduct = (product: Product) => {
//     setSelectedProduct(product);
//     setModalQty(1);
//   };

//   const renderProduct = (product: Product) => (
//     <article key={product.id} className="group min-w-0" >
//       <button type="button" onClick={() => openProduct(product)} className="block w-full text-left" >
//         <div className="aspect-square sm:aspect-[4/3] overflow-hidden rounded-xl sm:rounded-2xl bg-zinc-100">
//           <img
//             src={product.image}
//             alt={product.name}
//             loading="lazy"
//             className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
//           />
//         </div>

//         <h3 className="mt-2.5 min-h-[2.5rem] line-clamp-2 text-sm font-bold leading-snug text-zinc-900 sm:mt-4 sm:min-h-[3rem] sm:text-base">
//           {product.name}
//         </h3>
//       </button>

//       <p className="mt-1.5 text-sm font-bold text-[#c85a32] sm:text-base">
//         {formatVND(product.price)}
//       </p>

//       <button
//         type="button"
//         onClick={() => addToCart(product.id)}
//         className="mt-2.5 min-h-10 w-full rounded-full border border-zinc-200 px-2 py-2 text-xs font-semibold transition hover:border-[#c85a32] hover:text-[#c85a32] active:bg-orange-50 sm:mt-3 sm:min-h-11 sm:text-sm"
//       >
//         Thêm vào giỏ
//       </button>
//     </article>
//   );

//   return (
//     <div className="min-h-screen overflow-x-hidden bg-white text-zinc-900">
//       {/* HEADER */}
//       <header className="sticky top-0 z-40 border-b border-zinc-100 bg-white/95 backdrop-blur-md">
//         <div className="mx-auto max-w-7xl px-3 sm:px-6 lg:px-8">
//           <div className="flex h-16 items-center justify-between gap-2 sm:h-20 sm:gap-4">
//             {/* LOGO */}
//             <a href="#home" className="flex min-w-0 shrink-0 items-center gap-2 sm:gap-2.5">
//               <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#c85a32] text-white sm:h-10 sm:w-10 sm:rounded-2xl">
//                 <ShoppingBasket className="h-5 w-5" />
//               </span>
//               <span className="min-w-0">
//                 <strong className="block whitespace-nowrap text-sm leading-none sm:text-lg">
//                   Bách Hóa Xuân Mai
//                 </strong>

//                 <small className="mt-1 hidden text-[11px] text-zinc-500 sm:block">
//                   Set Quà & Yến Chưng
//                 </small>
//               </span>
//             </a>
//             {/* NAVIGATION */}
//             <nav className="hidden items-center gap-5 text-sm font-medium text-zinc-600 lg:flex xl:gap-8">
//               <a href="#section-bird-nest" className="transition hover:text-[#c85a32]">
//                 Set quà Tết
//               </a>

//               <a href="#section-groceries" className="transition hover:text-[#c85a32]">
//                 Tạp hóa
//               </a>

//               <a href="#section-offers" className="transition hover:text-[#c85a32]">
//                 Khuyến mãi
//               </a>
//             </nav>

//             {/* SEARCH + CART */}
//             <div className="flex min-w-0 flex-1 items-center justify-end gap-2 sm:gap-3 lg:flex-initial">

//               <label className="relative hidden w-full max-w-[270px] sm:block">
//                 <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />

//                 <input
//                   value={search}
//                   onChange={(e) => setSearch(e.target.value)}
//                   placeholder="Tìm sản phẩm..."
//                   className="w-full rounded-full border border-zinc-200 bg-zinc-50 py-2.5 pl-10 pr-4 text-sm outline-none transition focus:border-[#d96f43] focus:bg-white"
//                 />
//               </label>

//               <button type="button" onClick={() => { setCartOpen(true); setCartStep("cart"); }} className="relative flex shrink-0 items-center gap-2 rounded-full bg-zinc-900 px-3 py-2.5 text-sm font-medium text-white transition hover:bg-[#c85a32] sm:px-4" >
//                 <ShoppingBag className="h-4 w-4" />
//                 <span className="hidden sm:inline">
//                   Giỏ hàng
//                 </span>
//                 <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-white px-1 text-xs font-bold text-zinc-900">
//                   {itemCount}
//                 </span>
//               </button>

//               {accountType === "client" && (
//                 <button type="button" onClick={() => router.push("/chat/client")} className="flex items-center gap-2 rounded-full bg-emerald-600 px-3 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-700" >
//                   <MessageCircle className="h-4 w-4" />
//                   Nhắn tin tư vấn
//                 </button>
//               )}
//               {accountType === "system_user" && (
//                 <button type="button" onClick={() => router.push("/chat/admin")} className="flex items-center gap-2 rounded-full bg-emerald-600 px-3 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-700" >
//                   <MessageCircle className="h-4 w-4 transition-transform group-hover:scale-110" />
//                   <span>Tin Nhắn Khách Hàng </span>
//                 </button>
//               )}

//               {accountType === null && (
//                 <button type="button" onClick={() => router.push("/auth/Client/login")}
//                   className="group flex shrink-0 items-center gap-2 rounded-full border border-[#c85a32] bg-[#c85a32] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#a84724] hover:shadow-md active:scale-95 sm:px-5" >
//                   <LogIn className="h-4 w-4" />
//                   Đăng nhập
//                 </button>
//               )}


//             </div>
//           </div>
//           {/* MOBILE SEARCH */}
//           <label className="relative block pb-3 sm:hidden">
//             <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
//             <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Tìm gạo, sữa, giỏ bánh..." className="w-full rounded-full border border-zinc-200 bg-zinc-50 py-2.5 pl-10 pr-4 text-sm outline-none focus:border-[#d96f43] focus:bg-white" />
//           </label>
//         </div>
//       </header>

//       {/* MAIN */}
//       <main id="home">
//         {/* BANNER */}
//         <section className="mx-auto max-w-7xl px-3 pb-7 pt-5 sm:px-6 sm:pb-10 sm:pt-6 lg:px-8 lg:py-10">
//           <div className="grid items-center gap-6 rounded-2xl border border-[#f5d2bf] bg-[#fdf6f2] p-5 sm:gap-8 sm:rounded-[32px] sm:p-10 lg:grid-cols-12 lg:gap-12 lg:p-14">
//             <div className="space-y-4 sm:space-y-5 lg:col-span-6">
//               <p className="text-[10px] font-bold uppercase tracking-widest text-[#c85a32] sm:text-xs">
//                 Giao nhanh trong 2 giờ · Đủ đầy mỗi ngày
//               </p>
//               <h1 className="text-2xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
//                 Yến sào cao cấp,
//                 <br />
//                 Trao quà Tết đoàn viên.
//               </h1>
//               <p className="max-w-lg text-sm leading-relaxed text-zinc-600 sm:text-base">
//                 Hộp quà yến sào sang trọng, kết hợp cùng táo đỏ và các sản phẩm
//                 bổ dưỡng. Món quà ý nghĩa dành tặng gia đình, người thân và
//                 đối tác trong dịp Tết sum vầy.
//               </p>
//               <div className="flex flex-wrap gap-2.5 pt-1 sm:gap-3 sm:pt-2">
//                 <a href="#section-bird-nest" className="rounded-full bg-[#c85a32] px-4 py-3 text-xs font-semibold text-white transition hover:bg-[#a84724] sm:px-7 sm:py-3.5 sm:text-sm" >
//                   Khám phá giỏ quà Tết
//                 </a>
//                 <a href="#section-groceries" className="rounded-full border border-zinc-200 bg-white px-4 py-3 text-xs font-semibold text-zinc-900 transition hover:border-[#c85a32] sm:px-7 sm:py-3.5 sm:text-sm" >
//                   Mua sắm ngay
//                 </a>
//               </div>
//             </div>
//             <div className="lg:col-span-6">
//               <div className="aspect-[4/3] overflow-hidden rounded-xl bg-white shadow-sm sm:aspect-[5/4] sm:rounded-2xl">
//                 <img src="/images/banner/yen2.jpg" alt="Giỏ bánh kẹo và tạp hóa" className="h-full w-full object-cover object-[center_100%] scale-110" />
//               </div>
//             </div>
//           </div>
//         </section>
//         {/* CATEGORY */}
//         <section className="sticky top-[112px] z-30 border-b border-zinc-100 bg-white/95 py-3 backdrop-blur-md sm:top-20 sm:py-3.5">
//           <div className="mx-auto flex max-w-7xl gap-2 overflow-x-auto px-3 sm:gap-2.5 sm:px-6 lg:px-8 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
//             {categories.map((category) => (
//               <button key={category} type="button" onClick={() => setActiveCategory(category)}
//                 className={`shrink-0 whitespace-nowrap rounded-full border px-3.5 py-2 text-xs font-semibold transition sm:px-4 sm:text-sm ${activeCategory === category ? "border-[#c85a32] bg-[#c85a32] text-white" : "border-zinc-200 bg-white text-zinc-600 hover:border-[#c85a32] hover:text-[#c85a32]"}`} >
//                 {category}
//               </button>
//             ))}
//           </div>
//         </section>

//         <section id="section-bird-nest" className="mx-auto max-w-7xl scroll-mt-36 px-3 py-9 sm:scroll-mt-32 sm:px-6 sm:py-12 lg:px-8">
//           <div className="mb-5 sm:mb-8">
//             <h2 className="text-xl font-bold sm:text-3xl">
//               Set quà yến cao cấp
//             </h2>
//             <p className="mt-1 text-xs text-zinc-500 sm:text-sm">
//               Món quà sức khỏe tinh tế, trao gửi yêu thương và lời chúc an lành
//             </p>
//           </div>

//           {birdNestProducts.length > 0 ? (
//             <div className="grid grid-cols-2 gap-x-3 gap-y-7 sm:gap-x-6 sm:gap-y-10 md:grid-cols-3 lg:grid-cols-4">
//               {birdNestProducts.map(renderProduct)}
//             </div>
//           ) : (
//             <p className="py-5 text-center text-sm text-zinc-500">
//               Hiện chưa có set quà yến phù hợp.
//             </p>
//           )}
//         </section>
//         {/* GIFTS */}
//         <section id="section-gifts" className="mx-auto max-w-7xl scroll-mt-36 px-3 py-9 sm:scroll-mt-32 sm:px-6 sm:py-12 lg:px-8" >
//           <div className="mb-5 sm:mb-8">
//             <h2 className="text-xl font-bold sm:text-3xl">
//               Giỏ bánh kẹo & Quà biếu
//             </h2>
//             <p className="mt-1 text-xs text-zinc-500 sm:text-sm">
//               Gói sẵn chỉn chu, đầy ắp bánh kẹo và trà thơm
//             </p>
//           </div>
//           {gifts.length > 0 ? (
//             <div className="grid grid-cols-2 gap-x-3 gap-y-7 sm:gap-x-6 sm:gap-y-10 md:grid-cols-3 lg:grid-cols-4">
//               {gifts.map(renderProduct)}
//             </div>
//           ) : (
//             <p className="py-5 text-center text-sm text-zinc-500">
//               Không tìm thấy giỏ quà phù hợp.
//             </p>
//           )}
//         </section>

//         {/* PROMOTION */}
//         <section id="section-offers" className="mx-auto max-w-7xl scroll-mt-36 px-3 py-3 sm:scroll-mt-32 sm:px-6 sm:py-4 lg:px-8" >
//           <div className="flex flex-col justify-between gap-5 rounded-2xl border border-[#e5ece7] bg-[#f4f7f5] p-5 sm:gap-6 sm:rounded-3xl sm:p-10 md:flex-row md:items-center">
//             <div className="min-w-0">
//               <p className="text-[10px] font-bold uppercase tracking-widest text-[#4a6b53] sm:text-xs">
//                 Ưu đãi khách quen
//               </p>

//               <h3 className="mt-1.5 text-lg font-bold sm:text-2xl">
//                 Giảm 10% cho mọi đơn hàng tạp hóa & giỏ bánh
//               </h3>

//               <p className="mt-1 text-xs text-zinc-600 sm:text-sm">
//                 Miễn phí giao hàng nội thành cho đơn từ 300.000₫.
//               </p>
//             </div>

//             <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
//               <code className="rounded-xl border border-dashed border-[#4a6b53] bg-white px-4 py-3 font-mono text-sm font-bold sm:px-5">
//                 TAPHOA10
//               </code>

//               <button
//                 type="button"
//                 onClick={async () => {
//                   try {
//                     await navigator.clipboard.writeText("TAPHOA10");
//                     showToast("Đã sao chép mã TAPHOA10");
//                   } catch {
//                     showToast("Không thể sao chép mã");
//                   }
//                 }}
//                 className="rounded-xl bg-zinc-900 px-4 py-3 text-xs font-semibold text-white transition hover:bg-[#c85a32] sm:px-5 sm:text-sm"
//               >
//                 Sao chép mã
//               </button>
//             </div>
//           </div>
//         </section>

//         {/* GROCERIES */}
//         <section
//           id="section-groceries"
//           className="mx-auto max-w-7xl scroll-mt-36 px-3 py-9 sm:scroll-mt-32 sm:px-6 sm:py-12 lg:px-8"
//         >
//           <div className="mb-5 sm:mb-8">
//             <h2 className="text-xl font-bold sm:text-3xl">
//               Hàng tạp hóa thiết yếu
//             </h2>

//             <p className="mt-1 text-xs text-zinc-500 sm:text-sm">
//               Bánh kẹo - Snack, gia vị, đồ uống, sữa, gạo & thực phẩm khô
//             </p>
//           </div>

//           {groceries.length > 0 ? (
//             <div className="grid grid-cols-2 gap-x-3 gap-y-7 sm:gap-x-6 sm:gap-y-10 md:grid-cols-3 lg:grid-cols-4">
//               {groceries.map(renderProduct)}
//             </div>
//           ) : (
//             <p className="py-5 text-center text-sm text-zinc-500">
//               Không tìm thấy sản phẩm phù hợp.
//             </p>
//           )}
//         </section>
//       </main>

//       {/* PRODUCT MODAL */}
//       {selectedProduct && (
//         <div
//           className="fixed inset-0 z-50 flex items-end justify-center bg-zinc-900/50 p-2 backdrop-blur-sm sm:items-center sm:p-4"
//           onMouseDown={(e) => {
//             if (e.target === e.currentTarget) {
//               setSelectedProduct(null);
//             }
//           }}
//         >
//           <div className="max-h-[92dvh] w-full max-w-2xl overflow-y-auto rounded-t-3xl bg-white p-4 shadow-2xl sm:max-h-[90vh] sm:rounded-3xl sm:p-8">

//             <div className="flex items-start justify-between gap-3">
//               <h2 className="text-lg font-bold sm:text-2xl">
//                 {selectedProduct.name}
//               </h2>

//               <button
//                 type="button"
//                 onClick={() => setSelectedProduct(null)}
//                 aria-label="Đóng chi tiết sản phẩm"
//                 className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-zinc-100 transition hover:bg-zinc-200"
//               >
//                 <X className="h-5 w-5" />
//               </button>
//             </div>

//             <img
//               src={selectedProduct.image}
//               alt={selectedProduct.name}
//               className="mt-4 max-h-56 w-full rounded-xl object-cover sm:mt-5 sm:max-h-72 sm:rounded-2xl"
//             />

//             <p className="mt-4 text-sm leading-relaxed text-zinc-600 sm:mt-5 sm:text-base">
//               {selectedProduct.desc}
//             </p>

//             {selectedProduct.contents && (
//               <ul className="mt-4 list-disc space-y-1 pl-5 text-sm text-zinc-600">
//                 {selectedProduct.contents.map((item) => (
//                   <li key={item}>{item}</li>
//                 ))}
//               </ul>
//             )}

//             <div className="mt-5 flex flex-wrap items-center justify-between gap-4 sm:mt-6">
//               <strong className="text-lg text-[#c85a32] sm:text-xl">
//                 {formatVND(selectedProduct.price * modalQty)}
//               </strong>

//               <div className="flex items-center rounded-full border border-zinc-200">
//                 <button
//                   type="button"
//                   aria-label="Giảm số lượng"
//                   onClick={() =>
//                     setModalQty((qty) => Math.max(1, qty - 1))
//                   }
//                   className="flex h-10 w-10 items-center justify-center"
//                 >
//                   <Minus className="h-4 w-4" />
//                 </button>

//                 <span className="w-8 text-center text-sm font-semibold">
//                   {modalQty}
//                 </span>

//                 <button
//                   type="button"
//                   aria-label="Tăng số lượng"
//                   onClick={() => setModalQty((qty) => qty + 1)}
//                   className="flex h-10 w-10 items-center justify-center"
//                 >
//                   <Plus className="h-4 w-4" />
//                 </button>
//               </div>
//             </div>

//             <button
//               type="button"
//               onClick={() => {
//                 addToCart(selectedProduct.id, modalQty);
//                 setSelectedProduct(null);
//               }}
//               className="mt-5 w-full rounded-full bg-[#c85a32] py-3.5 text-sm font-semibold text-white transition hover:bg-[#a84724] sm:text-base"
//             >
//               Thêm vào giỏ hàng
//             </button>
//           </div>
//         </div>
//       )}

//       {/* CART OVERLAY */}
//       {cartOpen && (
//         <div
//           className="fixed inset-0 z-50 bg-zinc-900/50 backdrop-blur-sm"
//           onClick={closeCart}
//         />
//       )}

//       {/* CART SIDEBAR */}
//       {cartOpen && (
//         <aside className="fixed right-0 top-0 z-[51] flex h-[100dvh] w-full max-w-md flex-col bg-white shadow-2xl">

//           {/* CART HEADER */}
//           <div className="flex shrink-0 items-center justify-between border-b px-4 py-4 sm:px-6 sm:py-5">
//             <div>
//               <h2 className="text-lg font-bold">
//                 {cartStep === "checkout"
//                   ? "Thanh toán"
//                   : cartStep === "success"
//                     ? "Đặt hàng thành công"
//                     : "Giỏ hàng của bạn"}
//               </h2>

//               <p className="text-xs text-zinc-500">
//                 {itemCount} sản phẩm
//               </p>
//             </div>

//             <button
//               type="button"
//               onClick={closeCart}
//               aria-label="Đóng giỏ hàng"
//               className="flex h-9 w-9 items-center justify-center rounded-full bg-zinc-100 transition hover:bg-zinc-200"
//             >
//               <X className="h-5 w-5" />
//             </button>
//           </div>

//           {/* CART */}
//           {cartStep === "cart" && (
//             <>
//               <div className="min-h-0 flex-1 space-y-5 overflow-y-auto px-4 py-4 sm:px-6">
//                 {!cart.length ? (
//                   <div className="flex h-full flex-col items-center justify-center text-center">
//                     <ShoppingBag className="h-12 w-12 text-zinc-300" />

//                     <p className="mt-3 font-semibold text-zinc-600">
//                       Giỏ hàng đang trống.
//                     </p>

//                     <button
//                       type="button"
//                       onClick={closeCart}
//                       className="mt-4 rounded-full bg-[#c85a32] px-6 py-2.5 text-sm font-semibold text-white"
//                     >
//                       Tiếp tục mua sắm
//                     </button>
//                   </div>
//                 ) : (
//                   cart.map((item) => {
//                     const product = products.find(
//                       (p) => p.id === item.id
//                     );

//                     if (!product) return null;

//                     return (
//                       <div key={item.id} className="flex gap-3">
//                         <img
//                           src={product.image}
//                           alt={product.name}
//                           className="h-20 w-20 shrink-0 rounded-xl object-cover"
//                         />

//                         <div className="min-w-0 flex-1">
//                           <p className="text-sm font-semibold leading-snug">
//                             {product.name}
//                           </p>

//                           <p className="mt-1 text-sm font-bold text-[#c85a32]">
//                             {formatVND(product.price)}
//                           </p>

//                           <div className="mt-2 flex items-center gap-3">
//                             <button
//                               type="button"
//                               onClick={() => changeQty(item.id, -1)}
//                               aria-label="Giảm số lượng"
//                               className="flex h-7 w-7 items-center justify-center rounded-full border"
//                             >
//                               <Minus className="h-3 w-3" />
//                             </button>

//                             <span className="text-sm font-semibold">
//                               {item.qty}
//                             </span>

//                             <button
//                               type="button"
//                               onClick={() => changeQty(item.id, 1)}
//                               aria-label="Tăng số lượng"
//                               className="flex h-7 w-7 items-center justify-center rounded-full border"
//                             >
//                               <Plus className="h-3 w-3" />
//                             </button>
//                           </div>
//                         </div>
//                       </div>
//                     );
//                   })
//                 )}
//               </div>

//               {/* CART SUMMARY */}
//               <div className="shrink-0 space-y-3 border-t bg-zinc-50 px-4 py-4 sm:space-y-4 sm:px-6 sm:py-5">

//                 <div className="flex gap-2">
//                   <input
//                     value={promoInput}
//                     onChange={(e) => {
//                       setPromoInput(e.target.value);
//                       setPromoApplied(false);
//                       setPromoMessage("");
//                     }}
//                     placeholder="Mã giảm giá"
//                     className="min-w-0 flex-1 rounded-xl border bg-white px-3.5 py-2.5 text-sm uppercase outline-none focus:border-[#c85a32]"
//                   />

//                   <button
//                     type="button"
//                     onClick={applyPromo}
//                     className="shrink-0 rounded-xl bg-zinc-900 px-4 text-sm font-semibold text-white transition hover:bg-[#c85a32]"
//                   >
//                     Áp dụng
//                   </button>
//                 </div>

//                 {promoMessage && (
//                   <p
//                     className={`text-xs ${promoApplied ? "text-[#4a6b53]" : "text-red-500"
//                       }`}
//                   >
//                     {promoMessage}
//                   </p>
//                 )}

//                 <div className="space-y-2 text-sm">
//                   <div className="flex justify-between gap-2">
//                     <span className="text-zinc-600">Tạm tính</span>
//                     <span>{formatVND(subtotal)}</span>
//                   </div>

//                   {promoApplied && (
//                     <div className="flex justify-between gap-2 text-[#4a6b53]">
//                       <span>Giảm giá 10%</span>
//                       <span>-{formatVND(discount)}</span>
//                     </div>
//                   )}

//                   <div className="flex justify-between gap-2">
//                     <span className="text-zinc-600">Phí giao hàng</span>
//                     <span>{formatVND(shipping)}</span>
//                   </div>

//                   <div className="flex justify-between gap-2 border-t pt-3 text-base font-bold">
//                     <span>Tổng cộng</span>
//                     <span className="text-[#c85a32]">
//                       {formatVND(total)}
//                     </span>
//                   </div>
//                 </div>

//                 <button
//                   type="button"
//                   disabled={!cart.length}
//                   onClick={() => setCartStep("checkout")}
//                   className="w-full rounded-full bg-[#c85a32] py-3.5 text-sm font-semibold text-white transition hover:bg-[#a84724] disabled:cursor-not-allowed disabled:opacity-40"
//                 >
//                   Tiến hành thanh toán
//                 </button>
//               </div>
//             </>
//           )}

//           {/* CHECKOUT */}
//           {cartStep === "checkout" && (
//             <div className="min-h-0 flex-1 space-y-4 overflow-y-auto px-4 py-4 sm:space-y-5 sm:px-6 sm:py-5">

//               <button
//                 type="button"
//                 onClick={() => setCartStep("cart")}
//                 className="flex items-center gap-2 text-xs font-semibold text-zinc-500 transition hover:text-[#c85a32]"
//               >
//                 <ArrowLeft className="h-4 w-4" />
//                 Quay lại giỏ hàng
//               </button>

//               <div>
//                 <label className="mb-1.5 block text-sm font-semibold">
//                   Tên người nhận
//                 </label>

//                 <input
//                   value={checkout.name}
//                   onChange={(e) => updateCheckout("name", e.target.value)}
//                   placeholder="Nhập tên người nhận"
//                   autoComplete="name"
//                   className="w-full rounded-xl border px-4 py-3 text-sm outline-none focus:border-[#c85a32]"
//                 />
//               </div>

//               <div>
//                 <label className="mb-1.5 block text-sm font-semibold">
//                   Số điện thoại
//                 </label>

//                 <input
//                   type="tel"
//                   inputMode="numeric"
//                   maxLength={10}
//                   value={checkout.phone}
//                   onChange={(e) =>
//                     updateCheckout(
//                       "phone",
//                       e.target.value.replace(/\D/g, "").slice(0, 10)
//                     )
//                   }
//                   placeholder="Nhập số điện thoại"
//                   autoComplete="tel"
//                   className="w-full rounded-xl border px-4 py-3 text-sm outline-none focus:border-[#c85a32]"
//                 />

//                 {checkout.phone.length > 0 && !phoneValid && (
//                   <p className="mt-1 text-xs text-red-500">
//                     Số điện thoại phải gồm 10 chữ số và bắt đầu bằng số 0.
//                   </p>
//                 )}
//               </div>

//               <div>
//                 <label className="mb-1.5 block text-sm font-semibold">
//                   Địa chỉ giao hàng
//                 </label>

//                 <textarea
//                   value={checkout.address}
//                   onChange={(e) => updateCheckout("address", e.target.value)}
//                   placeholder="Số nhà, đường, phường/xã, quận/huyện..."
//                   rows={3}
//                   autoComplete="street-address"
//                   className="w-full resize-none rounded-xl border px-4 py-3 text-sm outline-none focus:border-[#c85a32]"
//                 />
//               </div>

//               <div>
//                 <h3 className="mb-3 font-bold">
//                   Phương thức thanh toán
//                 </h3>

//                 <div className="space-y-2">
//                   {(
//                     ["COD", "Bank", "MoMo", "VNPAY"] as const
//                   ).map((method) => (
//                     <label
//                       key={method}
//                       className={`flex cursor-pointer items-center gap-3 rounded-xl border p-3 text-sm transition ${checkout.payment === method
//                         ? "border-[#c85a32] bg-orange-50"
//                         : "border-zinc-200"
//                         }`}
//                     >
//                       <input
//                         type="radio"
//                         name="payment"
//                         checked={checkout.payment === method}
//                         onChange={() => updateCheckout("payment", method)}
//                         className="accent-[#c85a32]"
//                       />

//                       <span>
//                         {method === "COD"
//                           ? "Tiền mặt khi nhận hàng"
//                           : method === "Bank"
//                             ? "Chuyển khoản ngân hàng"
//                             : method}
//                       </span>
//                     </label>
//                   ))}
//                 </div>
//               </div>

//               <div className="rounded-xl bg-zinc-50 p-4">
//                 <div className="flex justify-between text-sm">
//                   <span className="text-zinc-600">Tổng thanh toán</span>

//                   <strong className="text-lg text-[#c85a32]">
//                     {formatVND(total)}
//                   </strong>
//                 </div>
//               </div>

//               <button
//                 type="button"
//                 onClick={finishOrder}
//                 disabled={
//                   !checkout.name.trim() ||
//                   !phoneValid ||
//                   !checkout.address.trim() ||
//                   !cart.length
//                 }
//                 className="w-full rounded-full bg-[#c85a32] py-3.5 text-sm font-semibold text-white transition hover:bg-[#a84724] disabled:cursor-not-allowed disabled:opacity-40"
//               >
//                 Đặt hàng · {formatVND(total)}
//               </button>
//             </div>
//           )}

//           {/* SUCCESS */}
//           {cartStep === "success" && (
//             <div className="flex flex-1 flex-col items-center justify-center px-6 text-center">
//               <CheckCircle2 className="h-16 w-16 text-[#4a6b53]" />

//               <h3 className="mt-4 text-2xl font-bold">
//                 Đặt hàng thành công!
//               </h3>

//               <p className="mt-3 text-sm leading-relaxed text-zinc-600">
//                 Cảm ơn bạn đã ủng hộ Tạp Hóa Cô Ba.
//                 Chúng tôi sẽ liên hệ để xác nhận đơn hàng.
//               </p>

//               <button
//                 type="button"
//                 onClick={closeCart}
//                 className="mt-6 rounded-full bg-[#c85a32] px-8 py-3 text-sm font-semibold text-white transition hover:bg-[#a84724]"
//               >
//                 Tiếp tục mua sắm
//               </button>
//             </div>
//           )}
//         </aside>
//       )}

//       {/* TOAST */}
//       {toast && (
//         <div className="fixed bottom-4 left-1/2 z-[60] flex w-max max-w-[calc(100%-24px)] -translate-x-1/2 items-center gap-2 rounded-full bg-zinc-900 px-4 py-3 text-xs font-medium text-white shadow-lg sm:bottom-6 sm:px-5 sm:text-sm">
//           <Check className="h-4 w-4 shrink-0 text-emerald-400" />
//           <span>{toast}</span>
//         </div>
//       )}
//     </div>
//   );
// }



"use client";

import { useEffect, useState } from "react";

import Header from "@/components/clients/header";
import Home from "@/components/clients/home";
import Footer from "@/components/clients/footer";
import FloatingContact from "@/components/clients/floating-contact";
type CartItem = {
    id: string;
    qty: number;
};

type CartStep = "cart" | "checkout" | "success";
type AccountType = "client" | "system_user" | null;
const CART_STORAGE_KEY = "back-hoa-xuan-mai-cart";
export default function Page() {
    const [search, setSearch] = useState("");
    const [cart, setCart] = useState<CartItem[]>([]);
    const [cartReady, setCartReady] = useState(false);
    const [cartOpen, setCartOpen] = useState(false);
    const [cartStep, setCartStep] = useState<CartStep>("cart");
    const [accountType, setAccountType] = useState<AccountType>(null);

    // Đọc giỏ hàng đã lưu
    useEffect(() => {
        try {
            const savedCart = localStorage.getItem(CART_STORAGE_KEY);
            if (savedCart) {
                const parsed = JSON.parse(savedCart);

                if (Array.isArray(parsed)) {
                    const validCart = parsed.filter(
                        (item): item is CartItem =>
                            item &&
                            typeof item.id === "string" &&
                            Number.isInteger(item.qty) &&
                            item.qty > 0
                    );

                    setCart(validCart);
                }
            }
        } catch {
            localStorage.removeItem(CART_STORAGE_KEY);
        } finally {
            setCartReady(true);
        }
    }, []);

    // Lưu giỏ hàng
    useEffect(() => {
        if (!cartReady) return;
        localStorage.setItem( CART_STORAGE_KEY, JSON.stringify(cart) );
    }, [cart, cartReady]);

    // Kiểm tra tài khoản đăng nhập
    useEffect(() => {
        const systemToken = localStorage.getItem("system_token");
        const clientToken = localStorage.getItem("token");
        if (systemToken) {
            setAccountType("system_user");
        } else if (clientToken) {
            setAccountType("client");
        } else {
            setAccountType(null);
        }
    }, []);
    const itemCount = cart.reduce(  (sum, item) => sum + item.qty, 0 );
    return (
        <div className="flex min-h-screen flex-col bg-white">

            <Header
                search={search}
                setSearch={setSearch}
                itemCount={itemCount}
                setCartOpen={setCartOpen}
                setCartStep={setCartStep}
                accountType={accountType}
            />

            <main className="flex-1">
                <Home
                    search={search}
                    cart={cart}
                    setCart={setCart}
                    cartOpen={cartOpen}
                    setCartOpen={setCartOpen}
                    cartStep={cartStep}
                    setCartStep={setCartStep}
                />
            </main>
            <Footer />
            {/* Thanh liên hệ cố định bên phải */}
            <FloatingContact accountType={accountType} />
        </div>
    );
}

