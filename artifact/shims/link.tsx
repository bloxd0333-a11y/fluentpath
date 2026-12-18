import type { AnchorHTMLAttributes, ReactNode } from "react";
import { navigate, pathToHash } from "../router";

type Props = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & { href: string; children?: ReactNode; prefetch?: boolean; replace?: boolean; scroll?: boolean };

export default function Link({ href, children, onClick, prefetch: _p, replace, scroll: _s, ...rest }: Props) {
  const external = /^(https?:|mailto:|tel:)/.test(href);
  const target = external ? href : pathToHash(href.split("?")[0]) || "#";
  return (
    <a
      {...rest}
      href={target}
      onClick={(e) => {
        onClick?.(e);
        if (e.defaultPrevented || external || e.metaKey || e.ctrlKey) return;
        e.preventDefault();
        navigate(href, replace);
      }}
    >
      {children}
    </a>
  );
}
