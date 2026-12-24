import Logo from "../assets/redPlutoLogo.png";

// The logo file is a square with the wordmark below the symbol. This crops to the symbol.
export function LogoMark({ className = "" }) {
  return (
    <span className={`relative block shrink-0 overflow-hidden rounded-lg bg-white ${className}`} aria-hidden="true">
      <img src={Logo} alt="" className="absolute max-w-none w-[170%] -left-[37%] -top-[24%]" />
    </span>
  );
}
