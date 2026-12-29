// Product banner. Products without an image show their name on a brand panel.
export function ProductImage({ product: { name, image }, className = "" }) {
  return image ? (
    <img src={image} alt="" className={`w-full object-cover ${className}`} />
  ) : (
    <div className={`w-full brand-panel flex items-center justify-center !border-0 font-bold ${className}`} aria-hidden="true">
      {name}
    </div>
  );
}
