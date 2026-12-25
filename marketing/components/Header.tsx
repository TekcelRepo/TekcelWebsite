import Image from "next/image";
import Link from "next/link";
import { FaChevronDown } from "react-icons/fa6";
import { nav } from "../site";
import { MobileMenu } from "./MobileMenu";
import { NavItem } from "./NavItem";
import { NavLink } from "./NavLink";

const TOP = "flex cursor-pointer items-center gap-1.5 whitespace-nowrap relative px-2.5 py-2 text-[15px] font-semibold transition-colors after:absolute after:inset-x-2.5 after:bottom-0 after:h-0.5 after:origin-left after:scale-x-0 after:bg-(image:--glow) after:transition-transform after:duration-300 hover:after:scale-x-100 min-[1400px]:px-4 min-[1400px]:text-base";

export function Header() {
  return (
    <header className="sticky top-0 z-40 bg-page/85 text-fg shadow-[0_1px_0_var(--color-line)] backdrop-blur-md">
      <div className="mx-auto flex h-[76px] w-[88%] max-w-[1500px] items-center justify-between xl:h-[86px] xl:w-[92%]">
        <Link href="/" className="shrink-0">
          <Image src="/images/brand/logo.png" alt="Tekcel" width={161} height={56} loading="eager" unoptimized />
        </Link>
        <nav aria-label="Main" className="hidden xl:block">
          <ul className="flex gap-0.5">
            {nav.map((item) => (
              <NavItem key={item.label}>
                {item.href ? (
                  <NavLink href={item.href} className={TOP} activeClassName="text-accent after:scale-x-100">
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
                  <ul className="invisible absolute -left-2 top-full mt-3 w-[290px] rounded-lg border border-line bg-card p-2.5 text-fg opacity-0 shadow-[0_30px_60px_-10px_#000] transition-opacity before:absolute before:inset-x-0 before:-top-5 before:h-5 group-has-focus-visible:visible group-has-focus-visible:opacity-100 group-hover:z-10 group-hover:visible group-hover:opacity-100 group-last:left-auto group-last:right-0 group-data-[state=closed]:hidden group-data-[state=open]:visible group-data-[state=open]:opacity-100">
                    {item.children.map((c) => (
                      <li key={c.label}>
                        <NavLink href={c.href} className="block rounded-md px-4 py-2.5 font-semibold transition-colors hover:bg-tint hover:text-accent" activeClassName="text-accent">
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
      <span aria-hidden className="progress absolute inset-x-0 bottom-0 h-0.5 bg-(image:--glow)" />
    </header>
  );
}
