import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title: { default: "Morang Update | मोरङ अपडेट", template: "%s | Morang Update" },
  description: "मोरङ, सुनसरी र पूर्वी नेपालको ताजा समाचार, सूचना र अपडेट।",
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://morang-update.vercel.app"),
  openGraph: { title: "Morang Update", description: "पूर्वी नेपालको ताजा समाचार", type: "website", locale: "ne_NP" }
};
export default function RootLayout({children}:{children:React.ReactNode}) {
 return <html lang="ne"><body>{children}</body></html>;
}
