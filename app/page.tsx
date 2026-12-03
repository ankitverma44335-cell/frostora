
"use client";

import { useState } from "react";

const products = [
  {
    id: 1,
    name: "Classic Winter Hoodie",
    price: 999,
    tag: "BESTSELLER",
    image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=800",
  },
  {
    id: 2,
    name: "Premium Puffer Jacket",
    price: 1899,
    tag: "NEW ARRIVAL",
    image: "https://images.unsplash.com/photo-1544923246-77307dd654cb?w=800",
  },
  {
    id: 3,
    name: "Oversized Sweatshirt",
    price: 1199,
    tag: "TRENDING",
    image: "https://images.unsplash.com/photo-1578681994506-b8f463449011?w=800",
  },
  {
    id: 4,
    name: "Essential Black Hoodie",
    price: 899,
    tag: "POPULAR",
    image: "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=800",
  },
];

export default function Home() {
  const [cart, setCart] = useState<number[]>([]);

  return (
    <main className="min-h-screen bg-[#080808] text-white">

      <nav className="sticky top-0 z-50 flex items-center justify-between border-b border-white/10 bg-black/90 px-6 py-6 backdrop-blur-xl md:px-16">
        <h1 className="text-2xl font-black tracking-[6px]">
          FROSTORA<span className="text-[#c9a66b]">.</span>
        </h1>

        <div className="hidden gap-10 text-xs tracking-[3px] text-gray-300 md:flex">
          <a href="#home" className="hover:text-[#c9a66b]">HOME</a>
          <a href="#collection" className="hover:text-[#c9a66b]">COLLECTION</a>
          <a href="#about" className="hover:text-[#c9a66b]">OUR STORY</a>
        </div>

        <button
          onClick={() => alert(`Your cart has ${cart.length} items.`)}
          className="border border-[#c9a66b] px-5 py-2 text-xs tracking-widest transition hover:bg-[#c9a66b] hover:text-black"
        >
          CART ({cart.length})
        </button>
      </nav>

      <section
        id="home"
        className="relative flex min-h-[680px] items-center overflow-hidden px-7 py-24 md:px-20"
      >
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-transparent" />

        <div className="relative z-10 max-w-2xl">
          <p className="mb-7 text-xs tracking-[7px] text-[#c9a66b]">
            THE WINTER EDITION — 2026
          </p>

          <h2 className="text-6xl font-black leading-[0.95] md:text-8xl">
            BEYOND
            <br />
            <span className="text-[#c9a66b]">ORDINARY.</span>
          </h2>

          <p className="mt-8 max-w-md text-sm leading-8 text-gray-300 md:text-base">
            Discover a new standard of premium streetwear.
            Designed with purpose. Made for your identity.
          </p>

          <a
            href="#collection"
            className="mt-10 inline-block bg-[#c9a66b] px-9 py-4 text-xs font-bold tracking-[3px] text-black transition hover:bg-white"
          >
            EXPLORE COLLECTION →
          </a>
        </div>

        <div className="absolute right-0 top-0 hidden h-full w-[58%] md:block">
          <img
            src="https://images.unsplash.com/photo-1551028719-00167b16eac5?w=1400"
            alt="Premium fashion collection"
            className="h-full w-full object-cover opacity-70"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#080808] via-transparent to-black/20" />
        </div>
      </section>

      <section className="grid grid-cols-1 border-y border-white/10 bg-[#111] py-8 text-center sm:grid-cols-3">
        <div className="border-white/10 py-4 sm:border-r">
          <p className="text-xs tracking-[3px] text-[#c9a66b]">01</p>
          <p className="mt-2 text-sm tracking-widest">PREMIUM QUALITY</p>
        </div>
        <div className="border-white/10 py-4 sm:border-r">
          <p className="text-xs tracking-[3px] text-[#c9a66b]">02</p>
          <p className="mt-2 text-sm tracking-widest">MODERN DESIGN</p>
        </div>
        <div className="py-4">
          <p className="text-xs tracking-[3px] text-[#c9a66b]">03</p>
          <p className="mt-2 text-sm tracking-widest">MADE FOR YOU</p>
        </div>
      </section>

      <section id="collection" className="bg-[#0d0d0d] px-6 py-24 md:px-16">
        <div className="mb-14 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <p className="mb-4 text-xs tracking-[6px] text-[#c9a66b]">
              CURATED FOR YOU
            </p>
            <h2 className="text-4xl font-black md:text-6xl">
              THE COLLECTION
            </h2>
          </div>
          <p className="text-sm text-gray-500">
            {products.length} EXCLUSIVE PRODUCTS
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product) => (
            <article key={product.id} className="group">
              <div className="relative aspect-[4/5] overflow-hidden bg-[#1a1a1a]">
                <img
                  src={product.image}
                  alt={product.name}
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                />
                <span className="absolute left-4 top-4 bg-[#c9a66b] px-3 py-2 text-[10px] font-bold tracking-widest text-black">
                  {product.tag}
                </span>
              </div>

              <div className="mt-5 flex items-start justify-between gap-3">
                <h3 className="text-sm font-semibold tracking-wide">
                  {product.name}
                </h3>
                <p className="text-sm text-[#c9a66b]">₹{product.price}</p>
              </div>

              <button
                onClick={() => setCart((old) => [...old, product.id])}
                className="mt-5 w-full border border-white/30 py-3 text-xs font-bold tracking-[2px] transition hover:border-[#c9a66b] hover:bg-[#c9a66b] hover:text-black"
              >
                ADD TO CART +
              </button>
            </article>
          ))}
        </div>
      </section>

      <section id="about" className="px-6 py-28 text-center">
        <p className="mb-6 text-xs tracking-[6px] text-[#c9a66b]">
          OUR PHILOSOPHY
        </p>
        <h2 className="text-4xl font-black md:text-6xl">
          STYLE IS YOUR
          <br />
          <span className="text-[#c9a66b]">IDENTITY.</span>
        </h2>
        <p className="mx-auto mt-8 max-w-xl text-sm leading-8 text-gray-400">
          FROSTORA brings together modern design, everyday comfort
          and timeless streetwear to create a style that feels like you.
        </p>
      </section>

      <footer className="border-t border-white/10 bg-black px-6 py-10 text-center">
        <h2 className="text-2xl font-black tracking-[6px]">
          FROSTORA<span className="text-[#c9a66b]">.</span>
        </h2>
        <p className="mt-4 text-[10px] tracking-[3px] text-gray-500">
          © 2026 FROSTORA. ALL RIGHTS RESERVED.
        </p>
      </footer>

    </main>
  );
}
