import { fetchData } from "@/lib/utils";

const page = async ({ params }) => {
  const { slug } = await params;
  const data = await fetchData(`customers/${slug}`);
  const customer = data?.payload;
  console.log(customer)
  return <>

  </>;
};

export default page;
