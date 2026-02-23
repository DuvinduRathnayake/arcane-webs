import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="flex items-center justify-between px-8 py-4 bg-white border-b border-gray-100">
      {/* Logo Section */}
      <div className="flex items-center">
        <Link href="/" className="group flex items-center">
          <div className="flex items-baseline font-bold tracking-tighter">
            {/* The 'A' */}
            <span className="text-3xl text-brand-dark">A</span>

            {/* The 'W' - Bold, Different Font, and Brand Green */}
            <span className="text-4xl text-brand-green italic font-serif mx-[-2px] drop-shadow-sm">
              W
            </span>

            {/* The 'S' */}
            <span className="text-3xl text-brand-dark">S</span>
          </div>

          {/* Vertical Divider and Full Name */}
          <div className="ml-4 pl-4 border-l border-gray-200 hidden sm:block">
            <p className="text-[10px] uppercase tracking-[0.3em] font-bold text-brand-dark leading-none">
              Arcane
            </p>
            <p className="text-[10px] uppercase tracking-[0.3em] font-medium text-brand-muted mt-1 leading-none">
              Web Solutions
            </p>
          </div>
        </Link>
      </div>

      {/* Navigation Links */}
      <div className="hidden md:flex space-x-8 text-sm font-medium text-brand-dark">
        <Link href="/" className="hover:text-brand-green transition-colors">
          Home
        </Link>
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
