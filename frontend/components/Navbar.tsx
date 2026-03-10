"use client";

import Link from 'next/link';

export default function Navbar() {
  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass-card mx-4 my-4 rounded-2xl px-8 py-4 flex items-center justify-between border-b border-white/5">
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 bg-primary-accent rounded-lg flex items-center justify-center">
          <span className="text-primary-bg font-bold">C</span>
        </div>
        <span className="text-xl font-bold text-white tracking-tight">
          CreditMind <span className="text-primary-accent">AI</span>
        </span>
      </div>

      <div className="hidden md:flex items-center gap-8">
        <a
          href="#hero"
          onClick={(e) => handleScroll(e, 'hero')}
          className="text-sm font-medium hover:text-primary-accent transition-colors cursor-pointer"
        >
          Home
        </a>
        <a
          href="#features"
          onClick={(e) => handleScroll(e, 'features')}
          className="text-sm font-medium hover:text-primary-accent transition-colors cursor-pointer"
        >
          Features
        </a>
        <a
          href="#how-it-works"
          onClick={(e) => handleScroll(e, 'how-it-works')}
          className="text-sm font-medium hover:text-primary-accent transition-colors cursor-pointer"
        >
          How It Works
        </a>
        <a
          href="#about"
          onClick={(e) => handleScroll(e, 'about')}
          className="text-sm font-medium hover:text-primary-accent transition-colors cursor-pointer"
        >
          About
        </a>
      </div>

      <div className="flex items-center gap-4">
        <Link href="/login" className="bg-primary-accent text-primary-bg px-6 py-2.5 rounded-xl text-sm font-bold hover:bg-secondary-accent transition-all cyan-glow">
          Admin Login
        </Link>
      </div>
    </nav>
  );
}
