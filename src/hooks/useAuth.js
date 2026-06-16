import { useEffect, useState} from "react";
import {getCurrentUser} from ".. / api/ auth";

export default function useAuth() {
    const [user, setUser] = useState(null); 

    useEffect(() => {
        getCurrentUser()
        .then (setUser)
        .catch (() => setUser(null));

    },
    []); 

    return user; 

}