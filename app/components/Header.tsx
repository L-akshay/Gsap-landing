import Link from "next/link";

const navItems = [
  { href: "/", label: "ホーム" },
  { href: "/product", label: "商品" },
  { href: "/about", label: "私たち" },
  { href: "/contact", label: "お問い合わせ" },
];

export function Header() {
  return (
    <header>
      <nav>
        <Link href="/" className="logo" aria-label="Juice ホーム">
          Juice
        </Link>
        <div className="nav_links">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href}>
              {item.label}
            </Link>
          ))}
        </div>
      </nav>
    </header>
  );
}
