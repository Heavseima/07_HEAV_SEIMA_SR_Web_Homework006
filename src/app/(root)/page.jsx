import CustomerHomepageCardComponent from "@/components/Homework-Recourse/Component/CustomerHomepageCardComponent";
import ProductHomepageCardComponent from "@/components/Homework-Recourse/Component/ProductHomepageCardComponent";
import { fetchData } from "@/lib/utils";

const Home = async () => {
  const response = await fetchData("customers");
  const dataNum = response?.payload.length;
  return (
    <>
      <div className="max-w-5xl h-[150vh] mx-auto place-content-between grid grid-cols-2 ">
        <ProductHomepageCardComponent />
        <CustomerHomepageCardComponent num={dataNum}/>
      </div>
    </>
  );
};

export default Home;
