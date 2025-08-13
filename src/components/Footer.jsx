import React from 'react';
import {
  FaTwitter,
  FaInstagram,
  FaFacebook,
} from 'react-icons/fa';
import { FiMail } from 'react-icons/fi';
import { PiBookOpenTextLight } from 'react-icons/pi';

const Footer = () => {
  return (
    <footer className="bg-[#0B1221] text-white py-10 px-4 md:px-16 lg:px-28">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Logo & About */}
        <div>
          <div className="flex items-center gap-2 text-white text-xl font-semibold mb-2">
            <PiBookOpenTextLight size={24} />
            <span>BookLaunch</span>
          </div>
          <p className="text-sm text-gray-400 mb-4">
            Connecting readers with extraordinary stories and the talented authors who craft them.
          </p>
          <div className="flex space-x-4">
            <a href="#" aria-label="Twitter" className="hover:text-blue-400 transition">
              <FaTwitter size={18} />
            </a>
            <a href="#" aria-label="Instagram" className="hover:text-pink-500 transition">
              <FaInstagram size={18} />
            </a>
            <a href="#" aria-label="Facebook" className="hover:text-blue-600 transition">
              <FaFacebook size={18} />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="font-semibold mb-2">Quick Links</h4>
          <ul className="space-y-1 text-sm text-gray-400">
            <li><a href="#" className="hover:text-white">Home</a></li>
            <li><a href="#" className="hover:text-white">About Author</a></li>
            <li><a href="#" className="hover:text-white">Books</a></li>
            <li><a href="#" className="hover:text-white">Purchase</a></li>
          </ul>
        </div>

        {/* Support */}
        <div>
          <h4 className="font-semibold mb-2">Support</h4>
          <ul className="space-y-1 text-sm text-gray-400">
            <li><a href="#" className="hover:text-white">Help Center</a></li>
            <li><a href="#" className="hover:text-white">Shipping Info</a></li>
            <li><a href="#" className="hover:text-white">Returns</a></li>
            <li><a href="#" className="hover:text-white">Contact Us</a></li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="font-semibold mb-2">Get In Touch</h4>
          <div className="flex items-start gap-2 text-sm text-gray-400 mb-2">
            <FiMail size={16} className="mt-1" />
            <span>hello@booklaunch.com</span>
          </div>
          <p className="text-sm text-gray-400">
            For press inquiries, book signings, speaking engagements, or general questions.
          </p>
        </div>
      </div>

      {/* Bottom */}
      <div className="border-t border-gray-700 mt-10 pt-6 flex flex-col md:flex-row items-center justify-between text-xs text-gray-500 space-y-3 md:space-y-0">
        <span>© 2024 BookLaunch. All rights reserved.</span>
        <div className="space-x-4">
          <a href="#" className="hover:text-white">Privacy Policy</a>
          <a href="#" className="hover:text-white">Terms of Service</a>
          <a href="#" className="hover:text-white">Cookies</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;