"use client";

import { useMutation } from "@tanstack/react-query";
import axios from "axios";
import { LaptopMinimalCheck, Loader2, ShoppingCart } from "lucide-react";
import Image from "next/image";

const Pay = ({ cart, onPaymentSuccess }) => {
  const total = cart.reduce((acc, item) => acc + item.price, 0).toFixed(2);

  const { isPending, isError, mutate, data } = useMutation({
    mutationFn: async (cart) => {
      const startTime = Date.now();
      const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";
      const response = await axios.post(`${apiUrl}/payment-service`, {
        cart,
      });
      const endTime = Date.now();
      const duration = (endTime - startTime) / 1000;
      return { ...response, duration };
    },
    onSuccess: () => {
      setTimeout(() => {
        onPaymentSuccess?.();
      }, 2000);
    },
  });

  return (
    <div className="glass rounded-2xl p-8 animate-fadeIn">
      <div className="flex flex-col gap-8">
        <div className="text-center">
          <div className="mb-6">
            <h1 className="text-gray-400 font-light tracking-wider text-sm mb-2">ORDER SUMMARY</h1>
            <div className="h-px bg-gradient-to-r from-transparent via-gray-600 to-transparent mb-4"></div>
            <h2 className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
              ${total}
            </h2>
          </div>
          <p className="text-gray-400 text-sm">
            Shipping & taxes calculated at checkout
          </p>
        </div>
        
        <div className="space-y-4">
          <div className="flex items-start gap-3 p-3 rounded-xl bg-white/5">
            <input
              type="checkbox"
              id="terms"
              className="w-4 h-4 mt-0.5 accent-blue-500"
              defaultChecked={true}
            />
            <label htmlFor="terms" className="text-gray-300 text-sm leading-relaxed">
              I agree to the{" "}
              <span className="text-blue-400 hover:text-blue-300 cursor-pointer transition-colors">
                Terms and Conditions
              </span>
            </label>
          </div>
          
          <div className="flex items-center justify-between p-4 rounded-xl bg-white/5 hover:bg-white/10 transition-all duration-300">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-white/10">
                <Image src="/visa.png" alt="card" width={24} height={16} />
              </div>
              <div>
                <span className="text-gray-200 text-sm font-medium">**** 3567</span>
                <p className="text-gray-400 text-xs">Expires 12/26</p>
              </div>
            </div>
            <button className="text-blue-400 hover:text-blue-300 text-xs transition-colors">
              Change
            </button>
          </div>
        </div>
        
        <button
          disabled={isPending}
          className="relative overflow-hidden bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 px-8 py-4 text-white rounded-2xl flex items-center justify-center gap-3 w-full cursor-pointer transition-all duration-300 disabled:cursor-not-allowed disabled:opacity-70 group shadow-lg hover:shadow-xl"
          onClick={() => mutate(cart)}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></div>
          <span className="relative font-semibold tracking-wide">
            {isPending ? 'PROCESSING...' : 'CHECKOUT'}
          </span>
          {isPending ? (
            <Loader2 className="relative w-5 h-5 animate-spin" />
          ) : (
            <ShoppingCart className="relative w-5 h-5 group-hover:scale-110 transition-transform" />
          )}
        </button>
        
        {data && (
          <div className="p-4 rounded-xl bg-emerald-500/20 border border-emerald-500/30 animate-fadeIn">
            <div className="flex items-center gap-3 text-emerald-300">
              <div className="p-1 rounded-full bg-emerald-500/30">
                <LaptopMinimalCheck className="w-4 h-4" />
              </div>
              <span className="text-sm">
                Payment successful in{" "}
                <span
                  className={`font-bold ${
                    data?.duration > 5 ? "text-orange-400" : "text-emerald-300"
                  }`}
                >
                  {data?.duration}s
                </span>
              </span>
            </div>
          </div>
        )}
        
        {isError && (
          <div className="p-4 rounded-xl bg-red-500/20 border border-red-500/30 animate-fadeIn">
            <span className="text-red-300 text-sm flex items-center gap-2">
              <div className="w-2 h-2 bg-red-400 rounded-full"></div>
              Something went wrong! Please try again.
            </span>
          </div>
        )}
      </div>
    </div>
  );
};

export default Pay;
