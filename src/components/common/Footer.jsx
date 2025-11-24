import React from 'react'

const Footer = () => {
  return (
      <footer className="bg-slate-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            <div>
              <h3 className="text-2xl font-black mb-4 bg-gradient-to-r from-violet-400 to-purple-400 bg-clip-text text-transparent">
                StyleHub
              </h3>
              <p className="text-slate-400 mb-4">
                Your ultimate destination for premium fashion, beauty, and
                lifestyle products.
              </p>
              <div className="flex gap-3">
                <a
                  href="#"
                  className="w-10 h-10 bg-slate-800 rounded-xl flex items-center justify-center hover:bg-violet-600 transition-colors"
                >
                  F
                </a>
                <a
                  href="#"
                  className="w-10 h-10 bg-slate-800 rounded-xl flex items-center justify-center hover:bg-violet-600 transition-colors"
                >
                  I
                </a>
                <a
                  href="#"
                  className="w-10 h-10 bg-slate-800 rounded-xl flex items-center justify-center hover:bg-violet-600 transition-colors"
                >
                  T
                </a>
              </div>
            </div>

            <div>
              <h4 className="font-bold text-lg mb-4">Shop</h4>
              <ul className="space-y-3 text-slate-400">
                <li>
                  <a
                    href="#"
                    className="hover:text-violet-400 transition-colors"
                  >
                    New Arrivals
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-violet-400 transition-colors"
                  >
                    Best Sellers
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-violet-400 transition-colors"
                  >
                    Sale
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-violet-400 transition-colors"
                  >
                    Collections
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-lg mb-4">Support</h4>
              <ul className="space-y-3 text-slate-400">
                <li>
                  <a
                    href="#"
                    className="hover:text-violet-400 transition-colors"
                  >
                    Contact Us
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-violet-400 transition-colors"
                  >
                    Shipping
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-violet-400 transition-colors"
                  >
                    Returns
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-violet-400 transition-colors"
                  >
                    FAQ
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-lg mb-4">Company</h4>
              <ul className="space-y-3 text-slate-400">
                <li>
                  <a
                    href="#"
                    className="hover:text-violet-400 transition-colors"
                  >
                    About Us
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-violet-400 transition-colors"
                  >
                    Careers
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-violet-400 transition-colors"
                  >
                    Press
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-violet-400 transition-colors"
                  >
                    Sustainability
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center">
            <p className="text-slate-400 text-sm">
              © 2024 StyleHub. All rights reserved.
            </p>
            <div className="flex gap-6 mt-4 md:mt-0">
              <a
                href="#"
                className="text-slate-400 hover:text-violet-400 text-sm transition-colors"
              >
                Privacy Policy
              </a>
              <a
                href="#"
                className="text-slate-400 hover:text-violet-400 text-sm transition-colors"
              >
                Terms of Service
              </a>
              <a
                href="#"
                className="text-slate-400 hover:text-violet-400 text-sm transition-colors"
              >
                Cookie Policy
              </a>
            </div>
          </div>
        </div>
      </footer>
  )
}

export default Footer