import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import logoText from '../assets/logo-text.png';

const navLinks = [
  { name: 'Home', href: '#home' },
  { name: 'Technologies', href: '#technologies' },
  { name: 'Projects', href: '#projects' },
  { name: 'About', href: '#about' },
  { name: 'Contact', href: '#contact' },
];

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeLink, setActiveLink] = useState('Home');

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Mobile Left: Hamburger Icon */}
          <div className="flex md:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 rounded-lg text-gray-700 hover:bg-gray-100 focus:outline-none"
              aria-label="Toggle Menu"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Left (Desktop) / Center (Mobile): Brand Logo Image */}
          <a
            href="#home"
            onClick={() => setActiveLink('Home')}
            className="flex items-center"
          >
            <img
              src={logoText}
              alt="Dev Stack Logo"
              className="h-8 sm:h-9 w-auto object-contain"
            />
          </a>

          {/* Center (Desktop): Nav Links */}
          <nav className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => {
              const isSelected = activeLink === link.name;
              return (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setActiveLink(link.name)}
                  className={`text-sm font-medium transition-colors ${
                    isSelected
                      ? 'text-pink-600 font-semibold'
                      : 'text-gray-600 hover:text-pink-500'
                  }`}
                >
                  {link.name}
                </a>
              );
            })}
          </nav>

          {/* Right: Sign In & Sign Up */}
          <div className="flex items-center gap-3 sm:gap-4">
            <button className="text-xs sm:text-sm font-medium text-gray-700 hover:text-gray-900 transition cursor-pointer">
              Sign In
            </button>
            <button className="brand-gradient-bg text-white text-xs sm:text-sm font-medium px-4 py-2 rounded-full shadow-sm hover:opacity-90 transition cursor-pointer">
              Sign Up
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white border-b border-gray-100 px-4 pt-2 pb-4 space-y-1 shadow-lg">
          {navLinks.map((link) => {
            const isSelected = activeLink === link.name;
            return (
              <a
                key={link.name}
                href={link.href}
                onClick={() => {
                  setActiveLink(link.name);
                  setIsMobileMenuOpen(false);
                }}
                className={`block px-3 py-2 rounded-md text-base font-medium transition-colors ${
                  isSelected
                    ? 'text-pink-600 bg-pink-50/70 font-semibold'
                    : 'text-gray-700 hover:bg-gray-50 hover:text-pink-500'
                }`}
              >
                {link.name}
              </a>
            );
          })}
        </div>
      )}
    </header>
  );
};

export default Navbar;