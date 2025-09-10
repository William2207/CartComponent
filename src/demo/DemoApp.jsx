import React, { useState } from "react";
import { CartProvider } from "../lib/components/cart";
import { CartIcon, CartModal, CartSummary } from "../lib/components/cart";
import ProductCard from "./ProductCard";
import { sampleProducts } from "./sampleData";

const DemoApp = () => {
  const [isCartOpen, setIsCartOpen] = useState(false);

  return (
    <CartProvider>
      <div className="min-h-screen bg-gray-50">
        <header className="bg-white shadow-sm border-b">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
              <h1 className="text-xl font-bold text-gray-900">
                Shopping Cart Library Demo
              </h1>
              <CartIcon onClick={() => setIsCartOpen(true)} />
            </div>
          </div>
        </header>

        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              Sản phẩm nổi bật
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {sampleProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>

          <div className="fixed bottom-4 right-4 w-80 hidden lg:block">
            <CartSummary />
          </div>
        </main>

        <CartModal isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
      </div>
    </CartProvider>
  );
};

export default DemoApp;
