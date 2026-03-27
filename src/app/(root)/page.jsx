import CustomerHomepageCardComponent from "@/components/Homework-Recourse/Component/CustomerHomepageCardComponent";
import ProductHomepageCardComponent from "@/components/Homework-Recourse/Component/ProductHomepageCardComponent";
const Home = () => {
  return <>
    <div className="max-w-5xl mx-auto place-content-between grid grid-cols-2 ">
      <CustomerHomepageCardComponent/>
      <ProductHomepageCardComponent/>
    </div>
  </>
};

export default Home;
