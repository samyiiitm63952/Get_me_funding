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
    async signIn({ user, account, profile, email, credentials }) {
      if(account.provider == "github"){ // connect to data base
        //check if user already in db
        await connectDB()
        const currentUser = await user.findOne({email:email});
        if(!currentUser){
          const newUser = new User({
            email:email,
            username : email.split("@")[0],
          })
          await newUser.save()
          return true;
        }
      }
    },
    async session({session,user,token}){
      const dbuser = await User.find({email:session.user.email})
      session.user.name = dbUser.username
      return session
    },
  }
})
export {handler as GET, handler as POST}