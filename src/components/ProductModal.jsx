import { useEffect, useState } from "react";
import VariantRow from "./VariantRow";
import { fetchProducts } from "../services/productApi";

export default function ProductModal({ onClose, onAdd }) {
  const [products, setProducts] = useState([]);
  const [selectedVariants, setSelectedVariants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadProducts = async () => {
      try {
        setLoading(true);
        const data = await fetchProducts();
        setProducts(data);
      } catch {
        setError("Failed to load products");
      } finally {
        setLoading(false);
      }
    };

    loadProducts();
  }, []);

  useEffect(() => {
    const handler = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose]);

  const toggleVariant = (product, variant) => {
    setSelectedVariants((prev) => {
      const exists = prev.find(v => v.variantId === variant.id);
      if (exists) return prev.filter(v => v.variantId !== variant.id);

      return [
        ...prev,
        {
          productId: product.id,
          productTitle: product.title,
          image: product.image?.src,
          variantId: variant.id,
          variantTitle: variant.title,
          price: variant.price,
          discount: 0,
          discountType: "%"
        }
      ];
    });
  };

  const isChecked = (variantId) =>
    selectedVariants.some(v => v.variantId === variantId);

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-container" onClick={(e) => e.stopPropagation()}>
        
        {/* Header */}
        <div className="modal-header">
          <h3>Select Products</h3>
          <button className="icon-btn" onClick={onClose}>✕</button>
        </div>

        {/* Search */}
        <div className="modal-search">
          <input placeholder="Search product" />
        </div>

        {/* Body */}
        <div className="modal-body">
          {loading && (
            <div className="modal-loader">
              <span className="spinner" />
              <p>Loading products...</p>
            </div>
          )}

          {!loading && error && (
            <div className="modal-error">{error}</div>
          )}

          {!loading && !error && products.map((product) => (
            <div key={product.id} className="product-block">

              {/* 🔥 IMAGE FIXED HERE */}
              <div className="product-header">
                <img
                  className="product-image"
                  src={product.image?.src || "/placeholder.png"}
                  alt={product.title}
                />
                <span className="product-title">{product.title}</span>
              </div>

              <div className="variant-list">
                {product.variants.map((variant) => (
                  <VariantRow
                    key={variant.id}
                    variant={variant}
                    checked={isChecked(variant.id)}
                    onChange={() => toggleVariant(product, variant)}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="modal-footer">
          <span>{selectedVariants.length} product selected</span>
          <div className="modal-actions">
            <button className="btn-secondary" onClick={onClose}>Cancel</button>
            <button
              className="btn-primary"
              disabled={!selectedVariants.length}
              onClick={() => {
                onAdd(selectedVariants);
                onClose();
              }}
            >
              Add
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
