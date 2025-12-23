import React,{useState} from 'react'
import { UserAuth } from '../context/AuthContext'
import { useNavigate, Link } from 'react-router'

function SignUp() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()
  const {signUpUser} = UserAuth()
  
  const handleSignUp = async (e) => {

    e.preventDefault()
    setLoading(true)

    try {
      const {success, msg}= await signUpUser(email,password)
     
      if (success) {
        navigate("/images")
      }
      if (msg) {
        setError(msg)
      }
    } catch (error) {
      console.log('error')
      setError('An unexpected error') // Catch unexpected errors
    } finally {
      setLoading(false)
    }
  }

  return (
     <div className='wrapper'>
      <div className='form-container'>
        <h2>React Supabase auth</h2>
        <p>Already have an account? <Link to='/signin'>Sing in</Link></p>
        <form onSubmit={handleSignUp}>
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
          <button type='submit'>Sign Up</button>
        </form>  
        {error && (<p style={{color:'darkred'}}>{error}</p>)}
      </div>
    </div>
  )
}

export default SignUp