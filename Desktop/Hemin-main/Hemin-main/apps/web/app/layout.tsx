import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import "../public/assets/css/hemin.css";
import BootstrapClient from "./BootstrapClient";

export const metadata = {
  title: "Hemin ERP",
  description: "Enterprise Resource Planning system for Hemin Business plc"
};

const themeInitScript = `
  (function() {
    const storedTheme = localStorage.getItem('hemin-theme') || 'auto';
    function getPreferredTheme() {
      if (storedTheme !== 'auto') {
        return storedTheme;
      }
      return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    }
    document.documentElement.setAttribute('data-bs-theme', getPreferredTheme());
  })();
`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-bs-theme="light">
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="app-body">
        <BootstrapClient />
        {children}
      </body>
    </html>
  );
}
