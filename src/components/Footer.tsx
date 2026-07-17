import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-stone-200 bg-white">
      <div className="mx-auto grid max-w-6xl gap-8 px-5 py-12 sm:grid-cols-2 md:grid-cols-4">
        <div>
          <p className="text-lg font-extrabold text-stone-900">
            Lumora<span className="text-brand-500">.</span>
          </p>
          <p className="mt-2 text-sm text-stone-500">
            Considered objects for a calmer, more beautiful everyday.
          </p>
        </div>
        <div>
          <p className="text-sm font-semibold text-stone-900">Shop</p>
          <ul className="mt-3 space-y-2 text-sm text-stone-500">
            <li><Link href="/shop" className="hover:text-stone-900">All products</Link></li>
            <li><Link href="/shop?c=home" className="hover:text-stone-900">Home</Link></li>
            <li><Link href="/shop?c=wellness" className="hover:text-stone-900">Wellness</Link></li>
            <li><Link href="/shop?c=fashion" className="hover:text-stone-900">Fashion</Link></li>
          </ul>
        </div>
        <div>
          <p className="text-sm font-semibold text-stone-900">Company</p>
          <ul className="mt-3 space-y-2 text-sm text-stone-500">
            <li><Link href="/about" className="hover:text-stone-900">About</Link></li>
            <li><Link href="/about" className="hover:text-stone-900">Sustainability</Link></li>
            <li><Link href="/cart" className="hover:text-stone-900">Cart</Link></li>
          </ul>
        </div>
        <div>
          <p className="text-sm font-semibold text-stone-900">Stay in touch</p>
          <p className="mt-3 text-sm text-stone-500">
            New drops and slow-living notes, occasionally.
          </p>
        </div>
      </div>
      <div className="border-t border-stone-200 py-5 text-center text-xs text-stone-400">
        © {new Date().getFullYear()} Lumora. A demo storefront by Vishal Jha.
      </div>
    </footer>
  );
}
