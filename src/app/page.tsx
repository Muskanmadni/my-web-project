import PromoSlider from "@/components/banner";
import Category from "@/components/catagory";
import Footer from "@/components/footer";
import Header from "@/components/header";
import ProductList from "@/components/products";

export default function Home() {
  return (
    <div>
      <Header/>
      <PromoSlider/>
      <Category/>
    </div>
  );
}
