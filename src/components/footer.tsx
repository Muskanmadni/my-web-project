// components/Footer.jsx
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import { IoSend } from "react-icons/io5";

export default function Footer() {
  return (
    <footer className="bg-black text-white px-6 py-12 ">
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8">
        
        {/* Exclusive */}
        <div>
          <h3 className="font-bold text-lg mb-2">Exclusive</h3>
          <p className="mb-2">Subscribe</p>
          <p className="text-sm mb-4">Get 10% off your first order</p>
          <div className="flex items-center border border-gray-500 rounded">
            <input
              type="email"
              placeholder="Enter your email"
              className="bg-transparent px-3 py-2 text-sm flex-1 focus:outline-none"
            />
            <button className="p-2 bg-white text-black rounded-r">
              <IoSend />
            </button>
          </div>
        </div>

        {/* Support */}
        <div>
          <h3 className="font-bold text-lg mb-2">Support</h3>
          <p className="text-sm mb-1">111 Bijoy sarani, Dhaka,</p>
          <p className="text-sm mb-1">DH 1515, Bangladesh.</p>
          <p className="text-sm mb-1">exclusive@gmail.com</p>
          <p className="text-sm">+88015-88888-9999</p>
        </div>

        {/* Account */}
        <div>
          <h3 className="font-bold text-lg mb-2">Account</h3>
          <ul className="space-y-1 text-sm">
            <li>My Account</li>
            <li>Login / Register</li>
            <li>Cart</li>
            <li>Wishlist</li>
            <li>Shop</li>
          </ul>
        </div>

        {/* Quick Link */}
        <div>
          <h3 className="font-bold text-lg mb-2">Quick Link</h3>
          <ul className="space-y-1 text-sm">
            <li>Privacy Policy</li>
            <li>Terms Of Use</li>
            <li>FAQ</li>
            <li>Contact</li>
          </ul>
        </div>

        {/* Download App */}
        <div>
          <h3 className="font-bold text-lg mb-2">Download App</h3>
          <p className="text-sm mb-2">Save $3 with App New User Only</p>
          <div className="flex gap-2 mb-4">
            <img src="/images/qrcode.png" alt="QR" className="w-16 h-16" />
            <div className="flex flex-col gap-2">
              <img src="/images/googleplay.png" alt="Google Play" className="w-24" />
              <img src="/images/appstore.png" alt="App Store" className="w-24" />
            </div>
          </div>
          <div className="flex space-x-4 text-white text-lg">
            <FaFacebookF className="cursor-pointer hover:text-gray-300" />
            <FaTwitter className="cursor-pointer hover:text-gray-300" />
            <FaInstagram className="cursor-pointer hover:text-gray-300" />
            <FaLinkedinIn className="cursor-pointer hover:text-gray-300" />
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="text-center text-sm text-gray-400 mt-10 border-t border-gray-800 pt-4">
        © Copyright Rimel 2022. All right reserved
      </div>
    </footer>
  );
}
