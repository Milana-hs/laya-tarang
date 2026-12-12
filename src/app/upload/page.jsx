// src/app/upload/page.jsx
'use client';
import { useState } from 'react';
import ImageUpload from '@/components/gallery/ImageUpload';
import Link from 'next/link';
import { ArrowLeft, Upload, Image, Users, Zap, Shield } from 'lucide-react';

export default function UploadPage() {
  // Generate a unique user ID for anonymous users
  const [anonymousUserId] = useState(() => {
    if (typeof window !== 'undefined') {
      let userId = localStorage.getItem('anonymousUserId');
      if (!userId) {
        userId = 'anonymous_' + Math.random().toString(36).substr(2, 9);
        localStorage.setItem('anonymousUserId', userId);
      }
      return userId;
    }
    return 'anonymous_' + Math.random().toString(36).substr(2, 9);
  });

  const features = [
    {
      icon: Image,
      title: 'High Quality',
      description: 'Upload images in high resolution for the best gallery experience'
    },
    {
      icon: Zap,
      title: 'Instant Preview',
      description: 'See your images in the gallery immediately after upload'
    },
    {
      icon: Shield,
      title: 'Secure Upload',
      description: 'Your images are safely stored and displayed'
    },
    {
      icon: Users,
      title: 'Community Gallery',
      description: 'Join others in building an amazing visual collection'
    }
  ];

  return (
    <div className="min-h-screen bg-black pt-20">
      {/* Animated Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-cyan-500/3 rounded-full blur-3xl animate-pulse delay-500"></div>
      </div>

      <div className="relative z-10">
        {/* Navigation */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Link 
            href="/gallery" 
            className="inline-flex items-center gap-3 text-gray-400 hover:text-white transition-all duration-300 group mb-8 px-4 py-2 rounded-lg hover:bg-gray-900/50"
          >
            <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
            <span className="font-medium">Back to Gallery</span>
          </Link>
        </div>

        {/* Main Content */}
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
          {/* Header Section */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-purple-500 to-blue-600 rounded-2xl mb-8 shadow-2xl shadow-purple-500/25 border border-purple-500/30">
              <Upload className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
              Share Your <span className="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">Moments</span>
            </h1>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed">
              Upload your favorite images and watch them appear instantly in our community gallery. 
              Be part of the visual story of Laya Tarang '26.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8 mb-16">
            {/* Upload Section */}
            <div className="lg:col-span-2">
              <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-3xl border border-gray-700/50 shadow-2xl overflow-hidden">
                <div className="p-8">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="p-2 bg-blue-500/20 rounded-lg border border-blue-500/30">
                      <Image className="w-5 h-5 text-blue-400" />
                    </div>
                    <h2 className="text-2xl font-bold text-white">Upload Images</h2>
                  </div>
                  <ImageUpload userId={anonymousUserId} />
                </div>
              </div>
            </div>

            {/* Features Sidebar */}
            <div className="space-y-6">
              {features.map((feature, index) => (
                <div
                  key={index}
                  className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl border border-gray-700/50 p-6 hover:border-purple-500/30 transition-all duration-300 group"
                >
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-gradient-to-br from-purple-500/20 to-blue-500/20 rounded-xl border border-purple-500/20 group-hover:border-purple-500/40 transition-colors">
                      <feature.icon className="w-6 h-6 text-purple-400" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-white mb-2">{feature.title}</h3>
                      <p className="text-gray-400 text-sm leading-relaxed">{feature.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* CTA Section */}
          <div className="text-center mt-12">
            <div className="bg-gradient-to-r from-purple-900/20 to-blue-900/20 rounded-2xl p-8 border border-purple-500/30">
              <h3 className="text-2xl font-bold text-white mb-4">Ready to Share?</h3>
              <p className="text-gray-400 mb-6 max-w-2xl mx-auto">
                Your images help build the collective memory of Laya Tarang '26. 
                Upload now and become part of our visual legacy.
              </p>
              <div className="flex flex-wrap justify-center gap-4 text-sm">
                <div className="bg-gray-800/50 px-4 py-2 rounded-full border border-gray-600">
                  <span className="text-green-400">🎵</span> Event Photos
                </div>
                <div className="bg-gray-800/50 px-4 py-2 rounded-full border border-gray-600">
                  <span className="text-blue-400">👥</span> Group Pictures
                </div>
                <div className="bg-gray-800/50 px-4 py-2 rounded-full border border-gray-600">
                  <span className="text-purple-400">🏆</span> Performance Shots
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}