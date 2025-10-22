
import React, { useState } from 'react';
import { Icon } from './Icon';

type HeaderProps = {
  cartItemCount: number;
  onCartClick: () => void;
};

export const Header: React.FC<HeaderProps> = ({ cartItemCount, onCartClick }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = ["Novedades", "Hombre", "Mujer", "Niño/a", "Ofertas"];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white shadow-sm">
      {/* Top Bar */}
      <div className="bg-gray-100 px-4 md:px-12 hidden md:block">
        <div className="flex justify-between items-center h-9">
          <div className="flex items-center">
            <Icon name="jordan" className="h-6 w-6 text-black" />
          </div>
          <div className="flex items-center text-xs font-medium">
            <a href="#" className="px-3 py-2 hover:text-gray-600">Ayuda</a>
            <span className="text-gray-300">|</span>
            <a href="#" className="px-3 py-2 hover:text-gray-600">Únete a nosotros</a>
            <span className="text-gray-300">|</span>
            <a href="#" className="px-3 py-2 hover:text-gray-600">Iniciar sesión</a>
          </div>
        </div>
      </div>

      {/* Main Nav */}
      <nav className="px-4 md:px-12 h-16 flex items-center justify-between">
        {/* Logo */}
        <a href="#">
          <Icon name="swoosh" className="h-6 w-auto text-black"/>
        </a>

        {/* Desktop Nav Links */}
        <div className="hidden lg:flex items-center space-x-8">
          {navLinks.map(link => (
            <a key={link} href="#" className="text-base font-medium text-gray-800 hover:text-black relative after:content-[''] after:absolute after:left-0 after:bottom-[-4px] after:w-full after:h-[2px] after:bg-black after:scale-x-0 after:origin-right after:transition-transform after:duration-300 hover:after:scale-x-100 hover:after:origin-left">
              {link}
            </a>
          ))}
        </div>

        {/* Icons & Search */}
        <div className="flex items-center space-x-4">
          <div className="relative hidden md:block">
            <input type="text" placeholder="Buscar" className="bg-gray-100 rounded-full py-2 pl-10 pr-4 w-40 focus:outline-none focus:ring-2 focus:ring-gray-300 transition-all"/>
            <div className="absolute left-3 top-1/2 -translate-y-1/2">
              <Icon name="search" className="h-5 w-5 text-gray-500" />
            </div>
          </div>
          <button className="p-2 rounded-full hover:bg-gray-100">
            <Icon name="heart" className="h-6 w-6 text-black" />
          </button>
          <button onClick={onCartClick} className="relative p-2 rounded-full hover:bg-gray-100">
            <Icon name="bag" className="h-6 w-6 text-black" />
            {cartItemCount > 0 && (
              <span className="absolute top-0 right-0 block h-4 w-4 rounded-full bg-black text-white text-xs flex items-center justify-center transform translate-x-1 -translate-y-1">
                {cartItemCount}
              </span>
            )}
          </button>
          <button className="lg:hidden p-2" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            <Icon name="menu" className="h-6 w-6 text-black" />
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="lg:hidden bg-white py-4 px-4 border-t">
          <div className="flex flex-col space-y-4">
            {navLinks.map(link => (
              <a key={link} href="#" className="text-lg font-medium text-gray-800 hover:text-black">
                {link}
              </a>
            ))}
             <div className="relative pt-4">
              <input type="text" placeholder="Buscar" className="bg-gray-100 rounded-full py-2 pl-10 pr-4 w-full focus:outline-none focus:ring-2 focus:ring-gray-300"/>
              <div className="absolute left-3 top-1/2 -translate-y-1/2 pt-2">
                <Icon name="search" className="h-5 w-5 text-gray-500" />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Promo Banner */}
      <div className="bg-gray-100 text-center py-2">
        <p className="text-sm">Envíos gratis y devoluciones gratuitas</p>
      </div>
    </header>
  );
};
