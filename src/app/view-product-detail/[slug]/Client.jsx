"use client";

import { Minus, Plus } from "lucide-react";
import { useState } from "react";

const Client = () => {
  const [count, setCount] = useState(1);
  return (
    <>
      <div className="flex items-center gap-0">
        <button
          disabled={count == 0}
          onClick={() => {
            if (count > 0) setCount((prev) => prev - 1);
          }}
          className="w-9 h-9 border border-gray-200 rounded-l-lg flex items-center justify-center text-gray-700 hover:bg-gray-100 transition-colors"
        >
          <Minus size={13} />
        </button>
        <div className="w-12 h-9 border-t border-b border-gray-200 flex items-center justify-center text-sm font-bold text-gray-900">
          {count}
        </div>
        <button onClick={()=> setCount(prev => prev+1)} className="w-9 h-9 border border-gray-200 rounded-r-lg flex items-center justify-center text-gray-700 hover:bg-gray-100 transition-colors">
          <Plus size={13} />
        </button>
      </div>
    </>
  );
};

export default Client;
