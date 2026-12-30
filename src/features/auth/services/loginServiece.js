import { useEffect } from "react";

const loginService = async (email, password) => {
    try{
        const response = await fetch("http://localhost:3000/api/v1/auth/login", {
            method: "POST",
            headers: {
                'Content-Type': "application/json"
            },
            body: JSON.stringify({
                email,
                password
            })
        });
        const data = await response.json();
        return data;
    }catch (e){
        throw new Error(data.message || `Sign in failed (${response.status}).`);
    }
}

export default loginService;
