'use client';
import { useState } from "react";
import { Plus, Minus } from "lucide-react";

export default function ProductCard() {
  const [count, setCount] = useState(1);
  const add = () => setCount(prev => prev + 1);
  const minus = () => count > 1 && setCount(prev => prev - 1);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-6">
      <div className="bg-white rounded-2xl shadow-xl w-80 overflow-hidden border">
        {/* Product Image */}
        <div className="relative w-full h-52 overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&q=80"
            alt="Sneakers"
            className="w-full h-full object-cover hover:scale-105 transition duration-300"
          />
          <span className="absolute top-2 left-2 bg-green-600 text-white text-xs px-2 py-1 rounded-md shadow">
            Terlaris
          </span>
        </div>

        {/* Product Content */}
        <div className="p-4">
          <h2 className="text-lg font-semibold leading-tight">Sepatu Sneakers Putih Premium mantap</h2>
          <p className="text-green-600 font-bold text-xl mt-1">Rp 299.000</p>
          <p className="text-sm text-gray-500 mt-1">⭐ 4.9 (2.4k ulasan)</p>

          {/* Counter */}
          <div className="mt-4 flex items-center justify-between bg-gray-50 px-12 py-3 rounded-xl shadow-inner ">
            <button
              onClick={minus}
              className="p-2 rounded-xl shadow cursor-pointer hover:bg-gray-200 active:scale-95 border"
            >
              <Minus size={18} />
            </button>

            <span className="text-xl font-bold w-10 text-center">{count}</span>

            <button
              onClick={add}
              className="p-2 rounded-xl shadow cursor-pointer hover:bg-gray-200 active:scale-95 border"
            >
              <Plus size={18} />
            </button>
          </div>

          {/* Add to Cart Button */}
          <button className="w-full mt-4 cursor-pointer bg-green-600 hover:bg-green-700 text-white py-2 rounded-xl font-semibold shadow active:scale-95 transition">
            Tambah ke Keranjang
          </button>
        </div>
      </div>
    </div>
  );
}