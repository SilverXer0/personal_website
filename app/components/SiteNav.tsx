"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, MotionConfig } from "framer-motion";
import { MusicToggle } from "./SiteMusic";

const sections = [
  ["/work", "Work"],
  ["/writing", "Writing"],
  ["/experience", "Experience"],
  ["/about", "About"],
];

export default function SiteNav() {
  const pathname = usePathname();

  return (
    <header className="site-header">
      <div className="nav-inner">
        <Link className="nav-brand" href="/" aria-label="Sharan Krishna, home" aria-current={pathname === "/" ? "page" : undefined}>
          <Image src="/photos/karina-logo.png" alt="" width={30} height={30} />
          <span>Sharan Krishna</span>
        </Link>
        <div className="nav-actions">
          <nav aria-label="Main navigation">
            <MotionConfig reducedMotion="user">
              {sections.map(([href, label]) => {
                const isActive = pathname === href;

                return (
                  <Link key={href} href={href} aria-current={isActive ? "page" : undefined}>
                    {isActive && (
                      <motion.span
                        aria-hidden="true"
                        className="nav-active"
                        layoutId="site-nav-active"
                        transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                      />
                    )}
                    {label}
                  </Link>
                );
              })}
            </MotionConfig>
          </nav>
          <MusicToggle />
        </div>
      </div>
    </header>
  );
}
