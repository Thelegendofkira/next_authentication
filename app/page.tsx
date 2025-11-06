
import { getServerSession } from "next-auth";
import { signIn, signOut } from "next-auth/react";
import Image from "next/image";
import { SignOutButton,SigninButton } from "./component";

export default async function Home() {
  const session=await getServerSession();
  return (
    <div>
     {session?.user!=null?<SignOutButton/>:<SigninButton/>}
      {JSON.stringify(session)}
    </div>
    
  )
}






