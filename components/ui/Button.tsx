import type {
  AnchorHTMLAttributes,
  ButtonHTMLAttributes,
  ReactNode,
} from "react";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "secondary" | "nav";
type ButtonSize = "default" | "large";

type ButtonBaseProps = {
  children: ReactNode;
  className?: string;
  icon?: ReactNode;
  size?: ButtonSize;
  variant: ButtonVariant;
};

type ButtonLinkProps = ButtonBaseProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "children" | "className"> & {
    href: string;
  };

type ButtonElementProps = ButtonBaseProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children" | "className"> & {
    href?: never;
  };

export function Button(props: ButtonLinkProps | ButtonElementProps) {
  const {
    children,
    className,
    icon,
    size = "default",
    variant,
    ...elementProps
  } = props;

  const sharedClasses =
    "inline-flex items-center justify-between whitespace-nowrap rounded-sm border text-xs no-underline transition duration-200 ease-out focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-4";

  const variantClasses =
    variant === "primary"
      ? "min-h-12 gap-8 border-transparent bg-accent px-4 py-3 text-background"
      : variant === "secondary"
        ? "min-h-12 gap-8 border-border px-4 py-3 text-muted hover:border-muted hover:text-foreground"
        : "gap-4 border-border text-foreground hover:border-accent hover:text-accent";

  const sizeClasses =
    size === "large"
      ? "min-h-48 w-full p-8 text-lg md:min-h-64 md:p-10 md:text-xl lg:min-h-72 lg:p-12 lg:text-2xl"
      : "";

  const classes = cn(sharedClasses, variantClasses, sizeClasses, className);

  const cursorType = variant === "primary" ? "button" : "link";

  const content = (
    <>
      {children}
      {icon !== undefined && <span aria-hidden="true">{icon}</span>}
    </>
  );

  if ("href" in props) {
    return (
      <a
        {...(elementProps as Omit<
          ButtonLinkProps,
          keyof ButtonBaseProps | "href"
        >)}
        href={props.href}
        className={classes}
        data-cursor={cursorType}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      {...(elementProps as Omit<ButtonElementProps, keyof ButtonBaseProps>)}
      type={props.type ?? "button"}
      className={classes}
      data-cursor={cursorType}
    >
      {content}
    </button>
  );
}
