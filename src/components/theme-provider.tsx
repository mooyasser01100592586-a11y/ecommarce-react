"use client"

import * as React from "react"

type Theme = "light" | "dark"

function applyTheme(theme: Theme) {
  document.documentElement.classList.toggle("dark", theme === "dark")
  document.documentElement.style.colorScheme = theme
}

function ThemeProvider({ children }: { children: React.ReactNode }) {
  React.useEffect(() => {
    const media = window.matchMedia("(prefers-color-scheme: dark)")
    const storedTheme = localStorage.getItem("theme")
    const initialTheme: Theme = storedTheme === "dark" || storedTheme === "light"
      ? storedTheme
      : media.matches ? "dark" : "light"

    applyTheme(initialTheme)

    function onSystemThemeChange(event: MediaQueryListEvent) {
      if (!localStorage.getItem("theme")) {
        const theme: Theme = event.matches ? "dark" : "light"
        applyTheme(theme)
      }
    }

    function onStorage(event: StorageEvent) {
      if (event.key !== "theme") return
      const theme: Theme = event.newValue === "dark" ? "dark" : "light"
      applyTheme(theme)
    }

    media.addEventListener("change", onSystemThemeChange)
    window.addEventListener("storage", onStorage)
    return () => {
      media.removeEventListener("change", onSystemThemeChange)
      window.removeEventListener("storage", onStorage)
    }
  }, [])

  return <><ThemeHotkey />{children}</>
}

function isTypingTarget(target: EventTarget | null) {
  if (!(target instanceof HTMLElement)) return false
  return target.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName)
}

function ThemeHotkey() {
  React.useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.defaultPrevented || event.repeat || event.metaKey || event.ctrlKey || event.altKey) return
      if (typeof event.key !== "string" || event.key.toLowerCase() !== "d" || isTypingTarget(event.target)) return
      const theme: Theme = document.documentElement.classList.contains("dark") ? "light" : "dark"
      localStorage.setItem("theme", theme)
      applyTheme(theme)
    }

    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [])

  return null
}

export { ThemeProvider }
