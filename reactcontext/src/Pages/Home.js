import React from 'react'
import { Link } from 'react-router-dom'
import { LazyLoadImage } from 'react-lazy-load-image-component';
import 'react-lazy-load-image-component/src/effects/blur.css';
import { lazy } from 'react';
import { Suspense } from 'react';
import Loading from '../components/Loading';

const Button2 = lazy(()=> import('../components/Button2'))
function Home() {
    const MyImage = ({ image }) => (
    <LazyLoadImage
    src={'./logo192.png'} 
    effect="blur"
    wrapperProps={{
        style: {transitionDelay: "1s"},
    }}
    />
);
  return (
    <Suspense fallback = {<Loading />}> {/*when there is a lazy loading component, wrap it in Suspense*/}
        {/* <a href='/about'>  Go to About</a> */}
        <Link id='link' to='/about'> About</Link>
        <h1>Home Page</h1>
        <MyImage />
        <Button2 />
    </Suspense>
  )
}

export default Home


