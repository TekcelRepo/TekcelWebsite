import Image from "next/image";
import Link from "next/link";
import { FaChevronDown } from "react-icons/fa6";
import { nav } from "../site";
import { MobileMenu } from "./MobileMenu";
import { NavItem } from "./NavItem";
import { NavLink } from "./NavLink";

const TOP = "flex cursor-pointer items-center gap-1.5 whitespace-nowrap py-2 text-base font-medium transition-colors hover:text-signal min-[1400px]:text-[17px]";

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-ink/10 bg-white">
      <div className="flex h-[72px] items-center justify-between px-(--edge) xl:h-[88px]">
        <Link href="/" className="shrink-0">
          <Image src="/images/brand/logo-ink.png" alt="Tekcel" width={161} height={56} loading="eager" unoptimized className="w-[132px] xl:w-[161px]" />
        </Link>
        <nav aria-label="Main" className="hidden xl:block">
          <ul className="flex gap-5 min-[1400px]:gap-7">
            {nav.map((item) => (
              <NavItem key={item.label}>
                {item.href ? (
                  <NavLink href={item.href} className={TOP} activeClassName="text-signal underline decoration-[3px] underline-offset-8">
                    {item.label}
                    {item.children && <FaChevronDown aria-hidden className="size-2.5" />}
                  </NavLink>
                ) : (
                  <button type="button" aria-haspopup="true" className={TOP}>
                    {item.label}
                    <FaChevronDown aria-hidden className="size-2.5" />
                  </button>
                )}
                {/* focus-visible, not focus-within: a mouse click must not keep the menu open. The ::before bridges the gap for the mouse. */}
                {item.children && (
                  <ul className="invisible absolute -left-3.5 top-full mt-[22px] w-[330px] bg-white px-3.5 py-3 shadow-[0_14px_34px_rgba(22,22,22,.16)] opacity-0 transition-opacity before:absolute before:inset-x-0 before:-top-6 before:h-6 group-has-focus-visible:visible group-has-focus-visible:opacity-100 group-hover:z-10 group-hover:visible group-hover:opacity-100 group-last:left-auto group-last:right-0 group-data-[state=closed]:hidden group-data-[state=open]:visible group-data-[state=open]:opacity-100">
                    {item.children.map((c) => (
                      <li key={c.label} className="last:*:border-b-0">
                        <NavLink href={c.href} className="block border-b border-ink/10 py-3 font-heading text-[19px] leading-tight font-bold transition-[color,padding] hover:pl-2 hover:text-signal" activeClassName="text-brand-dark">
                          {c.label}
                        </NavLink>
                      </li>
                    ))}
                  </ul>
                )}
              </NavItem>
            ))}
          </ul>
        </nav>
        <MobileMenu />
      </div>
    </header>
  );
}
