import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Star, ShoppingCart, Heart, ArrowLeft } from 'lucide-react';
import { productApi } from '../api/productApi';
import { useCart } from '../hooks/useCart';

export const ProductDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [wishlist, setWishlist] = useState(false);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        const data = await productApi.getProductById(id);
        setProduct(data);
        setError(null);
      } catch (err) {
        setError('Failed to load product');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  const handleAddToCart = () => {
    addToCart(product, quantity);
    alert(`${quantity} item(s) added to cart!`);
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center py-20">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-croissant-500"></div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg">
          {error}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Back Button */}
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-croissant-500 hover:text-croissant-600 mb-8 font-semibold"
        >
          <ArrowLeft size={20} />
          Back
        </button>

        <div className="grid md:grid-cols-2 gap-8 bg-white rounded-lg p-6 shadow-lg">
          {/* Product Image */}
          <div className="flex items-center justify-center bg-gray-100 rounded-lg overflow-hidden">
            <img
              src={product.imageUrl}
              alt={product.name}
              className="w-full h-full object-cover max-h-96"
            />
          </div>

          {/* Product Info */}
          <div className="flex flex-col justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-2 font-semibold">{product.category}</p>
              <h1 className="text-3xl font-bold mb-4 text-gray-800">{product.name}</h1>

              {/* Rating */}
              <div className="flex items-center gap-2 mb-4">
                <div className="flex items-center">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      size={20}
                      className={i < Math.floor(product.rating) ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}
                    />
                  ))}
                </div>
                <span className="text-gray-700 font-semibold">({product.reviews} reviews)</span>
              </div>

              {/* Price */}
              <div className="mb-4">
                <p className="text-4xl font-bold text-croissant-500 mb-2">₹{product.price.toLocaleString()}</p>
              </div>

              {/* Description */}
              <p className="text-gray-700 mb-6 leading-relaxed">{product.description}</p>

              {/* Stock Status */}
              <div className="mb-6">
                {product.stock > 0 ? (
                  <p className="text-green-600 font-semibold">✓ In Stock ({product.stock} available)</p>
                ) : (
                  <p className="text-red-600 font-semibold">✗ Out of Stock</p>
                )}
              </div>
            </div>

            {/* Quantity and Add to Cart */}
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <span className="font-semibold text-gray-800">Quantity:</span>
                <div className="flex border border-gray-300 rounded-lg">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-3 py-1 hover:bg-gray-100"
                  >
                    −
                  </button>
                  <span className="px-4 py-1 border-l border-r border-gray-300">{quantity}</span>
                  <button
                    onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                    disabled={quantity >= product.stock}
                    className="px-3 py-1 hover:bg-gray-100 disabled:opacity-50"
                  >
                    +
                  </button>
                </div>
              </div>

              <div className="flex gap-4">
                <button
                  onClick={handleAddToCart}
                  disabled={product.stock === 0}
                  className={`flex-1 py-3 rounded-lg font-bold flex items-center justify-center gap-2 transition-colors ${
                    product.stock === 0
                      ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                      : 'bg-croissant-500 text-white hover:bg-croissant-600'
                  }`}
                >
                  <ShoppingCart size={20} />
                  {product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
                </button>

                <button
                  onClick={() => setWishlist(!wishlist)}
                  className={`px-6 py-3 rounded-lg border-2 font-bold transition-colors ${
                    wishlist
                      ? 'bg-red-50 border-red-500 text-red-500'
                      : 'border-gray-300 text-gray-700 hover:border-red-500'
                  }`}
                >
                  <Heart size={20} fill={wishlist ? 'currentColor' : 'none'} />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Additional Info */}
        <div className="grid md:grid-cols-3 gap-6 mt-8">
          <div className="bg-white p-6 rounded-lg shadow">
            <p className="text-2xl mb-2">🚚</p>
            <h3 className="font-bold text-gray-800 mb-2">Free Shipping</h3>
            <p className="text-gray-600 text-sm">Free shipping on orders above ₹500</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <p className="text-2xl mb-2">🛡️</p>
            <h3 className="font-bold text-gray-800 mb-2">Secure Checkout</h3>
            <p className="text-gray-600 text-sm">Your payment information is secure</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <p className="text-2xl mb-2">↩️</p>
            <h3 className="font-bold text-gray-800 mb-2">Easy Returns</h3>
            <p className="text-gray-600 text-sm">30-day money-back guarantee</p>
          </div>
        </div>
      </div>
    </div>
  );
};

