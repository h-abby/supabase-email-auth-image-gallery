import React, {useState, useEffect, createContext,useContext} from 'react'
import { supabase } from '../supabaseClient'
import { data } from 'react-router';
import { v4 as uuidv4 } from 'uuid';

const AuthContext = createContext();

export function AuthContextProvider({children}) {
  const [session, setSession] = useState(undefined)
  const [images,setImages] = useState([])
  
  const signUpUser = async (email, password) => {
   
    const {data, error} = await supabase.auth.signUp({
      email: email,
      password: password
    })

    if (error) {
      const err = error.message
      return {success: false, msg:err}
    }
    else {
      return {success: true, data}
    }
  

  }

  const signInUser = async (email,password) => {

    try {
      const {data, error} = await supabase.auth.signInWithPassword({
        email,
        password
      })
      if (error) {
        console.log(error)
        return {success: false, error}
      }
      else {
        return {success: true, data}
      }
    } catch (error) {
      return {
        success: false,
        error: "An unexpected error occured.Please try again"
      }
    }
  }
  const signOut = async () => {
    const {error} = await supabase.auth.signOut()

    if (error) {
      console.log(error)
    }
  } 
  const uploadImg = async (img) => {
    const {data, error} = await supabase 
     .storage
     .from('images')
     .upload(session?.user?.id + '/' + uuidv4(), img)

     if (error) {
      const msg = error.message 
      return {success: false, error: msg}
     }
     else {
      return {success: true, data}
     }
  }
  const getImages = async () => {
    const {data, error} = await supabase
     .storage 
     .from('images')
     .list(session?.user?.id + '/' , {
      limit: 100,
      offset: 0,
      sortBy: {column: 'name', order: 'asc'}
     })

     if (data) {
      setImages(data)
     }
     else {
      console.log(error)
     }

  }
  const deleteImg = async (img) => {
    const {error} = await supabase
    .storage
    .from('images')
    .remove(session?.user?.id + '/' + img)
    if(error) {
      console.log(error)
    }
    else {
      getImages()
    }
  }
  useEffect(()=> {
    supabase.auth.getSession().then(({data: {session}})=> {
      setSession(session)
    })
    supabase.auth.onAuthStateChange((_event, session)=> {
      setSession(session)
    })
  },[])
  useEffect(()=> {
    if (session) {
      getImages()
    }
  },[session])

  return (
    <AuthContext.Provider value={{
    session,
    signUpUser,
    signInUser, 
    signOut, 
    uploadImg,
    getImages, 
    images,
    deleteImg
     }}>
      {children}
    </AuthContext.Provider>
  )
}
export const UserAuth = () => {
    return useContext(AuthContext)
}
