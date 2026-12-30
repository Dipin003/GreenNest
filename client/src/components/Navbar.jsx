
import { useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigationType } from "react-router-dom";
import { useAuth } from "@clerk/react";
import {
  Leaf,
  Menu,
  X,
  ShoppingBag,
  Heart,
  UserRound,
  Sprout,
  ShieldCheck,
  Store,
} from "lucide-react";

import useWishlistStore from "../stores/wishListStore";
import useCartStore from "../stores/cartStore";
import api from "../services/api";

// Each section must match an element id on the Home page
const navLinks = [
  { name: "Home", href: "/" },
  { name: "Shop", href: "/shop", section: "shop" },
  { name: "Gardening Services", href: "/#services", section: "services" },
  {
    name: "Plant Finder",
    href: "/#plant-finder",
    section: "plant-finder",
    icon: Sprout,
  },
  { name: "About Us", href: "/#about", section: "about" },
];

const Navbar = ({ onWishlistClick, onAccountClick }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState(null);
  const [userRole, setUserRole] = useState(null);

  const headerRef = useRef(null);
  const barRef = useRef(null);

  const location = useLocation();
  const navigationType = useNavigationType();
  const { pathname, hash, key } = location;

  const { isLoaded, isSignedIn, userId, getToken } = useAuth();

  const isWishlistPage = pathname === "/wishlist";

  // Check logged-in user's role from MongoDB
  useEffect(() => {
    let cancelled = false;

    const checkUserRole = async () => {
      if (!isLoaded) return;

      if (!isSignedIn || !userId) {
        setUserRole(null);
        return;
      }

      try {
        const token = await getToken();

        if (!token) {
          setUserRole(null);
          return;
        }

        const { data } = await api.get("/api/users/me", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (!cancelled) {
          setUserRole(data.success ? data.user?.role : null);
          console.log("GreenNest User Role:", data.user?.role);
        }
      } catch (error) {
        if (!cancelled) {
          setUserRole(null);
          console.error(
            "User Role Check Error:",
            error.response?.data?.message || error.message
          );
        }
      }
    };

    checkUserRole();

    return () => {
      cancelled = true;
    };
  }, [isLoaded, isSignedIn, userId, getToken]);

  const isAdmin = userRole === "admin";
  const isSeller = userRole === "seller";

  // Wishlist
  const wishlistCount = useWishlistStore(
    (state) => state.wishlist.length
  );

  // Cart
  const cartCount = useCartStore((state) =>
    state.cart.reduce(
      (total, item) => total + (item.quantity || 1),
      0
    )
  );

  const closeMenu = () => setMenuOpen(false);

  // Scroll to the right place after a link is clicked
  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      if (hash) {
        const target = document.getElementById(hash.slice(1));
        if (!target) return;

        const headerHeight = barRef.current?.offsetHeight ?? 0;
        const top =
          target.getBoundingClientRect().top +
          window.scrollY -
          headerHeight;

        window.scrollTo({ top, behavior: "smooth" });
      } else if (navigationType !== "POP") {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    });

    return () => cancelAnimationFrame(frame);
  }, [pathname, hash, key, navigationType]);

  // On the Home page, track which section is on screen
  useEffect(() => {
    if (pathname !== "/") {
      setActiveSection(null);
      return;
    }

    const updateActiveSection = () => {
      const line = (headerRef.current?.offsetHeight ?? 0) + 80;

      const atBottom =
        window.scrollY > 0 &&
        window.innerHeight + window.scrollY >=
          document.documentElement.scrollHeight - 2;

      let current = null;
      let currentTop = -Infinity;

      navLinks.forEach(({ section }) => {
        const element = section && document.getElementById(section);
        if (!element) return;

        const { top } = element.getBoundingClientRect();
        const reached = atBottom
          ? top < window.innerHeight
          : top <= line;

        if (reached && top > currentTop) {
          current = section;
          currentTop = top;
        }
      });

      setActiveSection(current);
    };

    updateActiveSection();

    window.addEventListener("scroll", updateActiveSection, {
      passive: true,
    });
    window.addEventListener("resize", updateActiveSection);

    return () => {
      window.removeEventListener("scroll", updateActiveSection);
      window.removeEventListener("resize", updateActiveSection);
    };
  }, [pathname]);

  const isActive = ({ href, section }) => {
    if (section) {
      return pathname === "/" && activeSection === section;
    }

    if (href === "/") {
      return pathname === "/" && !activeSection;
    }

    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-50 w-full border-b border-[#e5e9df] bg-[#fafaf5]/95 backdrop-blur-xl"
    >
      <nav
        ref={barRef}
        className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-10"
      >
        {/* Logo */}
        <Link
          to="/"
          onClick={closeMenu}
          className="group flex items-center gap-2.5"
        >
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#244b36] text-white transition group-hover:rotate-[-8deg]">
            <Leaf size={23} />
          </div>

          <div>
            <h1 className="font-serif text-2xl font-bold tracking-tight text-[#244b36]">
              Green<span className="text-[#819b70]">Nest.</span>
            </h1>
            <p className="text-[9px] font-semibold uppercase tracking-[0.22em] text-[#8a9484]">
              Grow naturally
            </p>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) => {
            const active = isActive(link);
            const Icon = link.icon;

            return (
              <Link
                key={link.name}
                to={link.href}
                onClick={closeMenu}
                aria-current={active ? "page" : undefined}
                className={`relative flex items-center gap-1.5 py-2 text-sm font-medium transition hover:text-[#244b36] after:absolute after:bottom-0 after:left-0 after:h-[2px] after:bg-[#76956b] after:transition-all after:duration-300 ${
                  active
                    ? "text-[#244b36] after:w-full"
                    : "text-[#657264] after:w-0 hover:after:w-full"
                }`}
              >
                {Icon && <Icon size={16} />}
                {link.name}
              </Link>
            );
          })}

          {/* Admin Dashboard */}
          {isAdmin && (
            <Link
              to="/admin"
              onClick={closeMenu}
              className={`relative flex items-center gap-2 py-2 text-sm font-semibold transition hover:text-[#76956b] ${
                pathname.startsWith("/admin")
                  ? "text-[#244b36]"
                  : "text-[#657264]"
              }`}
            >
              <ShieldCheck size={17} />
              Admin Dashboard
            </Link>
          )}

          {/* Seller Dashboard */}
          {isSeller && (
            <Link
              to="/seller"
              onClick={closeMenu}
              className={`relative flex items-center gap-2 py-2 text-sm font-semibold transition hover:text-[#76956b] ${
                pathname.startsWith("/seller")
                  ? "text-[#244b36]"
                  : "text-[#657264]"
              }`}
            >
              <Store size={17} />
              Seller Dashboard
            </Link>
          )}
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-2">
          {/* Wishlist */}
          <Link
            to="/wishlist"
            aria-label="Wishlist"
            className="relative hidden h-10 w-10 items-center justify-center rounded-full text-[#244b36] transition hover:bg-[#eaf0e5] sm:flex"
          >
            <Heart
              size={20}
              className={`transition-colors ${
                isWishlistPage
                  ? "fill-red-500 text-red-500"
                  : "text-[#244b36]"
              }`}
            />

            {wishlistCount > 0 && (
              <span className="absolute right-0 top-0 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#d18b65] px-1 text-[9px] font-bold text-white">
                {wishlistCount}
              </span>
            )}
          </Link>

          {/* Cart */}
          <Link
            to="/cart"
            aria-label="Shopping cart"
            className="relative flex h-10 w-10 items-center justify-center rounded-full text-[#244b36] transition hover:bg-[#eaf0e5]"
          >
            <ShoppingBag size={20} />

            {cartCount > 0 && (
              <span className="absolute right-0 top-0 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#d18b65] px-1 text-[9px] font-bold text-white">
                {cartCount}
              </span>
            )}
          </Link>

          {/* Account */}
          <Link
            to="/auth"
            onClick={onAccountClick}
            className="hidden items-center gap-2 rounded-full bg-[#244b36] px-5 py-3 text-sm font-semibold text-white shadow-md shadow-[#244b36]/10 transition hover:-translate-y-0.5 hover:bg-[#183b2b] sm:flex"
          >
            <UserRound size={17} />
            My Account
          </Link>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            className="flex h-10 w-10 items-center justify-center rounded-full text-[#244b36] transition hover:bg-[#eaf0e5] lg:hidden"
          >
            {menuOpen ? <X size={23} /> : <Menu size={23} />}
          </button>
        </div>
      </nav>

      {/* Mobile Navigation */}
      <div
        className={`overflow-hidden border-t border-[#e5e9df] bg-[#fafaf5] transition-all duration-300 lg:hidden ${
          menuOpen
            ? "max-h-[650px] opacity-100"
            : "max-h-0 border-transparent opacity-0"
        }`}
      >
        <div className="space-y-1 px-5 py-4">
          {navLinks.map((link) => {
            const active = isActive(link);
            const Icon = link.icon;

            return (
              <Link
                key={link.name}
                to={link.href}
                onClick={closeMenu}
                aria-current={active ? "page" : undefined}
                className={`flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-medium transition hover:bg-[#eaf0e5] hover:text-[#244b36] ${
                  active
                    ? "bg-[#eaf0e5] text-[#244b36]"
                    : "text-[#53634f]"
                }`}
              >
                {Icon && <Icon size={17} />}
                <span
                  className={`border-b-2 pb-0.5 ${
                    active
                      ? "border-[#76956b]"
                      : "border-transparent"
                  }`}
                >
                  {link.name}
                </span>
              </Link>
            );
          })}

          {/* Mobile Admin Dashboard */}
          {isAdmin && (
            <Link
              to="/admin"
              onClick={closeMenu}
              className="flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold text-[#244b36] transition hover:bg-[#eaf0e5]"
            >
              <ShieldCheck size={17} />
              Admin Dashboard
            </Link>
          )}

          {/* Mobile Seller Dashboard */}
          {isSeller && (
            <Link
              to="/seller"
              onClick={closeMenu}
              className="flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold text-[#244b36] transition hover:bg-[#eaf0e5]"
            >
              <Store size={17} />
              Seller Dashboard
            </Link>
          )}

          <button
            onClick={() => {
              closeMenu();
              onWishlistClick?.();
            }}
            className="flex w-full items-center gap-2 rounded-xl px-4 py-3 text-sm font-medium text-[#53634f] transition hover:bg-[#eaf0e5] sm:hidden"
          >
            <Heart size={17} />
            Wishlist ({wishlistCount})
          </button>

          <button
            onClick={() => {
              closeMenu();
              onAccountClick?.();
            }}
            className="mt-3 flex w-full items-center justify-center gap-2 rounded-full bg-[#244b36] px-5 py-3 text-sm font-semibold text-white sm:hidden"
          >
            <UserRound size={17} />
            My Account
          </button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
