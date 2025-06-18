import React, { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

const AllVolunteerNeeds = () => {
    const {user,name} = useContext(AuthContext)
     console.log(name);
    console.log(user)
   
    return (
        <div>
            I'm a Bolunteer
        </div>
    );
};

export default AllVolunteerNeeds;