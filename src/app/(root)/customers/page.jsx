import CustomerTable from "@/components/Table";
import { fetchData } from "@/lib/utils";

export default async function CustomersPage() {
  const response = await fetchData("customers");
  const data = response?.payload;
  return (
    <>
      <div className="p-8 min-h-screen space-y-8">
        <CustomerTable customers={data} />
      </div>
    </>
  );
}
