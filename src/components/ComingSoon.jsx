import React, { useState, useEffect } from 'react';
import { Instagram, Linkedin, Mail, ChevronDown, Sparkles, Heart, MapPin, Phone } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Toaster, toast } from './ui/sonner';

const ComingSoon = () => {
  const [email, setEmail] = useState('');
  const [isVisible, setIsVisible] = useState(false);
  const [subscribers, setSubscribers] = useState([]);

  useEffect(() => {
    setIsVisible(true);
    const saved = localStorage.getItem('chai_subscribers');
    if (saved) {
      setSubscribers(JSON.parse(saved));
    }
  }, []);

  const handleLogoClick = () => {
    window.location.reload();
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email) {
      toast.error('Please enter your email address');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      toast.error('Please enter a valid email address');
      return;
    }

    if (subscribers.includes(email)) {
      toast.info('You are already subscribed!');
      return;
    }

    const newSubscribers = [...subscribers, email];
    setSubscribers(newSubscribers);
    localStorage.setItem('chai_subscribers', JSON.stringify(newSubscribers));

    toast.success('Thank you for joining the royal experience!');
    setEmail('');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#FFF8E7] via-[#F5E6D3] to-[#E8D5C4] relative overflow-hidden">
      <Toaster position="top-center" richColors />
      

      <div className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden">
        <div className="absolute top-20 right-20 w-64 h-64 bg-[#D4AF37] rounded-full opacity-10 blur-3xl"></div>
        <div className="absolute bottom-20 left-20 w-96 h-96 bg-[#8B1E3F] rounded-full opacity-10 blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#D4AF37] rounded-full opacity-5 blur-3xl"></div>
      </div>


      <div className="relative z-10">
        <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-lg border-b border-[#D4AF37]/20 shadow-sm">
          <div className="max-w-7xl mx-auto px-6 md:px-12">
            <div className="flex items-center justify-between h-20">
              <button
                onClick={handleLogoClick}
                className="flex items-center gap-3 group cursor-pointer"
                aria-label="Chai Culture Home">

                <div className="relative">
                  <div className="w-12 h-12 md:w-14 md:h-14 bg-gradient-to-br from-[#8B1E3F] to-[#5D1428] rounded-xl flex items-center justify-center shadow-lg border-2 border-[#D4AF37] transform group-hover:scale-110 transition-all duration-300">
                    <span className="text-2xl md:text-3xl font-bold text-[#D4AF37] tracking-tight" style={{ fontFamily: 'Playfair Display, Georgia, serif' }}>CC</span>
                  </div>
                  <div className="absolute -top-1 -right-1 w-5 h-5 bg-[#D4AF37] rounded-full flex items-center justify-center animate-pulse">
                    <Sparkles className="w-2.5 h-2.5 text-[#8B1E3F]" />
                  </div>
                </div>
                <div className="hidden md:block">
                  <h1 className="text-xl font-bold text-[#8B1E3F]" style={{ fontFamily: 'Playfair Display, Georgia, serif' }}>Chai Culture</h1>
                  <p className="text-xs text-[#736c64]" style={{ fontFamily: 'Inter, Arial, sans-serif' }}>Brew the Royal Tradition</p>
                </div>
              </button>

              <div className="hidden md:flex items-center gap-8">
                <a href="#home" className="text-sm font-medium text-[#5D4E37] hover:text-[#8B1E3F] transition-colors duration-300">Home</a>
                <a href="#about" className="text-sm font-medium text-[#5D4E37] hover:text-[#8B1E3F] transition-colors duration-300">About</a>
                <a href="#features" className="text-sm font-medium text-[#5D4E37] hover:text-[#8B1E3F] transition-colors duration-300">Features</a>
                <Button
                  onClick={() => document.getElementById('email-signup')?.scrollIntoView({ behavior: 'smooth' })}
                  className="h-10 px-6 bg-gradient-to-r from-[#8B1E3F] to-[#A0293D] hover:from-[#A0293D] hover:to-[#8B1E3F] text-white font-semibold rounded-lg shadow-md hover:shadow-lg transform hover:scale-105 transition-all duration-300"
                  style={{ fontFamily: 'Inter, Arial, sans-serif' }}>

                  Join Waitlist
                </Button>
              </div>

              <button
                onClick={() => document.getElementById('email-signup')?.scrollIntoView({ behavior: 'smooth' })}
                className="md:hidden px-4 py-2 bg-gradient-to-r from-[#8B1E3F] to-[#A0293D] text-white text-sm font-semibold rounded-lg shadow-md">

                Join
              </button>
            </div>
          </div>
        </nav>

        <main className="flex flex-col items-center justify-center px-6 md:px-12 py-12 md:py-20">
          <div className={`max-w-4xl mx-auto text-center transition-all duration-1000 delay-300 transform ${
          isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`
          }>
            <div className="inline-flex items-center gap-2 bg-white/60 backdrop-blur-sm border-2 border-[#D4AF37] rounded-full px-6 py-2 mb-8 shadow-lg">
              <div className="w-2 h-2 bg-[#8B1E3F] rounded-full animate-pulse"></div>
              <span className="text-sm md:text-base font-semibold text-[#3E2723] tracking-wide" style={{ fontFamily: 'Dbsharpgroteskvariable Vf, Georgia, serif' }}>LAUNCHING SOON</span>
            </div>

            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6 leading-tight" style={{ fontFamily: 'Dbsharpgroteskvariable Vf, Georgia, serif' }}>
              <span className="bg-gradient-to-r from-[#8B1E3F] via-[#A0293D] to-[#8B1E3F] bg-clip-text text-transparent">Brew the</span>
              <br />
              <span className="bg-gradient-to-r from-[#D4AF37] via-[#F4D03F] to-[#D4AF37] bg-clip-text text-transparent">Royal Tradition</span>
            </h1>

            <p className="text-lg md:text-xl lg:text-2xl text-[#5D4E37] mb-4 leading-relaxed max-w-2xl mx-auto" style={{ fontFamily: 'Dbsharpgroteskvariable Vf, Georgia, serif' }}>
              Experience the authentic taste of premium instant chai tea, 
              crafted with centuries-old recipes from royal Indian households.
            </p>
            
            <p className="text-base md:text-lg text-[#736c64] mb-12 max-w-xl mx-auto">
              Every sip brings you closer to the rich heritage and majestic flavors 
              that have delighted generations of royalty.
            </p>

            <div id="email-signup" className={`transition-all duration-1000 delay-500 transform ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`
            }>
              <form onSubmit={handleSubmit} className="max-w-md mx-auto mb-8">
                <div className="flex flex-col sm:flex-row gap-3">
                  <div className="relative flex-1">
                    <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 text-[#8B1E3F] w-5 h-5" />
                    <Input
                      type="email"
                      placeholder="Enter your royal email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="pl-12 h-14 text-base bg-white/80 backdrop-blur-sm border-2 border-[#D4AF37]/30 focus:border-[#8B1E3F] rounded-xl shadow-lg transition-all duration-300 hover:shadow-xl"
                      style={{ fontFamily: 'Inter, Arial, sans-serif' }} />

                  </div>
                  <Button
                    type="submit"
                    className="h-14 px-8 bg-gradient-to-r from-[#8B1E3F] to-[#A0293D] hover:from-[#A0293D] hover:to-[#8B1E3F] text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 border-2 border-[#D4AF37]/50"
                    style={{ fontFamily: 'Inter, Arial, sans-serif' }}>

                    Join the Royalty
                  </Button>
                </div>
              </form>

              <p className="text-sm text-[#736c64] mb-12">
                Be the first to taste tradition. No spam, just premium chai updates.
              </p>
            </div>

            <div className={`flex items-center justify-center gap-6 transition-all duration-1000 delay-700 transform ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`
            }>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 rounded-full bg-white/60 backdrop-blur-sm border-2 border-[#D4AF37] flex items-center justify-center text-[#8B1E3F] hover:bg-[#8B1E3F] hover:text-white transform hover:scale-110 transition-all duration-300 shadow-lg hover:shadow-xl"
                aria-label="Instagram">

                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="https://x.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 rounded-full bg-white/60 backdrop-blur-sm border-2 border-[#D4AF37] flex items-center justify-center text-[#8B1E3F] hover:bg-[#8B1E3F] hover:text-white transform hover:scale-110 transition-all duration-300 shadow-lg hover:shadow-xl"
                aria-label="X">

                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 rounded-full bg-white/60 backdrop-blur-sm border-2 border-[#D4AF37] flex items-center justify-center text-[#8B1E3F] hover:bg-[#8B1E3F] hover:text-white transform hover:scale-110 transition-all duration-300 shadow-lg hover:shadow-xl"
                aria-label="LinkedIn">

                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div className={`mt-20 transition-all duration-1000 delay-1000 transform ${
          isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`
          }>
            <div className="flex flex-col items-center gap-2 animate-bounce">
              <span className="text-sm text-[#736c64]" style={{ fontFamily: 'Dbsharpgroteskvariable Vf, Arial, sans-serif' }}>Scroll to explore</span>
              <ChevronDown className="w-6 h-6 text-[#8B1E3F]" />
            </div>
          </div>
        </main>

        <section id="features" className="px-6 md:px-12 py-16 md:py-24">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-[#8B1E3F] mb-4" style={{ fontFamily: 'Playfair Display, Georgia, serif' }}>
                Why Choose Chai Culture?
              </h2>
              <p className="text-lg text-[#5D4E37] max-w-2xl mx-auto" style={{ fontFamily: 'Inter, Arial, sans-serif' }}>
                Experience the perfect blend of tradition and convenience
              </p>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              {[
              {
                title: 'Royal Heritage',
                description: 'Recipes passed down through generations of Indian royalty, now in your cup.'
              },
              {
                title: 'Premium Quality',
                description: 'Only the finest tea leaves and authentic spices blend for perfection.'
              },
              {
                title: 'Instant Luxury',
                description: 'Experience royal chai in minutes. No compromise on taste or tradition.'
              }].
              map((feature, index) =>
              <div
                key={index}
                className="bg-white/60 backdrop-blur-sm rounded-2xl p-8 border-2 border-[#D4AF37]/30 shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300">

                  <div className="w-12 h-12 bg-gradient-to-br from-[#8B1E3F] to-[#A0293D] rounded-xl flex items-center justify-center mb-4">
                    <Sparkles className="w-6 h-6 text-[#D4AF37]" />
                  </div>
                  <h3 className="text-xl md:text-2xl font-bold text-[#3E2723] mb-3" style={{ fontFamily: 'Playfair Display, Georgia, serif' }}>
                    {feature.title}
                  </h3>
                  <p className="text-[#5D4E37]" style={{ fontFamily: 'Inter, Arial, sans-serif' }}>
                    {feature.description}
                  </p>
                </div>
              )}
            </div>
          </div>
        </section>
        <footer className="bg-gradient-to-br from-[#3E2723] to-[#5D1428] text-white border-t-4 border-[#D4AF37]">
          <div className="max-w-7xl mx-auto px-6 md:px-12 py-12 md:py-16">
            <div className="grid md:grid-cols-4 gap-8 mb-8">
              <div className="md:col-span-2">
                <button
                  onClick={handleLogoClick}
                  className="flex items-center gap-3 mb-4 group cursor-pointer">

                  <div className="relative">
                    <div className="w-12 h-12 bg-gradient-to-br from-[#8B1E3F] to-[#5D1428] rounded-xl flex items-center justify-center shadow-lg border-2 border-[#D4AF37] group-hover:scale-110 transition-transform duration-300">
                      <span className="text-2xl font-bold text-[#D4AF37]" style={{ fontFamily: 'Playfair Display, Georgia, serif' }}>CC</span>
                    </div>
                    <div className="absolute -top-1 -right-1 w-4 h-4 bg-[#D4AF37] rounded-full flex items-center justify-center">
                      <Sparkles className="w-2 h-2 text-[#8B1E3F]" />
                    </div>
                  </div>
                  <div>
                    <h3 className="!font-bold !text-xl text-[#D4AF37]" style={{ fontFamily: 'Playfair Display, Georgia, serif' }}>Chai Culture</h3>
                    <p className="text-sm text-[#bbb5ae]">Brew the Royal Tradition</p>
                  </div>
                </button>
                <p className="text-[#bbb5ae] mb-4 max-w-md" style={{ fontFamily: 'Inter, Arial, sans-serif' }}>
                  Experience the authentic taste of premium instant chai tea, crafted with centuries-old recipes from royal Indian households.
                </p>
                <div className="flex gap-4">
                  <a
                    href="https://instagram.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-full bg-[#D4AF37]/20 backdrop-blur-sm border border-[#D4AF37] flex items-center justify-center text-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#3E2723] transform hover:scale-110 transition-all duration-300"
                    aria-label="Instagram">

                    <Instagram className="w-4 h-4" />
                  </a>
                  <a
                    href="https://x.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-full bg-[#D4AF37]/20 backdrop-blur-sm border border-[#D4AF37] flex items-center justify-center text-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#3E2723] transform hover:scale-110 transition-all duration-300"
                    aria-label="X">

                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                    </svg>
                  </a>
                  <a
                    href="https://www.linkedin.com/in/jaytrivedi1/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-full bg-[#D4AF37]/20 backdrop-blur-sm border border-[#D4AF37] flex items-center justify-center text-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#3E2723] transform hover:scale-110 transition-all duration-300"
                    aria-label="LinkedIn">

                    <Linkedin className="w-4 h-4" />
                  </a>
                </div>
              </div>


              <div>
                <h4 className="text-lg font-bold text-[#D4AF37] mb-4" style={{ fontFamily: 'Playfair Display, Georgia, serif' }}>Quick Links</h4>
                <ul className="space-y-2">
                  <li><a href="#home" className="text-[#bbb5ae] hover:text-[#D4AF37] transition-colors duration-300">Home</a></li>
                  <li><a href="#about" className="text-[#bbb5ae] hover:text-[#D4AF37] transition-colors duration-300">About Us</a></li>
                  <li><a href="#features" className="text-[#bbb5ae] hover:text-[#D4AF37] transition-colors duration-300">Features</a></li>
                  <li><a href="#email-signup" className="text-[#bbb5ae] hover:text-[#D4AF37] transition-colors duration-300">Join Waitlist</a></li>
                </ul>
              </div>


              <div>
                <h4 className="text-lg font-bold text-[#D4AF37] mb-4" style={{ fontFamily: 'Playfair Display, Georgia, serif' }}>Get in Touch</h4>
                <ul className="space-y-3">
                  <li className="flex items-start gap-2 text-[#bbb5ae]">
                    <MapPin className="w-5 h-5 text-[#D4AF37] flex-shrink-0 mt-0.5" />
                    <span className="text-sm">Royal Estates, Heritage Lane, NYC, US</span>
                  </li>
                  <li className="flex items-center gap-2 text-[#bbb5ae]">
                    <Phone className="w-5 h-5 text-[#D4AF37] flex-shrink-0" />
                    <span className="text-sm">+91 (123) 456-7890</span>
                  </li>
                  <li className="flex items-center gap-2 text-[#bbb5ae]">
                    <Mail className="w-5 h-5 text-[#D4AF37] flex-shrink-0" />
                    <span className="text-sm">hello@chaiculture.com</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="pt-8 border-t border-[#D4AF37]/20">
              <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                <p className="text-sm text-[#bbb5ae]" style={{ fontFamily: 'Inter, Arial, sans-serif' }}>
                  © 2025 Chai Culture. All rights reserved. Brewing Excellence Since Heritage.
                </p>
                <div className="flex items-center gap-4 text-sm">
                  <a href="#privacy" className="text-[#bbb5ae] hover:text-[#D4AF37] transition-colors duration-300">Privacy Policy</a>
                  <span className="text-[#D4AF37]">•</span>
                  <a href="#terms" className="text-[#bbb5ae] hover:text-[#D4AF37] transition-colors duration-300">Terms of Service</a>
                  <span className="text-[#D4AF37]">•</span>
                  <span className="text-[#bbb5ae] flex items-center gap-1">
                    Made with <Heart className="w-4 h-4 text-[#D4AF37] fill-[#D4AF37]" /> in NYC
                  </span>
                </div>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </div>);

};

export default ComingSoon;