import React from 'react';
import { FaUserCircle } from 'react-icons/fa';
import { IoHeartCircle } from 'react-icons/io5';
import { MdFoodBank } from 'react-icons/md';

const Navbar = () => {
    return (
        <div>
            <div className="navbar bg-base-100 shadow-sm">
  <div className="flex-1">
   <div className='flex'> <a className=" btn btn-ghost text-primary text-xl"><span><MdFoodBank size={30} /></span>FoodieNear</a></div>
  </div>
  <div className="flex-none">
    <div className="dropdown dropdown-end">
      <div tabIndex={0} role="button" className="btn btn-ghost btn-circle">
        <div className="indicator">
          <IoHeartCircle size={40} color='#EE2E2E'/>
          <span className="badge badge-sm indicator-item">8</span>
        </div>
      </div>
      <div
        tabIndex={0}
        className="card card-compact dropdown-content bg-base-100 z-1 mt-3 w-52 shadow">
        <div className="card-body relative">
          <span className="text-sm">8 Items</span>
         
          <div className="card-actions">
            <button className="btn btn-sm btn-primary btn-block">View reviews</button>
          </div>
        </div>
      </div>
    </div>
    <div className="dropdown dropdown-end">
      <div tabIndex={0} role="button" className="btn btn-ghost btn-circle avatar">
        <div className="w-10 rounded-full">
         <div><FaUserCircle size={40} className=''/> </div>
        </div>
      </div>
      <ul
        tabIndex="-1"
        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
        <li>
          <a className="justify-between">
            Profile
            {/* <span className="badge">New</span> */}
          </a>
        </li>
        <li><a>Settings</a></li>
        <li><a>Logout</a></li>
      </ul>
    </div>
  </div>
</div>
        </div>
    );
};

export default Navbar;