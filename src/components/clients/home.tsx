
"use client";
import { useEffect, useMemo, useRef, useState } from "react";
type Product = {
  id: string;
  name: string;
  category: string;
  section: "bird-nest" | "gift" | "grocery";
  price: number;
  image: string;
  desc: string;
  contents?: string[];
};

const categories = [
  "Tất cả",
  "Set quà yến",
  "Yến Tinh Chế",
  "Yến Chưng Sẵn",
  "Yến Thô ",
  "Chân Tổ Yến",
  "Yến Tươi",
];

const products: Product[] = [
  {
    id: "yen-01",
    name: "Set Quà Yến Sào Cao Cấp",
    category: "Set quà yến",
    section: "bird-nest",
    price: 1200000,
    image: "https://quaqueviet.vn/upload/imgproduct/hop-qua-tang-yen-sao-thuong-hang.png",
    desc: "Set quà yến sào cao cấp, thiết kế sang trọng, thích hợp làm quà biếu gia đình và đối tác.",
    contents: ["Yến chưng", "Táo đỏ", "Hạt sen", "Hộp quà cao cấp"],
  },
  {
    id: "yen-02",
    name: "Set Quà Yến Sào Cao Cấp",
    category: "Set quà yến",
    section: "bird-nest",
    price: 1200000,
    image: "/images/banner/yen2.jpg",
    desc: "Set quà yến sào cao cấp.",
  },
  {
    id: "yen-03",
    name: "Set Quà Yến Sào Cao Cấp",
    category: "Set quà yến",
    section: "bird-nest",
    price: 1200000,
    image: "/images/banner/yen.jpg",
    desc: "Set quà yến sào cao cấp.",
  },
  {
    id: "yen-04",
    name: "Set Quà Yến Sào Cao Cấp",
    category: "Set quà yến",
    section: "bird-nest",
    price: 1200000,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS6wNlmZYrv68lBIOV0PfVT0oPu2BeglmufbA2qRMPd5_fF0kdjS1p54jPV&s=10",
    desc: "Set quà yến sào cao cấp.",
  },

  {
    id: "gq-01",
    name: "Giỏ Bánh Tết Sum Vầy",
    category: "Giỏ bánh kẹo & Quà biếu",
    section: "gift",
    price: 750000,
    image: "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=800&q=85",
    desc: "Giỏ bánh kẹo gói màng co và nơ lụa đỏ.",
    contents: ["Bánh quy bơ Danisa", "Socola", "Trà Oolong", "Mứt gừng"],
  },
  {
    id: "gq-02",
    name: "Giỏ Quà Thăm Bệnh An Lành",
    category: "Giỏ bánh kẹo & Quà biếu",
    section: "gift",
    price: 580000,
    image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=800&q=85",
    desc: "Giỏ quà sức khỏe dành tặng người thân.",
  },
  {
    id: "gq-03",
    name: "Giỏ Bánh Kẹo Nhập Khẩu Cao Cấp",
    category: "Giỏ bánh kẹo & Quà biếu",
    section: "gift",
    price: 980000,
    image: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?auto=format&fit=crop&w=800&q=85",
    desc: "Bánh kẹo nổi tiếng từ châu Âu và Nhật Bản.",
  },
  {
    id: "gq-04",
    name: "Hộp Quà Sức Khỏe Hạt & Mứt",
    category: "Giỏ bánh kẹo & Quà biếu",
    section: "gift",
    price: 690000,
    image: "https://images.unsplash.com/photo-1508061253366-f7da158b6d46?auto=format&fit=crop&w=800&q=85",
    desc: "Hộp quà gồm hạt dinh dưỡng và mứt trái cây.",
  },
  {
    id: "th-01",
    name: "Gạo ST25 Túi 5kg",
    category: "Gạo & Thực phẩm khô",
    section: "grocery",
    price: 185000,
    image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=800&q=85",
    desc: "Gạo thơm đặc sản hạt dài.",
  },
  {
    id: "th-02",
    name: "Dầu Ăn Thực Vật Neptune 1L",
    category: "Gia vị & Nấu ăn",
    section: "grocery",
    price: 58000,
    image: "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&w=800&q=85",
    desc: "Dầu ăn thanh nhẹ, phù hợp chiên xào.",
  },
  {
    id: "th-03",
    name: "Thùng Mì Hảo Hảo Tôm Chua Cay",
    category: "Gạo & Thực phẩm khô",
    section: "grocery",
    price: 122000,
    image: "https://images.unsplash.com/photo-1612929633738-8fe44f7ec841?auto=format&fit=crop&w=800&q=85",
    desc: "Mì tôm chua cay.",
  },
  {
    id: "th-04",
    name: "Nước Mắm Phú Quốc 500ml",
    category: "Gia vị & Nấu ăn",
    section: "grocery",
    price: 65000,
    image: "https://images.unsplash.com/photo-1518110925495-5fe2fda0442c?auto=format&fit=crop&w=800&q=85",
    desc: "Nước mắm truyền thống.",
  },
  {
    id: "th-05",
    name: "Lốc Sữa Tươi Vinamilk 4x180ml",
    category: "Đồ uống & Sữa",
    section: "grocery",
    price: 34000,
    image: "https://images.unsplash.com/photo-1563636619-e9143da7973b?auto=format&fit=crop&w=800&q=85",
    desc: "Sữa tươi giàu canxi.",
  },
  {
    id: "th-06",
    name: "Lốc 6 Lon Coca-Cola",
    category: "Đồ uống & Sữa",
    section: "grocery",
    price: 54000,
    image: "https://images.unsplash.com/photo-1554866585-cd94860890b7?auto=format&fit=crop&w=800&q=85",
    desc: "Nước giải khát có gas.",
  },
  {
    id: "th-07",
    name: "Bánh Quy Bơ Danisa 454g",
    category: "Bánh kẹo - Snack",
    section: "grocery",
    price: 138000,
    image: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?auto=format&fit=crop&w=800&q=85",
    desc: "Bánh quy bơ thơm ngậy.",
  },
  {
    id: "th-08",
    name: "Socola Ferrero Rocher 16 viên",
    category: "Bánh kẹo - Snack",
    section: "grocery",
    price: 189000,
    image: "https://images.unsplash.com/photo-1549007994-cb92caebd54b?auto=format&fit=crop&w=800&q=85",
    desc: "Socola sữa nhân hạt phỉ.",
  },
];

