import { GoogleAuthProvider, signInWithPopup } from 'firebase/auth';
import React from 'react';
import { auth } from '../firebase/firebase.init';

const UserLogin = () => {
    const provider = new GoogleAuthProvider()
    const login = () => {
        signInWithPopup(auth, provider)
        .then(res => console.log(res.user))
        .catch(error => console.warn(error))
    }
    return (
        <div>
            <button onClick={login}>Login With Goodle</button>
        </div>
    );
};

export default UserLogin;