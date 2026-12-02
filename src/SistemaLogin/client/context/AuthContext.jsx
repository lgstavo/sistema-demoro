import { createContext, useState } from "react";
import api from '../services/api.js';
import sha256 from '../utils/hash.jsx';

export const AuthContext = createContext();

function getSession() {
    const token = localStorage.getItem("@Auth:token");
    const user = localStorage.getItem("@Auth:user");

    if(!token || !user){
        return null;
    }
    else {
        api.defaults.headers.common["Authorization"] = `Bearer ${token}`;
    }

    try{
        const obj = JSON.parse(user);
        return obj
    }
    catch (err){
        localStorage.removeItem("@Auth:token");
        localStorage.removeItem("@Auth:user");
        delete api.defaults.headers.common["Authorization"];
        console.log(err);

        return null;
    }

}


export const AuthProvider = ({ children }) => {

    const [user, setUser] = useState(getSession);

    const signIn = async (email, password) => {

        const response = await api.post("/auth/login", {
            email,
            password
        });

        const { token, user } = response.data;

        setUser(user);
        api.defaults.headers.common["Authorization"] = `Bearer ${token}`;


        localStorage.setItem("@Auth:token", token);
        localStorage.setItem("@Auth:user", JSON.stringify(user));

        return user;
    };

    const signOut = () => {
        localStorage.removeItem("@Auth:token");
        localStorage.removeItem("@Auth:user");

        delete api.defaults.headers.common["Authorization"];

        setUser(null)
    };


    return (
        <AuthContext.Provider value={{
            user, signIn, signOut
        }}>
            {children}
        </AuthContext.Provider>
    )

}