import type { Metadata } from "next";
import { Playfair_Display, Poppins } from "next/font/google";
import "./globals.css";
import { Toaster } from "sonner";
import SessionProviderWrapper from "@/components/providers/session-provider";
import { siteUrl } from "@/lib/site-url";

const headingFont = Playfair_Display({
  variable: "--font-playfair-display",
  subsets: ["latin"],
});

const bodyFont = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {

  title: {
    default: "Royal Zahra | Premium Gifts & Luxury Hampers",
    template: "%s | Royal Zahra",
  },


  description:
    "Shop premium gift bags, gift boxes, anniversary gifts and customized hampers at Royal Zahra.",

  robots:{
 index:true,
 follow:true,
},
  keywords:[
    "Royal Zahra",
    "Royal Zahra Pakistan",
    "premium gifts Pakistan",
    "gift boxes Pakistan",
    "luxury hampers Pakistan",
    "birthday gifts Pakistan",
    "anniversary gifts Pakistan",
    "customized gifts Pakistan",
  ],


  authors:[
    {
      name:"Royal Zahra"
    }
  ],


  creator:"Royal Zahra",


  publisher:"Royal Zahra",

  metadataBase: new URL(siteUrl),

  openGraph:{


    title:
    "Royal Zahra | Premium Gifts & Luxury Hampers",


    description:
    "Discover premium gift boxes, hampers and customized gifts for every special moment.",


    siteName:
    "Royal Zahra",


    images:[
      {
        url:
        "/images/RoyalZahralogo.png",

        width:1200,

        height:630,

        alt:
        "Royal Zahra Logo"
      }
    ],


    locale:
    "en_PK",


    type:
    "website",


  },



  twitter:{


    card:
    "summary_large_image",


    title:
    "Royal Zahra | Premium Gifts & Luxury Hampers",


    description:
    "Premium gift bags, gift boxes, hampers and customized gifts in Pakistan.",


    images:[
      "/images/RoyalZahralogo.png"
    ]


  },



  icons:{


    icon:[
      {
        url:"/icon.png",
        type:"image/png"
      }
    ],


    shortcut:
    "/icon.png",


    apple:
    "/icon.png",


  },


};
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${headingFont.variable} ${bodyFont.variable} h-full antialiased`}
    >
      <body className="min-h-screen overflow-x-hidden bg-[#FAF7F2] font-sans text-[#111111]">
        <SessionProviderWrapper>
            {children}
        </SessionProviderWrapper> 
        <Toaster position="top-right" richColors />
      </body>
    </html>
  );
}