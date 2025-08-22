import React, { useState } from 'react';
import { Link, Outlet } from 'react-router-dom';
import AdminLogin from './AdminLogin';

const DashBoard = () => {
  const [login, setLogin] = useState(true);

  if (login) {
    return (
      <section className='container-fluid'>
        <div className='row'>
          

          <div className='col-lg-9'>
            <Outlet />
          </div>
        </div>
      </section>
    );
  } 
  else {
    return <AdminLogin />;
  }
};

export default DashBoard;
