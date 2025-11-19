import {  useState } from "react"
import LoginContext from "./LoginContext";
import Message from "./Message";

export default function LogInForm(){
    const validUser ={username:"parvin", password:"12345"}

    const[form, setForm]= useState({username:"", password:""})
    const [error, setError] = useState("");
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [user, setUser] = useState(null)

    function handleChange(e){
        const {name, value}=e.target
        setForm((prev)=>({...prev, [name]:value}))
    }

    function handleSubmit(e){
         e.preventDefault();
        if(form.username === validUser.username && form.password===validUser.password){
            setIsLoggedIn(true);
            setUser({username:form.username});
           return true;
        }
        
        if(form.username.length <3 || form.username.includes("-")){
            setError("نام کاربری معتبر نیست")
            return false;
        } 

        if(form.password.length < 5 || (!/\d/.test(form.password))){
        setError("رمز عبور اشتباه است")
        return false;
        } 
}

    return(
        <LoginContext.Provider value={{setIsLoggedIn,user}}>
            {!isLoggedIn && (
        <form className="mx-auto p-8 rounded shadow-2xl w-auto max-w-80 text-center" onSubmit={handleSubmit}>
        <div className="flex flex-col mx-auto w-[80%] text-white mb-4">
            <label htmlFor="usernameField" className="block w-full mb-1 text-end pr-2 ">نام کاربری</label>
            <input type="text" name="username" value={form.username} className="field" id="usernameField" onChange={handleChange}/>   

            <label htmlFor="passwordField" className="block w-full mb-1 text-end pr-2" >رمز عبور</label>
            <input type="text" name="password" value={form.password} className="field" id="passwordField"  onChange={handleChange}/>
        </div>
        <button className="flex justify-center h-8 rounded-xl font-bold bg-white mx-auto w-20">ورود</button>
        {error && <p className="text-red-600">{error}</p>}

        </form>
            )}
        {isLoggedIn && <Message />}
        </LoginContext.Provider>
    )
}