import { useState } from "react";

const useLoginController = () => {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleLogin = () => {
        console.log(email, password)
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

    return {handleSubmit, handleEmailChange, handlePasswordChange};
}

export default useLoginController;