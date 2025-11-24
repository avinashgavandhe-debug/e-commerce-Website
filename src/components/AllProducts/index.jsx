import React, { useState, useEffect } from "react";
import {
  Star,
  ShoppingCart,
  Heart,
  ChevronLeft,
  ChevronRight,
  Filter,
  SlidersHorizontal,
  X,
} from "lucide-react";
import Navbar from "../Navbar";
import Footer from "../common/Footer";

export default function AllProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalProducts, setTotalProducts] = useState(0);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [sortBy, setSortBy] = useState("default");
  const [showFilters, setShowFilters] = useState(false);
  const [categories, setCategories] = useState([]);

  const productsPerPage = 30;

  // Fetch products
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const skip = (currentPage - 1) * productsPerPage;
        const url =
          selectedCategory === "all"
            ? `https://dummyjson.com/products?limit=${productsPerPage}&skip=${skip}`
            : `https://dummyjson.com/products/category/${selectedCategory}?limit=${productsPerPage}&skip=${skip}`;

        const response = await fetch(url);
        const data = await response.json();

        let sortedProducts = data.products;

        // Apply sorting
        if (sortBy === "price-low") {
          sortedProducts = [...sortedProducts].sort(
            (a, b) => a.price - b.price
          );
        } else if (sortBy === "price-high") {
          sortedProducts = [...sortedProducts].sort(
            (a, b) => b.price - a.price
          );
        } else if (sortBy === "rating") {
          sortedProducts = [...sortedProducts].sort(
            (a, b) => b.rating - a.rating
          );
        }

        setProducts(sortedProducts);
        setTotalProducts(data.total);
        setLoading(false);
      } catch (err) {
        setError("Failed to fetch products");
        setLoading(false);
      }
    };

    fetchProducts();
  }, [currentPage, selectedCategory, sortBy]);

  // Fetch categories
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await fetch(
          "https://dummyjson.com/products/categories"
        );
        const data = await response.json();
        setCategories(data);
      } catch (err) {
        console.error("Failed to fetch categories");
      }
    };

    fetchCategories();
  }, []);

  const totalPages = Math.ceil(totalProducts / productsPerPage);

  const calculateDiscountedPrice = (price, discount) => {
    return (price - (price * discount) / 100).toFixed(2);
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
    setCurrentPage(1);
  };

  const getPaginationRange = () => {
    const range = [];
    const showPages = 5;

    let start = Math.max(1, currentPage - Math.floor(showPages / 2));
    let end = Math.min(totalPages, start + showPages - 1);

    if (end - start < showPages - 1) {
      start = Math.max(1, end - showPages + 1);
    }

    for (let i = start; i <= end; i++) {
      range.push(i);
    }

    return range;
  };

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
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
      <div className="min-h-screen bg-gradient-to-br mt-20 from-slate-50 via-white to-slate-50">
        {/* Header */}
        <div className="bg-gradient-to-r from-violet-600 to-purple-600 text-white py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            {/* Left Section */}
            <div>
              <h1 className="text-4xl sm:text-5xl font-black mb-2">
                All Products
              </h1>
              <p className="text-purple-100 text-lg">
                Discover {totalProducts} amazing products
              </p>
            </div>

            {/* Right Section - Search */}
            <input
              type="text"
              placeholder="Search Products...."
              className="px-4 py-3 rounded-lg bg-white text-black w-full sm:w-80 shadow-md"
            />
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Filters Bar */}
          <div className="bg-white rounded-2xl shadow-lg p-4 mb-8 flex flex-col lg:flex-row gap-4 items-center justify-between">
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="lg:hidden w-full flex items-center justify-center gap-2 px-4 py-3 bg-violet-600 text-white rounded-xl font-semibold"
            >
              <SlidersHorizontal className="h-5 w-5" />
              {showFilters ? "Hide Filters" : "Show Filters"}
            </button>

            <div
              className={`${
                showFilters ? "flex" : "hidden"
              } lg:flex flex-col lg:flex-row gap-4 w-full lg:w-auto`}
            >
              {/* Category Filter */}
              <select
                value={selectedCategory}
                onChange={(e) => handleCategoryChange(e.target.value)}
                className="px-4 py-3 border-2 border-gray-200 rounded-xl font-medium focus:border-violet-500 focus:outline-none"
              >
                <option value="all">All Categories</option>
                {categories.map((cat) => (
                  <option key={cat.slug} value={cat.slug}>
                    {cat.name}
                  </option>
                ))}
              </select>

              {/* Sort Filter */}
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-4 py-3 border-2 border-gray-200 rounded-xl font-medium focus:border-violet-500 focus:outline-none"
              >
                <option value="default">Sort by: Featured</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
              </select>
            </div>

            <div className="text-sm text-gray-600 font-medium">
              Showing {(currentPage - 1) * productsPerPage + 1} -{" "}
              {Math.min(currentPage * productsPerPage, totalProducts)} of{" "}
              {totalProducts}
            </div>
          </div>

          {/* Loading State */}
          {loading ? (
            <div className="flex items-center justify-center py-20">
              <div className="text-center">
                <div className="w-16 h-16 border-4 border-violet-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                <p className="text-gray-600 font-medium">Loading products...</p>
              </div>
            </div>
          ) : (
            <>
              {/* Products Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-12">
                {products.map((product) => (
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
                        <div className="absolute top-4 right-4 bg-gradient-to-r from-emerald-500 to-teal-500 text-white px-3 py-1 rounded-full text-sm font-bold shadow-lg">
                          -{Math.round(product.discountPercentage)}%
                        </div>
                      )}

                      {/* Stock Badge */}
                      {product.stock < 10 && (
                        <div className="absolute top-4 left-4 bg-gradient-to-r from-red-500 to-rose-500 text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg">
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
                      <button className="w-full bg-gradient-to-r from-violet-600 to-purple-600 text-white py-3 rounded-xl font-bold hover:from-violet-700 hover:to-purple-700 transition-all shadow-lg hover:shadow-xl hover:scale-105 flex items-center justify-center group">
                        <ShoppingCart className="h-4 w-4 mr-2 group-hover:scale-110 transition-transform" />
                        Add to Cart
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Pagination */}
              <div className="bg-white rounded-2xl shadow-lg p-6">
                <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                  {/* Previous Button */}
                  <button
                    onClick={() => handlePageChange(currentPage - 1)}
                    disabled={currentPage === 1}
                    className={`flex items-center gap-2 px-6 py-3 rounded-xl font-bold transition-all ${
                      currentPage === 1
                        ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                        : "bg-violet-600 text-white hover:bg-violet-700 hover:scale-105 shadow-lg"
                    }`}
                  >
                    <ChevronLeft className="h-5 w-5" />
                    Previous
                  </button>

                  {/* Page Numbers */}
                  <div className="flex items-center gap-2 flex-wrap justify-center">
                    {currentPage > 3 && (
                      <>
                        <button
                          onClick={() => handlePageChange(1)}
                          className="w-10 h-10 rounded-xl font-bold hover:bg-violet-100 transition-colors"
                        >
                          1
                        </button>
                        {currentPage > 4 && (
                          <span className="text-gray-400">...</span>
                        )}
                      </>
                    )}

                    {getPaginationRange().map((page) => (
                      <button
                        key={page}
                        onClick={() => handlePageChange(page)}
                        className={`w-10 h-10 rounded-xl font-bold transition-all ${
                          currentPage === page
                            ? "bg-gradient-to-r from-violet-600 to-purple-600 text-white shadow-lg scale-110"
                            : "hover:bg-violet-100 text-slate-700"
                        }`}
                      >
                        {page}
                      </button>
                    ))}

                    {currentPage < totalPages - 2 && (
                      <>
                        {currentPage < totalPages - 3 && (
                          <span className="text-gray-400">...</span>
                        )}
                        <button
                          onClick={() => handlePageChange(totalPages)}
                          className="w-10 h-10 rounded-xl font-bold hover:bg-violet-100 transition-colors"
                        >
                          {totalPages}
                        </button>
                      </>
                    )}
                  </div>

                  {/* Next Button */}
                  <button
                    onClick={() => handlePageChange(currentPage + 1)}
                    disabled={currentPage === totalPages}
                    className={`flex items-center gap-2 px-6 py-3 rounded-xl font-bold transition-all ${
                      currentPage === totalPages
                        ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                        : "bg-violet-600 text-white hover:bg-violet-700 hover:scale-105 shadow-lg"
                    }`}
                  >
                    Next
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </div>

                {/* Page Info */}
                <div className="text-center mt-4 text-sm text-gray-600 font-medium">
                  Page {currentPage} of {totalPages}
                </div>
              </div>
            </>
          )}
        </div>
      </div>
      <Footer />
    </>
  );
}
