"use client";

import * as React from "react";
import { ThemeProvider as NextThemesProvider } from "next-themes";

/**
 * A wrapper around next-themes' ThemeProvider
 * @param {React.ComponentProps<typeof NextThemesProvider>} props
 * @returns {JSX.Element} A ThemeProvider component
 */
export function ThemeProvider({
  children,
  ...props
}: React.ComponentProps<typeof NextThemesProvider>) {
  return <NextThemesProvider {...props}>{children}</NextThemesProvider>;
}
