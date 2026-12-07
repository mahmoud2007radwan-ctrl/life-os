import "./globals.css"; import { Toaster } from "sonner";
export const metadata={title:"LIFE OS",description:"Personal operating system"};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body><Toaster richColors position="top-right"/>{children}</body></html>}