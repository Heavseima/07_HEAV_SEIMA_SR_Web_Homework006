import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Star, Search } from "lucide-react";

const Card = async ({ products }) => {
  return (
    <>
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-extrabold text-slate-800">
          List of All Customer
        </h2>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
          <input
            type="text"
            placeholder="Search products..."
            className="pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-100 transition-all"
          />
        </div>
      </div>

      <div className="w-full grid grid-cols-4 gap-7">
        {products.map(product=>
          <div className="rounded-xl shadow-sm relative" key={product.productId}>
          <div className="flex flex-col z-10 justify-center gap-2 top-3 left-3 absolute uppercase font-serrat text-[10px] font-semibold">
            <p className="text-white bg-slate-900 rounded-lg py-1 px-2">new</p>
            <p className="bg-white flex items-center gap-1 text-slate-900 rounded-lg py-1 px-2">
              <span className="text-yellow-500">
                <Star fill="yellow" size={11}/>
              </span>
              4.9
            </p>
          </div>
          <div className="relative w-full h-48 shadow">
            <Image
              src={`${product.imageUrl ?? "/iphone.jpg"}`}
              fill
              alt={"abc"}
              className="rounded-t-lg object-cover"
            />
          </div>
          <div className="py-4 px-6 space-y-2">
            <div className="flex justify-between items-center gap-2">
              <div className="flex-1">
                <small className="uppercase text-xs text-blue-600 tracking-wide font-extrabold font-serrat">
                  flagship series
                </small>
                <h3 className="w-[90%] truncate font-black text-black text-xl">
                  {product.name}
                </h3>
              </div>
              <h3 className="w-[30%] flex justify-end font-black text-black text-xl">
                ${product.price}
              </h3>
            </div>
            <p className="line-clamp-2 h-12 text-sm leading-6">
              {product.description}
            </p>
            <Link href={`/view-product-detail/${product.productId}`}>
              <button className="w-full text-sm text-white mt-5 py-2 rounded-xl font-bold bg-slate-900 cursor-pointer">
                <span className="flex justify-center gap-2 items-center">
                  View Product <ArrowUpRight size={12} />
                </span>
              </button>
            </Link>
          </div>
        </div>
        )}
      </div>
    </>
  );
};

export default Card;
