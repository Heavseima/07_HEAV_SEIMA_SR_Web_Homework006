"use client";

import { useState } from "react";
import { Calendar, Eye, Search, UserRound } from "lucide-react";
import Link from "next/link";

export default function CustomerTable({ customers }) {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredCustomers = customers.filter((c) =>
    `${c.firstName} ${c.lastName}`
      .toLowerCase()
      .includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-extrabold text-slate-800 tracking-tight">
          List of All Customer
        </h2>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
          <input
            type="text"
            placeholder="Search by name..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-100 transition-all w-64"
          />
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden font-serrat">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="text-gray-400 text-[11px] uppercase tracking-widest border-b border-gray-50">
              <th className="px-6 py-4 font-bold">Customer Name</th>
              <th className="px-6 py-4 font-bold">Birthdate</th>
              <th className="px-6 py-4 font-bold text-center">Amount Spent</th>
              <th className="px-6 py-4 font-bold text-center">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {filteredCustomers.map((customer) => (
              <tr
                key={customer.customerId}
                className="hover:bg-slate-50 transition-colors group"
              >
                <td className="px-6 py-4">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-[#DDE2E8] rounded-full border-2 border-white shadow-sm flex items-end justify-center overflow-hidden flex-shrink-0">
                      <UserRound size={32} strokeWidth={0} fill="#6B7280" className="translate-y-1" />
                    </div>
                    <div className="flex flex-col">
                      <span className="font-bold text-slate-700 text-sm">
                        {customer.lastName} {customer.firstName}
                      </span>
                      <span className="text-[10px] text-gray-400 uppercase tracking-tighter">
                        ID: {customer.customerId.substring(0, 12)}...
                      </span>
                    </div>
                  </div>
                </td>

                <td className="px-6 py-4">
                  <div className="flex items-center gap-2 text-gray-500 text-sm">
                    <Calendar className="w-4 h-4 text-gray-300" />
                    {customer.birthDate}
                  </div>
                </td>

                <td className="px-6 py-4 text-center">
                  <span className="font-bold text-emerald-600 text-lg">
                    ${customer.moneySpent}
                  </span>
                </td>

                <td className="px-6 py-4 text-center">
                  <Link href={`/view-customer-detail/${customer.customerId}`}>
                    <button className="inline-flex items-center gap-2 px-4 py-1.5 border border-gray-200 rounded-full text-sm font-medium text-slate-600 hover:bg-slate-100 hover:border-slate-300 transition-all active:scale-95">
                      <Eye className="w-4 h-4" />
                      View Profile
                    </button>
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {filteredCustomers.length === 0 && (
          <div className="p-10 text-center text-gray-400 text-sm">
            No results found for "{searchTerm}"
          </div>
        )}
      </div>
    </div>
  );
}