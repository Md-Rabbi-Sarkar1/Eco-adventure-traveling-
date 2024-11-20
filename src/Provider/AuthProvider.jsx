import React, { createContext, useEffect, useState } from 'react'
import { createUserWithEmailAndPassword, GoogleAuthProvider, onAuthStateChanged, signInWithEmailAndPassword, signInWithPopup, signOut } from "firebase/auth";
import { auth } from './Firebase';



const provider = new GoogleAuthProvider();

export const  AuthContext = createContext(null)


export default function AuthProvider({ children}) {
    const [loading,SetLoading] =useState(true)
    const [user , setUser] = useState(null)

    const createuserwithemail =(email,password)=>{
      return createUserWithEmailAndPassword (auth,email,password)
    }

    const signinwithemail =async(email,password) =>{
      return signInWithEmailAndPassword (auth,email,password)
    }

    const signInWithGoogle = () =>{
        return signInWithPopup(auth, provider)   
    }
    const logOutAccount =() => {
        return signOut(auth)
    }

     useEffect(()=>{
       const unsubscribe = onAuthStateChanged(auth,currentUser=>{
        SetLoading(true)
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
    SetLoading,
    logOutAccount,
    signinwithemail,
    createuserwithemail
  }

  return (
   <AuthContext.Provider value={authInfo}>
    {children}
   </AuthContext.Provider>
  )
}

