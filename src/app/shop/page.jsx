import ShopBanner from "../../components/shop/ShopBanner";
import ProductExplorer from "../../components/shop/ProductExplorer";

export default function ShopPage() {
  return (
    <div>
      <ShopBanner />
      <ProductExplorer limit={12} />
    </div>
  );
}
