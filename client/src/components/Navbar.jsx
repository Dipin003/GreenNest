import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Leaf,
  Menu,
  X,
  ShoppingBag,
  Heart,
  UserRound,
  Sprout,
} from "lucide-react";

const Navbar = ({
  cartCount = 0,
  wishlistCount = 0,
  onCartClick,
  onWishlistClick,
  onAccountClick,
}) => {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Shop", href: "/shop" },
    { name: "Gardening Services", href: "/#services" },
    { name: "About Us", href: "/#about" },
  ];

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[#e5e9df] bg-[#fafaf5]/95 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-10">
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
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.href}
              onClick={closeMenu}
              className="relative py-2 text-sm font-medium text-[#657264] transition hover:text-[#244b36] after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:bg-[#76956b] after:transition-all hover:after:w-full"
            >
              {link.name}
            </Link>
          ))}

          {/* Plant Finder */}
          <Link
            to="/#plant-finder"
            onClick={closeMenu}
            className="flex items-center gap-1.5 text-sm font-medium text-[#657264] transition hover:text-[#244b36]"
          >
            <Sprout size={16} />
            Plant Finder
          </Link>
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-2">
          {/* Wishlist */}
          <button
            onClick={onWishlistClick}
            aria-label="Wishlist"
            className="relative hidden h-10 w-10 items-center justify-center rounded-full text-[#244b36] transition hover:bg-[#eaf0e5] sm:flex"
          >
            <Heart size={20} />
            {wishlistCount > 0 && (
              <span className="absolute right-0 top-0 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#d18b65] px-1 text-[9px] font-bold text-white">
                {wishlistCount}
              </span>
            )}
          </button>

          {/* Cart */}
          <button
            onClick={onCartClick}
            aria-label="Shopping cart"
            className="relative flex h-10 w-10 items-center justify-center rounded-full text-[#244b36] transition hover:bg-[#eaf0e5]"
          >
            <ShoppingBag size={20} />
            {cartCount > 0 && (
              <span className="absolute right-0 top-0 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#d18b65] px-1 text-[9px] font-bold text-white">
                {cartCount}
              </span>
            )}
          </button>

          {/* Account */}
          <button
            onClick={onAccountClick}
            className="hidden items-center gap-2 rounded-full bg-[#244b36] px-5 py-3 text-sm font-semibold text-white shadow-md shadow-[#244b36]/10 transition hover:-translate-y-0.5 hover:bg-[#183b2b] sm:flex"
          >
            <UserRound size={17} />
            My Account
          </button>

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
            ? "max-h-[450px] opacity-100"
            : "max-h-0 border-transparent opacity-0"
        }`}
      >
        <div className="space-y-1 px-5 py-4">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.href}
              onClick={closeMenu}
              className="block rounded-xl px-4 py-3 text-sm font-medium text-[#53634f] transition hover:bg-[#eaf0e5] hover:text-[#244b36]"
            >
              {link.name}
            </Link>
          ))}

          <Link
            to="/#plant-finder"
            onClick={closeMenu}
            className="flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-medium text-[#53634f] transition hover:bg-[#eaf0e5]"
          >
            <Sprout size={17} />
            Plant Finder
          </Link>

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