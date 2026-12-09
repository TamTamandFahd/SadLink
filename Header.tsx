import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function Header() {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link href="/" className="brand">
          <span className="brand-mark">S</span>
          <span>SadLink<small>SOCIAL. STREAM. GAMING.</small></span>
        </Link>
        <nav className="nav" aria-label="Main navigation">
          <a href="#worlds">Explore</a><a href="#social">Social</a><a href="#stream">Stream</a><a href="#gaming">Gaming</a><a href="#devices">Devices</a>
        </nav>
        <div className="actions">
          <Link className="btn" href="/login">Log in</Link>
          <Link className="btn btn-primary" href="/signup">Create account <ArrowUpRight size={15}/></Link>
        </div>
      </div>
    </header>
  );
}
