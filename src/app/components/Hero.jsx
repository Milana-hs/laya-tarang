// components/Hero.jsx
import Prism from "@/components/Prism";
import { Play, Users } from 'lucide-react';

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen bg-black flex flex-col">
      {/* LightRays Background */}
      <div className="absolute inset-0 z-0">
        <Prism
          animationType="rotate"
          timeScale={0.5}
          height={2.5}
          baseWidth={5.5}
          scale={3.6}
          hueShift={0}
          colorFrequency={1}
          noise={0}
          glow={1}
        />
      </div>

      {/* Content Section - Centered on desktop, lower on mobile */}
      <div className="flex-1 flex items-center lg:items-center justify-center relative z-10 px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-8 max-w-4xl mx-auto w-full">
          {/* Event Title */}
          <div className="space-y-4">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight">
              Laya{' '}
              <span className="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
                Tarang
              </span>{' '}
              '26
            </h1>
            
            <p className="text-lg sm:text-xl text-gray-200 leading-relaxed max-w-2xl mx-auto">
              A music festival celebrating rhythm, performance, and youth energy. 
              Featuring solo and group performances, live bands, and artistic showcases.
            </p>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/register"
              className="inline-flex items-center justify-center px-6 sm:px-8 py-3 sm:py-4 bg-gradient-to-r from-purple-600 to-blue-600 text-white font-semibold rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 hover:from-purple-700 hover:to-blue-700"
            >
              <Play className="h-5 w-5 mr-2" />
              Register Now
            </a>
            <a
              href="#events"
              className="inline-flex items-center justify-center px-6 sm:px-8 py-3 sm:py-4 border-2 bg-white/10 backdrop-blur-xl border-white/20 shadow-2xl  text-white font-semibold rounded-lg hover:bg-purple-400 hover:bg-opacity-20 transition-colors duration-300"
            >
              <Users className="h-5 w-5 mr-2" />
              View Events
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}