import React, { useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
// import { lazy } from 'react'


// const Button2 = lazy(()=> import('../components/Button2'))
function About() {
  const navigate = useNavigate()
  useEffect(()=>{
    setTimeout(()=>{
        navigate("/")
    }, 5000);
  }, [])
  return (
    <div>
        {/* <a href='/'>  Go to Home</a> */}
        <Link id='link' to='/'>Home</Link>
        <h1>About Page</h1>
        {/* <Button2 /> */}
    </div>
  )
}

export default About

