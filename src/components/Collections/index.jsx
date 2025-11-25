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
import ProductCard from "../common/ProductCard";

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
      <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-slate-50 via-white to-slate-50">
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
      <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-slate-50 via-white to-slate-50">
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
      <div className="min-h-screen bg-linear-to-br from-slate-50 via-white to-slate-50">
        {/* Hero Header */}
        <div className="relative overflow-hidden bg-linear-to-br from-violet-600 via-purple-600 to-indigo-700">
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
                <button className="hidden sm:flex items-center gap-2 px-6 py-3 bg-linear-to-r from-violet-600 to-purple-600 text-white rounded-2xl font-bold hover:scale-105 transition-all shadow-lg">
                  View All
                  <ArrowRight className="h-5 w-5" />
                </button>
              </div>

              {/* Horizontal Scrollable Product Grid */}
              <div className="relative">
                <div className="overflow-x-auto pb-4 scrollbar-hide">
                  <div className="flex gap-6" style={{ width: "max-content" }}>
                    {products.map((product) => (
                      <ProductCard product={product}/>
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
