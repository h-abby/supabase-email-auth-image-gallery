import React,{useState} from 'react'
import { UserAuth } from '../context/AuthContext'
import { useNavigate } from 'react-router'

function SignIn() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()
  const {signInUser} = UserAuth();

  const handleSignIn = async (e) => {
    e.preventDefault()
    setLoading(true)

    const result = await signInUser(email, password)
    
    if (result.success) {
      navigate("/images")   
    }
    else {
      setError(result.error)
      setLoading(false)
    }  
  }
  
  return (
    <div className='wrapper'>
      <div className='form-container'>
        <h2>React Supabase auth</h2>
        <form onSubmit={handleSignIn}>
          <input
           type='email'
           placeholder='Email'
           onChange={(e)=> setEmail(e.target.value)}
           />
          <input
           type='password'
           placeholder='Password'
           onChange={(e)=> setPassword(e.target.value)}
           />
          <button type='submit'>Sign In</button>
        </form> 
         {error && (<p style={{color:'darkred'}}>{error}</p>)} 
     </div>
    </div>
  )
}

export default SignIn