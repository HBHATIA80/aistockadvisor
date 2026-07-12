"use client";

import { Search } from "lucide-react";

export default function Hero() {
  return (
    <section className="bg-gradient-to-b from-slate-900 to-slate-800 text-white">
      <div className="mx-auto max-w-7xl px-6 py-24 text-center">

        <h1 className="text-5xl font-bold">
          AI Stock Advisor India
        </h1>

        <p className="mt-6 text-xl text-slate-300">
          Smarter Buy • Sell • Hold Decisions using Artificial Intelligence
        </p>

        <div className="mx-auto mt-12 flex max-w-2xl rounded-xl bg-white p-2 shadow-xl">

          <input
            className="flex-1 rounded-lg px-4 py-4 text-black outline-none"
            placeholder="Search NSE/BSE Stock (Example: RELIANCE)"
          />

          <button className="flex items-center gap-2 rounded-lg bg-blue-600 px-8 text-white hover:bg-blue-700">
            <Search size={20} />
            Analyze
          </button>

        </div>

      </div>
    </section>
  );
}