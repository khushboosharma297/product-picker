export default function VariantRow({
  variant,
  checked,
  onChange
}) {
  return (
    <div className="variant-row">
      <label className="variant-left">
        <input
          type="checkbox"
          checked={checked}
          onChange={onChange}
        />

        <span className="variant-title">
          {variant.title}
        </span>
      </label>

      <div className="variant-right">
        <span className="variant-stock">
          {variant.inventory ?? "99"} available
        </span>
        <span className="variant-price">
          ${variant.price}
        </span>
      </div>
    </div>
  );
}
