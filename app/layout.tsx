import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "sonner";
import SessionProviderWrapper from "@/components/providers/session-provider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {

  title: {
    default: "Royal Zahra | Luxury Fashion & Beauty Store",
    template: "%s | Royal Zahra",
  },


  description:
    "Royal Zahra is Pakistan's premium online store for luxury perfumes, fashion, jewelry, makeup, and accessories.",

  robots:{
 index:true,
 follow:true,
},
  keywords:[
    "Royal Zahra",
    "Royal Zahra Pakistan",
    "online shopping Pakistan",
    "luxury perfumes Pakistan",
    "women fashion Pakistan",
    "jewelry Pakistan",
    "makeup Pakistan",
    "beauty products Pakistan",
  ],


  authors:[
    {
      name:"Royal Zahra"
    }
  ],


  creator:"Royal Zahra",


  publisher:"Royal Zahra",


  metadataBase:
    new URL(
      "https://your-domain.com"
    ),



  openGraph:{


    title:
    "Royal Zahra | Luxury Fashion & Beauty Store",


    description:
    "Shop premium perfumes, fashion, jewelry, makeup and accessories at Royal Zahra.",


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
    "Royal Zahra | Luxury Fashion & Beauty Store",


    description:
    "Premium perfumes, fashion, jewelry and beauty products in Pakistan.",


    images:[
      "/images/RoyalZahralogo.png"
    ]


  },



  icons:{


    icon:[
      {
        url:"/images/favicon1.png",
        type:"image/png"
      }
    ],


    shortcut:
    "/images/favicon1.png",


    apple:
    "/images/favicon1.png",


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
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-screen overflow-x-hidden bg-gray-100">
        <SessionProviderWrapper>
            {children}
        </SessionProviderWrapper> 
        <Toaster position="top-right" richColors />
      </body>
    </html>
  );
}