import { Heart, ShoppingCart, Star } from "lucide-react";
import React from "react";
import { useCart } from "../../hooks/useCart";

const ProductCard = ({ product }) => {

    const {addToCart} = useCart()
  const calculateDiscountedPrice = (price, discount) => {
    return (price - (price * discount) / 100).toFixed(2);
  };
  return (
    <>
      <div
        key={product.id}
        className="group bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden border border-slate-100 hover:-translate-y-2"
      >
        {/* Product Image */}
        <div className="relative overflow-hidden bg-gradient-to-br from-slate-100 to-slate-50 aspect-square">
          <img
            src={product.thumbnail}
            alt={product.title}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
          />

          {/* Discount Badge */}
          {product.discountPercentage > 0 && (
            <div className="absolute top-4 left-4 bg-gradient-to-r from-emerald-500 to-teal-500 text-white px-3 py-1 rounded-full text-sm font-bold shadow-lg">
              -{Math.round(product.discountPercentage)}%
            </div>
          )}

          {/* Stock Badge */}
          {product.stock < 10 && (
            <div className="absolute top-12 left-4 bg-gradient-to-r from-red-500 to-rose-500 text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg">
              Only {product.stock} left!
            </div>
          )}

          {/* Wishlist Button */}
          <button className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm p-2 rounded-full hover:bg-white transition-all shadow-lg group-hover:scale-110">
            <Heart className="h-4 w-4 text-slate-700 hover:text-red-500 hover:fill-red-500 transition-colors" />
          </button>
        </div>

        {/* Product Info */}
        <div className="p-4">
          <div className="text-xs font-bold text-violet-600 mb-2 uppercase tracking-wider">
            {product.category}
          </div>
          <h3 className="text-base font-bold text-slate-900 mb-2 line-clamp-2 group-hover:text-violet-600 transition-colors min-h-[3rem]">
            {product.title}
          </h3>

          {/* Rating */}
          <div className="flex items-center mb-3">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`h-3 w-3 ${
                    i < Math.floor(product.rating)
                      ? "text-yellow-400 fill-yellow-400"
                      : "text-slate-300"
                  }`}
                />
              ))}
            </div>
            <span className="ml-2 text-xs font-bold text-slate-700">
              ({product.rating})
            </span>
          </div>

          {/* Price */}
          <div className="flex items-end justify-between mb-3">
            <div>
              <div className="text-2xl font-black text-slate-900">
                $
                {calculateDiscountedPrice(
                  product.price,
                  product.discountPercentage
                )}
              </div>
              {product.discountPercentage > 0 && (
                <div className="text-xs text-slate-500 line-through">
                  ${product.price}
                </div>
              )}
            </div>
          </div>

          {/* Add to Cart Button */}
          <button onClick={() => addToCart(product, 1)} className="w-full bg-gradient-to-r from-violet-600 to-purple-600 text-white py-3 rounded-xl font-bold hover:from-violet-700 hover:to-purple-700 transition-all shadow-lg hover:shadow-xl hover:scale-105 flex items-center justify-center group">
            <ShoppingCart className="h-4 w-4 mr-2 group-hover:scale-110 transition-transform" />
            Add to Cart
          </button>
        </div>
      </div>
    </>
  );
};

export default ProductCard;
