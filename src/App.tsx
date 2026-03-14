import React, { useState, useEffect } from 'react';
import { Check, Star, ChevronDown, ChevronUp, ShoppingCart, ArrowRight, ShieldCheck, Award, Leaf, Zap, Heart, Eye, Target, RefreshCw, Layers, Wind, Shield, User, Phone, Menu } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';


const FAQItem = ({ question, answer }: { question: string, answer: string }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="bg-white/10 backdrop-blur-sm rounded-2xl border border-white/20 overflow-hidden">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between text-left font-bold text-white p-6 text-lg md:text-xl hover:bg-white/5 transition-colors"
      >
        {question}
        {isOpen ? <ChevronUp className="text-mitolyn-orange-400" /> : <ChevronDown className="text-mitolyn-orange-400" />}
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <div className="p-6 pt-0 text-white/80 leading-relaxed border-t border-white/10">
              {answer}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default function App() {
  const [activePackage, setActivePackage] = useState('popular');

  const packages = [
    {
      id: 'basic',
      name: 'BASIC',
      bottles: '1 BOX',
      supply: '30 Day Supply',
      price: 79,
      image: 'https://i.ibb.co/ynZBSHm9/Chat-GPT-Image-Mar-10-2026-10-46-06-PM.png',
      popular: false,
      bonuses: null,
      shipping: 'Shipping: $9.95',
      save: 'SAVE $20'
    },
    {
      id: 'popular',
      name: 'MOST POPULAR',
      bottles: '6 BOXES',
      supply: '180 Day Supply',
      price: 294,
      image: 'https://i.ibb.co/ynZBSHm9/Chat-GPT-Image-Mar-10-2026-10-46-06-PM.png',
      popular: true,
      bonuses: '2 FREE BONUSES!',
      shipping: 'FREE US SHIPPING!',
      save: 'SAVE $300'
    },
    {
      id: 'bundle',
      name: 'BUNDLE',
      bottles: '3 BOXES',
      supply: '90 Day Supply',
      price: 177,
      image: 'https://i.ibb.co/ynZBSHm9/Chat-GPT-Image-Mar-10-2026-10-46-06-PM.png',
      popular: false,
      bonuses: '2 FREE BONUSES!',
      shipping: 'Shipping: $9.95',
      save: 'SAVE $120'
    }
  ];

  const ingredients = [
    {
      name: 'Mangoselect',
      image: 'https://images.unsplash.com/photo-1591073113125-e46713c829ed?auto=format&fit=crop&w=400&q=80',
      desc: 'Formulated in France, made from Mangosteen with Xanthones.',
      points: ['Joint Health Support', 'Acute joint pain relief', 'Clinically proven effective']
    },
    {
      name: 'Cerepron-F',
      image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=400&q=80',
      desc: 'Formulated in Japan, derived from Yeast.',
      points: ['Cleansing of cells & organs', 'Anti-Oxidant & Anti-Inflammatory', 'Thioredoxin active compound']
    },
    {
      name: 'L-Arabinose',
      image: 'https://images.unsplash.com/photo-1551754655-cd27e38d2076?auto=format&fit=crop&w=400&q=80',
      desc: 'Formulated in China, derived from Corn Cob.',
      points: ['Sugar & Metabolism Control', 'Inhibition of Glucose absorption', 'Cholesterol management']
    },
    {
      name: 'Tiger Milk Mushroom',
      image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=400&q=80',
      desc: 'Rare medicinal mushroom with powerful healing properties.',
      points: ['Liver & Lung Function', 'Anti-Cancer properties', 'Immune system booster']
    },
    {
      name: 'Sakura Extract',
      image: 'https://images.unsplash.com/photo-1522383225653-ed111181a951?auto=format&fit=crop&w=400&q=80',
      desc: 'Beautiful cherry blossom extract for skin health.',
      points: ['Skin Beauty & Glow', 'Anti-Ageing properties', 'Promotes skin elasticity']
    },
    {
      name: 'Bitter Lemon',
      image: 'https://images.unsplash.com/photo-1587411768638-ec71f8e33b78?auto=format&fit=crop&w=400&q=80',
      desc: 'Traditional remedy for blood sugar management.',
      points: ['Sugar Control', 'Anti-Cancer support', 'Metabolic health']
    }
  ];

  return (
    <div className="min-h-screen bg-white">

      {/* Header */}
      <header className="bg-white border-b border-gray-100 sticky top-0 z-50 shadow-sm">
        <div className="container mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-1 font-oswald text-3xl font-bold tracking-tighter">
            <span className="text-gradient-multi">NUTRIKA</span>
          </div>
          
          {/* Hamburger Menu */}
          <div className="relative group lg:hidden">
            <button className="text-gray-600 hover:text-mitolyn-blue-600 transition-colors">
              <Menu size={24} />
            </button>
            <div className="absolute top-full left-0 mt-2 w-48 bg-white shadow-lg rounded-lg py-2 hidden group-hover:block z-50">
              <a href="#bonuses" className="block px-4 py-2 hover:bg-gray-100 text-gray-600 text-sm uppercase">FREE Bonuses</a>
              <a href="#about" className="block px-4 py-2 hover:bg-gray-100 text-gray-600 text-sm uppercase">About</a>
              <a href="#ingredients" className="block px-4 py-2 hover:bg-gray-100 text-gray-600 text-sm uppercase">Ingredients</a>
              <a href="#faq" className="block px-4 py-2 hover:bg-gray-100 text-gray-600 text-sm uppercase">FAQ</a>
            </div>
          </div>

          {/* Desktop Dropdown Menu */}
          <div className="relative group hidden lg:block">
            <button className="flex items-center gap-1 font-bold text-gray-600 text-sm uppercase hover:text-mitolyn-blue-600 transition-colors">
              Menu <ChevronDown size={16} />
            </button>
            <div className="absolute top-full left-0 mt-2 w-48 bg-white shadow-lg rounded-lg py-2 hidden group-hover:block z-50">
              <a href="#bonuses" className="block px-4 py-2 hover:bg-gray-100 text-gray-600 text-sm uppercase">FREE Bonuses</a>
              <a href="#about" className="block px-4 py-2 hover:bg-gray-100 text-gray-600 text-sm uppercase">About</a>
              <a href="#ingredients" className="block px-4 py-2 hover:bg-gray-100 text-gray-600 text-sm uppercase">Ingredients</a>
              <a href="#faq" className="block px-4 py-2 hover:bg-gray-100 text-gray-600 text-sm uppercase">FAQ</a>
            </div>
          </div>

          <a 
            href="#order" 
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-lg bg-mitolyn-orange-500 text-white font-bold uppercase text-sm hover:bg-mitolyn-orange-400 transition-colors shadow-lg shadow-mitolyn-orange-500/20"
          >
            Order Now <ArrowRight size={16} />
          </a>
        </div>
      </header>

      {/* Hero Section */}
      <section className="hero-gradient text-mitolyn-blue-900 pt-12 pb-20 overflow-hidden relative">
        <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-mitolyn-blue-900 rounded-full blur-[120px]" />
          <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-mitolyn-orange-500 rounded-full blur-[120px]" />
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="relative order-2 lg:order-1 flex flex-col items-center">
              <motion.h2 
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="font-oswald text-5xl md:text-7xl font-bold text-white bg-mitolyn-blue-600 px-4 py-2 rounded-lg mb-4 tracking-tighter"
              >
                NUTRIKA
              </motion.h2>
              
              {/* Reviews under bottle */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="mt-8 w-full max-w-sm space-y-4"
              >
                <div className="bg-white/50 backdrop-blur-sm rounded-xl p-4 border border-mitolyn-blue-900/20">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="flex text-yellow-500">
                      {[...Array(5)].map((_, i) => <Star key={i} size={14} fill="currentColor" />)}
                    </div>
                    <span className="text-xs font-bold">Helen P.</span>
                    <span className="text-[10px] bg-green-500/20 text-green-700 px-2 py-0.5 rounded-full ml-auto">Verified</span>
                  </div>
                  <p className="text-sm text-mitolyn-blue-900/90 italic">"I've never felt this energized! My metabolism feels like it's finally working again."</p>
                </div>
                <div className="bg-white/50 backdrop-blur-sm rounded-xl p-4 border border-mitolyn-blue-900/20">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="flex text-yellow-500">
                      {[...Array(5)].map((_, i) => <Star key={i} size={14} fill="currentColor" />)}
                    </div>
                    <span className="text-xs font-bold">Nicholas D.</span>
                    <span className="text-[10px] bg-green-500/20 text-green-700 px-2 py-0.5 rounded-full ml-auto">Verified</span>
                  </div>
                  <p className="text-sm text-mitolyn-blue-900/90 italic">"Down 12 lbs and feeling fantastic. Mitolyn is the real deal."</p>
                </div>
              </motion.div>
            </div>

            <div className="text-center lg:text-left order-1 lg:order-2">
              
              <motion.div 
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="relative z-10 w-full max-w-sm mx-auto lg:mx-0 mt-0 mb-4"
              >
                <img 
                  src="https://i.ibb.co/ynZBSHm9/Chat-GPT-Image-Mar-10-2026-10-46-06-PM.png" 
                  alt="Mitolyn Bottle" 
                  className="w-full max-w-xs mx-auto drop-shadow-[0_30px_30px_rgba(0,0,0,0.6)]"
                  referrerPolicy="no-referrer"
                />
              </motion.div>

              <motion.h1 
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="font-oswald text-5xl md:text-7xl lg:text-8xl font-bold leading-[1.1] mb-8 tracking-tighter text-mitolyn-blue-900"
              >
                Burn More Calories & <br className="hidden md:block" />
                <span className="text-mitolyn-blue-600">Feel Great With Nutrika</span>
              </motion.h1>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="bg-mitolyn-orange-500 text-white py-4 px-0 w-[calc(100%+2rem)] -mx-4 lg:w-full lg:mx-0 text-center font-bold text-xl md:text-4xl mb-8"
                style={{
                  clipPath: "polygon(0 0, 100% 0, 100% 85%, 50% 100%, 0 85%)"
                }}
              >
                Claim Your Discounted Mitolyn <br /> Below For Huge Savings
              </motion.div>
              
              {/* Order Box */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="bg-white rounded-3xl p-6 md:p-8 text-mitolyn-blue-900 shadow-2xl relative mt-8"
              >
                <div className="text-center mb-6">
                </div>
                
                <div className="w-full mb-6 text-center">
                  <div className="flex justify-center items-center gap-4 mb-4">
                    <div className="text-left">
                      <div className="text-xs font-bold text-mitolyn-blue-900 uppercase">Discount</div>
                      <div className="text-4xl font-black text-red-600">50%</div>
                    </div>
                    <div className="h-10 w-px bg-gray-200"></div>
                    <div className="text-left">
                      <div className="text-xs font-bold text-gray-500 uppercase line-through">1298 ZAR</div>
                      <div className="text-4xl font-black text-red-600">*649 <span className="text-xl">ZAR</span></div>
                    </div>
                  </div>
                  
                  <div className="bg-orange-50 rounded-2xl p-4 border border-orange-100">
                    <p className="text-sm font-bold text-mitolyn-blue-900 mb-2">
                      While stock is still available, order <span className="text-red-600">Nutrika</span> now.
                    </p>
                    <p className="text-xs text-gray-500 mb-3">Time remaining before this offer ends:</p>
                    <div className="flex justify-center items-center gap-2 text-white font-black text-2xl">
                      <div className="bg-orange-400 p-2 rounded-lg w-10">4</div>
                      <div className="bg-orange-400 p-2 rounded-lg w-10">8</div>
                      <div className="text-orange-400">:</div>
                      <div className="bg-orange-400 p-2 rounded-lg w-10">1</div>
                      <div className="bg-orange-400 p-2 rounded-lg w-10">9</div>
                    </div>
                    <div className="flex justify-center gap-6 text-[10px] font-bold text-gray-500 uppercase mt-1">
                      <span>Minutes</span>
                      <span>Seconds</span>
                    </div>
                  </div>
                </div>
                
                <div className="w-full space-y-4 mb-6">
                  <div className="relative">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                    <input 
                      type="text" 
                      placeholder="Full name" 
                      className="w-full pl-12 pr-4 py-3 rounded-xl border-2 border-gray-100 focus:border-mitolyn-orange-500 outline-none transition-colors font-bold text-mitolyn-blue-900"
                    />
                  </div>
                  <div className="relative">
                    <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                    <input 
                      type="tel" 
                      placeholder="Phone number" 
                      className="w-full pl-12 pr-4 py-3 rounded-xl border-2 border-gray-100 focus:border-mitolyn-orange-500 outline-none transition-colors font-bold text-mitolyn-blue-900"
                    />
                  </div>
                </div>
                
                <a 
                  href="#order" 
                  className="w-full py-4 rounded-2xl buy-btn-gradient text-mitolyn-blue-900 font-black text-xl flex items-center justify-center gap-3 uppercase italic shadow-lg"
                >
                  TRY IT NOW!
                </a>
              </motion.div>
            </div>
          </div>
        </div>
      </section>


      {/* Shipping Banner */}
      <section className="bg-mitolyn-orange-500 py-4 text-center text-white font-bold text-sm md:text-base">
        <div className="container mx-auto px-4">
          Every 6 Bottle Order Gets FREE Shipping Too! *96% Of Customers Order 6 Bottles (Our Recommended Option)
        </div>
      </section>

      {/* Scientific Discovery Section */}
      <section id="about" className="py-24 bg-white overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="w-full lg:w-1/2 relative">
              <div className="absolute -top-10 -left-10 w-40 h-40 bg-mitolyn-orange-500/10 rounded-full blur-3xl" />
              <img 
                src="https://images.unsplash.com/photo-1532187875605-1ef6c237ddc4?auto=format&fit=crop&q=80&w=800" 
                alt="Laboratory Research" 
                className="rounded-3xl shadow-2xl relative z-10"
                referrerPolicy="no-referrer"
              />
              <div className="absolute -bottom-6 -right-6 bg-mitolyn-blue-900 text-white p-6 rounded-2xl shadow-xl z-20 max-w-[200px]">
                <p className="text-sm font-bold italic">"A breakthrough in mitochondrial health and cellular rejuvenation."</p>
              </div>
            </div>
            <div className="w-full lg:w-1/2">
              <h2 className="font-oswald text-4xl md:text-6xl font-bold text-mitolyn-blue-900 leading-tight mb-6 uppercase">
                The <span className="text-mitolyn-orange-500">Harvard Discovery</span> That Changed Everything
              </h2>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                Recent research from Harvard scientists has uncovered a startling truth: your metabolism isn't just about calories in and out. It's governed by the health of your <strong>mitochondria</strong>—the power plants of your cells.
              </p>
              <div className="space-y-4">
                {[
                  "Mitochondrial decay is the primary cause of metabolic slowdown.",
                  "Supporting cellular energy can trigger natural fat burning.",
                  "Nutrika Stem Cell technology targets these power plants directly."
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <div className="mt-1 bg-mitolyn-teal rounded-full p-1">
                      <Check size={14} className="text-white" />
                    </div>
                    <p className="font-bold text-mitolyn-blue-900">{item}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* NUTRIKA Vision & Mission */}
      <section className="py-24 section-blue-gradient text-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <div className="flex justify-center mb-6">
              <div className="bg-white p-4 rounded-full shadow-xl">
                <div className="flex items-center gap-2 font-oswald text-2xl font-bold tracking-tighter text-mitolyn-blue-900">
                  <span className="text-gradient-multi">NUTRIKA</span>
                </div>
              </div>
            </div>
            <h2 className="font-oswald text-4xl md:text-6xl font-bold uppercase mb-4">Our Vision & Mission</h2>
            <p className="text-xl text-white/70 max-w-2xl mx-auto italic">"Amazing Life through state-of-the-art wellness technology."</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            <div className="bg-mitolyn-orange-500 p-8 rounded-3xl shadow-xl relative overflow-hidden group">
              <div className="absolute top-4 right-4 opacity-20 group-hover:scale-110 transition-transform">
                <Eye size={80} />
              </div>
              <h3 className="font-oswald text-3xl font-bold mb-4 uppercase">Our Vision</h3>
              <p className="text-lg leading-relaxed">
                Through our wide product offerings spanning the globe, we aim to touch every life, fostering a world where wealth and health awareness flourish. Our ultimate goal is to cultivate a global society where prosperity and well-being are not just aspirations but tangible achievements for all.
              </p>
            </div>
            <div className="bg-mitolyn-blue-600 p-8 rounded-3xl shadow-xl relative overflow-hidden group">
              <div className="absolute top-4 right-4 opacity-20 group-hover:scale-110 transition-transform">
                <Target size={80} />
              </div>
              <h3 className="font-oswald text-3xl font-bold mb-4 uppercase">Our Mission</h3>
              <p className="text-lg leading-relaxed">
                By leveraging state-of-the-art technologies, we craft high-quality wellness products that enrich lives and redefine well-being. Committed to inclusivity and shared prosperity, we cultivate a dynamic global business platform, where every distributor thrives and shares in the boundless wealth we create together.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Broad Spectrum Therapy Section */}
      <section className="py-24 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-oswald text-4xl md:text-6xl font-bold text-mitolyn-blue-900 uppercase mb-4">Broad Spectrum Therapy</h2>
            <p className="text-xl text-gray-600 font-bold">Nutrika Stem Cell: Functional Food for Total Body Support</p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-6xl mx-auto">
            {[
              "Heart Disease", "Diabetes", "Impotence", "Ulcers", "HBP", 
              "Prostate Disease", "Arthritis", "Female Infertility", "Fibroids", "Cancer",
              "Hemorrhoid/Piles", "Cardiac Issues", "Back/Waist Pain", "Pimples/Rash", "Memory Loss",
              "Liver Disease", "Kidney Problems", "Tooth Problems", "Goitre", "Asthma"
            ].map((condition, i) => (
              <div key={i} className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex items-center gap-3 hover:shadow-md transition-shadow">
                <div className="w-2 h-2 rounded-full bg-mitolyn-orange-500" />
                <span className="font-bold text-mitolyn-blue-900 text-sm md:text-base">{condition}</span>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <p className="text-mitolyn-blue-600 font-black text-xl italic">...And many others!</p>
          </div>
        </div>
      </section>

      {/* That's Why We Created Section */}
      <section className="hero-gradient text-white py-24 relative overflow-hidden">
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center max-w-5xl mx-auto">
            <div>
              <h2 className="font-oswald text-4xl md:text-6xl font-bold uppercase mb-6 leading-tight">
                That's Why We Created... <br />
                <span className="text-gradient-multi">NUTRIKA STEM CELL</span>
              </h2>
              <p className="text-xl md:text-2xl font-medium text-white/90 leading-relaxed">
                Nutrika is unlike anything you've ever tried or experienced in your life before. It is one of the only products in the world with a proprietary blend of 18+ exotic nutrients and plants designed to support healthy mitochondria and stem cell rejuvenation!
              </p>
            </div>
            <div className="relative flex justify-center">
              <img 
                src="https://i.ibb.co/ynZBSHm9/Chat-GPT-Image-Mar-10-2026-10-46-06-PM.png" 
                alt="Nutrika Bottles" 
                className="w-full max-w-md drop-shadow-[0_30px_30px_rgba(0,0,0,0.6)]"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Health Benefits Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-oswald text-4xl md:text-6xl font-bold text-mitolyn-blue-900 uppercase mb-4">Health Benefits of Nutrika</h2>
            <p className="text-xl text-gray-600">Extracted from natural materials - a gift of nature</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                title: "REJUVENATES",
                desc: "Rejuvenates aged cells and restores lost functionality at a cellular level. Nutrika is a potent anti-aging therapy.",
                color: "bg-green-50 border-green-100",
                icon: <RefreshCw className="text-green-600" />
              },
              {
                title: "REPLICATES",
                desc: "Replicates good and healthy cells by exponentially facilitating the release of Stemcells in the body for healing.",
                color: "bg-lime-50 border-lime-100",
                icon: <Layers className="text-lime-600" />
              },
              {
                title: "CLEANSES",
                desc: "Performs a deep cleanse of the body - Helping to purge toxins and many other harmful by-products.",
                color: "bg-blue-50 border-blue-100",
                icon: <Wind className="text-blue-600" />
              },
              {
                title: "BOOSTS IMMUNITY",
                desc: "Selectively crafted from the best nature can give. It Boosts immunity and restores the body's ability to fend for itself.",
                color: "bg-pink-50 border-pink-100",
                icon: <Shield className="text-pink-600" />
              }
            ].map((benefit, i) => (
              <div key={i} className={`${benefit.color} border-2 p-8 rounded-3xl shadow-sm hover:shadow-md transition-all`}>
                <div className="mb-6 bg-white w-12 h-12 rounded-full flex items-center justify-center shadow-sm">
                  {benefit.icon}
                </div>
                <h3 className="font-oswald text-2xl font-bold text-mitolyn-blue-900 mb-4 uppercase">{benefit.title}</h3>
                <p className="text-gray-700 leading-relaxed">{benefit.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Supporting Technologies Section */}
      <section className="py-24 bg-mitolyn-blue-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-oswald text-4xl md:text-6xl font-bold text-mitolyn-blue-900 uppercase mb-4">Supporting Technologies</h2>
            <p className="text-xl text-gray-600">Advanced formulations from Japan and China</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-5xl mx-auto">
            <div className="bg-white p-8 rounded-3xl shadow-xl border border-gray-100 relative overflow-hidden">
              <div className="absolute top-0 right-0 p-4">
                <img src="https://upload.wikimedia.org/wikipedia/en/9/9e/Flag_of_Japan.svg" alt="Japan" className="h-6 shadow-sm" />
              </div>
              <h3 className="font-oswald text-3xl font-bold text-mitolyn-blue-900 mb-6 uppercase">Cerepron-F</h3>
              <ul className="space-y-4">
                <li className="flex items-center gap-3 font-bold text-gray-700">
                  <Check className="text-mitolyn-teal" /> Formulated In Japan
                </li>
                <li className="flex items-center gap-3 font-bold text-gray-700">
                  <Check className="text-mitolyn-teal" /> Ingredient: Yeast
                </li>
                <li className="flex items-center gap-3 font-bold text-gray-700">
                  <Check className="text-mitolyn-teal" /> Active Compound: Thioredoxin
                </li>
                <li className="flex items-center gap-3 font-bold text-gray-700">
                  <Check className="text-mitolyn-teal" /> Cleansing of cells & organs
                </li>
              </ul>
            </div>
            <div className="bg-white p-8 rounded-3xl shadow-xl border border-gray-100 relative overflow-hidden">
              <div className="absolute top-0 right-0 p-4">
                <img src="https://upload.wikimedia.org/wikipedia/commons/f/fa/Flag_of_the_People%27s_Republic_of_China.svg" alt="China" className="h-6 shadow-sm" />
              </div>
              <h3 className="font-oswald text-3xl font-bold text-mitolyn-blue-900 mb-6 uppercase">L-Arabinose</h3>
              <ul className="space-y-4">
                <li className="flex items-center gap-3 font-bold text-gray-700">
                  <Check className="text-mitolyn-teal" /> Formulated In China
                </li>
                <li className="flex items-center gap-3 font-bold text-gray-700">
                  <Check className="text-mitolyn-teal" /> Ingredient: Corn Cob
                </li>
                <li className="flex items-center gap-3 font-bold text-gray-700">
                  <Check className="text-mitolyn-teal" /> Inhibition of Glucose absorption
                </li>
                <li className="flex items-center gap-3 font-bold text-gray-700">
                  <Check className="text-mitolyn-teal" /> Sugar & Metabolism Control
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Ingredients Section */}
      <section id="ingredients" className="py-24 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center mb-16">
            <h2 className="font-oswald text-4xl md:text-5xl font-bold text-mitolyn-blue-900 uppercase mb-6">
              Inside every Nutrika capsule you'll find:
            </h2>
            <p className="text-xl text-gray-600">
              A unique proprietary blend of 6 rare ingredients that promote <br className="hidden md:block" />
              <span className="font-bold text-mitolyn-blue-900">calorie-burning</span> mitochondria!
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {ingredients.map((ing, i) => (
              <div key={i} className="bg-white rounded-3xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-shadow">
                <img 
                  src={ing.image} 
                  alt={ing.name} 
                  className="w-full aspect-square object-cover rounded-2xl mb-6 shadow-md" 
                  referrerPolicy="no-referrer"
                />
                <h3 className="font-oswald text-3xl font-bold text-mitolyn-blue-900 mb-2">{ing.name}</h3>
                <p className="text-sm text-gray-500 italic mb-6 leading-relaxed">{ing.desc}</p>
                <ul className="space-y-3">
                  {ing.points.map((point, j) => (
                    <li key={j} className="flex items-start gap-3 text-sm font-bold text-mitolyn-blue-900">
                      <div className="mt-1 w-4 h-4 rounded-full bg-mitolyn-blue-600 flex items-center justify-center text-white flex-shrink-0">
                        <Check size={10} strokeWidth={4} />
                      </div>
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Quick Benefits Grid */}
          <div className="mt-20 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 max-w-6xl mx-auto">
            {[
              { icon: <Leaf />, text: "Natural Formula" },
              { icon: <Zap />, text: "Plant Ingredients" },
              { icon: <ShieldCheck />, text: "Non-GMO" },
              { icon: <Heart />, text: "Easy To Swallow" },
              { icon: <Zap />, text: "No Stimulants" },
              { icon: <ShieldCheck />, text: "Non-Habit Forming" }
            ].map((item, i) => (
              <div key={i} className="flex flex-col items-center text-center p-4 bg-white rounded-2xl shadow-sm border border-gray-100">
                <div className="w-12 h-12 rounded-full bg-mitolyn-blue-50 text-mitolyn-blue-600 flex items-center justify-center mb-3">
                  {item.icon}
                </div>
                <div className="text-xs font-bold text-mitolyn-blue-900 uppercase tracking-tighter">{item.text}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How to Use Section */}
      <section className="py-24 bg-mitolyn-blue-900 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full opacity-10 pointer-events-none">
          <img src="https://images.unsplash.com/photo-1550505393-fa797173e450?auto=format&fit=crop&q=80&w=800" alt="Water" className="w-full h-full object-cover" />
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="w-full lg:w-1/2">
              <h2 className="font-oswald text-4xl md:text-6xl font-bold uppercase mb-8">How to use <span className="text-mitolyn-orange-500">Nutrika</span></h2>
              <div className="space-y-8">
                {[
                  "On an empty stomach, pour contents under the tongue",
                  "After dissolving, take glass of water, then wait for 1 hour before meals.",
                  "Hydrate to atleast 3 litres in a day"
                ].map((step, i) => (
                  <div key={i} className="flex items-start gap-6">
                    <div className="w-10 h-10 rounded-full bg-mitolyn-teal flex items-center justify-center font-black text-xl shrink-0">
                      {i + 1}
                    </div>
                    <p className="text-xl font-bold leading-tight">{step}</p>
                  </div>
                ))}
              </div>
              <div className="mt-12">
                <a href="#order" className="inline-block px-10 py-4 rounded-2xl bg-mitolyn-orange-500 text-white font-black text-xl uppercase italic shadow-xl hover:scale-105 transition-transform">
                  Start Your Journey Today
                </a>
              </div>
            </div>
            <div className="w-full lg:w-1/2 flex justify-center">
              <div className="relative">
                <div className="absolute inset-0 bg-mitolyn-orange-500 rounded-full blur-[100px] opacity-20" />
                <img src="https://i.ibb.co/ynZBSHm9/Chat-GPT-Image-Mar-10-2026-10-46-06-PM.png" alt="Nutrika Bottle" className="w-full max-w-xs relative z-10 drop-shadow-2xl" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section className="py-24 bg-white border-t border-gray-100">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-oswald text-4xl md:text-6xl font-bold text-mitolyn-blue-900 uppercase mb-4">
              Real Nutrika Users. <br className="md:hidden" />
              <span className="text-mitolyn-orange-500">Real Life-Changing Results.</span>
            </h2>
          </div>

          {/* User Images Row 1 */}
          <div className="flex justify-center gap-2 mb-12 overflow-hidden opacity-80">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
              <img key={`row1-${i}`} src={`https://i.pravatar.cc/150?u=${i + 10}`} alt="User" className="w-16 h-16 rounded-full object-cover border-2 border-white shadow-md" />
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto mb-12">
            {/* Review 1 */}
            <div className="bg-gray-50 rounded-3xl p-8 shadow-lg border border-gray-100 relative mt-8 md:mt-0">
              <div className="absolute -top-8 left-1/2 -translate-x-1/2">
                <img src="https://i.pravatar.cc/150?u=21" alt="Peggy" className="w-16 h-16 rounded-full border-4 border-white shadow-md" />
              </div>
              <div className="mt-6 text-center">
                <div className="flex justify-center text-yellow-400 mb-2">
                  {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
                </div>
                <h4 className="font-bold text-lg text-mitolyn-blue-900">Peggy S.</h4>
                <div className="flex items-center justify-center gap-1 text-xs text-green-600 font-bold mb-4">
                  <Check size={12} /> Verified Purchase
                </div>
                <p className="text-gray-600 italic mb-4">"I was skeptical at first, but Mitolyn has completely changed my life. I have so much more energy to play with my grandkids, and I've finally started seeing the scale move in the right direction!"</p>
                <div className="text-xs font-bold text-gray-400 uppercase">Purchased 6 Bottles</div>
              </div>
            </div>

            {/* Review 2 */}
            <div className="bg-gray-50 rounded-3xl p-8 shadow-lg border border-gray-100 relative mt-8 md:mt-0">
              <div className="absolute -top-8 left-1/2 -translate-x-1/2">
                <img src="https://i.pravatar.cc/150?u=22" alt="Russel" className="w-16 h-16 rounded-full border-4 border-white shadow-md" />
              </div>
              <div className="mt-6 text-center">
                <div className="flex justify-center text-yellow-400 mb-2">
                  {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
                </div>
                <h4 className="font-bold text-lg text-mitolyn-blue-900">Russel M.</h4>
                <div className="flex items-center justify-center gap-1 text-xs text-green-600 font-bold mb-4">
                  <Check size={12} /> Verified Purchase
                </div>
                <p className="text-gray-600 italic mb-4">"My metabolism has been slow for years. Since taking Mitolyn, I feel like a new person. The brain fog is gone, and I'm burning calories like I did in my 20s."</p>
                <div className="text-xs font-bold text-gray-400 uppercase">Purchased 6 Bottles</div>
              </div>
            </div>

            {/* Review 3 */}
            <div className="bg-gray-50 rounded-3xl p-8 shadow-lg border border-gray-100 relative mt-8 md:mt-0">
              <div className="absolute -top-8 left-1/2 -translate-x-1/2">
                <img src="https://i.pravatar.cc/150?u=23" alt="Connie" className="w-16 h-16 rounded-full border-4 border-white shadow-md" />
              </div>
              <div className="mt-6 text-center">
                <div className="flex justify-center text-yellow-400 mb-2">
                  {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
                </div>
                <h4 className="font-bold text-lg text-mitolyn-blue-900">Connie L.</h4>
                <div className="flex items-center justify-center gap-1 text-xs text-green-600 font-bold mb-4">
                  <Check size={12} /> Verified Purchase
                </div>
                <p className="text-gray-600 italic mb-4">"I've tried every diet and supplement out there. Mitolyn is the only thing that has actually worked. I feel lighter, healthier, and more confident than ever."</p>
                <div className="text-xs font-bold text-gray-400 uppercase">Purchased 3 Bottles</div>
              </div>
            </div>
          </div>

          {/* User Images Row 2 */}
          <div className="flex justify-center gap-2 overflow-hidden opacity-80">
            {[9, 10, 11, 12, 13, 14, 15, 16].map((i) => (
              <img key={`row2-${i}`} src={`https://i.pravatar.cc/150?u=${i + 20}`} alt="User" className="w-16 h-16 rounded-full object-cover border-2 border-white shadow-md" />
            ))}
          </div>
        </div>
      </section>

      {/* Management Team Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-oswald text-4xl md:text-6xl font-bold text-mitolyn-blue-900 uppercase mb-4">Management Team</h2>
            <p className="text-xl text-gray-600">The Visionaries Behind NUTRIKA</p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
            {[
              { name: "Shahan Hamzan", role: "Chief Executive Officer", img: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=400" },
              { name: "Shahaman Che Hassan", role: "Management", img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400" },
              { name: "Dania Rosdi", role: "Marketing", img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=400" },
              { name: "Aimi Adibah", role: "Admin & Accounts", img: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=400" }
            ].map((member, i) => (
              <div key={i} className="text-center">
                <div className="relative mb-6 inline-block">
                  <div className="absolute inset-0 bg-mitolyn-blue-600 rounded-2xl rotate-6 -z-10" />
                  <img src={member.img} alt={member.name} className="w-48 h-48 object-cover rounded-2xl shadow-lg" />
                </div>
                <h3 className="font-oswald text-2xl font-bold text-mitolyn-blue-900 uppercase">{member.name}</h3>
                <p className="text-mitolyn-orange-500 font-bold">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications Section */}
      <section className="py-16 bg-gray-100">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-center gap-12 opacity-80">
            <div className="text-center">
              <p className="text-xs font-black uppercase tracking-widest text-gray-500 mb-4">Registered In Uganda</p>
              <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200">
                <p className="font-oswald font-bold text-mitolyn-blue-900">CERTIFICATE OF INCORPORATION</p>
                <p className="text-[10px] text-gray-400">Reg No: 80034947602277</p>
              </div>
            </div>
            <div className="text-center">
              <p className="text-xs font-black uppercase tracking-widest text-gray-500 mb-4">Registered In Malaysia</p>
              <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200">
                <p className="font-oswald font-bold text-mitolyn-blue-900">MALAYSIA CERTIFICATE</p>
                <p className="text-[10px] text-gray-400">NUTRIKA SDN BHD</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="section-blue-gradient py-24 text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="font-oswald text-4xl md:text-6xl font-bold uppercase">Frequently Asked Questions</h2>
            </div>
            <div className="space-y-4">
                <FAQItem 
                question="Is Nutrika right for me?" 
                answer="Nutrika is designed for anyone looking to support their metabolic health and energy levels using natural, high-quality ingredients." 
              />
              <FAQItem 
                question="Is Nutrika safe?" 
                answer="Yes, Nutrika is manufactured in an FDA-registered and GMP-certified facility using natural ingredients. However, we always recommend consulting with your physician before starting any new supplement." 
              />
              <FAQItem 
                question="How many boxes should I order?" 
                answer="Most of our customers choose the 6-box package because it offers the best value and ensures they have a consistent supply for long-term results." 
              />
              <FAQItem 
                question="What's the best way to take Nutrika?" 
                answer="Simply take one sachet daily. Its unique blend of ingredients will start working to support your metabolic power." 
              />
              <FAQItem 
                question="Is this a one time payment?" 
                answer="Yes, your order today is a one-time payment with no hidden charges or auto-ship subscriptions." 
              />
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section (Repeated) */}
      <section className="py-24 bg-gray-50 border-t border-gray-100">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-oswald text-4xl md:text-5xl font-bold text-mitolyn-blue-900 uppercase">
              Claim Your Discounted Nutrika Below
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto items-stretch">
            {packages.map((pkg) => (
              <div 
                key={`repeat-${pkg.id}`}
                className={`bg-white rounded-3xl overflow-hidden shadow-xl transition-all duration-300 flex flex-col ${pkg.popular ? 'package-card-popular' : 'hover:scale-105'}`}
              >
                <div className={`py-2 text-center font-oswald text-xl font-bold text-white uppercase ${pkg.popular ? 'bg-mitolyn-teal' : 'bg-gray-500'}`}>
                  {pkg.name}
                </div>
                <div className="package-card-bg p-4 flex flex-row md:flex-col gap-4 items-start md:items-center flex-grow">
                  {/* Left Column (Mobile) / Top (Desktop) */}
                  <div className="w-1/2 md:w-full flex flex-col items-center text-center">
                    <h3 className="font-oswald text-2xl md:text-3xl font-bold text-mitolyn-blue-900 leading-tight mb-1">{pkg.bottles}</h3>
                    <p className="text-gray-500 text-[10px] md:text-xs font-bold mb-3">{pkg.supply}</p>
                    <div className="relative w-full max-w-[140px] md:max-w-[180px]">
                      <img src={pkg.image} alt={pkg.bottles} className="w-full drop-shadow-lg" referrerPolicy="no-referrer" />
                      {pkg.popular && (
                        <div className="absolute -bottom-2 -right-2 bg-red-600 text-white rounded-full w-14 h-14 md:w-16 md:h-16 flex flex-col items-center justify-center text-[8px] md:text-[10px] font-black leading-none shadow-lg border-2 border-white rotate-12">
                          <span>BEST</span>
                          <span>VALUE!</span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Right Column (Mobile) / Bottom (Desktop) */}
                  <div className="w-1/2 md:w-full flex flex-col items-center md:text-center">
                    <div className="font-oswald text-5xl md:text-6xl font-bold text-mitolyn-blue-900 mb-2">
                      <span className="text-2xl align-top mr-1">$</span>{pkg.price}
                    </div>
                    
                    <div className="space-y-1 mb-4 text-left w-full">
                      {pkg.bonuses && (
                        <div className="flex items-center gap-1 text-mitolyn-blue-600 font-bold text-[10px] md:text-xs">
                          <Check size={12} /> {pkg.bonuses}
                        </div>
                      )}
                      <div className="flex items-center gap-1 text-mitolyn-red font-bold text-[10px] md:text-xs">
                        <Check size={12} /> {pkg.shipping}
                      </div>
                    </div>
                    
                    <button className="w-full py-3 rounded-xl buy-btn-gradient text-mitolyn-blue-900 font-black text-lg flex flex-col items-center justify-center leading-none uppercase italic shadow-md">
                      <span className="text-sm">BUY NOW</span>
                      <ShoppingCart size={18} className="mt-1" />
                    </button>
                    
                    <div className="mt-4 flex flex-wrap justify-center gap-1 opacity-80 scale-75 md:scale-90">
                      <img src="https://upload.wikimedia.org/wikipedia/commons/5/5e/Visa_Inc._logo.svg" alt="Visa" className="h-3 md:h-4" />
                      <img src="https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg" alt="Mastercard" className="h-3 md:h-4" />
                      <img src="https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg" alt="PayPal" className="h-3 md:h-4" />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Scientific References Footer */}
      <section className="py-20 bg-white border-t border-gray-200">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h3 className="font-oswald text-2xl font-bold text-mitolyn-blue-900 uppercase mb-8 text-center">Scientific References</h3>
            
            <div className="flex flex-wrap justify-center gap-8 mb-12 opacity-50 grayscale">
              <img src="https://upload.wikimedia.org/wikipedia/commons/e/e1/BBC_News_2019.svg" alt="BBC" className="h-6" />
              <img src="https://upload.wikimedia.org/wikipedia/commons/d/d5/The_New_York_Times_logo.svg" alt="NYT" className="h-6" />
              <img src="https://upload.wikimedia.org/wikipedia/commons/e/e9/Forbes_logo.svg" alt="Forbes" className="h-6" />
              <img src="https://upload.wikimedia.org/wikipedia/commons/e/e4/The_Guardian_2018.svg" alt="Guardian" className="h-6" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-[10px] text-gray-500 leading-relaxed">
              <p>1. Maqui berry (Aristotelia chilensis) and its role in metabolic health. Journal of Berry Research, 2021.</p>
              <p>2. Anthocyanins from Maqui Berry and mitochondrial function. Molecular Nutrition & Food Research, 2019.</p>
              <p>3. Rhodiola rosea: A versatile adaptogen for mitochondrial support. Phytomedicine, 2020.</p>
              <p>4. Salidroside and its effects on cellular energy metabolism. Frontiers in Pharmacology, 2022.</p>
              <p>5. Astaxanthin from Haematococcus pluvialis and mitochondrial protection. Marine Drugs, 2021.</p>
              <p>6. Red algae extracts and their antioxidant capacity. Journal of Applied Phycology, 2018.</p>
              <p>7. Amla (Emblica officinalis) and its effects on mitochondrial biogenesis. Journal of Ethnopharmacology, 2020.</p>
              <p>8. Flavonoids in Amla and metabolic syndrome. Nutrients, 2019.</p>
              <p>9. Theobroma cacao and cardiovascular health: The role of epicatechin. Circulation, 2021.</p>
              <p>10. Cacao flavonoids and mitochondrial efficiency. Free Radical Biology and Medicine, 2020.</p>
              <p>11. Schisandra chinensis and calorie burning: A review. Journal of Medicinal Food, 2022.</p>
              <p>12. Antioxidant compounds in Schisandra and liver metabolism. Food & Function, 2021.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-mitolyn-blue-900 text-white py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12 mb-16 text-center md:text-left">
            <div>
              <h4 className="font-bold uppercase text-sm mb-6 tracking-widest">Get Started</h4>
              <ul className="space-y-4 text-white/60 text-sm font-medium">
                <li><a href="#order" className="hover:text-white transition-colors">Order Now</a></li>
                <li><a href="#ingredients" className="hover:text-white transition-colors">Ingredients</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold uppercase text-sm mb-6 tracking-widest">Support</h4>
              <ul className="space-y-4 text-white/60 text-sm font-medium">
                <li><a href="#" className="hover:text-white transition-colors">Contact Us</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Shipping Policy</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold uppercase text-sm mb-6 tracking-widest">Terms</h4>
              <ul className="space-y-4 text-white/60 text-sm font-medium">
                <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Refund Policy</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold uppercase text-sm mb-6 tracking-widest">Privacy</h4>
              <ul className="space-y-4 text-white/60 text-sm font-medium">
                <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Disclaimer</a></li>
              </ul>
            </div>
          </div>
          
          <div className="pt-12 border-t border-white/10 text-center text-white/40 text-xs leading-relaxed max-w-4xl mx-auto">
            <p className="mb-6">
              Statements found on this website have not been evaluated by the Food and Drug Administration. Products on this website are not intended to diagnose, treat, cure, or prevent any disease. If you are pregnant, nursing, taking medication, or have a medical condition, consult your physician before using our products. NUTRIKA SDN BHD is a registered wellness company.
            </p>
            <p>Nutrika Stem Cell is proudly formulated with the finest of domestic and foreign ingredients.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
