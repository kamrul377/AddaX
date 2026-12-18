import type { Metadata, Viewport } from "next";
import "@fontsource-variable/inter";
import "./globals.css";

export const metadata: Metadata = {
  title: "AddaX",
  description: "Anonymous 1-to-1 text and voice message chat.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  interactiveWidget: "resizes-content",
  themeColor: "#0a0e24",
};

// Runs before first paint, so saved theme & mode are applied without a flash
const THEME_SCRIPT = `try{var d=document.documentElement,t=localStorage.getItem("addax-theme"),m=localStorage.getItem("addax-theme-mode");if(t)d.dataset.theme=t;if(m==="light"||m==="dark"){d.dataset.mode=m;d.classList.toggle("dark",m==="dark");}else if(t==="light"){d.dataset.mode="light";d.classList.remove("dark");}else{var sys=matchMedia("(prefers-color-scheme: light)").matches?"light":"dark";d.dataset.mode=sys;d.classList.toggle("dark",sys==="dark");}}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      </head>
      <body>{children}</body>
    </html>
  );
}