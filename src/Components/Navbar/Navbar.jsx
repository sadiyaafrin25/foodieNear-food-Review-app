import { onAuthStateChanged, signOut } from 'firebase/auth';
import React, { useEffect, useState } from 'react';
import { FaUserCircle } from 'react-icons/fa';
import { IoHeartCircle } from 'react-icons/io5';
import { MdFoodBank } from 'react-icons/md';
import { Link } from 'react-router';
import { auth } from '../../Firebase/firebase.config';

const Navbar = () => {
const [user , setUser] = useState(null);

useEffect(()=>{
  const unsubscribe = onAuthStateChanged(auth,( currentUser)=>{
    setUser(currentUser);
  });
  return ()=> unsubscribe(); 
},[]);

const handleLogout = () =>{
  signOut(auth);
}

    return (
        <div>
            <div className="navbar bg-base-100 shadow-sm">
      <div className="flex-1">
        <div className="flex">
         <Link to="/"> <a className="btn btn-ghost text-primary text-xl">
            <MdFoodBank size={30} />
            <span>FoodieNear</span>
          </a></Link>
        </div>
      </div>

      <div className="flex-none">
      
        <div className="dropdown dropdown-end">
          <div tabIndex={0} role="button" className="btn btn-ghost btn-circle">
            <div className="indicator">
              <IoHeartCircle size={40} color="#EE2E2E" />
              <span className="badge badge-sm indicator-item">8</span>
            </div>
          </div>
          <div
            tabIndex={0}
            className="card card-compact dropdown-content bg-base-100 z-1 mt-3 w-52 shadow"
          >
            <div className="card-body relative">
              <span className="text-sm">8 Items</span>
              <div className="card-actions">
                <button className="btn btn-sm btn-primary btn-block">
                  View reviews
                </button>
              </div>
            </div>
          </div>
        </div>

    
        {user ? (
          <div className="dropdown dropdown-end">
            <div
              tabIndex={0}
              role="button"
              className="btn btn-ghost btn-circle avatar"
            >
              <div className="w-10 rounded-full">
                <FaUserCircle size={40} />
              </div>
            </div>
            <ul
              tabIndex={-1}
              className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
            >
              <li>
                <a>Profile</a>
              </li>
              <li>
                <a>Review</a>
              </li>
              <li>
                <button onClick={handleLogout}>Logout</button>
              </li>
            </ul>
          </div>
        ) : (
          <Link to="/auth/login" className="btn btn-primary">
            Login
          </Link>
        )}
      </div>
    </div>
        </div>
    );
};

export default Navbar;