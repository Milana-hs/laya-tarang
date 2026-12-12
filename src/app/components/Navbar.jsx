// components/Navbar.jsx
'use client';
import { useState, useEffect } from 'react'
import { Music, Menu, X, Calendar, MapPin } from 'lucide-react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const pathname = usePathname()

  const navigation = [
    { name: 'Home', href: '/' },
    { name: 'About', href: '/about' },
    { name: 'Events', href: '/events' },
    // { name: 'Schedule', href: '/schedule' },
    { name: 'Gallery', href: '/gallery' },
    { name: 'Ticket', href: '/ticket' },
    { name: 'Register', href: '/register' },
  ]

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const isActiveLink = (href) => {
    if (href === '/') {
      return pathname === '/'
    }
    return pathname.startsWith(href)
  }

  return (
    <nav className={`fixed top-6 left-1/2 transform -translate-x-1/2 z-50 transition-all duration-500 ${
      isScrolled 
        ? 'w-[95%] max-w-4xl bg-white/10 backdrop-blur-xl border border-white/20 shadow-2xl rounded-2xl'
        : 'w-[90%] max-w-4xl bg-black/5 backdrop-blur-md border border-white/10 rounded-2xl'
    }`}>
      <div className="px-6 py-3">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link 
            href="/" 
            className="flex items-center space-x-2 group flex-shrink-0"
            onClick={() => setIsMenuOpen(false)}
            
          > 
            <img 
              className="h-10 w-10 pt-1 text-purple-400 " 
              src='layatarang.png'
            />
            <span className="text-lg font-bold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
              Laya Tarang '26
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1">
            {navigation.map((item) => {
              const isActive = isActiveLink(item.href)
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`px-4 py-2 rounded-xl font-medium transition-all duration-300 relative ${
                    isActive
                      ? 'text-white bg-white/20 shadow-lg'
                      : 'text-white/80 hover:text-white hover:bg-white/10'
                  }`}
                >
                  {item.name}
                  {isActive && (
                    <div className="absolute bottom-1 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-purple-400 rounded-full" />
                  )}
                </Link>
              )
            })}
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden p-2 rounded-xl transition-all duration-300 text-white/80 hover:text-white hover:bg-white/10"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden mt-4 pt-4 border-t border-white/20">
            <div className="flex flex-col space-y-2">
              {navigation.map((item) => {
                const isActive = isActiveLink(item.href)
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    onClick={() => setIsMenuOpen(false)}
                    className={`px-4 py-3 rounded-xl font-medium transition-all duration-300 ${
                      isActive
                        ? 'text-white bg-white/20 shadow-lg border border-white/30'
                        : 'text-white/80 hover:text-white hover:bg-white/10'
                    }`}
                  >
                    {item.name}
                  </Link>
                )
              })}
              
              {/* Mobile Event Info */}
              <div className="px-4 py-3 border-t border-white/20 rounded-xl mt-2">
                <div className="flex items-center space-x-2 text-sm mb-2 text-white/70">
                  <Calendar className="h-4 w-4" />
                  <span>20th January 2026</span>
                </div>
                <div className="flex items-center space-x-2 text-sm text-white/70">
                  <MapPin className="h-4 w-4" />
                  <span>TP Ganesan Auditorium</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}