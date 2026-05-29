import React, { useEffect } from "react";

export const UserContext = React.createContext();

const UserContextProvider = ({ children }) => {

    const [user, setUser] = React.useState(() => {
        const savedUser = localStorage.getItem("user_session");
        return savedUser ? JSON.parse(savedUser) : {
            "isLoggedIn": false,
            "payload": {
                "name": "",
                "email": ""
            },
            "theme": 'light'
        }
    });

    useEffect(() => {
        if(user && user.isLoggedIn) {
            localStorage.setItem("user_session", JSON.stringify(user));
        } else {
            localStorage.removeItem("user_session");
        }
    }, [user])

    return (
        <UserContext.Provider value={{user, setUser}}>
            { children }
        </UserContext.Provider>
    )
}

export default UserContextProvider;
