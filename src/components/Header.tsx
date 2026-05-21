import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);

      const sections = ['home', 'sobre', 'carreira', 'stack', 'certificados', 'contato'];
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 100 && rect.bottom >= 100) {
            setActiveSection(section);
            break;
          }
        }
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: 'Início', href: 'home' },
    { name: 'Sobre', href: 'sobre' },
    { name: 'Carreira', href: 'carreira' },
    { name: 'Stack', href: 'stack' },
    { name: 'Certificados', href: 'certificados' },
    { name: 'Contato', href: 'contato' },
  ];

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
    setIsMenuOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'py-3 bg-black/80 backdrop-blur-xl border-b border-white/5'
          : 'py-5 bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Nav center */}
        <nav className="hidden md:flex items-center gap-1 mx-auto bg-white/5 backdrop-blur-sm border border-white/10 rounded-full px-3 py-2">
          {navItems.map((item) => (
            <button
              key={item.name}
              onClick={() => scrollTo(item.href)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                activeSection === item.href
                  ? 'bg-white text-black'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              {item.name}
            </button>
          ))}
        </nav>

        {/* CTA */}
        <a
          href="https://wa.me/5562984718405"
          target="_blank"
          rel="noopener noreferrer"
          className="hidden md:flex items-center gap-2 px-5 py-2 bg-white text-black rounded-full text-sm font-semibold hover:bg-gray-200 transition-all"
        >
          <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
          Fale comigo
        </a>

        {/* Mobile */}
        <button
          className="md:hidden text-white ml-auto"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {isMenuOpen && (
        <div className="md:hidden bg-black/95 backdrop-blur-xl border-t border-white/5 mt-2">
          <div className="px-6 py-4 space-y-1">
            {navItems.map((item) => (
              <button
                key={item.name}
                onClick={() => scrollTo(item.href)}
                className="block w-full text-left px-4 py-3 text-gray-300 hover:text-white hover:bg-white/5 rounded-lg transition-all text-base"
              >
                {item.name}
              </button>
            ))}
            <a
              href="https://wa.me/5562984718405"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 mt-3 px-4 py-3 bg-white text-black rounded-lg font-semibold"
            >
              <span className="w-2 h-2 bg-green-500 rounded-full"></span>
              Fale comigo
            </a>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
