// components/Footer.jsx
import { Music, Facebook, Instagram, Twitter, Youtube, MapPin, Calendar, Users } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-black border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center space-x-3 mb-4">
              <div className="">
                <img 
              className="h-10 w-10 pt-1 text-purple-400 " 
              src='layatarang.png'
            />
              </div>
              <span className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
                Laya Tarang '26
              </span>
            </div>
            <p className="text-gray-400 mb-6 max-w-md leading-relaxed">
              A music festival celebrating rhythm, performance, and youth energy. 
              Organized by SBL Music Club, SRM Institute of Science and Technology.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="p-2 bg-gray-900 rounded-lg border border-gray-700 hover:border-purple-500 hover:bg-purple-900/20 transition-all duration-300">
                <Facebook className="h-5 w-5 text-gray-400 hover:text-purple-400" />
              </a>
              <a href="#" className="p-2 bg-gray-900 rounded-lg border border-gray-700 hover:border-pink-500 hover:bg-pink-900/20 transition-all duration-300">
                <Instagram className="h-5 w-5 text-gray-400 hover:text-pink-400" />
              </a>
              <a href="#" className="p-2 bg-gray-900 rounded-lg border border-gray-700 hover:border-blue-400 hover:bg-blue-900/20 transition-all duration-300">
                <Twitter className="h-5 w-5 text-gray-400 hover:text-blue-400" />
              </a>
              <a href="#" className="p-2 bg-gray-900 rounded-lg border border-gray-700 hover:border-red-500 hover:bg-red-900/20 transition-all duration-300">
                <Youtube className="h-5 w-5 text-gray-400 hover:text-red-400" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4 flex items-center">
              <div className="w-1 h-4 bg-gradient-to-r from-purple-400 to-blue-400 rounded mr-2"></div>
              Quick Links
            </h3>
            <ul className="space-y-3">
              <li>
                <a href="/" className="text-gray-400 hover:text-white transition-colors duration-300 hover:translate-x-1 transform flex items-center">
                  <div className="w-1 h-1 bg-gray-600 rounded mr-2"></div>
                  Home
                </a>
              </li>
              <li>
                <a href="/events" className="text-gray-400 hover:text-white transition-colors duration-300 hover:translate-x-1 transform flex items-center">
                  <div className="w-1 h-1 bg-gray-600 rounded mr-2"></div>
                  Events
                </a>
              </li>
              <li>
                <a href="/register" className="text-gray-400 hover:text-white transition-colors duration-300 hover:translate-x-1 transform flex items-center">
                  <div className="w-1 h-1 bg-gray-600 rounded mr-2"></div>
                  Register
                </a>
              </li>
              {/* <li>
                <a href="/sponsors" className="text-gray-400 hover:text-white transition-colors duration-300 hover:translate-x-1 transform flex items-center">
                  <div className="w-1 h-1 bg-gray-600 rounded mr-2"></div>
                  Sponsors
                </a>
              </li> */}
              <li>
                <a href="/contact" className="text-gray-400 hover:text-white transition-colors duration-300 hover:translate-x-1 transform flex items-center">
                  <div className="w-1 h-1 bg-gray-600 rounded mr-2"></div>
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Event Info */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4 flex items-center">
              <div className="w-1 h-4 bg-gradient-to-r from-purple-400 to-blue-400 rounded mr-2"></div>
              Event Info
            </h3>
            <div className="space-y-3 text-gray-400">
              <div className="flex items-center space-x-3">
                <Calendar className="h-4 w-4 text-purple-400" />
                <p>January 29, 2026</p>
              </div>
              <div className="flex items-center space-x-3">
                <MapPin className="h-4 w-4 text-blue-400" />
                <p>T.P Ganesan Auditorium</p>
              </div>
              <div className="flex items-center space-x-3">
                <MapPin className="h-4 w-4 text-green-400" />
                <p>SRM University, KTR</p>
              </div>
              <div className="flex items-center space-x-3">
                <Users className="h-4 w-4 text-yellow-400" />
                <p>SBL Music Club</p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-gray-400 text-sm">
              &copy; 2026 Laya Tarang. All rights reserved. | SBL Music Club, SRMIST
            </p>

            <p className="text-gray-400 text-center text-sm" > Crafted with 💙 by <a
              href="https://www.instagram.com/sarathi_prasath/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 text-sm flex items-center space-x-2 hover:text-white transition-colors duration-300"
              aria-label="Instagram profile"
            >
              <Instagram className="h-4 w-4 text-pink-400" />
              <span>sarathi_prasath</span>
            </a></p>

            <div className="flex space-x-6 text-sm text-gray-400">
              <a href="#" className="hover:text-white transition-colors duration-300">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors duration-300">Terms of Service</a>
              <a href="#" className="hover:text-white transition-colors duration-300">Code of Conduct</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}