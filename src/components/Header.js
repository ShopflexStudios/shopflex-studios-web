import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { gsap } from 'gsap';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    // Close mobile menu when route changes
    setIsMenuOpen(false);
  }, [location]);

  useEffect(() => {
    // Animate header on mount
    gsap.fromTo('.header-logo', 
      { opacity: 0, x: -30 },
      { opacity: 1, x: 0, duration: 0.8, ease: 'power2.out' }
    );

    gsap.fromTo('.header-nav-item', 
      { opacity: 0, y: -20 },
      { opacity: 1, y: 0, duration: 0.6, stagger: 0.1, delay: 0.3, ease: 'power2.out' }
    );
  }, []);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const navItems = [
    { name: 'Home', path: '/' },
    { name: 'Portfolio', path: '/portfolio' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <>
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-dark-bg/95 backdrop-blur-md shadow-lg' : 'bg-transparent'
      }`}>
        <nav className="section-padding py-4">
          <div className="container-max flex items-center justify-between relative">
            {/* Left side - Mobile menu button and Desktop navigation */}
            <div className="flex items-center">
              {/* Mobile menu button */}
              <div className="md:hidden mr-4">
                <button
                  onClick={toggleMenu}
                  className={`w-8 h-8 flex flex-col justify-center items-center space-y-1 ${
                    isMenuOpen ? 'burger-open' : ''
                  }`}
                  aria-label="Toggle menu"
                >
                  <span className="burger-line w-6 h-0.5 bg-white block"></span>
                  <span className="burger-line w-6 h-0.5 bg-white block"></span>
                  <span className="burger-line w-6 h-0.5 bg-white block"></span>
                </button>
              </div>
              
              {/* Desktop navigation */}
              <div className="hidden md:flex items-center space-x-6 lg:space-x-8">
                {navItems.map((item, index) => (
                  <Link
                    key={item.name}
                    to={item.path}
                    className={`header-nav-item text-sm font-medium transition-all duration-300 hover:text-gray-300 relative ${
                      location.pathname === item.path ? 'text-white' : 'text-gray-400'
                    }`}
                  >
                    {item.name}
                    {location.pathname === item.path && (
                      <div className="absolute -bottom-1 left-0 right-0 h-0.5 bg-white rounded-full"></div>
                    )}
                  </Link>
                ))}
              </div>
            </div>

            {/* Center - Logo */}
            <div className="absolute left-1/2 transform -translate-x-1/2">
              <Link to="/" className="header-logo">
                <div className="text-xl font-bold text-white hover:text-gray-300 transition-colors duration-300">
                  ShopFlex<span className="text-gray-400">Studios</span>
                </div>
              </Link>
            </div>

            {/* Right side - Let's Talk Button */}
            <div className="flex items-center">
              <Link to="/contact" className="btn-primary text-sm px-4 py-2 md:px-6 md:py-2 text-xs md:text-sm">
                Let's Talk
              </Link>
            </div>
          </div>
        </nav>
      </header>

      {/* Mobile Menu Overlay */}
      {isMenuOpen && (
        <div className="fixed inset-0 z-40 md:hidden">
          <div className="overlay-dark" onClick={toggleMenu}></div>
          <div className="fixed top-0 left-0 h-full w-80 max-w-sm bg-dark-secondary shadow-2xl transform transition-transform duration-300 ease-out">
            <div className="flex flex-col h-full pt-20 pb-8">
              <div className="flex-1 px-8">
                <nav className="space-y-6">
                  {navItems.map((item, index) => (
                    <Link
                      key={item.name}
                      to={item.path}
                      className={`block text-lg font-medium transition-all duration-300 hover:text-white hover:translate-x-2 ${
                        location.pathname === item.path ? 'text-white' : 'text-gray-400'
                      }`}
                      onClick={toggleMenu}
                    >
                      {item.name}
                    </Link>
                  ))}
                </nav>
              </div>
              
              <div className="px-8 pt-8 border-t border-gray-700">
                <div className="text-sm text-gray-500">
                  Building powerful Shopify stores that sell.
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Header;
