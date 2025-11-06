import NextAuth from "next-auth"
import CredentialsProvider from "next-auth/providers/credentials"
import GoogleProvider from "next-auth/providers/google";
import GitHubProvider from "next-auth/providers/github";
const handler = NextAuth({
  providers: [
  CredentialsProvider({
    
    name: '',
   
    credentials: {
      username: { label: "Username", type: "text", placeholder: "jaideep" },
      password: { label: "Password", type: "password" },
      adminCode :{label: "AdminKey", type:"text"}
    },
    async authorize(credentials, req) {
        
    const username=credentials?.username
    const password=credentials?.password
    console.log(username)
    console.log(password)
     const user={
        name:"jaideep",
        id:"1",
        email:"mjaideep@gmail.com"
     }
   
     if(user){
        return user
     }
     else{
        return null
     }
    
    
    }
  }),
 GoogleProvider({
    clientId: "asd",
    clientSecret: "adfadf"
  }),
  GitHubProvider({
    clientId:"ase",
    clientSecret: "addd"
  })
],
  secret: process.env.NEXTAUTH_SECRET,
  callbacks:{
    async signIn({user}){
        console.log(user.name);
        return true;
    }
   
  }
})
export const GET=handler
export const POST=handler