import React, { useEffect, useState } from "react";
import Navbar from "../Navbar";
import Footer from "../common/Footer";
import { useParams } from "react-router-dom";
import { Star, ShoppingCart, Heart } from "lucide-react";
import { useCart } from "../../hooks/useCart";

const ProductDetails = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeImage, setActiveImage] = useState("");
  const {addToCart, isInCart} = useCart()

  const fetchProductDetails = async () => {
    try {
      const res = await fetch(`https://dummyjson.com/products/${id}`);
      const data = await res.json();
      setProduct(data);

      if (data.images && data.images.length > 0) {
        setActiveImage(data.images[0]);
      }

      setLoading(false);
    } catch (error) {
      console.log(error);
      setLoading(false);
    }
  };

  const handleAddToCart = (product) => {
    addToCart(product,1)
  }


  useEffect(() => {
    fetchProductDetails();
  }, []);

  if (loading) {
    return (
      <>
        <Navbar />
        <div className="min-h-screen flex items-center justify-center bg-gray-100">
          <div className="flex flex-col items-center gap-4">
            <div className="w-16 h-16 border-4 border-violet-600 border-t-transparent animate-spin rounded-full"></div>
            <p className="text-gray-600 font-medium">Loading product...</p>
          </div>
        </div>
        <Footer />
      </>
    );
  }

  if (!product) {
    return (
      <>
        <Navbar />
        <div className="min-h-screen flex items-center justify-center">
          <p className="text-xl text-gray-600">Product not found.</p>
        </div>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />

      <div className="bg-gradient-to-br from-slate-50 via-white to-slate-100 min-h-screen pt-24 pb-16">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* LEFT: Images */}
          <div>
            <div className="w-full h-[420px] rounded-2xl shadow-xl bg-white flex items-center justify-center p-6">
              <img
                src={activeImage}
                alt="product"
                className="w-full h-full object-contain rounded-xl transition-all"
              />
            </div>

            {/* Thumbnails */}
            <div className="flex gap-4 mt-4 overflow-x-auto pb-2">
              {product.images?.map((img, i) => (
                <img
                  key={i}
                  src={img}
                  onClick={() => setActiveImage(img)}
                  className={`w-24 h-24 object-cover rounded-xl cursor-pointer border-2 transition-all ${
                    activeImage === img
                      ? "border-violet-600 scale-105"
                      : "border-transparent hover:border-violet-300"
                  }`}
                />
              ))}
            </div>
          </div>

          {/* RIGHT: Product Details */}
          <div className="space-y-6">
            <h1 className="text-4xl font-extrabold text-gray-900">
              {product.title}
            </h1>

            <p className="text-gray-600">{product.description}</p>

            {/* Rating */}
            <div className="flex items-center gap-2">
              <div className="flex text-yellow-400">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`h-5 w-5 ${
                      i < Math.round(product.rating)
                        ? "fill-yellow-400"
                        : "fill-gray-300"
                    }`}
                  />
                ))}
              </div>
              <span className="text-gray-700 font-medium">
                {product.rating} / 5
              </span>
            </div>

            {/* Price Section */}
            <div className="space-y-1">
              <div className="flex items-center gap-4">
                <span className="text-4xl font-extrabold text-violet-700">
                  ${product.price}
                </span>
                <span className="text-green-600 font-semibold text-lg">
                  {product.discountPercentage}% off
                </span>
              </div>

              <p className="text-gray-500 text-sm">
                Brand: <span className="font-semibold">{product.brand}</span>
              </p>
              <p className="text-gray-500 text-sm">
                Category:{" "}
                <span className="font-semibold">{product.category}</span>
              </p>
            </div>

            {/* Buttons */}
            
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <button onClick={() => handleAddToCart(product)} className="flex items-center justify-center gap-2 bg-violet-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-violet-700 hover:scale-[1.03] transition-all shadow-lg">
                <ShoppingCart className="h-5 w-5" /> Add to Cart
              </button>

              <button className="flex items-center justify-center gap-2 border-2 border-violet-600 text-violet-700 px-6 py-3 rounded-xl font-semibold hover:bg-violet-50 hover:scale-[1.03] transition-all">
                <Heart className="h-5 w-5" /> Wishlist
              </button>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
};

export default ProductDetails;
