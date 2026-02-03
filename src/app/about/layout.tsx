import type { Metadata } from "next";
import "../globals.css";

export const metadata: Metadata = {
  title: "The blog - About",
  description: "Essa seria a descrição desta página.",
};

export default function RootLayout({ children }: {
    children: React.ReactNode
})
{ 
  return (
    <>
    {children}
    </>
  );
}
