import React, { useState } from "react";
import { ShoppingCart, Trash2, Plus, Minus, Heart, ArrowRight, X, Tag, Truck, Shield, Package, Gift } from "lucide-react";
import Navbar from "../Navbar";
import Footer from "../common/Footer";
import { useCart } from "../../hooks/useCart";
import { useNavigate } from "react-router-dom";

export default function ShoppingCartComponent() {
    const {cartItems, removeFromCart, increaseQuantity, decreaseQuantity} = useCart()
    const navigate = useNavigate()

//   const [cartItems, setCartItems] = useState([
//     {
//       id: 1,
//       title: "Essence Mascara Lash Princess",
//       price: 9.99,
//       discountPercentage: 10.48,
//       quantity: 2,
//       thumbnail: "https://cdn.dummyjson.com/product-images/beauty/essence-mascara-lash-princess/thumbnail.webp",
//       stock: 99,
//       category: "beauty"
//     },
//     {
//       id: 2,
//       title: "Eyeshadow Palette with Mirror",
//       price: 19.99,
//       discountPercentage: 18.19,
//       quantity: 1,
//       thumbnail: "https://cdn.dummyjson.com/product-images/beauty/eyeshadow-palette-with-mirror/thumbnail.webp",
//       stock: 34,
//       category: "beauty"
//     },
//     {
//       id: 3,
//       title: "Calvin Klein CK One",
//       price: 49.99,
//       discountPercentage: 1.89,
//       quantity: 1,
//       thumbnail: "https://cdn.dummyjson.com/product-images/fragrances/calvin-klein-ck-one/thumbnail.webp",
//       stock: 29,
//       category: "fragrances"
//     }
//   ]);

  const [promoCode, setPromoCode] = useState("");
  const [appliedPromo, setAppliedPromo] = useState(null);
  const [showCheckout, setShowCheckout] = useState(false);

  const calculateDiscountedPrice = (price, discount) => {
    return (price - (price * discount / 100)).toFixed(2);
  };

  const updateQuantity = (id, change) => {
    setCartItems(items =>
      items.map(item => {
        if (item.id === id) {
          const newQuantity = Math.max(1, Math.min(item.stock, item.quantity + change));
          return { ...item, quantity: newQuantity };
        }
        return item;
      })
    );
  };

  

  const getSubtotal = () => {
    return cartItems.reduce((total, item) => {
      const price = calculateDiscountedPrice(item.price, item.discountPercentage);
      return total + (parseFloat(price) * item.quantity);
    }, 0);
  };

  const getTotalSavings = () => {
    return cartItems.reduce((total, item) => {
      const discount = (item.price * item.discountPercentage / 100) * item.quantity;
      return total + discount;
    }, 0);
  };

  const applyPromoCode = () => {
    if (promoCode.toUpperCase() === "SAVE10") {
      setAppliedPromo({ code: "SAVE10", discount: 10 });
    } else if (promoCode.toUpperCase() === "SAVE20") {
      setAppliedPromo({ code: "SAVE20", discount: 20 });
    } else {
      alert("Invalid promo code");
    }
  };

//   const removeItem = (id) => {
//     removeFromCart(id)
//   }

  const subtotal = getSubtotal();
  const savings = getTotalSavings();
  const shipping = subtotal > 50 ? 0 : 5.99;
  const promoDiscount = appliedPromo ? (subtotal * appliedPromo.discount / 100) : 0;
  const total = subtotal - promoDiscount + shipping;

  if (cartItems.length === 0) {
    return (
        <>
        <Navbar/>
      <div className=" bg-linear-to-br from-slate-50 via-white to-slate-50 flex items-center justify-center p-4">
        <div className="text-center">
          <div className="bg-linear-to-br from-violet-100 to-purple-100 w-32 h-32 rounded-full flex items-center justify-center mx-auto mb-6">
            <ShoppingCart className="h-16 w-16 text-violet-600" />
          </div>
          <h2 className="text-3xl font-black text-slate-900 mb-4">Your Cart is Empty</h2>
          <p className="text-gray-600 mb-8">Add some products to get started!</p>
          <button onClick={() => navigate("/")} className="bg-linear-to-r from-violet-600 to-purple-600 text-white px-8 py-4 rounded-2xl font-bold hover:scale-105 transition-all shadow-lg">
            Continue Shopping
          </button>
        </div>
      </div>
      <Footer/>
      </>

    );
  }

  return (
    <>
    <Navbar/>
    <div className="min-h-screen bg-gradient-to-br mt-20 from-slate-50 via-white to-slate-50">
      
      <div className="bg-gradient-to-r from-violet-600 to-purple-600 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl sm:text-5xl font-black mb-2">Shopping Cart</h1>
          <p className="text-purple-100 text-lg">{cartItems.length} items in your cart</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {/* Free Shipping Banner */}
            {subtotal < 50 && (
              <div className="bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-2xl p-4 flex items-center gap-3">
                <Truck className="h-6 w-6 flex-shrink-0" />
                <div className="flex-1">
                  <p className="font-bold">Add ${(50 - subtotal).toFixed(2)} more for FREE shipping!</p>
                  <div className="w-full bg-white/30 rounded-full h-2 mt-2">
                    <div 
                      className="bg-white h-2 rounded-full transition-all"
                      style={{ width: `${(subtotal / 50) * 100}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            )}

            {subtotal >= 50 && (
              <div className="bg-gradient-to-r from-emerald-500 to-teal-500 text-white rounded-2xl p-4 flex items-center gap-3">
                <Package className="h-6 w-6" />
                <p className="font-bold">🎉 You've unlocked FREE shipping!</p>
              </div>
            )}

            {/* Cart Items List */}
            {cartItems.map((item) => (
              <div key={item.id} className="bg-white rounded-3xl shadow-lg p-6 hover:shadow-xl transition-all">
                <div className="flex gap-6">
                  {/* Product Image */}
                  <div className="relative flex-shrink-0">
                    <img
                      src={item.thumbnail}
                      alt={item.title}
                      className="w-32 h-32 object-cover rounded-2xl bg-slate-100"
                    />
                    {item.discountPercentage > 0 && (
                      <div className="absolute -top-2 -right-2 bg-gradient-to-r from-red-500 to-rose-500 text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg">
                        -{Math.round(item.discountPercentage)}%
                      </div>
                    )}
                  </div>

                  {/* Product Details */}
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-start mb-2">
                      <div className="flex-1">
                        <h3 className="text-lg font-bold text-slate-900 mb-1">{item.title}</h3>
                        <p className="text-sm text-violet-600 font-semibold uppercase">{item.category}</p>
                      </div>
                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="p-2 hover:bg-red-50 rounded-xl transition-colors group"
                      >
                        <Trash2 className="h-5 w-5 text-gray-400 group-hover:text-red-500" />
                      </button>
                    </div>

                    {/* Price */}
                    <div className="flex items-baseline gap-2 mb-4">
                      <span className="text-2xl font-black text-slate-900">
                        ${calculateDiscountedPrice(item.price, item.discountPercentage)}
                      </span>
                      {item.discountPercentage > 0 && (
                        <span className="text-sm text-gray-500 line-through">
                          ${item.price}
                        </span>
                      )}
                      <span className="text-sm text-gray-600">each</span>
                    </div>

                    {/* Quantity Controls */}
                    <div className="flex items-center gap-4">
                      <div className="flex items-center bg-gradient-to-r from-slate-100 to-slate-50 rounded-2xl p-1">
                        <button
                          onClick={() => decreaseQuantity(item?.id)}
                          className="p-2 hover:bg-white rounded-xl transition-all"
                          disabled={item.quantity === 1}
                        >
                          <Minus className={`h-4 w-4 ${item.quantity === 1 ? 'text-gray-300' : 'text-violet-600'}`} />
                        </button>
                        <span className="px-6 font-bold text-slate-900">{item.quantity}</span>
                        <button
                          onClick={() => increaseQuantity(item.id)}
                          className="p-2 hover:bg-white rounded-xl transition-all"
                          disabled={item.quantity >= item.stock}
                        >
                          <Plus className={`h-4 w-4 ${item.quantity >= item.stock ? 'text-gray-300' : 'text-violet-600'}`} />
                        </button>
                      </div>

                      <button className="flex items-center gap-2 text-sm font-semibold text-gray-600 hover:text-violet-600 transition-colors">
                        <Heart className="h-4 w-4" />
                        Save for later
                      </button>
                    </div>

                    {/* Stock Warning */}
                    {item.quantity >= item.stock && (
                      <p className="text-xs text-red-600 font-semibold mt-2">
                        ⚠️ Maximum stock reached
                      </p>
                    )}
                  </div>

                  {/* Item Total */}
                  <div className="hidden sm:block text-right">
                    <p className="text-xs text-gray-500 mb-1">Item Total</p>
                    <p className="text-2xl font-black text-violet-600">
                      ${(calculateDiscountedPrice(item.price, item.discountPercentage) * item.quantity).toFixed(2)}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="sticky top-8 space-y-4">
              {/* Promo Code */}
              <div className="bg-white rounded-3xl shadow-lg p-6">
                <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
                  <Tag className="h-5 w-5 text-violet-600" />
                  Promo Code
                </h3>
                <div className="flex gap-2 mb-2">
                  <input
                    type="text"
                    value={promoCode}
                    onChange={(e) => setPromoCode(e.target.value)}
                    placeholder="Enter code"
                    className="flex-1 px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-violet-500 focus:outline-none font-medium"
                  />
                  <button
                    onClick={applyPromoCode}
                    className="px-6 py-3 bg-gradient-to-r from-violet-600 to-purple-600 text-white rounded-xl font-bold hover:scale-105 transition-all shadow-lg"
                  >
                    Apply
                  </button>
                </div>
                {appliedPromo && (
                  <div className="bg-green-50 border-2 border-green-200 rounded-xl p-3 flex items-center justify-between">
                    <span className="text-sm font-bold text-green-700">
                      {appliedPromo.code} applied! -{appliedPromo.discount}%
                    </span>
                    <button onClick={() => setAppliedPromo(null)} className="text-green-700 hover:text-green-900">
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                )}
                <p className="text-xs text-gray-500 mt-2">Try: SAVE10 or SAVE20</p>
              </div>

              {/* Order Summary */}
              <div className="bg-white rounded-3xl shadow-lg p-6">
                <h3 className="text-xl font-black text-slate-900 mb-6">Order Summary</h3>
                
                <div className="space-y-3 mb-6">
                  <div className="flex justify-between text-gray-600">
                    <span>Subtotal</span>
                    <span className="font-bold">${subtotal.toFixed(2)}</span>
                  </div>
                  
                  {savings > 0 && (
                    <div className="flex justify-between text-emerald-600">
                      <span>Product Savings</span>
                      <span className="font-bold">-${savings.toFixed(2)}</span>
                    </div>
                  )}
                  
                  {appliedPromo && (
                    <div className="flex justify-between text-emerald-600">
                      <span>Promo Discount ({appliedPromo.discount}%)</span>
                      <span className="font-bold">-${promoDiscount.toFixed(2)}</span>
                    </div>
                  )}
                  
                  <div className="flex justify-between text-gray-600">
                    <span>Shipping</span>
                    <span className="font-bold">
                      {shipping === 0 ? (
                        <span className="text-emerald-600">FREE</span>
                      ) : (
                        `$${shipping.toFixed(2)}`
                      )}
                    </span>
                  </div>
                  
                  <div className="border-t-2 border-dashed border-gray-200 pt-3">
                    <div className="flex justify-between items-center">
                      <span className="text-lg font-black text-slate-900">Total</span>
                      <span className="text-3xl font-black text-violet-600">
                        ${total.toFixed(2)}
                      </span>
                    </div>
                  </div>
                </div>

                <button className="w-full bg-gradient-to-r from-violet-600 to-purple-600 text-white py-4 rounded-2xl font-black text-lg hover:scale-105 transition-all shadow-xl mb-4 flex items-center justify-center gap-2">
                  Proceed to Checkout
                  <ArrowRight className="h-5 w-5" />
                </button>

                <button className="w-full border-2 border-violet-600 text-violet-600 py-3 rounded-2xl font-bold hover:bg-violet-50 transition-all">
                  Continue Shopping
                </button>
              </div>

              {/* Trust Badges */}
              <div className="bg-gradient-to-br from-slate-100 to-slate-50 rounded-3xl p-6">
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="bg-gradient-to-br from-blue-500 to-blue-600 p-3 rounded-xl">
                      <Shield className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <p className="font-bold text-slate-900 text-sm">Secure Payment</p>
                      <p className="text-xs text-gray-600">SSL encrypted checkout</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-3">
                    <div className="bg-gradient-to-br from-emerald-500 to-emerald-600 p-3 rounded-xl">
                      <Truck className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <p className="font-bold text-slate-900 text-sm">Fast Delivery</p>
                      <p className="text-xs text-gray-600">2-5 business days</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-3">
                    <div className="bg-gradient-to-br from-violet-500 to-purple-600 p-3 rounded-xl">
                      <Gift className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <p className="font-bold text-slate-900 text-sm">Easy Returns</p>
                      <p className="text-xs text-gray-600">30-day return policy</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer/>
    </div>
    </>
  );
}