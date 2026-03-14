import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, Globe, Heart, TrendingUp } from 'lucide-react';

const LandingPage = () => {
  const features = [
    {
      icon: Sparkles,
      title: 'AI-Powered Storytelling',
      description: 'Craftoria transforms simple product photos into compelling, culturally-rich stories that connect with buyers emotionally.'
    },
    {
      icon: Globe,
      title: 'Global Marketplace',
      description: 'Expand your reach from local markets to a global audience with multilingual content and cross-cultural narratives.'
    },
    {
      icon: Heart,
      title: 'Heritage Preservation',
      description: 'We help you preserve traditional techniques while adapting your presentation for the modern digital economy.'
    },
    {
      icon: TrendingUp,
      title: 'Growth Analytics',
      description: 'Craftoria generates social media content and promotional materials designed to scale your unique brand.'
    }
  ];

  return (
    <div className="min-h-screen font-sans selection:bg-emerald-100 selection:text-emerald-900">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-stone-50 via-white to-emerald-50 dark:from-gray-950 dark:via-gray-900 dark:to-emerald-950 pt-20 pb-32 transition-colors duration-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-10">
              <div className="space-y-6">
                <span className="inline-block px-4 py-1.5 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 text-sm font-bold tracking-wide uppercase rounded-full">
                  The Future of Artisan Commerce
                </span>
                <h1 className="text-5xl lg:text-7xl font-extrabold text-slate-900 dark:text-white leading-[1.1] transition-colors">
                  Elevate Your 
                  <span className="text-emerald-700 dark:text-emerald-500"> Artistry </span>
                  with Craftoria
                </h1>
                <p className="text-xl text-slate-600 dark:text-gray-400 leading-relaxed max-w-xl">
                  Bridge the gap between ancient tradition and modern technology. 
                  Craftoria uses specialized AI to help artisans narrate their legacy, 
                  creating storefronts as unique as the pieces they create.
                </p>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-5">
                <Link
                  to="/upload"
                  className="inline-flex items-center justify-center px-10 py-4 bg-emerald-700 text-white font-bold rounded-xl hover:bg-emerald-800 transition-all duration-300 transform hover:-translate-y-1 shadow-xl shadow-emerald-200 dark:shadow-none"
                >
                  Start Creating
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
                <Link
                  to="/marketing"
                  className="inline-flex items-center justify-center px-10 py-4 bg-white dark:bg-gray-800 text-emerald-800 dark:text-emerald-400 font-bold rounded-xl border-2 border-stone-200 dark:border-gray-700 hover:border-emerald-700 dark:hover:border-emerald-500 transition-all duration-300"
                >
                  Explore Tools
                </Link>
              </div>
            </div>
            
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-emerald-600 to-amber-500 rounded-3xl blur opacity-25 group-hover:opacity-40 transition duration-1000 group-hover:duration-200"></div>
              <div className="relative aspect-square sm:aspect-video rounded-3xl overflow-hidden shadow-2xl transition-transform duration-700 group-hover:scale-[1.01]">
                <video
                  src="/AI_Generates_Product_Video_Content.mp4"
                  autoPlay
                  muted
                  loop
                  playsInline
                  className="w-full h-full object-cover"
                >
                  Your browser does not support the video tag.
                </video>
              </div>
              
              {/* Floating Badge */}
              <div className="absolute -bottom-8 -right-4 md:right-8 bg-white/80 dark:bg-gray-800/80 backdrop-blur-md p-5 rounded-2xl shadow-2xl border border-white/20">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-amber-100 dark:bg-amber-900/40 rounded-full flex items-center justify-center">
                    <Sparkles className="h-6 w-6 text-amber-600" />
                  </div>
                  <div>
                    <p className="font-bold text-slate-900 dark:text-white">Craftoria Intelligence</p>
                    <p className="text-xs font-medium text-emerald-700 dark:text-emerald-400 uppercase tracking-tighter">Optimizing Story...</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-32 bg-stone-50 dark:bg-gray-900 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-3xl md:text-5xl font-bold text-slate-900 dark:text-white mb-6">
              Empowering the Hands That Create
            </h2>
            <div className="h-1.5 w-24 bg-emerald-600 mx-auto rounded-full mb-8"></div>
            <p className="text-lg text-slate-600 dark:text-gray-400 max-w-2xl mx-auto">
              Craftoria is built specifically for the unique needs of creators, 
              ensuring that every digital touchpoint feels as authentic as the craft itself.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div
                  key={index}
                  className="group p-8 bg-white dark:bg-gray-800/50 rounded-2xl hover:bg-emerald-50 dark:hover:bg-emerald-950/20 transition-all duration-300 border border-slate-100 dark:border-gray-700 hover:border-emerald-200 dark:hover:border-emerald-800"
                >
                  <div className="w-14 h-14 bg-emerald-50 dark:bg-emerald-900/20 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-white transition-all">
                    <Icon className="h-7 w-7 text-emerald-700 dark:text-emerald-500" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-slate-600 dark:text-gray-400 leading-relaxed text-sm">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto bg-slate-900 dark:bg-emerald-950 rounded-[3rem] overflow-hidden relative shadow-2xl">
          <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 rounded-full -mr-32 -mt-32 blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-amber-500/10 rounded-full -ml-32 -mb-32 blur-3xl"></div>
          
          <div className="relative py-20 px-8 text-center">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-8">
              Grow Your Legacy with Craftoria
            </h2>
            <p className="text-xl text-emerald-100/70 mb-10 max-w-2xl mx-auto leading-relaxed">
              Join a community of thousands of makers who are redefining the 
              future of handmade goods through the power of AI storytelling.
            </p>
            <Link
              to="/upload"
              className="inline-flex items-center px-10 py-4 bg-emerald-500 text-slate-950 font-black rounded-xl hover:bg-amber-400 transition-all duration-300 transform hover:scale-105"
            >
              Get Started with Craftoria
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;