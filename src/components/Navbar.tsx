import Image from "next/image";
import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="flex items-center justify-between px-8 py-4 bg-white border-b border-gray-100">
      {/* Logo Section */}
      <div className="flex items-center">
        {/* <Image
          src="/test1.png"
          alt="Arcane Web Solutions Logo"
          width={100}
          height={40}
          className="object-contain"
        /> */}
        <Link href="/" className="group flex items-center space-x-1">
          {/* The "A" and "S" */}
          <span className="text-2xl font-black tracking-tighter text-brand-dark uppercase">
            A{/* The Stylized "W" */}
            <span className="inline-block text-3xl font-serif italic text-brand-green leading-none transform -translate-y-1 px-0.5">
              W
            </span>
            S
          </span>

          {/* Optional: Sub-text for "Arcane Web Solutions" */}
          <div className="hidden lg:block border-l border-gray-200 ml-3 pl-3">
            <span className="text-[10px] uppercase tracking-[0.2em] font-semibold text-gray-400 block leading-tight">
              Arcane
            </span>
            <span className="text-[10px] uppercase tracking-[0.2em] font-semibold text-gray-400 block leading-tight">
              Web Solutions
            </span>
          </div>
        </Link>
      </div>

      {/* Navigation Links */}
      <div className="hidden md:flex space-x-8 text-sm font-medium text-brand-dark">
        <Link href="/" className="hover:text-brand-green transition-colors">
          Services
        </Link>
        <Link href="/" className="hover:text-brand-green transition-colors">
          Work
        </Link>
        <Link href="/" className="hover:text-brand-green transition-colors">
          Pricing
        </Link>
      </div>

      {/* Call to Action Button */}
      <div>
        <button className="bg-brand-green text-white px-5 py-2 rounded-full text-sm font-semibold hover:bg-emerald-700 transition-all">
          Get a Quote
        </button>
      </div>
    </nav>
  );
}
