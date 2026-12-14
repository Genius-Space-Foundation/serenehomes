"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Menu,
  X,
  Heart,
  User,
  PhoneCall,
  Home as HomeIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface HeaderProps {
  onScheduleCallClick?: () => void;
}

export function Header({ onScheduleCallClick }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  const navLinks = [
    { label: "Home", href: "/" },
    { label: "Buy", href: "/properties?status=SALE" },
    { label: "Rent", href: "/properties?status=RENT" },
    { label: "Sell / List", href: "/sell" },
    { label: "Services", href: "/services" },
    { label: "About", href: "/about" },
    { label: "Blog", href: "/blog" },
    { label: "Contact", href: "/contact" },
  ];

  return (
    <header className="sticky top-0 z-50 w-full bg-[#0B3D2E] text-white border-b border-[#082B21] shadow-md transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 group">
            {/*<div className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center text-accent group-hover:bg-accent group-hover:text-primary transition-all flex-shrink-0">
              <HomeIcon className="w-5 h-5" />
            </div>*/}
            <div className="flex flex-col">
              <span className="text-xl font-bold tracking-tight text-white flex items-center">
                SereneHomes
              </span>
              <span className="text-[10px] tracking-widest uppercase text-accent font-semibold">
                Luxury Homes
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-5 xl:gap-7">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "text-sm font-semibold transition-colors relative py-1",
                    isActive
                      ? "text-accent"
                      : "text-white/90 hover:text-accent"
                  )}
                >
                  {link.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-accent rounded-full" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right Action Icons & CTA */}
          <div className="hidden lg:flex items-center gap-4">
            {/* Wishlist */}
            <Link
              href="/wishlist"
              aria-label="Wishlist"
              className="p-2.5 rounded-full text-white hover:text-accent hover:bg-white/10 transition relative"
            >
              <Heart className="w-5 h-5" />
            </Link>

            {/* Account */}
            <Link
              href="/account"
              aria-label="User Account"
              className="p-2.5 rounded-full text-white hover:text-accent hover:bg-white/10 transition"
            >
              <User className="w-5 h-5" />
            </Link>

            {/* Schedule a Call Button */}
            {onScheduleCallClick ? (
              <button
                type="button"
                onClick={onScheduleCallClick}
                className="bg-accent hover:bg-accent-hover text-primary font-semibold text-sm px-6 py-2.5 rounded-pill transition-all shadow-sm flex items-center gap-2 active:scale-95"
              >
                <PhoneCall className="w-4 h-4" />
                <span>Schedule a Call</span>
              </button>
            ) : (
              <Link
                href="/contact?intent=call"
                className="bg-accent hover:bg-accent-hover text-primary font-semibold text-sm px-6 py-2.5 rounded-pill transition-all shadow-sm flex items-center gap-2 active:scale-95"
              >
                <PhoneCall className="w-4 h-4" />
                <span>Schedule a Call</span>
              </Link>
            )}
          </div>

          {/* Mobile Hamburger Button */}
          <div className="flex lg:hidden items-center gap-2">
            <Link
              href="/wishlist"
              aria-label="Wishlist"
              className="p-2 text-white/90 hover:text-accent"
            >
              <Heart className="w-5 h-5" />
            </Link>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-white/90 hover:text-white hover:bg-[#082B21] focus:outline-none focus:ring-2 focus:ring-accent"
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-[#082B21] bg-[#0B3D2E] px-4 pt-4 pb-6 space-y-4">
          <nav className="flex flex-col space-y-2">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={cn(
                    "px-3 py-2.5 rounded-lg text-base font-medium transition",
                    isActive
                      ? "bg-[#082B21] text-accent font-semibold"
                      : "text-white/90 hover:bg-[#082B21] hover:text-white"
                  )}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="pt-4 border-t border-[#082B21] flex flex-col gap-3">
            <Link
              href="/account"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center gap-3 px-3 py-2 rounded-lg text-white/90 hover:bg-[#082B21]"
            >
              <User className="w-5 h-5 text-accent" />
              <span>Account / Sign In</span>
            </Link>

            <Link
              href="/contact?intent=call"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full bg-accent hover:bg-accent-hover text-primary font-semibold text-center py-3 rounded-pill transition shadow-sm flex items-center justify-center gap-2"
            >
              <PhoneCall className="w-4 h-4" />
              <span>Schedule a Call</span>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}

