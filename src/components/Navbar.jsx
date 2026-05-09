import { Link } from "react-router";

export default function Navbar() {
  return (
    <nav className="mx-auto max-w-container px-6 py-3 flex items-center gap-6">
      <Link to="/"><img 
  src="/gaiabloemen-logo.png" 
  alt="Gaiabloemen logo" 
  style={{ height: "60px", width: "auto" }}
/></Link>
      <Link to="/shop">Shop</Link>
    </nav>
  );
}