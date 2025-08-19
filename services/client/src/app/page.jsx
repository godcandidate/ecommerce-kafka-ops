"use client";
import Pay from "@/components/Pay";
import DeliveryAnimation from "@/components/DeliveryAnimation";
import { Minus } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

const Page = () => {
  const [showDelivery, setShowDelivery] = useState(false);

  if (showDelivery) {
    return <DeliveryAnimation />;
  }
  const cart = [
    {
      id: 1,
      name: "Nike Air Max",
      price: 129.9,
      image: "/product1.png",
      description:
        "Premium athletic footwear with advanced cushioning technology for ultimate comfort and performance.",
    },
    {
      id: 2,
      name: "Adidas Superstar Cap",
      price: 29.9,
      image: "/product2.png",
      description:
        "Classic streetwear cap featuring the iconic three stripes design and adjustable fit.",
    },
    {
      id: 3,
      name: "Puma Yellow T-Shirt",
      price: 49.9,
      image: "/product3.png",
      description:
        "Vibrant athletic tee made from moisture-wicking fabric for active lifestyle enthusiasts.",
    },
  ];
  return (
    <div className="mb-16 px-4">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold bg-gradient-to-r from-white to-gray-100 bg-clip-text text-transparent mb-4">
          Your Shopping Cart
        </h1>
        <p className="text-gray-400 text-lg">Review your selected items before checkout</p>
      </div>
      <div className="flex flex-col lg:flex-row justify-between gap-8 mt-8">
        <div className="flex flex-col gap-6 w-full lg:w-2/3">
          {cart.map((item, index) => (
            <div 
              key={item.id} 
              className="glass rounded-2xl p-6 hover:bg-white/20 transition-all duration-500 group"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex flex-col sm:flex-row gap-6">
                <div className="relative overflow-hidden rounded-xl">
                  <Image
                    src={item.image}
                    alt={item.name}
                    width={200}
                    height={150}
                    className="rounded-xl group-hover:scale-105 transition-transform duration-500 shadow-lg"
                    quality={100}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
                <div className="flex flex-col justify-between flex-1 gap-4">
                  <div>
                    <h3 className="text-xl font-bold text-white mb-2 group-hover:text-blue-200 transition-colors">{item.name}</h3>
                    <p className="text-gray-300 text-sm leading-relaxed">{item.description}</p>
                  </div>
                  <div className="flex items-center justify-between">
                    <h2 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                      ${item.price.toFixed(2)}
                    </h2>
                    <button className="flex items-center gap-2 bg-gray-700/50 hover:bg-red-500/30 rounded-xl px-4 py-2 transition-all duration-300 group/btn">
                      <Minus className="w-4 h-4 text-gray-400 group-hover/btn:text-red-300" />
                      <span className="text-sm text-gray-400 group-hover/btn:text-red-300">Remove</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="w-full lg:w-1/3 lg:sticky lg:top-8 h-fit">
          <Pay cart={cart} onPaymentSuccess={() => setShowDelivery(true)} />
        </div>
      </div>
    </div>
  );
};

export default Page;
