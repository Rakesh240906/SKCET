// // import logo from './logo.svg';
// import './App.css';

// // import Button from "./components/Button";
// import {BrowserRouter, Routes,  Route} from 'react-router-dom';
// import Home from './Pages/Home';
// import About from './Pages/About';
// function App() {  // npm install react-router-dom (for BrowserRouter)
//   return (
//     <div>
//         {/* <Button /> */} 
//         {/* <h1>Hello</h1> */}
//         <BrowserRouter>
//            <Routes>
//               <Route path='/' element = {<Home />}/>
//               <Route path='/about' element = {<About />}/>
//            </Routes>
//         </BrowserRouter>
//     </div>
//   );
// }

// export default App;

import React from 'react'
import {Provider} from 'react-redux'
import { store } from './store'

function About() {
  return (
    <div>
      <Provider store={store}>
        <h1>HI</h1>
      </Provider>
    </div>
  )
}

export default About