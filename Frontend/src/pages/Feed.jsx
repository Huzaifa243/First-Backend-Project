import React, { useState,useEffect } from 'react'
import axios from 'axios'

const Feed = () => {

    const [posts, setPosts] = useState([
        {
            _id: "1",
            image:"https://plus.unsplash.com/premium_photo-1773277358595-bf62436f9aea?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwxNTF8fHxlbnwwfHx8fHw%3D",
            caption: "Beautiful scenary",
        }
])


    useEffect(() => { // iske zarye me data backend se frontend pe bhej raha hu.

        axios.get("http://localhost:3000/posts")
        .then((res)=>{

            setPosts(res.data.posts)
            
        })

    },[]) // axios.get batata h k ek api hum call karne wale h uski method kya rahegi get method rahegi.

  return (

    <section className='feed-section'>
        {
            posts.length > 0 ? (
                posts.map((post) => (
                    <div key = {post._id} className='post-card'>
                        <img src={post.image} alt={post.caption} />
                        <p>{post.caption}</p>
                    </div>
                ))
            ) : (
                <h1>No Posts Available</h1>
            )
        }
        

    </section>
  )
}

export default Feed
