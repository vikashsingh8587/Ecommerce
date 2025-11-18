import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, Search, Menu, X } from 'lucide-react';
import { useCart } from '../hooks/useCart';

export const Header = ({ onSearch }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { getTotalItems } = useCart();

  const handleSearch = (e) => {
    e.preventDefault();
    onSearch(searchQuery);
  };

  const categories = ['Electronics', 'Fashion', 'Home & Kitchen', 'Books', 'Sports'];

  return (
    <header className="sticky top-0 z-50 bg-white shadow-lg">
      <div className="bg-gradient-to-r from-croissant-500 to-croissant-600 text-white py-2 px-4">
        <p className="text-center text-sm font-semibold">Welcome to Croissant E-Commerce - Premium Shopping Experience</p>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between gap-4 mb-4">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <div className="bg-gradient-to-r from-croissant-500 to-croissant-600 p-2 rounded-lg">
              <span className="text-white font-bold text-2xl">🥐</span>
            </div>
            <span className="font-bold text-xl text-gray-800">Croissant</span>
          </Link>

          {/* Search Bar */}
          <form onSubmit={handleSearch} className="hidden md:flex flex-1 max-w-2xl">
            <div className="flex w-full">
              <input
                type="text"
                placeholder="Search products, brands, and more..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="flex-1 px-4 py-2 border-2 border-gray-200 rounded-l-lg focus:outline-none focus:border-croissant-500"
              />
              <button
                type="submit"
                className="bg-croissant-500 text-white px-6 py-2 rounded-r-lg hover:bg-croissant-600 transition-colors"
              >
                <Search size={20} />
              </button>
            </div>
          </form>

          {/* Cart Icon */}
          <Link to="/cart" className="relative group">
            <div className="bg-gradient-to-r from-gray-100 to-gray-200 p-3 rounded-lg hover:shadow-lg transition-shadow">
              <ShoppingCart className="text-croissant-500" size={24} />
              {getTotalItems() > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold rounded-full w-6 h-6 flex items-center justify-center">
                  {getTotalItems()}
                </span>
              )}
            </div>
          </Link>

          {/* Menu Toggle */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Search */}
        <form onSubmit={handleSearch} className="md:hidden mb-4">
          <div className="flex gap-2">
            <input
              type="text"
              placeholder="Search..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="flex-1 px-3 py-2 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-croissant-500"
            />
            <button type="submit" className="bg-croissant-500 text-white px-4 py-2 rounded-lg">
              <Search size={20} />
            </button>
          </div>
        </form>

        {/* Navigation */}
        <nav className={`${isMenuOpen ? 'block' : 'hidden md:flex'} gap-6 items-center`}>
          {categories.map(category => (
            <Link
              key={category}
              to={`/category/${category}`}
              className="text-gray-700 hover:text-croissant-500 font-semibold transition-colors py-2"
              onClick={() => setIsMenuOpen(false)}
            >
              {category}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
};

