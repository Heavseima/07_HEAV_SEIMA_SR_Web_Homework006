import { fetchData } from "@/lib/utils";
import Link from "next/link";
import { ArrowLeft, Share2, Heart, ShoppingCart } from "lucide-react";
import Image from "next/image";
import Client from "./Client";

const page = async ({ params }) => {
  const { slug } = await params;
  const data = await fetchData(`products/${slug}`);
  const product = data?.payload;
  return (
    <>
      <div className="mt-15 w-5xl grid grid-cols-2 mx-auto rounded-xl shadow-md">
        <div className="bg-gray-100 p-6 rounded-bl-xl space-y-20 rounded-tl-xl">
          <div className="flex w-full justify-between">
            <div className="space-y-2 uppercase text-[10px] tracking-widest font-bold font-serrat">
              <div className="bg-black text-white py-1 px-2 rounded-lg max-w-fit">
                new arrival
              </div>
              <div className="bg-blue-200 text-blue-800 py-1 px-2 rounded-lg max-w-fit">
                free shipping
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <button className="rounded-full text-gray-800 font-bold bg-white shadow space-y-2 p-2">
                <Heart size={15} />
              </button>
              <button className="rounded-full text-gray-800 font-bold bg-white shadow space-y-2 p-2">
                <Share2 size={15} />
              </button>
            </div>
          </div>

          <div className="relative h-60 aspect-video mx-auto shadow">
            <Image
              src={`${data.imageUrl ?? "/iphone.jpg"}`}
              fill
              alt={"abc"}
              priority
              className="object-cover object-top"
            />
          </div>
        </div>

        <div className="p-15 flex flex-col gap-5">
          <Link href={"/products"}>
            <button className="uppercase flex items-center gap-2 text-xs tracking-widest font-extrabold font-serrat cursor-pointer">
              <ArrowLeft size={18} />
              back to product
            </button>
          </Link>

          <p className="uppercase text-xs tracking-[4px] text-cyan-600 font-extrabold font-serrat">
            premium experience
          </p>

          <h1 className="text-6xl font-black text-gray-900 leading-15 tracking-tight">
            {product?.name ?? "Product Name"}
          </h1>

          <div className="flex items-end gap-5">
            <span className="text-3xl font-black text-gray-900">
              ${product?.price - (product?.price * 0.2) ?? "No price available"}
            </span>
            <div className="flex flex-col pb-0.5">
              <span className="text-sm font-bold line-through">
                ${product?.price ?? "No price available"}
              </span>
              <span className="text-[10px] font-extrabold tracking-widest uppercase text-green-600 font-serrat">
                save 20% today
              </span>
            </div>
          </div>

          <p className="text-sm text-gray-500 leading-relaxed">
            {product?.description ?? "No description available."}
          </p>

          <div className="space-y-2">
            <p className="uppercase text-[10px] tracking-widest font-extrabold text-gray-400 font-serrat">
              select quantity
            </p>

            <Client />
          </div>

          <div className="flex items-center gap-3 mt-auto">
            <button className="flex items-center gap-2 bg-gray-900 text-white text-xs font-extrabold tracking-widest uppercase font-serrat px-6 py-3 rounded-xl hover:bg-gray-700 transition-colors">
              <ShoppingCart size={14} />
              Add to Cart
            </button>
            <button className="flex items-center gap-2 border border-gray-200 text-gray-800 text-xs font-extrabold tracking-widest uppercase font-serrat px-6 py-3 rounded-xl hover:bg-gray-100 transition-colors">
              Buy Now
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default page;
