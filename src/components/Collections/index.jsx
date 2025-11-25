import React, { useState, useEffect } from "react";
import {
  Star,
  ShoppingCart,
  Heart,
  ChevronRight,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import Navbar from "../Navbar";
import Footer from "../common/Footer";
import { useCart } from "../../hooks/useCart";

export default function Collection() {
  const [categories, setCategories] = useState([]);
  const [categoryProducts, setCategoryProducts] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { addToCart, isInCart } = useCart();

  useEffect(() => {
    const fetchCategoriesAndProducts = async () => {
      try {
        setLoading(true);

        // Fetch all categories
        const categoriesResponse = await fetch(
          "https://dummyjson.com/products/categories"
        );
        const categoriesData = await categoriesResponse.json();
        setCategories(categoriesData);

        // Fetch products for each category (first 6 products)
        const productsPromises = categoriesData
          .slice(0, 10)
          .map(async (category) => {
            const response = await fetch(
              `https://dummyjson.com/products/category/${category.slug}?limit=6`
            );
            const data = await response.json();
            return { category: category.slug, products: data.products };
          });

        const productsData = await Promise.all(productsPromises);
        const productsMap = {};
        productsData.forEach(({ category, products }) => {
          productsMap[category] = products;
        });

        setCategoryProducts(productsMap);
        setLoading(false);
      } catch (err) {
        setError("Failed to fetch collections");
        setLoading(false);
      }
    };

    fetchCategoriesAndProducts();
  }, []);

  const calculateDiscountedPrice = (price, discount) => {
    return (price - (price * discount) / 100).toFixed(2);
  };

  const getCategoryDisplayName = (slug) => {
    const category = categories.find((cat) => cat.slug === slug);
    return category ? category.name : slug;
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 via-white to-slate-50">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-violet-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600 font-medium text-lg">
            Loading collections...
          </p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 via-white to-slate-50">
        <div className="text-center">
          <div className="text-red-500 text-2xl mb-4">⚠️ Error</div>
          <p className="text-gray-600">{error}</p>
        </div>
      </div>
    );
  }

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-50">
        {/* Hero Header */}
        <div className="relative overflow-hidden bg-gradient-to-br from-violet-600 via-purple-600 to-indigo-700">
          {/* Animated background */}
          <div className="absolute inset-0 opacity-20">
            <div className="absolute top-20 left-10 w-72 h-72 bg-pink-400 rounded-full mix-blend-multiply filter blur-3xl animate-pulse"></div>
            <div className="absolute bottom-20 right-10 w-72 h-72 bg-yellow-400 rounded-full mix-blend-multiply filter blur-3xl animate-pulse delay-1000"></div>
          </div>

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
            <div className="inline-flex items-center bg-white/20 backdrop-blur-sm rounded-full px-6 py-2 mb-6 border border-white/30">
              <Sparkles className="h-4 w-4 mr-2 text-yellow-300" />
              <span className="text-sm font-bold text-white">
                CURATED COLLECTIONS
              </span>
            </div>
            <h1 className="text-5xl sm:text-7xl font-black text-white mb-6">
              Explore Collections
            </h1>
            <p className="text-xl text-purple-100 max-w-2xl mx-auto">
              Discover handpicked products organized by category. Shop the
              latest trends across all collections.
            </p>
          </div>
        </div>

        {/* Collections */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {Object.entries(categoryProducts).map(([categorySlug, products]) => (
            <div key={categorySlug} className="mb-16">
              {/* Category Header */}
              <div className="flex items-center justify-between mb-8">
                <div>
                  <h2 className="text-3xl sm:text-4xl font-black text-slate-900 mb-2 capitalize">
                    {getCategoryDisplayName(categorySlug)}
                  </h2>
                  <p className="text-gray-600">
                    Discover our curated{" "}
                    {getCategoryDisplayName(categorySlug).toLowerCase()}{" "}
                    collection
                  </p>
                </div>
                <button className="hidden sm:flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-violet-600 to-purple-600 text-white rounded-2xl font-bold hover:scale-105 transition-all shadow-lg">
                  View All
                  <ArrowRight className="h-5 w-5" />
                </button>
              </div>

              {/* Horizontal Scrollable Product Grid */}
              <div className="relative">
                <div className="overflow-x-auto pb-4 scrollbar-hide">
                  <div className="flex gap-6" style={{ width: "max-content" }}>
                    {products.map((product) => (
                      <div
                        key={product.id}
                        className="group bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden border border-slate-100 hover:-translate-y-2"
                        style={{ width: "280px" }}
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
                            <div className="absolute top-3 left-3 bg-gradient-to-r from-emerald-500 to-teal-500 text-white px-3 py-1 rounded-full text-sm font-bold shadow-lg">
                              -{Math.round(product.discountPercentage)}%
                            </div>
                          )}

                          {/* Stock Badge */}
                          {product.stock < 10 && (
                            <div className="absolute top-12 left-3 bg-gradient-to-r from-red-500 to-rose-500 text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg">
                              Low Stock
                            </div>
                          )}

                          {/* Wishlist Button */}
                          <button className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm p-2 rounded-full hover:bg-white transition-all shadow-lg group-hover:scale-110">
                            <Heart className="h-4 w-4 text-slate-700 hover:text-red-500 hover:fill-red-500 transition-colors" />
                          </button>
                        </div>

                        {/* Product Info */}
                        <div className="p-5">
                          <h3 className="text-base font-bold text-slate-900 mb-2 line-clamp-2 group-hover:text-violet-600 transition-colors h-12">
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
                          <div className="flex items-baseline gap-2 mb-4">
                            <span className="text-2xl font-black text-slate-900">
                              $
                              {calculateDiscountedPrice(
                                product.price,
                                product.discountPercentage
                              )}
                            </span>
                            {product.discountPercentage > 0 && (
                              <span className="text-sm text-slate-500 line-through">
                                ${product.price}
                              </span>
                            )}
                          </div>

                          {/* Add to Cart Button */}
                          {isInCart ? (
                            <button
                              onClick={() => addToCart(product, 1)}
                              className="w-full bg-gradient-to-r from-violet-600 to-purple-600 text-white py-3 rounded-xl font-bold hover:from-violet-700 hover:to-purple-700 transition-all shadow-lg hover:shadow-xl hover:scale-105 flex items-center justify-center group"
                            >
                              <ShoppingCart className="h-4 w-4 mr-2 group-hover:scale-110 transition-transform" />
                              Add to Cart
                            </button>
                          ) : (
                            <button
                              onClick={() => addToCart(product, 1)}
                              className="w-full bg-gradient-to-r from-violet-600 to-purple-600 text-white py-3 rounded-xl font-bold hover:from-violet-700 hover:to-purple-700 transition-all shadow-lg hover:shadow-xl hover:scale-105 flex items-center justify-center group"
                            >
                              <ShoppingCart className="h-4 w-4 mr-2 group-hover:scale-110 transition-transform" />
                              Go to Cart
                            </button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Scroll Gradient Hints */}
                <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-slate-50 to-transparent pointer-events-none"></div>
              </div>

              {/* Mobile View All Button */}
              <button className="sm:hidden w-full mt-4 flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-violet-600 to-purple-600 text-white rounded-2xl font-bold">
                View All {getCategoryDisplayName(categorySlug)}
                <ArrowRight className="h-5 w-5" />
              </button>
            </div>
          ))}
        </div>

        {/* All Categories Grid Section */}
        <div className="bg-gradient-to-br from-slate-100 to-slate-50 py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <div className="inline-flex items-center bg-gradient-to-r from-violet-100 to-purple-100 rounded-full px-6 py-2 mb-4">
                <Sparkles className="h-4 w-4 mr-2 text-violet-600" />
                <span className="text-sm font-bold text-violet-900">
                  ALL CATEGORIES
                </span>
              </div>
              <h2 className="text-4xl sm:text-5xl font-black text-slate-900 mb-4">
                Shop by Category
              </h2>
              <p className="text-gray-600 text-lg">
                Browse all our collections in one place
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
              {categories.map((category) => (
                <button
                  key={category.slug}
                  className="group bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition-all hover:-translate-y-2 border border-slate-100"
                >
                  <div className="aspect-square bg-gradient-to-br from-violet-100 to-purple-100 rounded-2xl mb-4 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <span className="text-4xl">
                      {category.slug === "beauty" && "💄"}
                      {category.slug === "fragrances" && "🌸"}
                      {category.slug === "furniture" && "🛋️"}
                      {category.slug === "groceries" && "🛒"}
                      {(category.slug === "mens-shirts" ||
                        category.slug === "mens-shoes" ||
                        category.slug === "mens-watches") &&
                        "👔"}
                      {(category.slug === "womens-dresses" ||
                        category.slug === "womens-shoes" ||
                        category.slug === "womens-watches" ||
                        category.slug === "womens-bags" ||
                        category.slug === "womens-jewellery") &&
                        "👗"}
                      {category.slug === "laptops" && "💻"}
                      {category.slug === "smartphones" && "📱"}
                      {category.slug === "tablets" && "📱"}
                      {category.slug === "mobile-accessories" && "🔌"}
                      {(category.slug === "sports-accessories" ||
                        category.slug === "sunglasses") &&
                        "🕶️"}
                      {category.slug === "automotive" && "🚗"}
                      {category.slug === "motorcycle" && "🏍️"}
                      {category.slug === "lighting" && "💡"}
                      {category.slug === "home-decoration" && "🏠"}
                      {category.slug === "kitchen-accessories" && "🍳"}
                      {![
                        "beauty",
                        "fragrances",
                        "furniture",
                        "groceries",
                        "mens-shirts",
                        "mens-shoes",
                        "mens-watches",
                        "womens-dresses",
                        "womens-shoes",
                        "womens-watches",
                        "womens-bags",
                        "womens-jewellery",
                        "laptops",
                        "smartphones",
                        "tablets",
                        "mobile-accessories",
                        "sports-accessories",
                        "sunglasses",
                        "automotive",
                        "motorcycle",
                        "lighting",
                        "home-decoration",
                        "kitchen-accessories",
                      ].includes(category.slug) && "🛍️"}
                    </span>
                  </div>
                  <h3 className="text-sm font-bold text-slate-900 group-hover:text-violet-600 transition-colors capitalize text-center">
                    {category.name}
                  </h3>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="bg-gradient-to-r from-violet-600 to-purple-600 py-16">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-4xl font-black text-white mb-4">
              Can't Find What You're Looking For?
            </h2>
            <p className="text-xl text-purple-100 mb-8">
              Explore our full catalog with thousands of products
            </p>
            <button className="bg-white text-violet-600 px-8 py-4 rounded-2xl font-black text-lg hover:scale-105 transition-all shadow-2xl">
              Browse All Products
            </button>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}