const formatVND = (amount: number) =>
  new Intl.NumberFormat("vi-VN", {
    style: "currency",
    currency: "VND",
  }).format(amount);

type CartItem = {
  id: string;
  qty: number;
};

type CartStep = "cart" | "checkout" | "success";
type Checkout = {
  name: string;
  phone: string;
  address: string;
  province: string;
  district: string;
  payment: "COD" | "Bank" | "MoMo" | "VNPAY";
};



type HomeProps = {
  search: string;
  cart: CartItem[];
  setCart: React.Dispatch<React.SetStateAction<CartItem[]>>;
  cartOpen: boolean;
  setCartOpen: (value: boolean) => void;
  cartStep: CartStep;
  setCartStep: (value: CartStep) => void;
};

export default function Home({ search, cart, setCart, cartOpen, setCartOpen, cartStep, setCartStep, }: HomeProps) {
  const [activeCategory, setActiveCategory] = useState("Tất cả");
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [modalQty, setModalQty] = useState(1);

  const [promoInput, setPromoInput] = useState("");
  const [promoApplied, setPromoApplied] = useState(false);
  const [promoMessage, setPromoMessage] = useState("");

  const [checkout, setCheckout] = useState<Checkout>({ name: "", phone: "", address: "", province: "", district: "", payment: "COD", });

  const [toast, setToast] = useState("");
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const filtered = products.filter((product) => {
    const matchCategory = activeCategory === "Tất cả" || product.category === activeCategory;
    const matchSearch = !search.trim() || `${product.name} ${product.desc}`.toLowerCase().includes(search.trim().toLowerCase());
    return matchCategory && matchSearch;
  });

  const birdNestProducts = filtered.filter((product) => product.section === "bird-nest");
  const gifts = filtered.filter((product) => product.section === "gift");
  const groceries = filtered.filter((product) => product.section === "grocery");

  const subtotal = cart.reduce((sum, item) => {
    const product = products.find((p) => p.id === item.id);
    return sum + (product?.price || 0) * item.qty;
  }, 0);

  const discount = promoApplied ? Math.round(subtotal * 0.1) : 0;
  const shipping = subtotal === 0 || subtotal - discount >= 300000 ? 0 : 25000;
  const total = subtotal - discount + shipping;

  // Thêm sản phẩm vào giỏ hàng
  const addToCart = (product: Product, qty = 1) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);

      if (existing) {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, qty: item.qty + qty }
            : item
        );
      }

      return [...prev, { id: product.id, qty }];
    });

    setSelectedProduct(null);
    setCartOpen(true);
    setCartStep("cart");
  };

  // Tăng giảm số lượng
  const changeQty = (id: string, amount: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.id === id ? { ...item, qty: item.qty + amount } : item
        )
        .filter((item) => item.qty > 0)
    );
  };

  // Áp dụng mã giảm giá
  const applyPromo = () => {
    if (promoInput.trim().toUpperCase() === "TAPHOA10") {
      setPromoApplied(true);
      setPromoMessage("Áp dụng mã giảm giá thành công!");
    } else {
      setPromoApplied(false);
      setPromoMessage("Mã giảm giá không hợp lệ.");
    }
  };

  // Đặt hàng
  const finishOrder = () => {
    if (
      !checkout.name.trim() ||
      !/^0\d{9}$/.test(checkout.phone.trim()) ||
      !checkout.address.trim() ||
      cart.length === 0
    ) {
      alert("Vui lòng nhập đầy đủ và chính xác thông tin.");
      return;
    }

    setCart([]);
    setPromoApplied(false);
    setPromoInput("");
    setPromoMessage("");
    setCartStep("success");
  };

  // Thông báo
  const showToast = (message: string) => {
    setToast(message);
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(""), 2000);
  };
  // Tự động cuộn slider
  const sliderRefs = useRef<(HTMLDivElement | null)[]>([]);
  useEffect(() => {
    const timers: ReturnType<typeof setInterval>[] = [];
    sliderRefs.current.forEach((slider) => {
      if (!slider) return;
      const timer = setInterval(() => {
        const firstItem = slider.querySelector(".product-slider-item") as HTMLElement | null;
        if (!firstItem) return;
        const gap = parseFloat(getComputedStyle(slider).columnGap) || 0;
        const step = firstItem.offsetWidth + gap;
        const maxScroll = slider.scrollWidth - slider.clientWidth;
        if (maxScroll <= 1) return;
        if (slider.scrollLeft >= maxScroll - 5) {
          slider.scrollTo({ left: 0, behavior: "smooth", });
        } else { slider.scrollBy({ left: Math.min(step, maxScroll - slider.scrollLeft), behavior: "smooth", }); }
      }, 3000);
      timers.push(timer);
    });
    return () => { timers.forEach(clearInterval); };
  }, [filtered]);

  return (
    <div className="min-h-screen overflow-x-hidden bg-white text-zinc-900">
      {/* BANNER */}
      <section className="mx-auto max-w-7xl px-3 py-8 sm:px-6 lg:px-8">
        <div className="grid items-center gap-5 rounded-2xl border border-[#f5d2bf] bg-[#fdf6f2] p-4 sm:gap-6 sm:p-10 lg:grid-cols-2">
          <div>
            <p className="text-xs font-bold text-[#c85a32]">
              Giao nhanh trong 2 giờ · Đủ đầy mỗi ngày
            </p>

            <h1 className="mt-3 text-3xl font-bold sm:text-5xl">
              Yến sào cao cấp,
              <br />
              Trao quà Tết đoàn viên.
            </h1>

            <p className="mt-4 text-sm text-zinc-600">
              Hộp quà yến sào sang trọng, kết hợp cùng táo đỏ và các sản phẩm bổ dưỡng. Món quà ý nghĩa dành tặng gia đình, người thân và đối tác trong dịp Tết sum vầy.
            </p>

            <div className="mt-5 flex flex-wrap gap-2 sm:gap-3">
              <a href="#section-bird-nest" className="rounded-full bg-[#c85a32] px-5 py-3 text-sm font-bold text-white">
                Khám phá giỏ quà Tết
              </a>

              <a href="#section-groceries" className="rounded-full border px-5 py-3 text-sm font-bold">
                Mua sắm ngay
              </a>
            </div>
          </div>

          <div className="aspect-[4/3] overflow-hidden rounded-xl bg-white shadow-sm sm:aspect-[5/4] sm:rounded-2xl">
            <img src="/images/banner/yen2.jpg" alt="Quà Tết" className="h-full w-full scale-110 object-cover object-[center_100%]" />
          </div>
        </div>
      </section>

      {/* DANH MỤC */}
      <section className="sticky top-0 z-30 border-b bg-white/95 py-3">
        <div className="mx-auto flex max-w-7xl gap-2 overflow-x-auto px-3 sm:px-6">
          {categories.map((category) => (
            <button key={category} onClick={() => setActiveCategory(category)}
              className={`shrink-0 rounded-full border px-4 py-2 text-xs font-semibold ${activeCategory === category
                ? "border-[#c85a32] bg-[#c85a32] text-white"
                : "border-zinc-200 text-zinc-600"
                }`}
            >
              {category}
            </button>
          ))}
        </div>
      </section>

      {/* DANH SÁCH SẢN PHẨM */}
      {[
        {
          id: "section-bird-nest",
          title: "Set yến cao cấp",
          desc: "Món quà sức khỏe tinh tế, trao gửi yêu thương.",
          items: birdNestProducts,
        },
        {
          id: "section-gifts",
          title: "Sản Phẩm Nổi Bật ",
          desc: "Khám phá những sản phẩm yến sào được tuyển chọn kỹ lưỡng, chất lượng và giàu giá trị dinh dưỡng.",
          items: gifts,
        },
        {
          id: "section-groceries",
          title: "Sản Phẩm Bán Chạy",
          desc: "Những sản phẩm yến sào được khách hàng yêu thích và tin tưởng lựa chọn.",
          items: groceries,
        },
      ].map((section) => (
        <section key={section.id} id={section.id} className="mx-auto max-w-7xl scroll-mt-36 px-3 py-9 sm:px-6 lg:px-8" >
          <div className="mb-7 text-center">
            <h2 className="text-xl font-bold text-[#c85a32] sm:text-3xl">
              {section.title}
            </h2>
            <p className="mt-2 text-sm text-zinc-500">
              {section.desc}
            </p>
            <div className="mx-auto mt-3 h-1 w-16 rounded-full bg-[#c85a32]" />
          </div>
          {section.items.length === 0 ? (
            <p className="py-5 text-center text-sm text-zinc-500">
              Không tìm thấy sản phẩm phù hợp.
            </p>
          ) : (
            <div ref={(el) => { sliderRefs.current[["section-bird-nest", "section-gifts", "section-groceries",].indexOf(section.id)] = el; }}
              className="product-slider" >
              {section.items.map((product) => (
                <article key={product.id} className="product-slider-item">
                  <button onClick={() => { setSelectedProduct(product); setModalQty(1); }} className="w-full text-left" >
                    <img src={product.image} alt={product.name} className="aspect-square w-full rounded-xl object-cover" />
                    <h3 className="mt-3 font-bold">
                      {product.name}
                    </h3>
                  </button>
                  <p className="mt-2 font-bold text-[#c85a32]">
                    {formatVND(product.price)}
                  </p>
                  <button onClick={() => { addToCart(product); showToast("Đã thêm vào giỏ hàng"); }}
                    className="mt-3 w-full rounded-full border px-3 py-2 text-sm font-semibold" >
                    Thêm vào giỏ hàng
                  </button>
                </article>
              ))}
            </div>
          )}
        </section>
      ))}

      {/* CHI TIẾT SẢN PHẨM */}
      {selectedProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-3 sm:p-4">
          <div className="max-h-[92dvh] w-full max-w-xl overflow-y-auto rounded-2xl bg-white p-4 sm:p-5">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold">{selectedProduct.name}</h2>
              <button onClick={() => setSelectedProduct(null)}>✕</button>
            </div>
            <img src={selectedProduct.image} alt={selectedProduct.name} className="mt-5 max-h-72 w-full rounded-xl object-cover" />
            <p className="mt-4 text-sm text-zinc-600">{selectedProduct.desc}</p>

            {selectedProduct.contents && (
              <ul className="mt-3 list-disc pl-5 text-sm text-zinc-600">
                {selectedProduct.contents.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            )}

            <p className="mt-4 text-xl font-bold text-[#c85a32]">
              {formatVND(selectedProduct.price * modalQty)}
            </p>

            <div className="mt-4 flex items-center gap-4">
              <button
                onClick={() => setModalQty(Math.max(1, modalQty - 1))}
                className="rounded-lg border px-4 py-2"
              >
                -
              </button>
              <span>{modalQty}</span>
              <button
                onClick={() => setModalQty(modalQty + 1)}
                className="rounded-lg border px-4 py-2"
              >
                +
              </button>
            </div>

            <button
              onClick={() => {
                addToCart(selectedProduct, modalQty);
                showToast("Đã thêm vào giỏ hàng");
              }}
              className="mt-5 w-full rounded-full bg-[#c85a32] px-5 py-3 font-bold text-white"
            >
              Thêm vào giỏ hàng
            </button>
          </div>
        </div>
      )}
      {/* GIỎ HÀNG */}
      {cartOpen && (
        <div
          className="fixed inset-0 z-[60] bg-black/40 backdrop-blur-sm"
          onClick={() => setCartOpen(false)}
        >
          <div
            className="absolute right-0 top-0 flex h-full w-full max-w-[410px] flex-col bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* HEADER */}
            <div className="flex items-center justify-between border-b px-5 py-5">
              <div>
                <h2 className="text-base font-bold">
                  {cartStep === "cart"
                    ? "Giỏ hàng của bạn"
                    : cartStep === "checkout"
                      ? "Thông tin thanh toán"
                      : "Đặt hàng thành công"}
                </h2>

                <p className="mt-1 text-xs text-zinc-500">
                  {cart.length} sản phẩm
                </p>
              </div>

              <button
                onClick={() => {
                  setCartOpen(false);
                  setCartStep("cart");
                }}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-zinc-100 text-xl hover:bg-zinc-200"
              >
                ×
              </button>
            </div>

            {/* DANH SÁCH SẢN PHẨM */}
            {cartStep === "cart" && (
              <>
                <div className="flex-1 overflow-y-auto px-5">
                  {cart.length === 0 ? (
                    <div className="flex h-full flex-col items-center justify-center text-zinc-400">
                      <p className="text-4xl">🛒</p>
                      <p className="mt-3 text-sm">Giỏ hàng đang trống</p>
                    </div>
                  ) : (
                    cart.map((item) => {
                      const product = products.find((p) => p.id === item.id);

                      if (!product) return null;

                      return (
                        <div
                          key={item.id}
                          className="flex gap-3 border-b border-zinc-100 py-4"
                        >
                          <img
                            src={product.image}
                            alt={product.name}
                            className="h-[72px] w-[72px] rounded-xl object-cover"
                          />

                          <div className="min-w-0 flex-1">
                            <h3 className="line-clamp-2 text-sm font-semibold">
                              {product.name}
                            </h3>

                            <p className="mt-1 text-sm font-bold text-[#c85a32]">
                              {formatVND(product.price)}
                            </p>

                            <div className="mt-2 flex items-center gap-3">
                              <button
                                onClick={() => changeQty(item.id, -1)}
                                className="flex h-7 w-7 items-center justify-center rounded-full border border-zinc-200 text-zinc-600 hover:border-[#c85a32]"
                              >
                                −
                              </button>

                              <span className="text-sm">{item.qty}</span>

                              <button
                                onClick={() => changeQty(item.id, 1)}
                                className="flex h-7 w-7 items-center justify-center rounded-full border border-zinc-200 text-zinc-600 hover:border-[#c85a32]"
                              >
                                +
                              </button>
                            </div>
                          </div>
                        </div>
                      );
                    })
                  )}
                </div>

                {/* FOOTER CỐ ĐỊNH */}
                <div className="border-t border-zinc-200 bg-white px-5 pb-6 pt-4">
                  {/* MÃ GIẢM GIÁ */}
                  <div className="mb-4 flex gap-2">
                    <input
                      value={promoInput}
                      onChange={(e) => setPromoInput(e.target.value)}
                      placeholder="MÃ GIẢM GIÁ"
                      className="min-w-0 flex-1 rounded-xl border border-zinc-200 px-3 py-3 text-xs outline-none focus:border-[#c85a32]"
                    />

                    <button
                      onClick={applyPromo}
                      className="rounded-xl bg-zinc-900 px-4 text-sm font-semibold text-white hover:bg-zinc-700"
                    >
                      Áp dụng
                    </button>
                  </div>

                  {promoMessage && (
                    <p className="mb-3 text-xs text-[#c85a32]">
                      {promoMessage}
                    </p>
                  )}

                  {/* TÍNH TIỀN */}
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between text-zinc-600">
                      <span>Tạm tính</span>
                      <span>{formatVND(subtotal)}</span>
                    </div>

                    {promoApplied && (
                      <div className="flex justify-between text-green-600">
                        <span>Giảm giá</span>
                        <span>-{formatVND(discount)}</span>
                      </div>
                    )}

                    <div className="flex justify-between text-zinc-600">
                      <span>Phí giao hàng</span>
                      <span>{formatVND(shipping)}</span>
                    </div>

                    <div className="flex justify-between border-t pt-3 text-base font-bold">
                      <span>Tổng cộng</span>
                      <span className="text-[#c85a32]">
                        {formatVND(total)}
                      </span>
                    </div>
                  </div>

                  <button
                    disabled={cart.length === 0}
                    onClick={() => setCartStep("checkout")}
                    className="mt-4 w-full rounded-full bg-[#c85a32] py-3.5 text-sm font-bold text-white transition hover:bg-[#a84724] disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    Tiến hành thanh toán
                  </button>
                </div>
              </>
            )}


            {/* THANH TOÁN */}
            {cartStep === "checkout" && (
              <div className="flex flex-1 flex-col overflow-y-auto bg-white">
                <div className="flex-1 space-y-5 px-5 py-5">
                  {/* TÊN NGƯỜI NHẬN */}
                  <div>
                    <label className="mb-2 block text-sm font-semibold text-zinc-800">
                      Tên người nhận
                    </label>

                    <input
                      type="text"
                      value={checkout.name}
                      onChange={(e) =>
                        setCheckout({ ...checkout, name: e.target.value })
                      }
                      placeholder="Nhập tên người nhận"
                      className="w-full rounded-xl border border-zinc-200 px-4 py-3 text-sm outline-none transition focus:border-[#c85a32] focus:ring-2 focus:ring-[#c85a32]/10"
                    />
                  </div>

                  {/* SỐ ĐIỆN THOẠI */}
                  <div>
                    <label className="mb-2 block text-sm font-semibold text-zinc-800">
                      Số điện thoại
                    </label>

                    <input
                      type="tel"
                      value={checkout.phone}
                      onChange={(e) =>
                        setCheckout({ ...checkout, phone: e.target.value })
                      }
                      placeholder="Nhập số điện thoại"
                      className="w-full rounded-xl border border-zinc-200 px-4 py-3 text-sm outline-none transition focus:border-[#c85a32] focus:ring-2 focus:ring-[#c85a32]/10"
                    />
                  </div>

                  {/* ĐỊA CHỈ GIAO HÀNG */}
                  <div className="space-y-3">
                    <label className="block text-sm font-bold text-zinc-800">
                      Địa chỉ giao hàng
                    </label>

                    {/* Địa chỉ cụ thể */}
                    <div className="relative">
                      <input
                        type="text"
                        value={checkout.address}
                        onChange={(e) =>
                          setCheckout({ ...checkout, address: e.target.value })
                        }
                        placeholder="Số nhà, tên đường..."
                        className="w-full rounded-xl border border-zinc-200 bg-white px-4 py-3.5 text-sm text-zinc-800 outline-none transition placeholder:text-zinc-400 hover:border-zinc-300 focus:border-[#c85a32] focus:ring-4 focus:ring-[#c85a32]/10"
                      />
                    </div>

                    {/* Tỉnh thành và quận huyện */}
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      {/* Tỉnh / Thành */}
                      <div className="relative">
                        <label className="mb-1.5 block text-xs font-semibold text-zinc-500">
                          Tỉnh / Thành phố
                        </label>

                        <select
                          value={checkout.province}
                          onChange={(e) =>
                            setCheckout({
                              ...checkout,
                              province: e.target.value,
                              district: "",
                            })
                          }
                          className="w-full appearance-none rounded-xl border border-zinc-200 bg-white px-3 py-3 pr-8 text-sm text-zinc-700 outline-none transition hover:border-zinc-300 focus:border-[#c85a32] focus:ring-4 focus:ring-[#c85a32]/10"
                        >
                          <option value="">Chọn tỉnh/thành</option>
                          <option value="Đắk Lắk">Đắk Lắk</option>
                          <option value="Đà Nẵng">Đà Nẵng</option>
                          <option value="Hồ Chí Minh">TP. Hồ Chí Minh</option>
                          <option value="Hà Nội">Hà Nội</option>
                        </select>

                        <span className="pointer-events-none absolute bottom-3.5 right-3 text-zinc-400">
                          ▼
                        </span>
                      </div>

                      {/* Quận / Huyện */}
                      <div className="relative">
                        <label className="mb-1.5 block text-xs font-semibold text-zinc-500">
                          Quận / Huyện
                        </label>

                        <select
                          value={checkout.district}
                          onChange={(e) =>
                            setCheckout({ ...checkout, district: e.target.value })
                          }
                          disabled={!checkout.province}
                          className="w-full appearance-none rounded-xl border border-zinc-200 bg-white px-3 py-3 pr-8 text-sm text-zinc-700 outline-none transition hover:border-zinc-300 focus:border-[#c85a32] focus:ring-4 focus:ring-[#c85a32]/10 disabled:cursor-not-allowed disabled:bg-zinc-50 disabled:text-zinc-400"
                        >
                          <option value="">Chọn quận/huyện</option>

                          {checkout.province === "Đắk Lắk" && (
                            <>
                              <option value="Huyện Ea Súp">Huyện Ea Súp</option>
                              <option value="TP. Buôn Ma Thuột">TP. Buôn Ma Thuột</option>
                              <option value="Huyện Krông Pắc">Huyện Krông Pắc</option>
                            </>
                          )}

                          {checkout.province === "Đà Nẵng" && (
                            <>
                              <option value="Hải Châu">Hải Châu</option>
                              <option value="Thanh Khê">Thanh Khê</option>
                              <option value="Sơn Trà">Sơn Trà</option>
                              <option value="Ngũ Hành Sơn">Ngũ Hành Sơn</option>
                            </>
                          )}

                          {checkout.province === "Hồ Chí Minh" && (
                            <>
                              <option value="Quận 1">Quận 1</option>
                              <option value="Quận 3">Quận 3</option>
                              <option value="Bình Thạnh">Bình Thạnh</option>
                            </>
                          )}

                          {checkout.province === "Hà Nội" && (
                            <>
                              <option value="Ba Đình">Ba Đình</option>
                              <option value="Hoàn Kiếm">Hoàn Kiếm</option>
                              <option value="Cầu Giấy">Cầu Giấy</option>
                            </>
                          )}
                        </select>

                        <span className="pointer-events-none absolute bottom-3.5 right-3 text-zinc-400">
                          ▼
                        </span>
                      </div>
                    </div>

                    <p className="flex items-center gap-1.5 text-xs text-zinc-400">
                      <span>ⓘ</span>
                      Vui lòng nhập chính xác địa chỉ để giao hàng thuận tiện.
                    </p>
                  </div>

                  {/* PHƯƠNG THỨC THANH TOÁN */}
                  <div>
                    <label className="mb-3 block text-sm font-bold text-zinc-800">
                      Phương thức thanh toán
                    </label>

                    <div className="space-y-2">
                      {[
                        {
                          value: "COD",
                          label: "Tiền mặt khi nhận hàng",
                        },
                        {
                          value: "Bank",
                          label: "Chuyển khoản ngân hàng",
                        },
                        {
                          value: "MoMo",
                          label: "MoMo",
                        },
                        {
                          value: "VNPAY",
                          label: "VNPAY",
                        },
                      ].map((method) => {
                        const selected = checkout.payment === method.value;

                        return (
                          <label
                            key={method.value}
                            className={`flex cursor-pointer items-center gap-3 rounded-xl border px-3 py-3 transition ${selected
                              ? "border-[#c85a32] bg-[#fdf6f0]"
                              : "border-zinc-200 bg-white hover:border-zinc-300"
                              }`}
                          >
                            <input
                              type="radio"
                              name="payment"
                              value={method.value}
                              checked={selected}
                              onChange={() =>
                                setCheckout({
                                  ...checkout,
                                  payment: method.value as Checkout["payment"],
                                })
                              }
                              className="h-4 w-4 accent-[#c85a32]"
                            />

                            <span className="text-sm text-zinc-800">
                              {method.label}
                            </span>
                          </label>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* TỔNG TIỀN VÀ NÚT ĐẶT HÀNG */}
                <div className="sticky bottom-0 border-t border-zinc-100 bg-white px-5 pb-5 pt-4">
                  <div className="mb-4 flex items-center justify-between rounded-xl bg-zinc-50 px-4 py-4">
                    <span className="text-sm text-zinc-500">
                      Tổng thanh toán
                    </span>

                    <span className="text-lg font-bold text-[#c85a32]">
                      {formatVND(total)}
                    </span>
                  </div>

                  <button onClick={finishOrder} disabled={cart.length === 0} className="w-full rounded-full bg-[#c85a32] py-3.5 text-sm font-bold text-white transition hover:bg-[#a84724] disabled:cursor-not-allowed disabled:opacity-50">
                    Xác nhận đặt hàng
                  </button>

                  <button onClick={() => setCartStep("cart")} className="mt-2 w-full rounded-full border border-zinc-200 py-3 text-sm font-semibold text-zinc-700 transition hover:bg-zinc-50" >
                    Quay lại giỏ hàng
                  </button>
                </div>
              </div>
            )}

            {/* ĐẶT HÀNG THÀNH CÔNG */}
            {cartStep === "success" && (
              <div className="flex flex-1 flex-col items-center justify-center px-5 text-center">
                <div className="text-5xl text-green-600">✓</div>
                <h3 className="mt-5 text-xl font-bold">
                  Đặt hàng thành công!
                </h3>
                <p className="mt-2 text-sm text-zinc-500">
                  Cảm ơn bạn đã mua hàng.
                </p>
                <button onClick={() => { setCartOpen(false); setCartStep("cart"); }}
                  className="mt-6 rounded-full bg-[#c85a32] px-6 py-3 font-bold text-white"  >
                  Tiếp tục mua sắm
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* THÔNG BÁO */}
      {toast && (
        <div className="fixed bottom-6 left-1/2 z-[70] -translate-x-1/2 rounded-full bg-zinc-900 px-5 py-3 text-sm text-white shadow-lg">
          {toast}
        </div>
      )}
    </div>
  );
}
