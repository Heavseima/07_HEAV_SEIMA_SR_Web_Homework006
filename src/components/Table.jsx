import { Calendar, Eye, Search } from "lucide-react";
import Link from "next/link";

export default function CustomerTable({ customers }) {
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
            placeholder="Search customers..."
            className="pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-100 transition-all"
          />
        </div>
      </div>
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden duration-500 font-serrat">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="text-gray-500 text-sm border-b border-gray-50">
              <th className="px-6 py-4 font-semibold">Customer Name</th>
              <th className="px-6 py-4 font-semibold">Birthdate</th>
              <th className="px-6 py-4 font-semibold text-center">
                Amount Spent
              </th>
              <th className="px-6 py-4 font-semibold text-center">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {customers.map((customer) => (
              <tr
                key={customer.customerId}
                className="hover:bg-slate-50 transition-colors group"
              >
                <td className="px-6 py-4">
                  <div className="flex flex-col">
                    <span className="font-bold text-slate-700">
                      {customer.lastName} {customer.firstName}
                    </span>
                    <span className="text-xs w-20 truncate text-gray-400 uppercase tracking-tighter">
                      ID: {customer.customerId}
                    </span>
                  </div>
                </td>

                <td className="px-6 py-4">
                  <div className="flex items-center gap-2 text-gray-500 text-sm">
                    <Calendar className="w-4 h-4 text-gray-300" />
                    {customer.birthDate}
                  </div>
                </td>

                <td className="px-6 py-4 text-center">
                  <span className="font-bold text-green-700 text-lg">
                    ${customer.moneySpent}
                  </span>
                </td>

                <td className="px-6 py-4 text-center">
                  <Link href={`/view-customer-detail/${customer.customerId}`}>
                    <button className="flex items-center gap-2 px-4 py-1.5 border border-gray-200 rounded-full text-sm font-medium text-slate-600 hover:bg-slate-100 hover:border-slate-300 transition-all active:scale-95">
                      <Eye className="w-4 h-4" />
                      View Profile
                    </button>
                  </Link >
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
