import NextAuth from "next-auth"
import GithubProvider from "next-auth/providers/github"
import mongoose from "mongoose";
import User from "@/app/models/User";
import Payment from "@/app/models/Payment";
import connectDB from "@/db/connectDb";

const handler = NextAuth({
  // Configure one or more authentication providers
  providers: [
    GithubProvider({
      clientId: process.env.GITHUB_ID,
      clientSecret: process.env.GITHUB_SECRET,
    }),

    // ...add more providers here
  ],
  callbacks: {
    async signIn({ user, account, profile }) {
      if (account.provider == "github") { // connect to data base
        //check if user already in db
        await connectDB()
        const currentUser = await User.findOne({ email: user.email });
        if (!currentUser) {
          const newUser = new User({
            email: user.email,
            username: user.email.split("@")[0],
          })
          await newUser.save()
        }
        return true; // always return true for existing users too
      }
    },
    async session({ session, user, token }) {
      await connectDB()
      const dbuser = await User.findOne({ email: session.user.email })
      if (dbuser) {
        session.user.name = dbuser.username
      }
      return session
    },
  }
})
export { handler as GET, handler as POST }