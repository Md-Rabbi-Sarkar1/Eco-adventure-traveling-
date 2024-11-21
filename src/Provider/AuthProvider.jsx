import React, { createContext, useEffect, useState } from 'react'
import { createUserWithEmailAndPassword, GoogleAuthProvider, onAuthStateChanged, signInWithEmailAndPassword, signInWithPopup, signOut, updateProfile } from "firebase/auth";
import { auth } from './Firebase';
import { Result } from 'postcss';



const provider = new GoogleAuthProvider();

export const  AuthContext = createContext(null)


export default function AuthProvider({ children}) {
    const [loading,SetLoading] =useState(true)
    const [user , setUser] = useState(null)

    const createuserwithemail =(email,password)=>{
      SetLoading(true);
      return createUserWithEmailAndPassword (auth,email,password)
        
    }

    const signinwithemail =(email,password) =>{
        SetLoading(true)
      return signInWithEmailAndPassword (auth,email,password)
      
      
    }

    const signInWithGoogle = () =>{
      
        SetLoading(true)
        return signInWithPopup(auth, provider) 

    }
    const logOutAccount =() => {
      SetLoading(true)
        return signOut(auth)
        
    }
    const updateprofile =() =>{
     
      const user = auth.currentUser
      return updateProfile(user)
         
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
    createuserwithemail,
    updateprofile,
  }

  return (
   <AuthContext.Provider value={authInfo}>
    {children}
   </AuthContext.Provider>
  )
}

