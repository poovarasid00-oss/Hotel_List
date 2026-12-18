import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";

export default function Header() {
  const [term,setTerm] = useState("");
  const navigate = useNavigate();
  const submit = (e) => { e.preventDefault(); navigate(`/?search=${encodeURIComponent(term)}`); };
  return <header className="topbar">
    <div className="nav-inner">
      <Link to="/" className="brand">Nestique</Link>
      <form className="header-search" onSubmit={submit}>
        <input value={term} onChange={(e)=>setTerm(e.target.value)} placeholder="Search hotels, locations..." aria-label="Search hotels"/>
        <button aria-label="Search">⌕</button>
      </form>
      <nav>
        {/* <Link to="/add">♙ Add Hotel</Link> */}
        <a href="#filters">♡ Wishlist</a>
        {/* <Link to="/">▣ My Hotels</Link> */}
      </nav>
    </div>
  </header>;
}
