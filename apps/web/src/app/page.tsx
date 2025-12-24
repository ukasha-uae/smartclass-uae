import React from 'react';
import Link from 'next/link';

export default function HomePage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50 relative overflow-hidden">
      {/* Premium Background Pattern */}
      <div className="absolute inset-0 bg-grid-slate-100 [mask-image:linear-gradient(0deg,white,rgba(255,255,255,0.6))] -z-10" />
      <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-amber-200/30 to-orange-300/30 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-tr from-blue-200/30 to-purple-300/30 rounded-full blur-3xl -z-10" />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 lg:py-20">
        {/* Premium Header with Glass Effect */}
        <div className="text-center mb-12 sm:mb-16 lg:mb-20">
          <div className="inline-block mb-6 px-6 py-2 bg-gradient-to-r from-amber-500/10 to-orange-500/10 backdrop-blur-sm rounded-full border border-amber-200/50">
            <span className="text-amber-700 font-semibold text-sm">🏆 Award-Winning Education Platform</span>
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold bg-gradient-to-r from-slate-900 via-blue-900 to-purple-900 bg-clip-text text-transparent mb-4 sm:mb-6 leading-tight">
            SmartClass UAE
          </h1>
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="h-px w-12 bg-gradient-to-r from-transparent to-amber-400"></div>
            <span className="text-3xl">🇦🇪</span>
            <div className="h-px w-12 bg-gradient-to-l from-transparent to-amber-400"></div>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold bg-gradient-to-r from-amber-600 to-orange-600 bg-clip-text text-transparent mb-6 sm:mb-8" dir="rtl">
            منصة التعليم الذكية
          </h2>
          <p className="text-base sm:text-lg lg:text-xl text-slate-600 max-w-3xl mx-auto px-4 leading-relaxed">
            Premium Multi-Curriculum Learning Platform for the Next Generation of UAE Leaders
          </p>
        </div>

        {/* Premium Feature Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8 mb-12 sm:mb-16 lg:mb-20">
          <Link href="/curriculum" className="group relative bg-white/80 backdrop-blur-xl p-6 sm:p-8 rounded-2xl border border-slate-200/50 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 cursor-pointer overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-400/20 to-purple-400/20 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-500"></div>
            <div className="relative">
              <div className="text-4xl sm:text-5xl mb-4 sm:mb-5 transform group-hover:scale-110 transition-transform duration-300">📚</div>
              <h3 className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-slate-900 to-slate-700 bg-clip-text text-transparent mb-3">
                Multi-Curriculum
              </h3>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                MoE, UK, IB, and American curricula supported
              </p>
              <div className="mt-4 flex items-center text-blue-600 text-sm font-semibold">
                Explore <span className="ml-2 group-hover:ml-3 transition-all">→</span>
              </div>
            </div>
          </Link>

          <Link href="/arena" className="group relative bg-gradient-to-br from-amber-50/80 to-orange-50/80 backdrop-blur-xl p-6 sm:p-8 rounded-2xl border border-amber-200/50 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 cursor-pointer overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-amber-400/30 to-orange-400/30 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-500"></div>
            <div className="relative">
              <div className="text-4xl sm:text-5xl mb-4 sm:mb-5 transform group-hover:scale-110 group-hover:rotate-12 transition-all duration-300">🎮</div>
              <h3 className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-amber-700 to-orange-700 bg-clip-text text-transparent mb-3">
                Arena Games
              </h3>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Real-time multiplayer learning battles
              </p>
              <div className="mt-4 flex items-center text-amber-600 text-sm font-semibold">
                Play Now <span className="ml-2 group-hover:ml-3 transition-all">→</span>
              </div>
            </div>
          </Link>

          <Link href="/labs" className="group relative bg-white/80 backdrop-blur-xl p-6 sm:p-8 rounded-2xl border border-slate-200/50 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 cursor-pointer overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-emerald-400/20 to-teal-400/20 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-500"></div>
            <div className="relative">
              <div className="text-4xl sm:text-5xl mb-4 sm:mb-5 transform group-hover:scale-110 transition-transform duration-300">🔬</div>
              <h3 className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-emerald-700 to-teal-700 bg-clip-text text-transparent mb-3">
                Virtual Labs
              </h3>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Interactive science and maths experiments
              </p>
              <div className="mt-4 flex items-center text-emerald-600 text-sm font-semibold">
                Discover <span className="ml-2 group-hover:ml-3 transition-all">→</span>
              </div>
            </div>
          </Link>

          <Link href="/ai-teacher" className="group relative bg-gradient-to-br from-purple-50/80 to-pink-50/80 backdrop-blur-xl p-6 sm:p-8 rounded-2xl border border-purple-200/50 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 cursor-pointer overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-purple-400/30 to-pink-400/30 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-500"></div>
            <div className="relative">
              <div className="text-4xl sm:text-5xl mb-4 sm:mb-5 transform group-hover:scale-110 transition-transform duration-300">🤖</div>
              <h3 className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-purple-700 to-pink-700 bg-clip-text text-transparent mb-3">
                AI Teacher
              </h3>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Personalized learning assistant
              </p>
              <div className="mt-4 flex items-center text-purple-600 text-sm font-semibold">
                Learn More <span className="ml-2 group-hover:ml-3 transition-all">→</span>
              </div>
            </div>
          </Link>
        </div>

        {/* Premium CTA Section */}
        <div className="text-center mb-12 sm:mb-16">
          <Link href="/arena" className="group inline-flex items-center gap-3 bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 hover:from-amber-600 hover:via-orange-600 hover:to-amber-700 text-white font-bold py-4 sm:py-5 px-8 sm:px-12 rounded-2xl text-base sm:text-lg lg:text-xl transition-all duration-300 shadow-2xl hover:shadow-amber-500/50 hover:scale-105">
            <span>Start Your Journey</span>
            <span className="text-2xl group-hover:translate-x-1 transition-transform">🎮</span>
          </Link>
          <p className="mt-6 text-slate-500 text-sm sm:text-base">Join thousands of students excelling in their studies</p>
        </div>

        {/* Premium Stats Section */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 mb-12">
          <div className="text-center">
            <div className="text-3xl sm:text-4xl lg:text-5xl font-bold bg-gradient-to-r from-amber-600 to-orange-600 bg-clip-text text-transparent mb-2">100K+</div>
            <div className="text-sm sm:text-base text-slate-600">Active Students</div>
          </div>
          <div className="text-center">
            <div className="text-3xl sm:text-4xl lg:text-5xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-2">4</div>
            <div className="text-sm sm:text-base text-slate-600">Curricula</div>
          </div>
          <div className="text-center">
            <div className="text-3xl sm:text-4xl lg:text-5xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent mb-2">95%</div>
            <div className="text-sm sm:text-base text-slate-600">Success Rate</div>
          </div>
          <div className="text-center">
            <div className="text-3xl sm:text-4xl lg:text-5xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-2">24/7</div>
            <div className="text-sm sm:text-base text-slate-600">AI Support</div>
          </div>
        </div>

        <div className="text-center">
          <div className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-slate-100 to-slate-200 rounded-full">
            <span className="text-2xl">🌟</span>
            <span className="text-slate-700 font-semibold">Trusted by UAE's Leading Educational Institutions</span>
          </div>
        </div>
      </div>
    </main>
  );
}
