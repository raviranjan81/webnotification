import React, { useState } from "react";
import { Bell, ShoppingCart, Zap, Shield, BarChart3, ArrowRight, Check } from "lucide-react";

const Home = () => {
  const [email, setEmail] = useState("");
  const [notificationEnabled, setNotificationEnabled] = useState(false);

  const enableNotifications = async () => {
    if ("Notification" in window) {
      const permission = await Notification.requestPermission();
      if (permission === "granted") {
        setNotificationEnabled(true);
        new Notification("🎉 Notifications Enabled!", {
          body: "You'll now receive real-time order alerts",
          icon: "/notification-icon.png"
        });
      }
    }
  };

  const handleGetStarted = () => {
    if (email) {
      alert(`Welcome aboard! We'll send setup instructions to ${email}`);
      setEmail("");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-950 via-purple-900 to-pink-900">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-20 left-10 w-72 h-72 bg-purple-500 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-pink-500 rounded-full blur-3xl animate-pulse" style={{animationDelay: '1s'}}></div>
          <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-blue-500 rounded-full blur-3xl animate-pulse" style={{animationDelay: '2s'}}></div>
        </div>

        {/* Navigation */}
        <nav className="relative z-10 container mx-auto px-6 py-6 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="bg-gradient-to-r from-purple-500 to-pink-500 p-2 rounded-xl">
              <Bell className="w-6 h-6 text-white" />
            </div>
            <span className="text-2xl font-bold text-white">OrderPulse</span>
          </div>
          <button 
            onClick={enableNotifications}
            className="px-6 py-2 bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white rounded-lg font-medium transition-all border border-white/20"
          >
            {notificationEnabled ? "✓ Notifications On" : "Enable Notifications"}
          </button>
        </nav>

        {/* Hero Content */}
        <div className="relative z-10 container mx-auto px-6 py-20 text-center">
          <div className="inline-block px-4 py-2 bg-purple-500/30 backdrop-blur-sm rounded-full text-purple-200 text-sm font-medium mb-6 border border-purple-400/30">
            🚀 Real-Time Order Tracking
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
            Never Miss an Order
            <br />
            <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              Ever Again
            </span>
          </h1>
          
          <p className="text-xl text-white/80 mb-12 max-w-2xl mx-auto">
            Get instant push notifications for every order. Stay connected, respond faster, and grow your business with real-time alerts.
          </p>

          {/* Email Signup */}
          <div className="max-w-md mx-auto mb-8">
            <div className="flex gap-2">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="flex-1 px-6 py-4 bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
              <button
                onClick={handleGetStarted}
                className="px-8 py-4 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white rounded-xl font-semibold transition-all flex items-center gap-2 shadow-lg shadow-purple-500/50"
              >
                Start Free
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div className="flex items-center justify-center gap-8 text-white/60 text-sm">
            <span className="flex items-center gap-2">
              <Check className="w-4 h-4 text-green-400" /> No credit card required
            </span>
            <span className="flex items-center gap-2">
              <Check className="w-4 h-4 text-green-400" /> Free forever
            </span>
          </div>

          {/* Demo Notification Card */}
          <div className="mt-16 max-w-lg mx-auto">
            <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-6 border border-white/20 shadow-2xl transform hover:scale-105 transition-transform">
              <div className="flex items-start gap-4">
                <div className="bg-gradient-to-r from-purple-500 to-pink-500 p-3 rounded-xl">
                  <ShoppingCart className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1 text-left">
                  <h3 className="text-white font-semibold text-lg mb-1">New Order Received!</h3>
                  <p className="text-white/70 text-sm mb-2">Order #12345 from Ravi Kumar</p>
                  <div className="flex items-center gap-4 text-white/60 text-xs">
                    <span>₹52,499</span>
                    <span>•</span>
                    <span>Just now</span>
                  </div>
                </div>
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="relative z-10 container mx-auto px-6 py-20">
        <h2 className="text-4xl font-bold text-white text-center mb-16">
          Why Choose OrderPulse?
        </h2>
        
        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              icon: Zap,
              title: "Instant Alerts",
              description: "Get notified within milliseconds of a new order. Never keep customers waiting.",
              color: "from-yellow-500 to-orange-500"
            },
            {
              icon: Shield,
              title: "100% Reliable",
              description: "Built on WebSocket technology for guaranteed delivery. Zero missed notifications.",
              color: "from-green-500 to-emerald-500"
            },
            {
              icon: BarChart3,
              title: "Analytics Dashboard",
              description: "Track order patterns, peak times, and revenue in beautiful real-time charts.",
              color: "from-blue-500 to-cyan-500"
            }
          ].map((feature, i) => (
            <div key={i} className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10 hover:border-white/30 transition-all group">
              <div className={`bg-gradient-to-r ${feature.color} p-4 rounded-xl w-fit mb-6 group-hover:scale-110 transition-transform`}>
                <feature.icon className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-3">{feature.title}</h3>
              <p className="text-white/70">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Stats Section */}
      <div className="relative z-10 container mx-auto px-6 py-20">
        <div className="bg-gradient-to-r from-purple-600/30 to-pink-600/30 backdrop-blur-xl rounded-3xl p-12 border border-white/20">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            {[
              { value: "10k+", label: "Active Users" },
              { value: "1M+", label: "Orders Tracked" },
              { value: "99.9%", label: "Uptime" },
              { value: "<100ms", label: "Avg Response" }
            ].map((stat, i) => (
              <div key={i}>
                <div className="text-5xl font-bold text-white mb-2">{stat.value}</div>
                <div className="text-white/60">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="relative z-10 container mx-auto px-6 py-20 text-center">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Ready to Transform Your Order Management?
          </h2>
          <p className="text-xl text-white/70 mb-10">
            Join thousands of businesses already using OrderPulse
          </p>
          <button
            onClick={enableNotifications}
            className="px-12 py-5 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white text-lg rounded-xl font-semibold transition-all shadow-2xl shadow-purple-500/50 inline-flex items-center gap-3"
          >
            <Bell className="w-6 h-6" />
            Get Started - It's Free
            <ArrowRight className="w-6 h-6" />
          </button>
        </div>
      </div>

      {/* Footer */}
      <footer className="relative z-10 border-t border-white/10 bg-black/20 backdrop-blur-sm">
        <div className="container mx-auto px-6 py-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-2">
              <Bell className="w-5 h-5 text-purple-400" />
              <span className="text-white font-semibold">OrderPulse</span>
            </div>
            <div className="text-white/60 text-sm">
              © 2025 OrderPulse. All rights reserved.
            </div>
            <div className="flex gap-6 text-white/60 text-sm">
              <a href="#" className="hover:text-white transition-colors">Privacy</a>
              <a href="#" className="hover:text-white transition-colors">Terms</a>
              <a href="#" className="hover:text-white transition-colors">Contact</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;