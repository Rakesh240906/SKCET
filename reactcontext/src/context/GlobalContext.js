import { createContext, useState } from "react";

// 1. create context 2. Provider 3. useContext
export const GlobalContext = createContext()

function GlobalProvider({children}){
    // let values = {
    //     name : "Rakesh", age : 19
    // }
    let [values,setvalues] = useState("")
    let [list,setlist] = useState([])
    return <GlobalContext.Provider value={
        {
            values, setvalues, list, setlist
        }
    }>
        {children}
    </GlobalContext.Provider>
}

export default GlobalProvider