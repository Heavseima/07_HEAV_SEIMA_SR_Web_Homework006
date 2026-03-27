import { fetchData } from "@/lib/utils";
import Card from "@/components/Card";

const page = async () => {
  const response = await fetchData("products");
  const data = response?.payload;
  return (
    <>
      <div className="p-8 min-h-screen space-y-8">
        <Card products={data} />
      </div>
    </>
  );
};

export default page;
