import { getServerSession } from "next-auth";
import TopMenuItem from "@/components/TopMenuItem";
import { authOptions } from "@/app/api/auth/[...nextauth]/authOptions";

export default async function TopMenu() {
  const session = await getServerSession(authOptions);
  const authTitle = session ? "Sign-Out" : "Sign-In";
  const authPageRef = session ? "/api/auth/signout" : "/api/auth/signin";

  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-sky-900 text-white shadow-md">
      <div className="mx-auto flex h-[50px] w-full items-center justify-between px-4">
        <nav aria-label="Authentication menu" className="flex items-center gap-3">
          <TopMenuItem title={authTitle} pageRef={authPageRef} />
          <TopMenuItem title="My Booking" pageRef="/mybooking" />
        </nav>
        <div className="flex items-center gap-3">
          <span className="font-semibold">Venue Explorer</span>
          <nav aria-label="Top menu">
            <TopMenuItem title="Booking" pageRef="/booking" />
          </nav>
          <img
            src="/img/logo.png"
            alt="Venue Explorer logo"
            className="h-9 w-9 rounded-full object-cover"
          />
        </div>
      </div>
    </header>
  );
}
