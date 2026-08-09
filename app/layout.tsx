import type { Metadata } from "next";
import "./globals.css";
import "./extended.css";
import "./forms.css";
import "./bookings.css";
import "./net-theme.css";
import { Header, Footer } from "@/components/site";
export const metadata: Metadata = { title: "Kindshell Global | The Global Career Partner for Nurses", description: "Education, licensing and career consulting for global nursing professionals." };
export default function RootLayout({ children }: { children: React.ReactNode }) { return <html lang="en"><body><Header />{children}<Footer /></body></html>; }
