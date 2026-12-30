import { use, useEffect, useState } from "react";
import loginService from "../services/loginServiece";
import { useNavigate } from "react-router-dom";

const useLoginController = () => {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [message,setMessage] = useState("");
    const navigate = useNavigate()

    const handleLogin = async () => {
        console.log(email, password)
        let data = await loginService(email,password)
        setMessage((prev)=>data.message);
        if(data.success){
            window.localStorage.setItem("token", data.token);
            window.localStorage.setItem("user", JSON.stringify(data.user));
            navigate("/");
        }
    }

    const handleSubmit =  (e) => {
        e.preventDefault()
        handleLogin();
    }
     const handleEmailChange = (e) => {
        setEmail(() => e.target.value);
    }
    
    const handlePasswordChange = (e) => {
        setPassword(() => e.target.value);
    }

    return {handleSubmit, handleEmailChange, handlePasswordChange, message};
}

export default useLoginController;