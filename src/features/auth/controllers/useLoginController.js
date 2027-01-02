import { use, useEffect, useState } from "react";
import loginService from "../services/loginServiece";
import { useNavigate } from "react-router-dom";
import { useProfile } from "../../../shared/contexts/ProfileContext";

const useLoginController = () => {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [message,setMessage] = useState("");
    const navigate = useNavigate()
    const {setProfile} = useProfile();

    const handleLogin = async () => {
        console.log(email, password)
        try {
            const data = await loginService(email,password);
            setMessage(data.message || "");
            if(data.success){
                window.localStorage.setItem("token", data.token);
                setProfile(data.user);
                navigate("/");
            }
        } catch (error) {
            setMessage(error instanceof Error ? error.message : "Sign in failed.");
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