

// import type { Metadata, Viewport } from "next";
// import "@fontsource-variable/inter";
// import "./globals.css";

// export const metadata: Metadata = {
//   metadataBase: new URL("https://ctgstrangers.vercel.app"),

//   title: {
//     default: "CTG Strangers - Anonymous Chat | AddaX",
//     template: "%s | AddaX",
//   },

//   description:
//     "Looking for CTG Strangers? Connect with new people through AddaX, an anonymous 1-to-1 chat platform. Enjoy free text and voice messaging without registration.",

//   applicationName: "AddaX",

//   keywords: [
//     "CTG Strangers",
//     "CTG Stranger",
//     "Chittagong Strangers",
//     "Chattogram Chat",
//     "CTG Random Chat",
//     "Anonymous Chat",
//     "Anonymous Chat Bangladesh",
//     "Random Chat Bangladesh",
//     "AddaX",
//   ],

//   alternates: {
//     canonical: "/",
//   },

//   openGraph: {
//     type: "website",
//     locale: "en_BD",
//     url: "https://ctgstrangers.vercel.app/",
//     siteName: "AddaX",
//     title: "CTG Strangers - Meet New People | AddaX",
//     description:
//       "Discover CTG Strangers with AddaX. Start anonymous 1-to-1 text and voice conversations with new people.",
//   },

//   twitter: {
//     card: "summary_large_image",
//     title: "CTG Strangers - Anonymous Chat | AddaX",
//     description:
//       "Meet new people through anonymous 1-to-1 text and voice chat on AddaX.",
//   },

//   robots: {
//     index: true,
//     follow: true,
//     googleBot: {
//       index: true,
//       follow: true,
//       "max-image-preview": "large",
//       "max-snippet": -1,
//       "max-video-preview": -1,
//     },
//   },

//   category: "social",
// };

// export const viewport: Viewport = {
//   width: "device-width",
//   initialScale: 1,
//   viewportFit: "cover",
//   interactiveWidget: "resizes-content",
//   themeColor: "#0a0e24",
// };

// // Runs before first paint, so saved theme & mode are applied without a flash
// const THEME_SCRIPT = `try{var d=document.documentElement,t=localStorage.getItem("addax-theme"),m=localStorage.getItem("addax-theme-mode");if(t)d.dataset.theme=t;if(m==="light"||m==="dark"){d.dataset.mode=m;d.classList.toggle("dark",m==="dark");}else if(t==="light"){d.dataset.mode="light";d.classList.remove("dark");}else{var sys=matchMedia("(prefers-color-scheme: light)").matches?"light":"dark";d.dataset.mode=sys;d.classList.toggle("dark",sys==="dark");}}catch(e){}`;

// export default function RootLayout({
//   children,
// }: {
//   children: React.ReactNode;
// }) {
//   return (
//     <html lang="en" suppressHydrationWarning>
//       <head>
//         <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
//       </head>
//       <body>{children}</body>
//     </html>
//   );
// }












// import type { Metadata, Viewport } from "next";
// import "@fontsource/titillium-web/400.css";
// import "@fontsource/titillium-web/600.css";
// import "@fontsource/titillium-web/700.css";
// import "@fontsource/hind-siliguri/400.css";
// import "@fontsource/hind-siliguri/500.css";
// import "@fontsource/hind-siliguri/600.css";
// import "./globals.css";

// export const metadata: Metadata = {
//   metadataBase: new URL("https://ctgstrangers.vercel.app"),

//   title: {
//     default: "CTG Strangers - Anonymous Chat | AddaX",
//     template: "%s | AddaX",
//   },

//   description:
//     "Looking for CTG Strangers? Connect with new people through AddaX, an anonymous 1-to-1 chat platform. Enjoy free text and voice messaging without registration.",

//   applicationName: "AddaX",

//   keywords: [
//     "CTG Strangers",
//     "CTG Stranger",
//     "Chittagong Strangers",
//     "Chattogram Chat",
//     "CTG Random Chat",
//     "Anonymous Chat",
//     "Anonymous Chat Bangladesh",
//     "Random Chat Bangladesh",
//     "AddaX",
//   ],

//   alternates: {
//     canonical: "/",
//   },

//   openGraph: {
//     type: "website",
//     locale: "en_BD",
//     url: "https://ctgstrangers.vercel.app/",
//     siteName: "AddaX",
//     title: "CTG Strangers - Meet New People | AddaX",
//     description:
//       "Discover CTG Strangers with AddaX. Start anonymous 1-to-1 text and voice conversations with new people.",
//   },

