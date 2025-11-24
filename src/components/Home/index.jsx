import React, { useEffect, useState } from "react";
import {
  Star,
  ShoppingCart,
  Heart,
  TrendingUp,
  Truck,
  Shield,
  ArrowRight,
  Zap,
  Sparkles,
  ChevronRight,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import Footer from "../common/Footer";

export default function Home() {
  const [products, setProducts] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [hoveredProduct, setHoveredProduct] = useState(null);
  const [productsCount, setProductsCount] = useState(0);
  const navigate = useNavigate();

  const fetchAllProducts = async () => {
    try {
      const data = await fetch("https://dummyjson.com/products");
      const res = await data.json();
      setProductsCount(res.total)
      setProducts(res.products);
      console.log("====================================");
      console.log(res);
      console.log("====================================");
    } catch (error) {}
  };

  useEffect(() => {
    fetchAllProducts();
  }, []);

  //   const products = [
  //     {
  //       id: 1,
  //       title: "Essence Mascara Lash Princess",
  //       description: "Volumizing and lengthening mascara for dramatic lashes",
  //       category: "beauty",
  //       price: 9.99,
  //       discountPercentage: 10.48,
  //       rating: 4.5,
  //       stock: 99,
  //       thumbnail:
  //         "https://cdn.dummyjson.com/product-images/beauty/essence-mascara-lash-princess/thumbnail.webp",
  //       badge: "Trending",
  //     },
  //     {
  //       id: 2,
  //       title: "Premium Skincare Set",
  //       category: "beauty",
  //       price: 49.99,
  //       discountPercentage: 15,
  //       rating: 4.8,
  //       stock: 45,
  //       thumbnail:
  //         "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=400&h=400&fit=crop",
  //       badge: "New",
  //     },
  //     {
  //       id: 3,
  //       title: "Designer Handbag",
  //       category: "fashion",
  //       price: 129.99,
  //       discountPercentage: 20,
  //       rating: 4.6,
  //       stock: 23,
  //       thumbnail:
  //         "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=400&h=400&fit=crop",
  //       badge: "Hot",
  //     },
  //     {
  //       id: 4,
  //       title: "Wireless Headphones",
  //       category: "electronics",
  //       price: 79.99,
  //       discountPercentage: 12,
  //       rating: 4.7,
  //       stock: 67,
  //       thumbnail:
  //         "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop",
  //     },
  //     {
  //       id: 5,
  //       title: "Luxury Watch",
  //       category: "fashion",
  //       price: 299.99,
  //       discountPercentage: 25,
  //       rating: 4.9,
  //       stock: 12,
  //       thumbnail:
  //         "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop",
  //       badge: "Limited",
  //     },
  //     {
  //       id: 6,
  //       title: "Organic Face Cream",
  //       category: "beauty",
  //       price: 34.99,
  //       discountPercentage: 18,
  //       rating: 4.4,
  //       stock: 88,
  //       thumbnail:
  //         "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=400&h=400&fit=crop",
  //     },
  //   ];

  const categories = [
    { name: "all", label: "All Products", icon: Sparkles },
    { name: "fragrances", label: "Fragrances", icon: Sparkles },
    { name: "furniture", label: "Furniture", icon: TrendingUp },
    { name: "groceries", label: "Groceries", icon: Zap },
  ];

  const filteredProducts =
    selectedCategory === "all"
      ? products
      : products.filter((p) => p.category === selectedCategory);

  const calculateDiscountedPrice = (price, discount) => {
    return (price - (price * discount) / 100).toFixed(2);
  };
  console.log('====================================');
  console.log("selectedCat", selectedCategory);
  console.log('====================================');
  return (
    <div className="bg-gradient-to-br from-slate-50 via-white to-slate-50">
      {/* Animated Hero Section */}
      <div className="relative overflow-hidden bg-gradient-to-br from-violet-600 via-purple-600 to-indigo-700">
        {/* Animated background elements */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-20 left-10 w-72 h-72 bg-pink-400 rounded-full mix-blend-multiply filter blur-3xl animate-pulse"></div>
          <div className="absolute top-40 right-10 w-72 h-72 bg-yellow-400 rounded-full mix-blend-multiply filter blur-3xl animate-pulse delay-1000"></div>
          <div className="absolute -bottom-8 left-40 w-72 h-72 bg-blue-400 rounded-full mix-blend-multiply filter blur-3xl animate-pulse delay-2000"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-32">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="text-white z-10">
              <div className="inline-flex items-center bg-white/20 backdrop-blur-sm rounded-full px-4 py-2 mb-6 border border-white/30">
                <Sparkles className="h-4 w-4 mr-2 text-yellow-300" />
                <span className="text-sm font-medium">New Collection 2025</span>
              </div>
              <h1 className="text-5xl sm:text-7xl font-black mb-6 leading-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-purple-100">
                Redefine Your Style
              </h1>
              <p className="text-xl sm:text-2xl mb-8 text-purple-100 font-light">
                Discover premium products with exclusive deals up to{" "}
                <span className="font-bold text-yellow-300">50% OFF</span>
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button onClick={() => navigate("/allProducts")} className="group bg-white text-purple-600 px-8 py-5 rounded-2xl font-bold hover:scale-105 transition-all shadow-2xl hover:shadow-purple-500/50 flex items-center justify-center">
                  Shop Now
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-2 transition-transform" />
                </button>
                <button className="border-2 border-white/50 backdrop-blur-sm text-white px-8 py-5 rounded-2xl font-bold hover:bg-white/10 hover:scale-105 transition-all">
                  Explore Collections
                </button>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-6 mt-12">
                <div className="text-center">
                  <div className="text-3xl font-black">{productsCount}+</div>
                  <div className="text-sm text-purple-200">Products</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-black">50K+</div>
                  <div className="text-sm text-purple-200">Happy Customers</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-black">99%</div>
                  <div className="text-sm text-purple-200">Satisfaction</div>
                </div>
              </div>
            </div>

            <div className="hidden lg:block relative z-10">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-pink-500 to-violet-500 rounded-3xl blur-3xl opacity-30 animate-pulse"></div>
                <img
                  src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=600&h=600&fit=crop"
                  alt="Shopping"
                  className="relative rounded-3xl shadow-2xl transform hover:scale-105 transition-transform duration-500"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Floating Features */}
      <div className="relative -mt-20 z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="group bg-white rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all hover:-translate-y-2 border border-slate-100">
              <div className="bg-gradient-to-br from-blue-500 to-blue-600 w-16 h-16 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform shadow-lg">
                <Truck className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-2 text-slate-900">
                Fast Delivery
              </h3>
              <p className="text-slate-600">
                Express shipping on orders over $50
              </p>
            </div>

            <div className="group bg-white rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all hover:-translate-y-2 border border-slate-100">
              <div className="bg-gradient-to-br from-emerald-500 to-emerald-600 w-16 h-16 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform shadow-lg">
                <Shield className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-2 text-slate-900">
                Secure Checkout
              </h3>
              <p className="text-slate-600">100% protected transactions</p>
            </div>

            <div className="group bg-white rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all hover:-translate-y-2 border border-slate-100">
              <div className="bg-gradient-to-br from-violet-500 to-violet-600 w-16 h-16 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform shadow-lg">
                <Zap className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-2 text-slate-900">
                Daily Deals
              </h3>
              <p className="text-slate-600">Exclusive discounts every day</p>
            </div>
          </div>
        </div>
      </div>

      {/* Products Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center bg-gradient-to-r from-violet-100 to-purple-100 rounded-full px-6 py-2 mb-4">
            <Sparkles className="h-4 w-4 mr-2 text-violet-600" />
            <span className="text-sm font-bold text-violet-900">
              FEATURED COLLECTION
            </span>
          </div>
          <h2 className="text-5xl font-black text-slate-900 mb-4 bg-clip-text">
            Trending Now
          </h2>
          <p className="text-slate-600 text-xl max-w-2xl mx-auto">
            Handpicked products loved by thousands of customers
          </p>
        </div>

        {/* Modern Category Filter */}
        <div className="flex flex-wrap justify-center gap-4 mb-16">
          {categories.map((cat) => {
            const Icon = cat.icon;
            return (
              <button
                key={cat.name}
                onClick={() => setSelectedCategory(cat.name)}
                className={`group px-8 py-4 rounded-2xl font-bold transition-all flex items-center gap-2 ${
                  selectedCategory === cat.name
                    ? "bg-gradient-to-r from-violet-600 to-purple-600 text-white shadow-xl shadow-violet-500/50 scale-105"
                    : "bg-white text-slate-700 hover:bg-slate-50 shadow-lg hover:shadow-xl border border-slate-200"
                }`}
              >
                <Icon className="h-5 w-5" />
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Enhanced Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              className="group bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden border border-slate-100 hover:-translate-y-2"
              onMouseEnter={() => setHoveredProduct(product.id)}
              onMouseLeave={() => setHoveredProduct(null)}
            >
              {/* Product Image */}
              <div className="relative overflow-hidden bg-gradient-to-br from-slate-100 to-slate-50 aspect-square">
                <img
                  src={product.thumbnail}
                  alt={product.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />

                {/* Badges */}
                <div className="absolute top-4 left-4 right-4 flex justify-between items-start">
                  {product.badge && (
                    <span className="bg-gradient-to-r from-pink-500 to-rose-500 text-white px-4 py-2 rounded-full text-xs font-bold shadow-lg backdrop-blur-sm flex items-center gap-1">
                      <Sparkles className="h-3 w-3" />
                      {product.badge}
                    </span>
                  )}
                  {product.discountPercentage > 0 && (
                    <span className="bg-gradient-to-r from-emerald-500 to-teal-500 text-white px-4 py-2 rounded-full text-sm font-bold shadow-lg">
                      -{Math.round(product.discountPercentage)}%
                    </span>
                  )}
                </div>

                {/* Wishlist Button */}
                <button className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm p-3 rounded-full hover:bg-white transition-all shadow-lg group-hover:scale-110">
                  <Heart className="h-5 w-5 text-slate-700 hover:text-red-500 hover:fill-red-500 transition-colors" />
                </button>

                {/* Quick View Overlay */}
                <div
                  className={`absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end justify-center p-6 transition-opacity duration-300 ${
                    hoveredProduct === product.id ? "opacity-100" : "opacity-0"
                  }`}
                >
                  <button className="bg-white text-slate-900 px-6 py-3 rounded-xl font-bold hover:scale-105 transition-transform flex items-center gap-2">
                    Quick View
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Product Info */}
              <div className="p-6">
                <div className="text-xs font-bold text-violet-600 mb-2 uppercase tracking-wider">
                  {product.category}
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-3 line-clamp-2 group-hover:text-violet-600 transition-colors">
                  {product.title}
                </h3>

                {/* Rating */}
                <div className="flex items-center mb-4">
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`h-4 w-4 ${
                          i < Math.floor(product.rating)
                            ? "text-yellow-400 fill-yellow-400"
                            : "text-slate-300"
                        }`}
                      />
                    ))}
                  </div>
                  <span className="ml-2 text-sm font-bold text-slate-700">
                    ({product.rating})
                  </span>
                  <span className="ml-auto text-xs font-bold text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full">
                    {product.stock} left
                  </span>
                </div>

                {/* Price */}
                <div className="flex items-end justify-between mb-4">
                  <div>
                    <div className="text-3xl font-black text-slate-900">
                      $
                      {calculateDiscountedPrice(
                        product.price,
                        product.discountPercentage
                      )}
                    </div>
                    {product.discountPercentage > 0 && (
                      <div className="text-sm text-slate-500 line-through">
                        ${product.price}
                      </div>
                    )}
                  </div>
                </div>

                {/* Add to Cart Button */}
                <button className="w-full bg-gradient-to-r from-violet-600 to-purple-600 text-white py-4 rounded-2xl font-bold hover:from-violet-700 hover:to-purple-700 transition-all shadow-lg hover:shadow-xl hover:scale-105 flex items-center justify-center group">
                  <ShoppingCart className="h-5 w-5 mr-2 group-hover:scale-110 transition-transform" />
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Newsletter Section */}
      <div className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-violet-900 to-purple-900 py-20">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-96 h-96 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl animate-pulse"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-violet-500 rounded-full mix-blend-multiply filter blur-3xl animate-pulse delay-1000"></div>
        </div>

        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Sparkles className="h-12 w-12 mx-auto mb-6 text-yellow-400" />
          <h2 className="text-4xl sm:text-5xl font-black text-white mb-4">
            Join Our VIP Club
          </h2>
          <p className="text-xl text-purple-200 mb-8">
            Get exclusive access to new drops, special offers & insider deals
          </p>

          <div className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-6 py-5 rounded-2xl text-slate-900 font-medium focus:outline-none focus:ring-4 focus:ring-purple-500/50 shadow-xl"
            />
            <button className="bg-gradient-to-r from-yellow-400 to-orange-500 text-slate-900 px-8 py-5 rounded-2xl font-black hover:scale-105 transition-all shadow-2xl hover:shadow-yellow-500/50">
              Subscribe
            </button>
          </div>

          <p className="text-purple-300 text-sm mt-6">
            🎁 Get 15% off your first order when you subscribe
          </p>
        </div>
      </div>

        <Footer/>
    </div>
  );
}
