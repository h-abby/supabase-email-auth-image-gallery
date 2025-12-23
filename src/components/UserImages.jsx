import React, {useState} from 'react'
import { UserAuth } from '../context/AuthContext'
import { useNavigate } from 'react-router'

const CDNURL = "https://quazaiupfxsbdbvwlqrh.supabase.co/storage/v1/object/public/images/"

function UserImages() {
  const {session,uploadImg, signOut, getImages,images,deleteImg} = UserAuth()
  const [error, setError] = useState(null)
  const navigate = useNavigate();

  const handleUpload = async (e) => {
    const file = e.target.files[0]
    try {
      const result = await uploadImg(file);
      if (result.success) {
        getImages()
        console.log('img uploaded')
      }
      else {
       setError(result.error)
      }
    } catch (error) {
       console.error('An error occured:', error) // Handle unexpected errors
    }
  }
  return (
    <div className='wrapper'>
     <h3>Welcome, {session?.user?.email}</h3> 
      <input
       type='file'
       id='file-upload'
       className='file-input'
       accept='image/png, image/jpeg' 
       onChange={(e)=> handleUpload(e)}
       />
      <div className='images'>
        {
          images.map(img => {
            return <div className='card' key={CDNURL + session?.user?.id + '/' + img.name}>
            <div className='img-cont'>
              <img src={CDNURL + session?.user?.id + '/' + img.name} alt=''/>
            </div>
              <button className='delete-btn' onClick={()=> deleteImg(img.name)}>Delete image</button>
           </div>
          })
        }
      </div>
      <button onClick={()=>{signOut(); navigate('/') }} className='sign-out-btn'>Sign Out</button>
     
    </div>
  )
}

export default UserImages