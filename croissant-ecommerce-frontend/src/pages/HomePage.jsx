import React, { useState, useEffect } from 'react';
import { ProductCard } from '../components/ProductCard';
import { productApi } from '../api/productApi';

export const HomePage = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const data = await productApi.getAllProducts();
        setProducts(data);
        setError(null);
      } catch (err) {
        setError('Failed to load products');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Banner */}
      <div className="bg-gradient-to-r from-croissant-500 to-croissant-600 text-white py-16 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">🥐 Croissant E-Commerce</h1>
          <p className="text-xl text-gray-100">Discover amazing products at unbeatable prices</p>
        </div>
      </div>

      {/* Featured Categories */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid md:grid-cols-5 gap-4 mb-12">
          {['Electronics', 'Fashion', 'Home & Kitchen', 'Books', 'Sports'].map(category => (
            <a
              key={category}
              href={`/category/${category}`}
              className="bg-white rounded-lg p-6 text-center hover:shadow-lg transition-shadow cursor-pointer border border-gray-200"
            >
              <p className="text-2xl mb-2">
                {category === 'Electronics' && '📱'}
                {category === 'Fashion' && '👕'}
                {category === 'Home & Kitchen' && '🍳'}
                {category === 'Books' && '📚'}
                {category === 'Sports' && '⚽'}
              </p>
              <p className="font-semibold text-gray-800">{category}</p>
            </a>
          ))}
        </div>

        {/* Products Section */}
        <div>
          <h2 className="text-3xl font-bold mb-8 text-gray-800">Featured Products</h2>

          {loading && (
            <div className="flex justify-center items-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-croissant-500"></div>
            </div>
          )}

          {error && (
            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg mb-4">
              {error}
            </div>
          )}

          {!loading && products.length > 0 && (
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {products.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}

          {!loading && products.length === 0 && !error && (
            <div className="text-center py-12">
              <p className="text-gray-500 text-lg">No products found</p>
            </div>
          )}
        </div>
      </div>

      {/* Promotional Banner */}
      <div className="bg-gray-900 text-white mt-12 py-8 px-4">
        <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-8 text-center">
          <div>
            <p className="text-3xl font-bold">🚚 Free Shipping</p>
            <p className="text-gray-400 mt-2">On orders above ₹500</p>
          </div>
          <div>
            <p className="text-3xl font-bold">💯 100% Genuine</p>
            <p className="text-gray-400 mt-2">Authentic products guaranteed</p>
          </div>
          <div>
            <p className="text-3xl font-bold">⚡ Quick Delivery</p>
            <p className="text-gray-400 mt-2">Delivered within 2-3 days</p>
          </div>
        </div>
      </div>
    </div>
  );
};

