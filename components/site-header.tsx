"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import CartLink from "@/components/cart-link";
import styles from "./site-header.module.css";

const FULLSCREEN_LINKS = [
  { num: "01", href: "/", label: "Home" },
  { num: "02", href: "/products", label: "Food" },
  { num: "03", href: "/accessories", label: "Accessories" },
  { num: "04", href: "/story", label: "Our Story" },
  { num: "05", href: "/why-fetchbox", label: "Why Fetch Box" },
  { num: "06", href: "/contact", label: "Contact" },
  { num: "07", href: "/cart", label: "Cart" },
] as const;

function getCurrentPageState(
  href: string,
  pathname: string,
): "page" | "location" | undefined {
  if (pathname === href) return "page";
  if (href === "/products" && pathname.startsWith("/products/")) {
    return "location";
  }
  return undefined;
}

export default function SiteHeader() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [isRendered, setIsRendered] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);

  const openMenu = useCallback(() => {
    setIsRendered(true);
    setMenuOpen(true);
  }, []);

  const closeMenu = useCallback((restoreFocus = false) => {
    setMenuOpen(false);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const overlay = overlayRef.current;

    if (reduced || !overlay) {
      setIsRendered(false);
      if (restoreFocus) menuButton.current?.focus();
      return;
    }

    gsap.to(overlay, {
      opacity: 0,
      y: -18,
      duration: 0.26,
      ease: "power2.in",
      onComplete: () => {
        setIsRendered(false);
        if (restoreFocus) menuButton.current?.focus();
      },
    });
  }, []);

  useEffect(() => {
    if (isRendered && menuOpen) {
      closeMenu(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  useEffect(() => {
    if (!isRendered) return;

    const prevBodyOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";

    const overlay = overlayRef.current;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (overlay && menuOpen && !reduced) {
      gsap.fromTo(
        overlay,
        { opacity: 0, y: 16 },
        { opacity: 1, y: 0, duration: 0.34, ease: "power3.out" },
      );

      const items = overlay.querySelectorAll<HTMLElement>("[data-nav-item]");
      gsap.fromTo(
        items,
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.42,
          stagger: 0.055,
          delay: 0.08,
          ease: "power3.out",
          clearProps: "transform,opacity",
        },
      );
    }

    const focusTimer = window.setTimeout(() => {
      closeButton.current?.focus();
    }, 60);

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        closeMenu(true);
      }
    }

    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = prevBodyOverflow;
      document.documentElement.style.overflow = prevHtmlOverflow;
    };
  }, [isRendered, menuOpen, closeMenu]);

  return (
    <>
      <header className={styles.header}>
        <div className={styles.inner}>
          <Link
            className={styles.brand}
            href="/"
            aria-label="FetchBox home"
            aria-current={pathname === "/" ? "page" : undefined}
          >
            <Image
              src="/assets/logo/fetchbox-logo.png"
              alt="FetchBox"
              width={148}
              height={99}
              priority
              sizes="(max-width: 640px) 104px, 148px"
            />
          </Link>

          <nav className={styles.desktopNav} aria-label="Main navigation">
            {FULLSCREEN_LINKS.slice(1, 6).map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={getCurrentPageState(item.href, pathname)}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className={styles.actions}>
            <Link className={styles.cta} href="/products">
              Explore treats <span aria-hidden="true">↗</span>
            </Link>
            <CartLink />
            <button
              ref={menuButton}
              className={styles.menuToggle}
              type="button"
              aria-label="Open full-screen navigation"
              aria-expanded={menuOpen}
              aria-controls="fullscreen-navigation"
              onClick={openMenu}
            >
              <span />
              <span />
            </button>
          </div>
        </div>
      </header>

      {isRendered && (
        <div
          ref={overlayRef}
          id="fullscreen-navigation"
          className={styles.overlay}
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation"
        >
          <div className={styles.overlayTop}>
            <Link
              href="/"
              className={styles.overlayBrand}
              onClick={() => closeMenu(false)}
              aria-label="FetchBox home"
            >
              <Image
                src="/assets/logo/fetchbox-logo.png"
                alt="FetchBox"
                width={132}
                height={88}
                sizes="132px"
                className={styles.overlayLogo}
              />
            </Link>

            <button
              ref={closeButton}
              type="button"
              className={styles.closeBtn}
              aria-label="Close navigation menu"
              onClick={() => closeMenu(true)}
            >
              <span aria-hidden="true">×</span>
              <span className={styles.closeText}>Close</span>
            </button>
          </div>

          <nav className={styles.overlayNav} aria-label="Full-screen navigation">
            {FULLSCREEN_LINKS.map((item) => {
              const currentPage = getCurrentPageState(item.href, pathname);
              const isCurrent = currentPage !== undefined;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  data-nav-item
                  aria-current={currentPage}
                  className={`${styles.overlayLink} ${isCurrent ? styles.overlayLinkActive : ""}`}
                  onClick={() => closeMenu(false)}
                >
                  <span className={styles.linkNum}>{item.num}</span>
                  <span className={styles.linkDash} aria-hidden="true">
                    —
                  </span>
                  <span className={styles.linkLabel}>{item.label}</span>
                  <span className={styles.linkArrow} aria-hidden="true">
                    ↗
                  </span>
                </Link>
              );
            })}
          </nav>

          <div className={styles.overlayFooter}>
            <div className={styles.overlayTagline}>
              <span>A little treat, a lot of love.</span>
              <span className={styles.overlayTamil} lang="ta">
                Anbu kaatta vaartha venam… oru treat podhum!
              </span>
            </div>
            <div className={styles.overlayDeco} aria-hidden="true">
              <span className={styles.decoWoof}>woof!</span>
              <span className={styles.decoSpark}>✳</span>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

