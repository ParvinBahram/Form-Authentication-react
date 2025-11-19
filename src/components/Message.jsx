import { useContext } from "react"
import LoginContext from "./LoginContext";

export default function Message(){
    const{setIsLoggedIn,user}= useContext(LoginContext);

    return(
        <div className="">
            <h1 className="text-white text-right"> عزیز خوش امدین {user.username}</h1>
            <button className="flex items-start border border-white px-2 h-8 rounded-lg text-white"onClick={()=>setIsLoggedIn(false)} >خروج</button>
        </div>
    )
}