//   twitter: {
//     card: "summary_large_image",
//     title: "CTG Strangers - Anonymous Chat | AddaX",
//     description:
//       "Meet new people through anonymous 1-to-1 text and voice chat on AddaX.",
//   },

//   robots: {
//     index: true,
//     follow: true,
//     googleBot: {
//       index: true,
//       follow: true,
//       "max-image-preview": "large",
//       "max-snippet": -1,
//       "max-video-preview": -1,
//     },
//   },

//   category: "social",
// };

// export const viewport: Viewport = {
//   width: "device-width",
//   initialScale: 1,
//   viewportFit: "cover",
//   interactiveWidget: "resizes-content",
//   themeColor: "#0a0e24",
// };

// // Runs before first paint, so saved theme & mode are applied without a flash
// const THEME_SCRIPT = `try{var d=document.documentElement,t=localStorage.getItem("addax-theme"),m=localStorage.getItem("addax-theme-mode");if(t)d.dataset.theme=t;if(m==="light"||m==="dark"){d.dataset.mode=m;d.classList.toggle("dark",m==="dark");}else if(t==="light"){d.dataset.mode="light";d.classList.remove("dark");}else{var sys=matchMedia("(prefers-color-scheme: light)").matches?"light":"dark";d.dataset.mode=sys;d.classList.toggle("dark",sys==="dark");}}catch(e){}`;

// export default function RootLayout({
//   children,
// }: {
//   children: React.ReactNode;
// }) {
//   return (
//     <html lang="en" suppressHydrationWarning>
//       <head>
//         <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
//       </head>
//       <body>{children}</body>
//     </html>
//   );
// }














import type { Metadata, Viewport } from "next";
import "@fontsource/titillium-web/400.css";
import "@fontsource/titillium-web/600.css";
import "@fontsource/titillium-web/700.css";
import "@fontsource/hind-siliguri/400.css";
import "@fontsource/hind-siliguri/500.css";
import "@fontsource/hind-siliguri/600.css";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://ctgstrangers.vercel.app"),

  title: {
    default: "CTG Strangers - Anonymous Chat | AddaX",
    template: "%s | AddaX",
  },

  description:
    "Looking for CTG Strangers? Connect with new people through AddaX, an anonymous 1-to-1 chat platform. Enjoy free text and voice messaging without registration.",

  applicationName: "AddaX",

  keywords: [
    "CTG Strangers",
    "CTG Stranger",
    "Chittagong Strangers",
    "Chattogram Chat",
    "CTG Random Chat",
    "Anonymous Chat",
    "Anonymous Chat Bangladesh",
    "Random Chat Bangladesh",
    "AddaX",
  ],

  alternates: {
    canonical: "/",
  },

  openGraph: {
    type: "website",
    locale: "en_BD",
    url: "https://ctgstrangers.vercel.app/",
    siteName: "AddaX",
    title: "CTG Strangers - Meet New People | AddaX",
    description:
      "Discover CTG Strangers with AddaX. Start anonymous 1-to-1 text and voice conversations with new people.",
  },

  twitter: {
    card: "summary_large_image",
    title: "CTG Strangers - Anonymous Chat | AddaX",
    description:
      "Meet new people through anonymous 1-to-1 text and voice chat on AddaX.",
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },

  category: "social",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  interactiveWidget: "resizes-content",
  themeColor: "#0a0e24",
};

// Helps Google show "AddaX" as the site name instead of "Vercel"
const SITE_JSON = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "AddaX",
  alternateName: ["CTG Strangers", "AddaX CTG Strangers"],
  url: "https://ctgstrangers.vercel.app/",
};

// Runs before first paint, so saved theme & mode are applied without a flash
const THEME_SCRIPT = `try{var d=document.documentElement,t=localStorage.getItem("addax-theme"),m=localStorage.getItem("addax-theme-mode");if(t)d.dataset.theme=t;if(m==="light"||m==="dark"){d.dataset.mode=m;d.classList.toggle("dark",m==="dark");}else if(t==="light"){d.dataset.mode="light";d.classList.remove("dark");}else{var sys=matchMedia("(prefers-color-scheme: light)").matches?"light":"dark";d.dataset.mode=sys;d.classList.toggle("dark",sys==="dark");}}catch(e){}`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(SITE_JSON) }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}