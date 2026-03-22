import { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import userLogIn from "@/libs/userLogIn";

export const authOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials.password) {
          return null;
        }

        try {
          const user = await userLogIn(credentials.email, credentials.password);
          return user;
        } catch {
          return null;
        }
      },
    }),
  ],
  session: {
    strategy: "jwt",
  },
  callbacks: {
    async jwt({ token, user }) {
      return user ? { ...token, ...user } : token;
    },
    async session({ session, token }) {
      const sessionUser = session.user as typeof session.user & {
        token?: string;
        _id?: string;
      };

      if (typeof token.name === "string") {
        sessionUser.name = token.name;
      }

      if (typeof token.email === "string") {
        sessionUser.email = token.email;
      }

      if (typeof token.token === "string") {
        sessionUser.token = token.token;
      }

      if (typeof token._id === "string") {
        sessionUser._id = token._id;
      }

      return session;
    },
  },
  secret: process.env.NEXTAUTH_SECRET ?? "a09-dev-secret",
};
