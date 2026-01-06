import { useState } from "react";

export default function ProductRow({ index, product, onRemove }) {
  const [showDiscount, setShowDiscount] = useState(false);
  const [showVariants, setShowVariants] = useState(false);

  return (
    <div className="product-row-wrapper">
      {/* MAIN PRODUCT ROW */}
      <div className="product-row">
        <div className="row-index">⋮⋮</div>

        {/* PRODUCT COLUMN */}
        <div className="product-col">
          <div className="product-pill">
            <span>{product.productTitle}</span>
            <span className="edit-icon">✎</span>
          </div>

          {/* Show / Hide variants */}
          
        </div>

        {/* DISCOUNT COLUMN */}
        <div className="discount-col">
          {!showDiscount ? (
            <button
              className="add-discount-btn"
              onClick={() => setShowDiscount(true)}
            >
              Add Discount
            </button>
          ) : (
            <div className="discount-wrapper">
              <input
                type="number"
                placeholder="0"
                className="discount-input"
              />
              <select className="discount-select">
                <option>% Off</option>
                <option>Flat</option>
              </select>
            </div>
          )}
        </div>

        {/* REMOVE */}
        <button className="remove-btn" onClick={onRemove}>
          ✕
        </button>
      </div>
{product.variantTitle && (
            <div
              className="variant-toggle"
              onClick={() => setShowVariants(!showVariants)}
            >
              {showVariants ? "Hide variants ▲" : "Show variants ▼"}
            </div>
          )}
      {/* VARIANT ROW */}
      {showVariants && product.variantTitle && (
        <div className="variant-row-selected">
          <div className="variant-pill">{product.variantTitle}</div>

          <div className="discount-wrapper">
            <input
              type="number"
              placeholder="0"
              className="discount-input"
            />
            <select className="discount-select">
              <option>% Off</option>
              <option>Flat</option>
            </select>
          </div>

          <button className="remove-btn">✕</button>
        </div>
      )}
    </div>
  );
}
