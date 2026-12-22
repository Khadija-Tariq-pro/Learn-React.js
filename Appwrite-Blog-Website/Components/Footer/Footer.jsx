
import { Link } from 'react-router-dom';
import React from 'react';
import {
  FaTwitter,
  FaFacebookF,
  FaInstagram,
  FaPinterest,
  FaLinkedinIn,
  FaMapMarkerAlt,
  FaPhone,
  FaEnvelope
} from 'react-icons/fa';

function Footer() {
  return (
    <footer className="bg-[#090a0c] text-white rounded-2xl mx-5 mt-8 overflow-hidden">

      {/* Main Footer */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.5fr_0.8fr_0.8fr_0.9fr_1.2fr] gap-10 px-8 md:px-12 py-12">

        {/* Brand */}
        <div>
          <h2 className="text-2xl font-serif font-bold mb-3">
            Blogsy
          </h2>

          <p className="text-gray-400 text-xs leading-6 max-w-60 mb-6">
            A modern React blog Website that helps you share your ideas with the world in a beautiful way.
          </p>

          <div className="flex items-center gap-4 text-gray-300">
            <a href="#" className="hover:text-teal-400 transition"><FaTwitter /></a>
            <a href="#" className="hover:text-teal-400 transition"><FaFacebookF /></a>
            <a href="#" className="hover:text-teal-400 transition"><FaInstagram /></a>
            <a href="#" className="hover:text-teal-400 transition"><FaPinterest /></a>
            <a href="#" className="hover:text-teal-400 transition"><FaLinkedinIn /></a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="font-serif font-semibold text-sm mb-5">
            Quick Links
          </h3>

          <ul className="space-y-3 text-xs text-gray-400">
            <li><Link to="/" className="hover:text-teal-400 transition">Home</Link></li>
            <li><Link to="/about" className="hover:text-teal-400 transition">
  About Us
</Link></li>
            <li><Link to="/blog" className="hover:text-teal-400 transition">
  Blog
</Link></li>
            <li><Link to="/categories" className="hover:text-teal-400 transition">
  Categories
</Link></li>
            <li><Link to="/contact" className="hover:text-teal-400 transition">
  Contact
</Link></li>
          </ul>
        </div>

        {/* Categories */}
        <div>
          <h3 className="font-serif font-semibold text-sm mb-5">
            Categories
          </h3>

          <ul className="space-y-3 text-xs text-gray-400">
            <li><a href="#" className="hover:text-teal-400 transition">Lifestyle</a></li>
            <li><a href="#" className="hover:text-teal-400 transition">Travel</a></li>
            <li><a href="#" className="hover:text-teal-400 transition">Technology</a></li>
            <li><a href="#" className="hover:text-teal-400 transition">Business</a></li>
            <li><a href="#" className="hover:text-teal-400 transition">Health</a></li>
          </ul>
        </div>

        {/* Support */}
        <div>
          <h3 className="font-serif font-semibold text-sm mb-5">
            Support
          </h3>

          <ul className="space-y-3 text-xs text-gray-400">
            <li><a href="#" className="hover:text-teal-400 transition">Documentation</a></li>
            <li><a href="#" className="hover:text-teal-400 transition">FAQ</a></li>
            <li><a href="#" className="hover:text-teal-400 transition">Terms & Conditions</a></li>
            <li><a href="#" className="hover:text-teal-400 transition">Privacy Policy</a></li>
            <li><a href="#" className="hover:text-teal-400 transition">Contact Us</a></li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="font-serif font-semibold text-sm mb-5">
            Contact
          </h3>

          <div className="space-y-4 text-xs text-gray-400">

            <div className="flex items-start gap-3">
              <FaMapMarkerAlt className="mt-1 text-white shrink-0" />
              <p className="leading-5">
                123 Inspiration Street<br />
                New York, USA
              </p>
            </div>

            <div className="flex items-center gap-3">
              <FaPhone className="text-white shrink-0" />
              <p>+1 123 456 7890</p>
            </div>

            <div className="flex items-center gap-3">
              <FaEnvelope className="text-white shrink-0" />
              <p>hello@blogsy.com</p>
            </div>

          </div>
        </div>

      </div>

      {/* Bottom Footer */}
      <div className="border-t border-gray-800 px-8 md:px-12 py-6 flex flex-col sm:flex-row justify-between items-center gap-5">

        <p className="text-gray-400 text-xs">
          © 2027 Blogsy. All rights reserved.
        </p>

        <div className="flex flex-wrap justify-center gap-6 text-xs text-gray-400">
          <a href="#" className="hover:text-teal-400 transition">
            Privacy Policy
          </a>

          <a href="#" className="hover:text-teal-400 transition">
            Terms of Service
          </a>
        </div>

      </div>

    </footer>
  );
}

export default Footer;
