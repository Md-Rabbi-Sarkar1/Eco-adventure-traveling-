import React, { createContext, useEffect, useState } from 'react'
import { GoogleAuthProvider, onAuthStateChanged, signInWithPopup } from "firebase/auth";
import { auth } from './Firebase';



const provider = new GoogleAuthProvider();

export const  AuthContext = createContext(null)


export default function AuthProvider({ children}) {
    const [loading,SetLoading] =useState(true)
    const [user , setUser] = useState(null)

    const signInWithGoogle = () =>{
        return signInWithPopup(auth, provider)
      
        
    }

     useEffect(()=>{
       const unsubscribe = onAuthStateChanged(auth,currentUser=>{
            setUser(currentUser)
            SetLoading(false)
        })
        return () =>{
            unsubscribe();
        } 
    },[])

  const authInfo = {
    signInWithGoogle,
    user,
    loading,
    SetLoading
  }

  return (
   <AuthContext.Provider value={authInfo}>
    {children}
   </AuthContext.Provider>
  )
}

