declare namespace clsx {
  type ClassValue = string | bigint | boolean | null | undefined;
  function clsx(...inputs: ClassValue[]): string;
}

declare function clsx(...inputs: clsx.ClassValue[]): string;

export = clsx;
