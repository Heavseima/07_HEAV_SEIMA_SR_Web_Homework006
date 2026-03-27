import Link from "next/link";
import { ArrowLeft, UserRound, Calendar, Wallet } from "lucide-react";
import { fetchData } from "@/lib/utils";

const ProfilePage = async ({ params }) => {
  const { slug } = await params;
  const data = await fetchData(`customers/${slug}`);
  const customer = data?.payload;

  if (!customer) return <div className="p-10">Customer not found</div>;

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-50 p-4">
      <div className="flex w-200 bg-white rounded-[40px] shadow-2xl overflow-hidden border border-gray-100">
        <div className="w-1/3 bg-[#f8fbff] flex flex-col items-center justify-center p-10 border-r border-gray-50">
          <div className="relative">
            <div className="w-30 h-30 bg-[#DDE2E8] rounded-full border-4 border-white flex items-end justify-center overflow-hidden">
              <UserRound
                size={100}
                strokeWidth={0}
                fill="#6B7280"
                className="translate-y-2"
              />
            </div>
          </div>
          <h1 className="mt-6 text-2xl font-black text-[#1e293b]">
            {customer.firstName} {customer.lastName}
          </h1>
        </div>

        <div className="w-2/3 p-12 bg-white">
          <Link
            href="/customers"
            className="flex items-center gap-2 text-[10px] font-extrabold uppercase tracking-widest mb-8 ">
            <ArrowLeft size={14} /> Back to Customer Table
          </Link>

          <div className="grid grid-cols-2 gap-y-8 gap-x-4">
            <div>
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1">
                Full Name
              </p>
              <div className="flex items-center gap-2">
                <UserRound size={16} className="text-orange-400" />
                <span className="font-bold text-[#1e293b]">
                  {customer.firstName} {customer.lastName}
                </span>
              </div>
            </div>

            <div>
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1">
                Total Spent
              </p>
              <div className="flex items-center gap-2">
                <div className="p-1 bg-emerald-50 rounded text-emerald-500">
                  <Wallet size={16} />
                </div>
                <span className="font-black text-2xl text-[#1e293b]">
                  ${customer.moneySpent}
                </span>
              </div>
            </div>

            <div>
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1">
                Birthdate
              </p>
              <div className="flex items-center gap-2">
                <Calendar size={16} className="text-orange-400" />
                <span className="font-bold text-[#1e293b]">
                  {customer.birthDate}
                </span>
              </div>
            </div>

            <div>
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1">
                Account ID
              </p>
              <div className="p-3 bg-gray-50 rounded-xl border border-gray-100">
                <p className="text-[10px] text-gray-400 break-all leading-relaxed">
                  {customer.customerId}
                </p>
              </div>
            </div>
          </div>

          <div className="flex gap-4 mt-12">
            <button className="flex-1 py-4 bg-[#111827] text-white rounded-xl font-bold text-sm hover:bg-black transition-all">
              Edit Profile
            </button>
            <button className="flex-1 py-4 bg-red-50 text-gray-700 rounded-xl font-bold text-sm hover:bg-red-100 transition-all">
              Delete This User
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
