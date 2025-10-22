import React from "react";
import { ThemeProvider } from "styled-components";
import { useSelector } from "react-redux";

/**
 * Reads `darkTheme` from Redux and provides { mode: 'light' | 'dark' }
 * to styled-components ThemeProvider.
 */
export default function DarkThemeProvider({ children }) {
  const darkTheme = useSelector((state) => state.darkTheme);
  const mode = darkTheme ? "dark" : "light";

  return <ThemeProvider theme={{ mode }}>{children}</ThemeProvider>;
}
