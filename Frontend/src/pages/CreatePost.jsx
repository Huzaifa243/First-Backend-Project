import React from 'react'
import axios from "axios"
import { useNavigate } from 'react-router-dom'

const CreatePost = () => {

    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault()

        const formData = new FormData(e.target)

        axios.post("http://localhost:3000/create-post", formData)
        .then((res) => {
            // alert("Post Created Successfully")
            e.target.reset()

            navigate("/feed")
        })
    }

  return (
    <section className='create-post-section'>
        <h1>Create post</h1>

        <form onSubmit={handleSubmit} >
            {/* <input type="file" name="image" accept='image/*'/>
             */}
            <label className="file-upload">
                 <input type="file" name="image" accept="image/*" />
                 <span>Choose File</span>
            </label> 
            <input type="text" placeholder='Enter Caption' name="caption" required/>
            <button type='submit'>Submit</button>
        </form>
    </section>
  )
}

export default CreatePost
