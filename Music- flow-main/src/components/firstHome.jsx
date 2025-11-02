import React from "react";
import { useNavigate } from "react-router-dom";

const FirstHome = () => {
  const navigate = useNavigate();
  
  const features = [
    { icon: "🎵", title: "Curated Playlists", description: "Discover music tailored to your taste" },
    { icon: "🔥", title: "Trending Charts", description: "Stay updated with what's hot" },
    { icon: "🎧", title: "High Quality Audio", description: "Experience crystal clear sound" },
    { icon: "📱", title: "Multi-Platform", description: "Listen anywhere, anytime" }
  ];

  return (
    <div className="relative min-h-screen w-full bg-black overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-900 via-black to-pink-900"></div>

      <div className="relative z-10 flex flex-col items-center justify-between min-h-screen px-4 sm:px-6 py-4 text-white">
        {/* Compact Header */}
        <div className="w-full flex justify-between items-center mb-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-xs">M</span>
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              Music flow
            </span>
          </div>
          <button
            onClick={() => navigate("/login")}
            className="bg-transparent border border-white/20 hover:bg-white/10 text-white text-sm py-1.5 px-4 rounded-full transition"
          >
            Sign In
          </button>
        </div>

        {/* Main Content - Centered without Image */}
        <div className="flex-1 flex flex-col items-center justify-center w-full max-w-2xl mx-auto text-center">
          <div className="max-w-md">
            <h1 className="text-3xl sm:text-4xl font-bold leading-tight mb-4">
              Your music.
              <br />
              Your <span className="text-purple-400">sanctuary</span>.
            </h1>
            
            <p className="text-gray-300 mb-6 leading-relaxed">
              Millions of songs and podcasts. No credit card needed.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <button
                onClick={() => navigate("/register")}
                className="bg-purple-600 hover:bg-purple-700 text-white font-medium py-3 px-6 rounded-full transition shadow-lg"
              >
                Get Started Free
              </button>
              <button
                onClick={() => navigate("/login")}
                className="bg-transparent border border-white/30 hover:bg-white/10 text-white font-medium py-3 px-6 rounded-full transition"
              >
                Existing User
              </button>
            </div>

            <p className="text-xs text-gray-400 mt-3">
              Free for 30 days, then $9.99/month.
            </p>
          </div>
        </div>

        {/* Compact Features Section */}
        <div className="w-full max-w-4xl mx-auto mt-8 mb-6">
          <h2 className="text-lg font-bold text-center mb-4">Why Choose MelodyMix?</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {features.map((feature, index) => (
              <div key={index} className="bg-white/5 backdrop-blur-sm rounded-lg p-3 text-center hover:bg-white/10 transition">
                <div className="text-xl mb-1">{feature.icon}</div>
                <h3 className="font-medium text-sm mb-1">{feature.title}</h3>
                <p className="text-gray-400 text-xs">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Compact Footer */}
        <div className="w-full text-center border-t border-white/10 pt-3">
          <p className="text-gray-400 text-xs">
            © 2024 MelodyMix. All rights reserved.
          </p>
        </div>
      </div>
    </div>
  );
};

export default FirstHome;