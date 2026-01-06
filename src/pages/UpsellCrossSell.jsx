import { useState } from "react";
import ProductPicker from "../components/ProductPicker";
import ProductRow from "../components/ProductRow";

export default function UpsellCrossSell() {
  const [products, setProducts] = useState([]);

  const handleAddProducts = (selected) => {
    setProducts((prev) => [...prev, ...selected]);
  };

  const removeProduct = (id) => {
    setProducts((prev) => prev.filter(p => p.id !== id));
  };

  return (
    <div className="product-card">
      <h2>Add Products</h2>
      {products.length>0 &&
      <div className="product-row header-row">
          <div className="row-index"></div>
            <strong>Product</strong>
            <strong>Discount</strong>
          <div className="row-index"></div>
        </div>}

      {products.map((p, i) => (
        <ProductRow
          key={`${p.productId}-${p.variantId}`}
          index={i + 1}
          product={p}
          onRemove={() => removeProduct(p.variantId)}
        />
      ))}

      <ProductPicker onAdd={handleAddProducts} />
    </div>
  );
}
