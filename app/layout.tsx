import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Best Canvas Ever - Simple Notes App",
  description: "A simple, fast notes application for non-designers and fast movers. Edit notes, change text colors, and share with friends.",
  keywords: ["notes", "editor", "canvas", "text editor"],
  authors: [{ name: "Best Canvas Ever Team" }],
  viewport: "width=device-width, initial-scale=1",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#111827" },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}): JSX.Element {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
                function updateTheme() {
                  if (mediaQuery.matches) {
                    document.documentElement.classList.add('dark');
                  } else {
                    document.documentElement.classList.remove('dark');
                  }
                }
                updateTheme();
                mediaQuery.addEventListener('change', updateTheme);
              })();
            `,
          }}
        />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
