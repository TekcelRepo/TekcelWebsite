import Image from "next/image";
import Link from "next/link";
import { FaChevronDown } from "react-icons/fa6";
import { nav } from "../site";
import { MobileMenu } from "./MobileMenu";
import { NavItem } from "./NavItem";
import { NavLink } from "./NavLink";

const TOP = "flex items-center gap-1.5 whitespace-nowrap py-2 text-[15px] font-bold tracking-[1px] transition-colors hover:text-brand min-[1400px]:text-base min-[1400px]:tracking-[2px]";

export function Header() {
  return (
    <header className="relative z-40 bg-header text-paper">
      <div className="mx-auto flex h-[86px] w-[85%] max-w-[1600px] items-center justify-between xl:h-[106px] xl:w-[88.75%]">
        <Link href="/" className="shrink-0">
          <Image src="/images/brand/logo.png" alt="Tekcel" width={161} height={56} loading="eager" unoptimized />
        </Link>
        <nav aria-label="Main" className="hidden xl:block">
          <ul className="flex gap-5 min-[1400px]:gap-7">
            {nav.map((item) => (
              <NavItem key={item.label}>
                {item.href ? (
                  <NavLink href={item.href} className={TOP} activeClassName="text-brand underline decoration-2 underline-offset-8">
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
                  <ul className="invisible absolute -left-3.5 top-full mt-[17px] w-[275px] border-t-[3px] border-ink bg-paper py-5 text-ink opacity-0 shadow-lg transition-opacity before:absolute before:inset-x-0 before:-top-5 before:h-5 group-has-focus-visible:visible group-has-focus-visible:opacity-100 group-hover:z-10 group-hover:visible group-hover:opacity-100 group-last:left-auto group-last:right-0 group-data-[state=closed]:hidden group-data-[state=open]:visible group-data-[state=open]:opacity-100">
                    {item.children.map((c) => (
                      <li key={c.label}>
                        <NavLink href={c.href} className="mx-3.5 block px-5 py-1.5 font-bold tracking-[1.5px] transition-colors hover:bg-brand hover:text-white" activeClassName="text-brand-dark underline decoration-2 underline-offset-8">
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
