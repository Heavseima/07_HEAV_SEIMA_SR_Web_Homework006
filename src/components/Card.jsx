"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Star, Search, PackageSearch } from "lucide-react";

const Card = ({ products }) => {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredProducts = products.filter((product) =>
    `${product.name} ${product.description}`
      .toLowerCase()
      .includes(searchTerm.toLowerCase())
  );

  return (
    <>
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-2xl font-extrabold text-slate-800">
          List of All Products
        </h2>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
          <input
            type="text"
            placeholder="Search products..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-100 transition-all w-64"
          />
        </div>
      </div>

      <div className="w-full grid grid-cols-4 gap-7">
        {filteredProducts.map((product) => (
          <div className="rounded-xl shadow-sm border border-gray-100 relative group bg-white" key={product.productId}>
            <div className="flex flex-col z-10 justify-center gap-2 top-3 left-3 absolute uppercase font-serrat text-[10px] font-semibold">
              <p className="text-white bg-slate-900 rounded-lg py-1 px-2">new</p>
              <p className="bg-white shadow-sm flex items-center gap-1 text-slate-900 rounded-lg py-1 px-2">
                <span className="text-yellow-500">
                  <Star fill="#EAB308" size={11} className="text-yellow-500" />
                </span>
                4.9
              </p>
            </div>

            <div className="relative w-full h-48 overflow-hidden rounded-t-xl">
              <Image
                src={product.imageUrl ?? "/iphone.jpg"}
                fill
                alt={product.name}
                className="object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </div>

            <div className="py-4 px-6 space-y-2">
              <div className="flex justify-between items-start gap-2">
                <div className="flex-1 min-w-0">
                  <small className="uppercase text-[10px] text-blue-600 tracking-wide font-extrabold font-serrat">
                    flagship series
                  </small>
                  <h3 className="truncate font-black text-black text-lg">
                    {product.name}
                  </h3>
                </div>
                <h3 className="font-black text-emerald-600 text-lg">
                  ${product.price}
                </h3>
              </div>

              <p className="line-clamp-2 h-10 text-xs text-gray-500 leading-5">
                {product.description}
              </p>

              <Link href={`/view-product-detail/${product.productId}`}>
                <button className="w-full text-sm text-white mt-4 py-2.5 rounded-xl font-bold bg-slate-900 hover:bg-slate-800 transition-colors cursor-pointer">
                  <span className="flex justify-center gap-2 items-center">
                    View Product <ArrowUpRight size={14} />
                  </span>
                </button>
              </Link>
            </div>
          </div>
        ))}
      </div>

      {filteredProducts.length === 0 && (
        <div className="w-full h-125 flex flex-col items-center justify-center bg-gray-50 rounded-3xl border-2 border-gray-100">
          <div className="p-4 bg-white rounded-full shadow-sm mb-4">
            <PackageSearch size={48} className="text-gray-300" />
          </div>
          <h3 className="text-xl font-bold text-slate-800">No products found</h3>
          <p className="text-gray-400 text-sm mt-1">
            We could not find any products matching "{searchTerm}"
          </p>
          <button
            onClick={() => setSearchTerm("")}
            className="mt-4 text-blue-500 font-bold text-sm"
          >
            Clear search
          </button>
        </div>
      )}
    </>
  );
};

export default Card;