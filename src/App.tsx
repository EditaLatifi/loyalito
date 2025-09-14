import React, { useState, useEffect } from 'react';
import { 
  Bell, 
  Gift, 
  Star, 
  Smartphone, 
  QrCode, 
  TrendingUp, 
  Users, 
  Utensils,
  CheckCircle,
  ArrowRight,
  Zap,
  Heart,
  Play,
  BarChart3,
  Shield,
  Clock,
  Target,
  Sparkles,
  ChevronDown,
  Menu,
  X
} from 'lucide-react';

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const testimonials = [
    {
      name: "Sarah Chen",
      business: "Café Delight",
      text: "Our customer retention increased by 40% in just 3 months!",
      rating: 5
    },
    {
      name: "Marco Rodriguez",
      business: "Pizza Corner",
      text: "The QR code system is so simple, even our elderly customers love it.",
      rating: 5
    },
    {
      name: "Emily Johnson",
      business: "Fitness First",
      text: "Push notifications brought back 60% of our inactive members.",
      rating: 5
    }
  ];

  const stats = [
    { number: "10K+", label: "Active Businesses", icon: Users },
    { number: "2M+", label: "Happy Customers", icon: Heart },
    { number: "95%", label: "Retention Rate", icon: TrendingUp },
    { number: "24/7", label: "Support", icon: Clock }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50 overflow-x-hidden">
      {/* Floating Background Elements */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-20 left-10 w-32 h-32 bg-gradient-to-r from-green-400/20 to-blue-400/20 rounded-full blur-xl animate-pulse"></div>
        <div className="absolute top-40 right-20 w-24 h-24 bg-gradient-to-r from-red-400/20 to-yellow-400/20 rounded-full blur-xl animate-pulse delay-1000"></div>
        <div className="absolute bottom-40 left-1/4 w-40 h-40 bg-gradient-to-r from-purple-400/20 to-pink-400/20 rounded-full blur-xl animate-pulse delay-2000"></div>
      </div>

      {/* Header */}
      <header className={`fixed w-full z-50 transition-all duration-300 ${
        scrollY > 50 ? 'bg-white/95 backdrop-blur-md shadow-lg' : 'bg-transparent'
      }`}>
        <div className="container mx-auto px-4 py-4">
          <nav className="flex items-center justify-between">
            <div className="flex items-center space-x-2 group">
              <div className="w-10 h-10 bg-gradient-to-r from-green-500 to-blue-500 rounded-lg flex items-center justify-center transform group-hover:rotate-12 transition-transform duration-300">
                <Heart className="w-6 h-6 text-white animate-pulse" />
              </div>
              <span className="text-2xl font-bold bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">
                Loyalito
              </span>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-8">
              <a href="#features" className="text-gray-700 hover:text-green-600 transition-colors duration-300 font-medium">Features</a>
              <a href="#benefits" className="text-gray-700 hover:text-green-600 transition-colors duration-300 font-medium">Benefits</a>
              <a href="#testimonials" className="text-gray-700 hover:text-green-600 transition-colors duration-300 font-medium">Reviews</a>
              <a href="#pricing" className="text-gray-700 hover:text-green-600 transition-colors duration-300 font-medium">Pricing</a>
            </div>

            {/* Mobile Menu Button */}
            <button 
              className="md:hidden p-2"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>

            <button className="hidden md:block bg-gradient-to-r from-green-500 to-blue-500 text-white px-6 py-2 rounded-full font-semibold hover:shadow-lg transition-all duration-300 transform hover:scale-105 hover:-translate-y-1">
              Get Started
            </button>
          </nav>

          {/* Mobile Menu */}
          <div className={`md:hidden transition-all duration-300 overflow-hidden ${
            isMenuOpen ? 'max-h-64 opacity-100' : 'max-h-0 opacity-0'
          }`}>
            <div className="py-4 space-y-4">
              <a href="#features" className="block text-gray-700 hover:text-green-600 transition-colors duration-300 font-medium">Features</a>
              <a href="#benefits" className="block text-gray-700 hover:text-green-600 transition-colors duration-300 font-medium">Benefits</a>
              <a href="#testimonials" className="block text-gray-700 hover:text-green-600 transition-colors duration-300 font-medium">Reviews</a>
              <a href="#pricing" className="block text-gray-700 hover:text-green-600 transition-colors duration-300 font-medium">Pricing</a>
              <button className="w-full bg-gradient-to-r from-green-500 to-blue-500 text-white px-6 py-2 rounded-full font-semibold">
                Get Started
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 pt-32 pb-16 text-center relative">
        <div className="max-w-4xl mx-auto">
          {/* Animated Badge */}
          <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-green-100 to-blue-100 rounded-full px-6 py-2 mb-8 animate-bounce">
            <Sparkles className="w-4 h-4 text-green-600" />
            <span className="text-sm font-semibold text-gray-700">New: AI-Powered Insights Available!</span>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold text-gray-900 mb-6 leading-tight animate-fade-in-up">
            Transform Your Business with Our{' '}
            <span className="bg-gradient-to-r from-green-500 to-blue-500 bg-clip-text text-transparent animate-pulse">
              Smart Loyalty Platform
            </span>
          </h1>
          
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto animate-fade-in-up delay-300">
            Rewards Made Simple. Loyalty Made Smart. Turn occasional visitors into loyal fans with our certified platform.
          </p>
          
          {/* Animated Certifications */}
          <div className="flex items-center justify-center space-x-8 mb-12">
            <div className="flex items-center space-x-2 bg-white rounded-full px-6 py-3 shadow-lg transform hover:scale-110 transition-all duration-300 animate-slide-in-left">
              <CheckCircle className="w-5 h-5 text-green-500 animate-spin-slow" />
              <span className="font-semibold text-gray-700">Apple Certified</span>
            </div>
            <div className="flex items-center space-x-2 bg-white rounded-full px-6 py-3 shadow-lg transform hover:scale-110 transition-all duration-300 animate-slide-in-right">
              <CheckCircle className="w-5 h-5 text-blue-500 animate-spin-slow" />
              <span className="font-semibold text-gray-700">Google Certified</span>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <button className="group bg-gradient-to-r from-red-500 to-yellow-500 text-white px-8 py-4 rounded-full text-lg font-semibold hover:shadow-xl transition-all duration-300 transform hover:scale-105 hover:-translate-y-2 inline-flex items-center space-x-2">
              <span>Start Your Free Trial</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
            </button>
            <button className="group border-2 border-gray-300 text-gray-700 px-8 py-4 rounded-full text-lg font-semibold hover:border-green-500 hover:text-green-600 transition-all duration-300 transform hover:scale-105 inline-flex items-center space-x-2">
              <Play className="w-5 h-5" />
              <span>Watch Demo</span>
            </button>
          </div>

          {/* Scroll Indicator */}
          <div className="animate-bounce">
            <ChevronDown className="w-8 h-8 text-gray-400 mx-auto" />
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center group">
              <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-blue-500 rounded-full flex items-center justify-center mx-auto mb-4 transform group-hover:scale-110 group-hover:rotate-12 transition-all duration-300">
                <stat.icon className="w-8 h-8 text-white" />
              </div>
              <div className="text-3xl font-bold text-gray-900 mb-2 animate-count-up">{stat.number}</div>
              <div className="text-gray-600 font-medium">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="container mx-auto px-4 py-16">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4 animate-fade-in-up">What We Offer</h2>
          <p className="text-xl text-gray-600 animate-fade-in-up delay-200">Everything you need to build customer loyalty</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            { icon: Bell, title: "Instant Notifications", desc: "Reach your customers directly with targeted push notifications", gradient: "from-blue-500 to-purple-500", delay: "delay-100" },
            { icon: Smartphone, title: "Digital Stamps", desc: "Simple and engaging reward collection system", gradient: "from-green-500 to-blue-500", delay: "delay-200" },
            { icon: Gift, title: "One-Time Rewards", desc: "Surprise and delight customers with special offers", gradient: "from-red-500 to-yellow-500", delay: "delay-300" },
            { icon: Star, title: "Points System", desc: "Build long-term loyalty with flexible point rewards", gradient: "from-yellow-500 to-green-500", delay: "delay-400" }
          ].map((feature, index) => (
            <div key={index} className={`bg-white rounded-xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 text-center transform hover:scale-105 hover:-translate-y-4 animate-fade-in-up ${feature.delay} group`}>
              <div className={`w-16 h-16 bg-gradient-to-r ${feature.gradient} rounded-full flex items-center justify-center mx-auto mb-6 group-hover:animate-pulse`}>
                <feature.icon className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
              <p className="text-gray-600">{feature.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Benefits Section */}
      <section id="benefits" className="bg-gray-50 py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Why It Matters</h2>
            <p className="text-xl text-gray-600">The impact on your business</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: Zap, title: "Great for Marketing", desc: "Engage customers and keep them coming back", gradient: "from-red-500 to-pink-500" },
              { icon: Utensils, title: "Perfect for Restaurants", desc: "Drive repeat visits with loyalty perks", gradient: "from-orange-500 to-red-500" },
              { icon: QrCode, title: "QR Code Ready", desc: "Easy to use for both businesses and customers", gradient: "from-blue-500 to-cyan-500" },
              { icon: TrendingUp, title: "Boost Sales", desc: "Turn occasional visitors into loyal fans", gradient: "from-green-500 to-blue-500" }
            ].map((benefit, index) => (
              <div key={index} className="text-center group">
                <div className={`w-16 h-16 bg-gradient-to-r ${benefit.gradient} rounded-full flex items-center justify-center mx-auto mb-6 transform group-hover:scale-110 group-hover:rotate-12 transition-all duration-300`}>
                  <benefit.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{benefit.title}</h3>
                <p className="text-gray-600">{benefit.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Use Case Example */}
      <section className="container mx-auto px-4 py-16">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">See It In Action</h2>
            <p className="text-xl text-gray-600">Restaurant Use Case Example</p>
          </div>

          <div className="bg-gradient-to-r from-orange-500 to-red-500 rounded-2xl p-8 text-white relative overflow-hidden">
            {/* Animated Background Pattern */}
            <div className="absolute inset-0 opacity-10">
              <div className="absolute top-4 left-4 w-8 h-8 border-2 border-white rounded-full animate-ping"></div>
              <div className="absolute top-8 right-8 w-6 h-6 border-2 border-white rounded-full animate-ping delay-1000"></div>
              <div className="absolute bottom-8 left-8 w-4 h-4 border-2 border-white rounded-full animate-ping delay-2000"></div>
            </div>

            <div className="relative z-10">
              <div className="grid md:grid-cols-5 gap-6 items-center mb-8">
                <div className="text-center transform hover:scale-110 transition-transform duration-300">
                  <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse">
                    <QrCode className="w-8 h-8 text-white" />
                  </div>
                  <p className="font-semibold">Customer scans QR code on table</p>
                </div>
                
                <ArrowRight className="w-8 h-8 mx-auto text-white/70 animate-bounce" />
                
                <div className="text-center transform hover:scale-110 transition-transform duration-300">
                  <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse delay-500">
                    <Smartphone className="w-8 h-8 text-white" />
                  </div>
                  <p className="font-semibold">Instantly gets 1 stamp</p>
                </div>
                
                <ArrowRight className="w-8 h-8 mx-auto text-white/70 animate-bounce delay-500" />
                
                <div className="text-center transform hover:scale-110 transition-transform duration-300">
                  <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse delay-1000">
                    <Gift className="w-8 h-8 text-white" />
                  </div>
                  <p className="font-semibold">After 5 visits, unlocks free meal</p>
                </div>
              </div>
              
              <div className="text-center">
                <p className="text-lg font-semibold mb-2 animate-fade-in">You send them a push notification for your new dish.</p>
                <p className="text-lg animate-fade-in delay-500">They come back again – <span className="font-bold text-yellow-300">loyalty works like magic.</span></p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="bg-gray-50 py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">What Our Customers Say</h2>
            <p className="text-xl text-gray-600">Real results from real businesses</p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="bg-white rounded-2xl p-8 shadow-xl text-center relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-green-500/5 to-blue-500/5"></div>
              <div className="relative z-10">
                <div className="flex justify-center mb-4">
                  {[...Array(testimonials[currentTestimonial].rating)].map((_, i) => (
                    <Star key={i} className="w-6 h-6 text-yellow-400 fill-current animate-pulse" style={{ animationDelay: `${i * 200}ms` }} />
                  ))}
                </div>
                <p className="text-xl text-gray-700 mb-6 italic animate-fade-in">
                  "{testimonials[currentTestimonial].text}"
                </p>
                <div className="animate-fade-in delay-300">
                  <p className="font-bold text-gray-900">{testimonials[currentTestimonial].name}</p>
                  <p className="text-gray-600">{testimonials[currentTestimonial].business}</p>
                </div>
              </div>
            </div>

            {/* Testimonial Indicators */}
            <div className="flex justify-center mt-6 space-x-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    index === currentTestimonial ? 'bg-green-500 scale-125' : 'bg-gray-300'
                  }`}
                  onClick={() => setCurrentTestimonial(index)}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="container mx-auto px-4 py-16">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Simple, Transparent Pricing</h2>
          <p className="text-xl text-gray-600">Choose the plan that fits your business</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {[
            {
              name: "Starter",
              price: "$29",
              period: "/month",
              features: ["Up to 500 customers", "Basic notifications", "QR code stamps", "Email support"],
              gradient: "from-gray-500 to-gray-600",
              popular: false
            },
            {
              name: "Professional",
              price: "$79",
              period: "/month",
              features: ["Up to 2,500 customers", "Advanced notifications", "Points & stamps", "Priority support", "Analytics dashboard"],
              gradient: "from-green-500 to-blue-500",
              popular: true
            },
            {
              name: "Enterprise",
              price: "$199",
              period: "/month",
              features: ["Unlimited customers", "Custom integrations", "White-label solution", "24/7 phone support", "Advanced analytics"],
              gradient: "from-purple-500 to-pink-500",
              popular: false
            }
          ].map((plan, index) => (
            <div key={index} className={`bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-105 relative ${plan.popular ? 'ring-4 ring-green-500 ring-opacity-50' : ''}`}>
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="bg-gradient-to-r from-green-500 to-blue-500 text-white px-6 py-2 rounded-full text-sm font-bold animate-pulse">
                    Most Popular
                  </span>
                </div>
              )}
              
              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-4">{plan.name}</h3>
                <div className="flex items-baseline justify-center">
                  <span className="text-5xl font-bold text-gray-900">{plan.price}</span>
                  <span className="text-gray-600 ml-2">{plan.period}</span>
                </div>
              </div>

              <ul className="space-y-4 mb-8">
                {plan.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-center">
                    <CheckCircle className="w-5 h-5 text-green-500 mr-3 flex-shrink-0" />
                    <span className="text-gray-700">{feature}</span>
                  </li>
                ))}
              </ul>

              <button className={`w-full py-3 px-6 rounded-full font-semibold transition-all duration-300 transform hover:scale-105 ${
                plan.popular 
                  ? 'bg-gradient-to-r from-green-500 to-blue-500 text-white hover:shadow-lg' 
                  : 'border-2 border-gray-300 text-gray-700 hover:border-green-500 hover:text-green-600'
              }`}>
                Get Started
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-green-500 to-blue-500 py-16 relative overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute inset-0">
          <div className="absolute top-10 left-10 w-20 h-20 border-2 border-white/20 rounded-full animate-spin-slow"></div>
          <div className="absolute bottom-10 right-10 w-16 h-16 border-2 border-white/20 rounded-full animate-spin-slow delay-1000"></div>
          <div className="absolute top-1/2 left-1/4 w-12 h-12 border-2 border-white/20 rounded-full animate-ping delay-2000"></div>
        </div>

        <div className="container mx-auto px-4 text-center relative z-10">
          <div className="max-w-3xl mx-auto text-white">
            <h2 className="text-4xl font-bold mb-6 animate-fade-in-up">Ready to Transform Your Business?</h2>
            <p className="text-xl mb-8 opacity-90 animate-fade-in-up delay-300">
              Join thousands of businesses already using Loyalito to build customer loyalty
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up delay-500">
              <button className="group bg-white text-gray-900 px-8 py-4 rounded-full text-lg font-semibold hover:shadow-xl transition-all duration-300 transform hover:scale-105 hover:-translate-y-1 inline-flex items-center justify-center space-x-2">
                <span>Start Free Trial</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
              </button>
              <button className="group border-2 border-white text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-white hover:text-gray-900 transition-all duration-300 transform hover:scale-105 hover:-translate-y-1">
                Schedule Demo
              </button>
            </div>
            
            <p className="mt-6 text-sm opacity-75 animate-fade-in-up delay-700">
              Certified. Connected. Customer-Ready. • From Stamps to Points – We've Got You Covered.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-8 h-8 bg-gradient-to-r from-green-500 to-blue-500 rounded-lg flex items-center justify-center">
                  <Heart className="w-5 h-5 text-white animate-pulse" />
                </div>
                <span className="text-xl font-bold">Loyalito</span>
              </div>
              <p className="text-gray-400 mb-4">Building loyalty, one customer at a time.</p>
            </div>
            
            <div>
              <h4 className="font-bold mb-4">Product</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors duration-300">Features</a></li>
                <li><a href="#" className="hover:text-white transition-colors duration-300">Pricing</a></li>
                <li><a href="#" className="hover:text-white transition-colors duration-300">Integrations</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-bold mb-4">Company</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors duration-300">About</a></li>
                <li><a href="#" className="hover:text-white transition-colors duration-300">Blog</a></li>
                <li><a href="#" className="hover:text-white transition-colors duration-300">Careers</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-bold mb-4">Support</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors duration-300">Help Center</a></li>
                <li><a href="#" className="hover:text-white transition-colors duration-300">Contact</a></li>
                <li><a href="#" className="hover:text-white transition-colors duration-300">Status</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-800 pt-8 text-center">
            <p className="text-gray-400">© 2025 Loyalito. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;