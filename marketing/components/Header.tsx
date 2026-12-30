import Image from "next/image";
import Link from "next/link";
import { FiChevronDown } from "react-icons/fi";
import { nav } from "../site";
import { LineButton } from "./LineButton";
import { MobileMenu } from "./MobileMenu";
import { NavItem } from "./NavItem";
import { NavLink } from "./NavLink";

const TOP = "flex cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-full px-3 py-2 text-[15px] font-semibold transition-colors hover:bg-alt min-[1400px]:px-4 min-[1400px]:text-base";

export function Header() {
  return (
    <header className="sticky top-0 z-40 bg-page/85 text-fg shadow-[0_1px_0_var(--color-line)] backdrop-blur-md">
      <div className="mx-auto flex h-[76px] w-[88%] max-w-[1500px] items-center justify-between xl:h-[86px] xl:w-[92%]">
        <Link href="/" className="shrink-0">
          <Image src="/images/brand/logo-header.png" alt="Tekcel" width={483} height={168} sizes="161px" loading="eager" className="w-[161px]" />
        </Link>
        <nav aria-label="Main" className="hidden xl:block">
          <ul className="flex items-center gap-0.5">
            {nav.map((item) => (
              <NavItem key={item.label}>
                {item.button ? (
                  <LineButton href={item.href ?? "/"} on="white" filled={item.button === "solid"} className="ml-2 px-4! py-2! text-sm tracking-[1px]! whitespace-nowrap min-[1400px]:px-5! min-[1400px]:text-[15px]">{item.label}</LineButton>
                ) : item.href ? (
                  <NavLink href={item.href} className={TOP} activeClassName="bg-tint text-accent">
                    {item.label}
                    {item.children && <FiChevronDown aria-hidden className="size-2.5" />}
                  </NavLink>
                ) : (
                  <button type="button" aria-haspopup="true" className={TOP}>
                    {item.label}
                    <FiChevronDown aria-hidden className="size-2.5" />
                  </button>
                )}
                {/* focus-visible, not focus-within: a mouse click must not keep the menu open. The ::before bridges the gap for the mouse. */}
                {item.children && (
                  <ul className="invisible absolute -left-2 top-full mt-3 w-[290px] rounded-3xl border border-line bg-card p-2.5 text-fg opacity-0 shadow-[0_30px_60px_-24px_rgb(31_48_96/.4)] transition-opacity before:absolute before:inset-x-0 before:-top-5 before:h-5 group-has-focus-visible:visible group-has-focus-visible:opacity-100 group-hover:z-10 group-hover:visible group-hover:opacity-100 group-last:left-auto group-last:right-0 group-data-[state=closed]:hidden group-data-[state=open]:visible group-data-[state=open]:opacity-100">
                    {item.children.map((c) => (
                      <li key={c.label}>
                        <NavLink href={c.href} className="block rounded-2xl px-4 py-2.5 font-semibold transition-colors hover:bg-tint hover:text-accent" activeClassName="text-accent">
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
