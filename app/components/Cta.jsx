"use client";

import React from "react";

const Footer = () => {
  return (
    <footer className="bg-[#006cfe] text-white">
      {/* Contact Section */}
      <div className="max-w-6xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-12">
        {/* Left Content */}
        <div data-aos="fade-right">
          <h2 className="text-3xl font-bold mb-4">
            Let’s Build Something Great Together
          </h2>
          <p className="text-blue-100 mb-6">
            Looking for a reliable web development team? We’re here to help you
            bring your vision to life.
          </p>
          <img src="/contact.png" alt="contact" />
        </div>

        {/* Contact Form */}
        <div data-aos="fade-left" className="bg-white rounded-2xl shadow-lg p-8 text-gray-900">
          <form className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Name
              </label>
              <input
                type="text"
                placeholder="Your Name"
                className="mt-1 w-full p-3 rounded-lg border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Email
              </label>
              <input
                type="email"
                placeholder="you@example.com"
                className="mt-1 w-full p-3 rounded-lg border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Message
              </label>
              <textarea
                rows={4}
                placeholder="Tell us about your project..."
                className="mt-1 p-3 w-full rounded-lg border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
              ></textarea>
            </div>
            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-3 rounded-lg font-medium hover:bg-blue-700 transition"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>

      {/* Footer Links */}
      <div className="border-t border-blue-500">
        <div className="max-w-6xl mx-auto px-6 py-8 grid grid-cols-2 sm:grid-cols-4 gap-6 text-sm">
          <div>
            <h4 className="font-semibold mb-3">Company</h4>
            <ul className="space-y-2 text-blue-100">
              <li><a href="#">About</a></li>
              <li><a href="#">Career</a></li>
              <li><a href="#">Support</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-3">Solutions</h4>
            <ul className="space-y-2 text-blue-100">
              <li><a href="#">Agencies</a></li>
              <li><a href="#">Enterprise</a></li>
              <li><a href="#">Small Business</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-3">Resources</h4>
            <ul className="space-y-2 text-blue-100">
              <li><a href="#">Help Center</a></li>
              <li><a href="#">Community</a></li>
              <li><a href="#">Blog</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-3">Compare</h4>
            <ul className="space-y-2 text-blue-100">
              <li><a href="#">Features</a></li>
              <li><a href="#">Pricing</a></li>
              <li><a href="#">Alternatives</a></li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-blue-500 mt-6">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center text-sm text-blue-100">
          <p>© {new Date().getFullYear()} Web Solutions USA. All rights reserved.</p>
          <div className="space-x-4">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
