// import './App.css';
// // import {Provider} from 'react-redux'
// // import { store } from './store';
// // import ToDoList from './components/ToDoList';
// import Button from './components/Button';
// // import Button from './components/Button';


// function App() {
//   return (
//     // <Provider store = {store}>
//     //   <div className="App">
//     //     {/* <h1>Hello</h1>
//     //     <Button /> */}
//     //     <ToDoList />
//     //   </div>
//     // </Provider>
//     <div>
//         {/* <Button /> */}
//     </div>
//   );
// }

// export default App;

//API Integration  -->GET (axios.get,fetch)
//                  -->SET(body (axios,fetch),header, querries)


import React, { useEffect, useState } from 'react'

function App() {
  const [imgdata, setimgdata] = useState("");
  async function getData(){
    let obj = {
      name: "Rakesh",
      age: 19
    }
    const res = await fetch("https://api.thecatapi.com/v1/images/search", {
      method: 'POST',
      body: JSON.stringify(obj),
      headers: {
        "college" : "SKCET"
      }
    })
    const data = await res.json()
    console.log(data[0].url);    
    setimgdata(data[0].url)
  }
  useEffect(()=>{
    getData()
  } ,[])
  return (
    <div>
      <img src={imgdata} alt=''></img>
    </div>
  )
}

export default App