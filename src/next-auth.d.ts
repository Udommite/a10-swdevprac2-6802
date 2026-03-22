import { DefaultSession, DefaultUser } from "next-auth";
import "next-auth/jwt";

declare module "next-auth" {
  interface Session {
    user: {
      token?: string;
      _id?: string;
    } & DefaultSession["user"];
  }

  interface User extends DefaultUser {
    token?: string;
    _id?: string;
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    token?: string;
    _id?: string;
    name?: string | null;
    email?: string | null;
  }
}
