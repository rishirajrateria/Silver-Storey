'use client';

import React, { useState } from 'react';
import HeroControls from '@/features/Hero/components/HeroControls';
import MenuOverlay from '@/features/Hero/components/MenuOverlay';

/**
 * Client wrapper that gives server-rendered SEO pages the same floating
 * controls and menu overlay as every other page on the site. The page
 * content is the document's `main` landmark, so pages built on the shell
 * must not render one of their own.
 */
export default function PageShell({
  children,
  projectPages = [],
  className = 'min-h-screen',
}: {
  children: React.ReactNode;
  projectPages?: { title: string; slug: string }[];
  className?: string;
}) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  return (
    <div className={className}>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[200] focus:rounded focus:bg-black focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
      >
        Skip to main content
      </a>
      <main id="main-content" tabIndex={-1} className="outline-none">
        {children}
      </main>
      <HeroControls
        onMenuClick={() => setIsMenuOpen(true)}
        menuOpen={isMenuOpen}
      />
      <MenuOverlay
        isOpen={isMenuOpen}
        onClose={() => setIsMenuOpen(false)}
        projectPages={projectPages}
      />
    </div>
  );
}
