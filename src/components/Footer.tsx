import Link from "next/link";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-cols">
        <div><h4>Shop</h4><Link href="/browse/specials">Specials</Link><Link href="/browse/all">All products</Link><Link href="/favourites">Favourites</Link></div>
        <div><h4>Help</h4><Link href="/">Contact us</Link><Link href="/">Delivery info</Link><Link href="/">Returns</Link></div>
        <div><h4>About</h4><Link href="/">Careers</Link><Link href="/">Sustainability</Link><Link href="/">Media</Link></div>
        <div><h4>Account</h4><Link href="/orders">My orders</Link></div>
      </div>
      <div className="wrap legal">Supermarket demo. Prices and products are fictional.</div>
    </footer>
  );
}
