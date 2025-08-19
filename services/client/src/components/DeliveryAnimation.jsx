"use client";
import { useState, useEffect } from "react";

const DeliveryAnimation = () => {
  const [stage, setStage] = useState('preparing'); // preparing -> ready -> driving
  const [showContinue, setShowContinue] = useState(false);

  useEffect(() => {
    const timer1 = setTimeout(() => setStage('ready'), 3000);
    const timer2 = setTimeout(() => setStage('driving'), 4000);
    const timer3 = setTimeout(() => setShowContinue(true), 8000);
    
    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
    };
  }, []);

  const getStatusText = () => {
    switch(stage) {
      case 'preparing': return 'Preparing your order...';
      case 'ready': return 'Order ready! Driver starting...';
      case 'driving': return 'On the way to you!';
      default: return 'Preparing your order...';
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="text-center">
        <div className="mb-8">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-emerald-400 to-blue-400 bg-clip-text text-transparent mb-4">
            Order Confirmed! 🎉
          </h1>
          <p className="text-gray-300 text-lg">Your order is on its way</p>
        </div>

        {/* Delivery Animation */}
        <div className="relative w-96 h-48 mx-auto mb-8 overflow-hidden">
          {/* Road */}
          <div className="absolute bottom-0 w-full h-3 bg-gray-600 rounded-full"></div>
          <div className="absolute bottom-0 w-full h-1 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-pulse"></div>
          
          {/* Restaurant/Kitchen */}
          <div className="absolute bottom-3 left-4">
            <div className="w-16 h-20 bg-orange-600 rounded-t-lg border-2 border-orange-500">
              <div className="text-xs text-white text-center mt-2">🍕</div>
              <div className="text-xs text-white text-center">Kitchen</div>
              {stage === 'preparing' && (
                <div className="absolute -top-2 left-1/2 transform -translate-x-1/2">
                  <div className="w-2 h-2 bg-yellow-400 rounded-full animate-ping"></div>
                </div>
              )}
            </div>
          </div>

          {/* Delivery Person & Bike */}
          <div className={`absolute bottom-3 transition-all duration-1000 ${
            stage === 'preparing' ? 'left-24' : 
            stage === 'ready' ? 'left-28' :
            'left-80'
          }`}>
            <div className="relative">
              {/* Bike */}
              <div className="flex items-end">
                {/* Back Wheel */}
                <div className={`w-7 h-7 bg-gray-700 rounded-full border-2 border-gray-500 ${
                  stage === 'driving' ? 'animate-spin' : ''
                }`}></div>
                {/* Bike Frame */}
                <div className="w-10 h-5 bg-red-500 mx-1 rounded transform rotate-12"></div>
                {/* Front Wheel */}
                <div className={`w-7 h-7 bg-gray-700 rounded-full border-2 border-gray-500 ${
                  stage === 'driving' ? 'animate-spin' : ''
                }`}></div>
              </div>
              
              {/* Delivery Person */}
              <div className="absolute -top-8 left-3">
                {/* Helmet */}
                <div className="w-5 h-5 bg-blue-600 rounded-full mb-1 border border-blue-400"></div>
                {/* Head */}
                <div className="w-4 h-4 bg-yellow-400 rounded-full -mt-4 ml-0.5"></div>
                {/* Body */}
                <div className={`w-4 h-8 bg-green-600 rounded transition-all duration-500 ${
                  stage === 'driving' ? 'transform -rotate-12' : ''
                }`}></div>
                {/* Arms */}
                <div className={`absolute top-4 -left-1 w-2 h-4 bg-yellow-400 rounded transform ${
                  stage === 'driving' ? 'rotate-45' : 'rotate-12'
                } transition-all duration-500`}></div>
                <div className={`absolute top-4 -right-1 w-2 h-4 bg-yellow-400 rounded transform ${
                  stage === 'driving' ? '-rotate-45' : '-rotate-12'
                } transition-all duration-500`}></div>
              </div>
              
              {/* Delivery Box */}
              <div className="absolute -top-6 -right-3 w-5 h-4 bg-orange-500 rounded border border-orange-600">
                <div className="text-xs text-center text-white">📦</div>
              </div>

              {/* Motion Lines (when driving) */}
              {stage === 'driving' && (
                <div className="absolute -left-8 top-0">
                  <div className="w-4 h-0.5 bg-white/50 animate-pulse"></div>
                  <div className="w-3 h-0.5 bg-white/30 mt-1 animate-pulse" style={{animationDelay: '0.2s'}}></div>
                  <div className="w-2 h-0.5 bg-white/20 mt-1 animate-pulse" style={{animationDelay: '0.4s'}}></div>
                </div>
              )}
            </div>
          </div>

          {/* Your House */}
          <div className="absolute bottom-3 right-4">
            <div className="w-16 h-20 bg-blue-600 rounded-t-lg border-2 border-blue-500">
              <div className="text-xs text-white text-center mt-2">🏠</div>
              <div className="text-xs text-white text-center">Your Home</div>
              {stage === 'driving' && (
                <div className="absolute -top-2 left-1/2 transform -translate-x-1/2">
                  <div className="w-2 h-2 bg-green-400 rounded-full animate-ping"></div>
                </div>
              )}
            </div>
          </div>

          {/* Background Elements */}
          <div className="absolute bottom-12 left-0 w-full flex justify-between opacity-20">
            <div className="w-6 h-8 bg-gray-600 rounded-t"></div>
            <div className="w-4 h-12 bg-gray-700 rounded-t"></div>
            <div className="w-8 h-6 bg-gray-600 rounded-t"></div>
            <div className="w-5 h-10 bg-gray-700 rounded-t"></div>
          </div>
        </div>

        {/* Status */}
        <div className="glass rounded-2xl p-6 max-w-md mx-auto">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className={`w-3 h-3 rounded-full animate-pulse ${
              stage === 'preparing' ? 'bg-orange-500' :
              stage === 'ready' ? 'bg-yellow-500' :
              'bg-emerald-500'
            }`}></div>
            <span className={`font-medium ${
              stage === 'preparing' ? 'text-orange-300' :
              stage === 'ready' ? 'text-yellow-300' :
              'text-emerald-300'
            }`}>{getStatusText()}</span>
          </div>
          <p className="text-gray-400 text-sm">
            Estimated delivery: 25-30 minutes
          </p>
        </div>

        {/* Continue Shopping Button */}
        {showContinue && (
          <button 
            onClick={() => window.location.reload()}
            className="mt-8 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 px-8 py-3 text-white rounded-2xl transition-all duration-300 hover:scale-105 animate-fadeIn"
          >
            Continue Shopping
          </button>
        )}
      </div>
    </div>
  );
};

export default DeliveryAnimation;