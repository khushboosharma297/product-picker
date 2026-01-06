import { useState } from "react";
import ProductModal from "./ProductModal";

export default function ProductPicker({ onAdd }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <div className="add-product-wrapper">
        <button className="add-product-btn" onClick={() => setOpen(true)}>
          Add Product
        </button>
      </div>

      {open && (
        <ProductModal
          onClose={() => setOpen(false)}
          onAdd={onAdd}
        />
      )}
    </>
  );
}
