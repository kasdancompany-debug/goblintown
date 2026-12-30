import Link from "next/link";

type Variant = "gold" | "ghost" | "ink";

type Common = { variant?: Variant; className?: string; children: React.ReactNode };

export function ButtonLink({ href, variant = "gold", className = "", children, ...rest }: Common & { href: string } & Omit<React.ComponentProps<typeof Link>, "href" | "className">) {
  return (
    <Link href={href} className={`btn btn-${variant} ${className}`} {...rest}>
      {children}
    </Link>
  );
}

export function Button({ variant = "gold", className = "", children, type = "button", ...rest }: Common & React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button type={type} className={`btn btn-${variant} ${className}`} {...rest}>
      {children}
    </button>
  );
}
