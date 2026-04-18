import { Link, useLocation } from 'react-router';
import { ChevronDown } from 'lucide-react';
import { useState } from 'react';

export function Navbar() {
  const location = useLocation();
  const [showRegisterDropdown, setShowRegisterDropdown] = useState(false);

  return (
    <nav className="bg-white border-b border-gray-200 px-8 py-4 sticky top-0 z-50">
      <div className="max-w-[1440px] mx-auto flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#1A3FBB] to-[#2952d4] flex items-center justify-center">
            <span className="text-white font-bold text-xl">P</span>
          </div>
          <span className="text-2xl font-bold bg-gradient-to-r from-[#1A3FBB] to-[#2952d4] bg-clip-text text-transparent">
            PeerUp
          </span>
        </Link>

        <div className="flex items-center gap-8">
          <Link
            to="/"
            className={`${
              location.pathname === '/'
                ? 'text-[#1A3FBB] font-medium'
                : 'text-gray-600 hover:text-[#1A3FBB]'
            } transition-colors`}
          >
            Home
          </Link>
          <a href="#how-it-works" className="text-gray-600 hover:text-[#1A3FBB] transition-colors">
            How it Works
          </a>
          <a href="#for-teachers" className="text-gray-600 hover:text-[#1A3FBB] transition-colors">
            For Teachers
          </a>
          <Link
            to="/pricing"
            className={`${
              location.pathname === '/pricing'
                ? 'text-[#1A3FBB] font-medium'
                : 'text-gray-600 hover:text-[#1A3FBB]'
            } transition-colors`}
          >
            Pricing
          </Link>
        </div>

        <div className="flex items-center gap-4">
          <Link
            to="/login"
            className="px-6 py-2 text-[#1A3FBB] font-medium hover:bg-gray-50 rounded-lg transition-colors"
          >
            Login
          </Link>
          <div className="relative">
            <button
              onClick={() => setShowRegisterDropdown(!showRegisterDropdown)}
              className="px-6 py-2 bg-[#FF6B2B] text-white font-medium rounded-lg hover:bg-[#ff5a1a] transition-all shadow-md hover:shadow-lg flex items-center gap-2"
            >
              Register
              <ChevronDown size={16} />
            </button>
            {showRegisterDropdown && (
              <div className="absolute top-full mt-2 right-0 bg-white rounded-lg shadow-xl border border-gray-200 py-2 w-48">
                <Link
                  to="/register?role=student"
                  className="block px-4 py-2 text-gray-700 hover:bg-gray-50 transition-colors"
                  onClick={() => setShowRegisterDropdown(false)}
                >
                  Register as Student
                </Link>
                <Link
                  to="/register?role=teacher"
                  className="block px-4 py-2 text-gray-700 hover:bg-gray-50 transition-colors"
                  onClick={() => setShowRegisterDropdown(false)}
                >
                  Register as Teacher
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
