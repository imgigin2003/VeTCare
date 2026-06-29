import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { createPageUrl } from "./utils";
import {
  Home,
  Stethoscope,
  ShoppingBag,
  ShoppingCart,
  Calendar,
  Settings,
  Menu,
  X,
  PawPrint,
  Phone,
  MapPin,
  Clock,
  Camera,
  MessageCircle,
  Search,
} from "lucide-react";
import { CartProvider, useCart } from "./components/shared/CartContext";

function CartButton({ currentPageName }) {
  const { totalItems } = useCart();
  return (
    <Link
      to={createPageUrl("Cart")}
      className={`relative p-2.5 rounded-lg transition-all ${
        currentPageName === "Cart"
          ? "text-[#8B5CF6] bg-[#8B5CF6]/5"
          : "text-gray-400 hover:text-[#8B5CF6] hover:bg-purple-50"
      }`}
    >
      <ShoppingCart className="w-4 h-4" />
      {totalItems > 0 && (
        <span className="absolute -top-1 -left-1 w-4 h-4 bg-[#E8A838] text-white text-[9px] font-bold rounded-full flex items-center justify-center">
          {totalItems > 9 ? "9+" : totalItems}
        </span>
      )}
    </Link>
  );
}

function LayoutInner({ children, currentPageName }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [currentPageName]);

  const navItems = [
    { name: "Home", label: "خانه", icon: Home },
    { name: "Services", label: "خدمات", icon: Stethoscope },
    { name: "Shop", label: "فروشگاه", icon: ShoppingBag },
    { name: "Appointment", label: "نوبت‌دهی", icon: Calendar },
    { name: "TrackOrder", label: "پیگیری", icon: Search },
  ];

  const isAdmin = currentPageName === "AdminPanel";

  return (
    <div dir="rtl" className="min-h-screen bg-[#FDFBFF] font-sans">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Vazirmatn:wght@100;200;300;400;500;600;700;800;900&display=swap');
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap');
        
        * {
          font-family: 'Vazirmatn', 'Inter', sans-serif;
        }

        :root {
          --color-primary: #5B21B6;
          --color-primary-light: #7C3AED;
          --color-accent: #A855F7;
          --color-cream: #FDFBFF;
          --color-warm: #F3F0FF;
        }

        .nav-link-active {
          color: #5B21B6;
          font-weight: 600;
        }

        .nav-link-active::after {
          content: '';
          position: absolute;
          bottom: -4px;
          right: 0;
          width: 100%;
          height: 2px;
          background: #5B21B6;
          border-radius: 1px;
        }

        .gradient-text {
          background: linear-gradient(135deg, #5B21B6, #7C3AED);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        ::-webkit-scrollbar {
          width: 6px;
        }
        ::-webkit-scrollbar-track {
          background: #F3F0FF;
        }
        ::-webkit-scrollbar-thumb {
          background: #7C3AED;
          border-radius: 3px;
        }
      `}</style>

      {/* Top Bar */}
      {!isAdmin && (
        <div className="bg-gradient-to-r from-[#7C4FC4] to-[#C084BE] text-white/90 text-xs py-2 px-4 hidden md:block">
          <div className="max-w-7xl mx-auto flex justify-between items-center">
            <div className="flex items-center gap-6">
              <span className="flex items-center gap-1.5">
                <Phone className="w-3 h-3" />
                ۰۲۱-۱۲۳۴۵۶۷۸
              </span>
              <span className="flex items-center gap-1.5">
                <MapPin className="w-3 h-3" />
                تهران، خیابان ولیعصر، پلاک ۱۲۳
              </span>
              <span className="flex items-center gap-1.5">
                <Clock className="w-3 h-3" />
                شنبه تا پنجشنبه ۹ صبح تا ۹ شب
              </span>
            </div>
            <div className="flex items-center gap-3">
              <a href="#" className="hover:text-white transition-colors">
                <Camera className="w-3.5 h-3.5" />
              </a>
              <a href="#" className="hover:text-white transition-colors">
                <MessageCircle className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Main Nav */}
      {!isAdmin && (
        <header
          className={`sticky top-0 z-50 transition-all duration-500 ${
            scrolled
              ? "bg-white/95 backdrop-blur-xl shadow-sm border-b border-gray-100"
              : "bg-white/80 backdrop-blur-sm"
          }`}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="flex items-center justify-between h-16 md:h-20">
              {/* Logo */}
              <Link
                to={createPageUrl("Home")}
                className="flex items-center gap-2.5 group"
              >
                <div className="w-10 h-10 md:w-11 md:h-11 rounded-xl bg-gradient-to-br from-[#9B72CF] to-[#C084BE] flex items-center justify-center shadow-lg shadow-purple-400/30 group-hover:shadow-purple-400/40 transition-all">
                  <PawPrint className="w-5 h-5 md:w-6 md:h-6 text-white" />
                </div>
                <div className="hidden sm:block">
                  <h1 className="text-lg font-bold text-[#8B5CF6] leading-tight tracking-tight">
                    پت‌کلینیک
                  </h1>
                  <p className="text-[10px] text-gray-400 -mt-0.5 tracking-wide">
                    PetClinic Veterinary
                  </p>
                </div>
              </Link>

              {/* Desktop Nav */}
              <nav className="hidden md:flex items-center gap-1">
                {navItems.map((item) => (
                  <Link
                    key={item.name}
                    to={createPageUrl(item.name)}
                    className={`relative px-4 py-2 rounded-lg text-sm transition-all duration-300 ${
                      currentPageName === item.name
                        ? "text-[#8B5CF6] font-semibold bg-[#8B5CF6]/5"
                        : "text-gray-500 hover:text-[#8B5CF6] hover:bg-purple-50"
                    }`}
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>

              {/* Desktop Actions */}
              <div className="hidden md:flex items-center gap-2">
                <CartButton currentPageName={currentPageName} />
                <Link
                  to={createPageUrl("AdminPanel")}
                  className="p-2.5 rounded-lg text-gray-400 hover:text-[#8B5CF6] hover:bg-purple-50 transition-all"
                >
                  <Settings className="w-4 h-4" />
                </Link>
                <Link
                  to={createPageUrl("Appointment")}
                  className="bg-gradient-to-r from-[#9B72CF] to-[#C084BE] hover:from-[#8B5CF6] hover:to-[#B872B8] text-white px-5 py-2.5 rounded-xl text-sm font-medium transition-all duration-300 shadow-lg shadow-purple-500/20 hover:shadow-purple-500/30 hover:-translate-y-0.5"
                >
                  رزرو نوبت
                </Link>
              </div>

              {/* Mobile Menu Button */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
              >
                {mobileMenuOpen ? (
                  <X className="w-5 h-5 text-gray-600" />
                ) : (
                  <Menu className="w-5 h-5 text-gray-600" />
                )}
              </button>
            </div>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden absolute top-full left-0 right-0 bg-white border-b border-gray-100 shadow-xl animate-in slide-in-from-top-2 duration-300">
              <div className="p-4 space-y-1">
                {navItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <Link
                      key={item.name}
                      to={createPageUrl(item.name)}
                      className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm transition-all ${
                        currentPageName === item.name
                          ? "bg-[#8B5CF6]/5 text-[#8B5CF6] font-semibold"
                          : "text-gray-600 hover:bg-purple-50"
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                      {item.label}
                    </Link>
                  );
                })}
                <div className="pt-2 border-t border-gray-100 mt-2">
                  <Link
                    to={createPageUrl("AdminPanel")}
                    className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm text-gray-600 hover:bg-gray-50 transition-all"
                  >
                    <Settings className="w-4 h-4" />
                    پنل مدیریت
                  </Link>
                </div>
              </div>
            </div>
          )}
        </header>
      )}

      {/* Page Content */}
      <main className={isAdmin ? "" : ""}>{children}</main>

      {/* Footer */}
      {!isAdmin && (
        <footer className="bg-gradient-to-br from-[#7C4FC4] to-[#C084BE] text-white mt-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
              <div className="md:col-span-1">
                <div className="flex items-center gap-2.5 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center">
                    <PawPrint className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg">پت‌کلینیک</h3>
                    <p className="text-[10px] text-white/50">
                      PetClinic Veterinary
                    </p>
                  </div>
                </div>
                <p className="text-white/60 text-sm leading-7">
                  مراقبت حرفه‌ای و عاشقانه از حیوانات خانگی شما. تیم مجرب ما با
                  بیش از ۱۵ سال تجربه آماده خدمت‌رسانی است.
                </p>
              </div>

              <div>
                <h4 className="font-semibold mb-4 text-white/90">خدمات</h4>
                <ul className="space-y-2.5 text-sm text-white/50">
                  <li className="hover:text-white/80 transition-colors cursor-pointer">
                    معاینه عمومی
                  </li>
                  <li className="hover:text-white/80 transition-colors cursor-pointer">
                    واکسیناسیون
                  </li>
                  <li className="hover:text-white/80 transition-colors cursor-pointer">
                    جراحی
                  </li>
                  <li className="hover:text-white/80 transition-colors cursor-pointer">
                    دندانپزشکی
                  </li>
                  <li className="hover:text-white/80 transition-colors cursor-pointer">
                    آزمایشگاه
                  </li>
                </ul>
              </div>

              <div>
                <h4 className="font-semibold mb-4 text-white/90">
                  دسترسی سریع
                </h4>
                <ul className="space-y-2.5 text-sm text-white/50">
                  <li>
                    <Link
                      to={createPageUrl("Shop")}
                      className="hover:text-white/80 transition-colors"
                    >
                      فروشگاه
                    </Link>
                  </li>
                  <li>
                    <Link
                      to={createPageUrl("Appointment")}
                      className="hover:text-white/80 transition-colors"
                    >
                      نوبت‌دهی
                    </Link>
                  </li>
                  <li>
                    <Link
                      to={createPageUrl("Services")}
                      className="hover:text-white/80 transition-colors"
                    >
                      خدمات ما
                    </Link>
                  </li>
                </ul>
              </div>

              <div>
                <h4 className="font-semibold mb-4 text-white/90">تماس با ما</h4>
                <div className="space-y-3 text-sm text-white/50">
                  <p className="flex items-center gap-2">
                    <Phone className="w-4 h-4 text-white/30" />
                    ۰۲۱-۱۲۳۴۵۶۷۸
                  </p>
                  <p className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-white/30" />
                    تهران، خیابان ولیعصر، پلاک ۱۲۳
                  </p>
                  <p className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-white/30" />
                    شنبه تا پنجشنبه ۹-۲۱
                  </p>
                </div>
              </div>
            </div>

            <div className="border-t border-white/10 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-white/30">
              <p>© ۱۴۰۴ پت‌کلینیک. تمامی حقوق محفوظ است.</p>
              <p className="mt-2 md:mt-0">طراحی و توسعه با ❤️</p>
            </div>
          </div>
        </footer>
      )}
    </div>
  );
}

export default function Layout({ children, currentPageName }) {
  return (
    <CartProvider>
      <LayoutInner currentPageName={currentPageName}>{children}</LayoutInner>
    </CartProvider>
  );
}
