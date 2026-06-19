import Link from "next/link";
import { Waves } from "lucide-react";

const FOOTER_LINKS = {
  Marketplace: [
    { label: "Explore", href: "/marketplace" },
    { label: "Activity", href: "/activity" },
    { label: "Create", href: "/create" },
  ],
  Learn: [
    { label: "What is an NFT?", href: "#" },
    { label: "How to buy", href: "#" },
    { label: "Creator guide", href: "#" },
  ],
  Company: [
    { label: "About", href: "#" },
    { label: "Blog", href: "#" },
    { label: "Careers", href: "#" },
  ],
};

export function Footer() {
  return (
    <footer className="border-t border-white/5 bg-navy-900/60 mt-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-blue-500 to-cyan-400">
                <Waves className="h-4 w-4 text-white" strokeWidth={2.5} />
              </span>
              <span className="text-lg font-bold gradient-text">MiniSea</span>
            </Link>
            <p className="text-sm text-slate-400 max-w-xs leading-relaxed">
              The community-owned NFT marketplace. Discover, collect, and sell
              extraordinary digital assets.
            </p>
          </div>

          {/* Link groups */}
          {Object.entries(FOOTER_LINKS).map(([group, links]) => (
            <div key={group}>
              <h3 className="text-sm font-semibold text-slate-300 mb-3">{group}</h3>
              <ul className="space-y-2">
                {links.map(({ label, href }) => (
                  <li key={label}>
                    <Link
                      href={href}
                      className="text-sm text-slate-500 hover:text-slate-300 transition-colors"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between border-t border-white/5 pt-6">
          <p className="text-xs text-slate-600">
            © {new Date().getFullYear()} MiniSea. All rights reserved.
          </p>
          <p className="text-xs text-slate-600">
            Targeting{" "}
            <span className="text-blue-400 font-medium">Sepolia</span> &{" "}
            <span className="text-cyan-400 font-medium">Base Sepolia</span> testnets.
          </p>
        </div>
      </div>
    </footer>
  );
}
