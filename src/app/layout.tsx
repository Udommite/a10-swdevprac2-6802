import type { Metadata } from "next";
import { getServerSession } from "next-auth";
import TopMenu from "@/components/TopMenu";
import { authOptions } from "@/app/api/auth/[...nextauth]/authOptions";
import NextAuthProvider from "@/providers/NextAuthProvider";
import ReduxProvider from "@/redux/ReduxProvider";
import "./globals.css";

export const metadata: Metadata = {
  title: "Venue Explorer",
  description: "Browse and book memorable venues.",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const session = await getServerSession(authOptions);

  return (
    <html lang="en">
      <body>
        <ReduxProvider>
          <NextAuthProvider session={session}>
            <TopMenu />
            <main className="min-h-screen pt-[50px]">{children}</main>
          </NextAuthProvider>
        </ReduxProvider>
      </body>
    </html>
  );
}
