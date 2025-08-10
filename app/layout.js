"use client";
import "./globals.css";
import { useState } from "react";
import { createContext } from "react";

export const AppContext = createContext();

export default function RootLayout({ children }) {

  const [theme, setTheme] = useState("light");

  return (
    <AppContext.Provider value={{ theme, setTheme }}>
      <html lang="en">
        <body>
          <main className={`container ${theme == "dark" ? "isDark" : ""}`}>
            <div className="todo-container">{children}</div>
          </main>
        </body>
      </html>
    </AppContext.Provider>
  );
}
