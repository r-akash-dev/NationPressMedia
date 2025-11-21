import React, { useEffect, useState } from 'react'
import { useAppSelector } from '../Store/hooks/useAppDispatch';
import { useDispatch } from 'react-redux';
import { login } from '../Store/features/auth/authSlice';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { FiMenu, FiX } from 'react-icons/fi';
import { BsTable, BsUpload } from 'react-icons/bs'; // Bootstrap-style icons
import { BiLogOut } from 'react-icons/bi';




const Dashboard = () => {

  const dispatch = useDispatch()
  const isLoggedIn = useAppSelector((state) => state.auth.isLoggedIn);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    dispatch(login({ username: '', isLoggedIn: false }));
  };

  const navigate = useNavigate()

  useEffect(() => {
    if (isLoggedIn == false) {
      navigate("/login")
    }
  }, [isLoggedIn])


  const [close, setClose] = useState(true)


  const handleClose = () => {
    setClose(!close)
  }

  return (
    <div>
      <div>

        {/* Desktop Sidebar Layout */}



        <div className="container-fluid d-none d-md-block">
          <div className="row" style={{ height: '100vh', overflow: 'hidden' }}>
            {/* Sidebar */}
            <div
              className={`${close ? 'col-md-3 col-lg-2' : 'col-auto'} bgsidebar d-flex flex-column py-3`}
              style={{ height: '100vh', position: 'sticky', top: 0, overflowY: 'hidden' }}
            >
              {/* Logo and Title */}
              <NavLink to="/csvlist">
                <div className="d-flex align-items-center gap-2 px-3 mb-4">
                  <img src="/assets/logo.png" width={40} height={40} alt="logo" />
                  {close && <h6 className="mb-0 text-white">Nation Press</h6>}
                </div>
              </NavLink>

              {/* Navigation Menu */}
              <nav className="flex-grow-1">
                <ul className="nav flex-column px-2">
                  <li className="nav-item">
                    <NavLink
                      to="/csvlist"
                      className={({ isActive }) =>
                        `nav-link text-white d-flex align-items-center gap-2 ${isActive ? 'active fw-bold' : ''}`
                      }
                    >
                      {close && (
                        <>
                          <BsTable size={13} />
                          <span> Csv Table</span>
                        </>
                      )}
                      {!close && <BsTable size={18} />}
                    </NavLink>
                  </li>
                  <li className="nav-item">
                    <NavLink
                      to="/csv"
                      className={({ isActive }) =>
                        `nav-link text-white d-flex align-items-center gap-2 ${isActive ? 'active fw-bold' : ''}`
                      }
                    >
                      {close && (
                        <>
                          <BsUpload size={13} />
                          <span> Csv Uploader</span>
                        </>
                      )}
                      {!close && <BsUpload size={18} />}
                    </NavLink>
                  </li>
                </ul>
              </nav>

              {/* Logout button at the bottom */}
              <div className=" mt-auto">
                <button className="btn btn-outline-light w-100" onClick={handleSubmit}>
                  {!close && <BiLogOut size={20} />}
                  {close && 'Logout'}
                </button>
              </div>
            </div>

            {/* Main Content Area */}
            <div className={close ? 'col-md-9 col-lg-10' : 'col'} style={{ overflowY: 'auto', height: '100vh' }}>
              {/* Top Navbar */}
              <div className="bg-white shadow-sm rounded border-bottom px-3 py-2 d-flex justify-content-between align-items-center sticky-top">
                <div className="d-flex gap-3 align-items-center">
                  <FiMenu className="cursor-pointer" size={20} onClick={handleClose} />
                  <h4 className="mb-0">Navbar</h4>
                </div>
                <button className="btn btn-sm btn-outline-dark" onClick={handleSubmit}>
                  Logout
                </button>
              </div>

              {/* Scrollable Page Content */}
              <div className="p-3">
                <Outlet />
              </div>
            </div>
          </div>
        </div>



        {/* Mobile Layout */}
        <div className='d-block d-md-none'>
          {close ? (
            <div className="d-flex">
              {/* Fixed Sidebar */}
              <div
                className="bgsidebar text-white d-flex flex-column justify-between"
                style={{
                  width: '70px',
                  height: '100vh',
                  position: 'fixed',
                  top: 0,
                  left: 0,
                  zIndex: 1040, // above content
                }}
              >
                {/* Logo */}
                <div className='p-3'>
                  <img src='/assets/logo.png' width={40} height={40} alt="logo" />
                </div>

                {/* Navigation */}
                <nav className="flex-grow-1 px-2">
                  <ul className="nav flex-column">
                    <li className="nav-item mb-2">
                      <NavLink
                        to="/csvlist"
                        className={({ isActive }) => `nav-link text-white d-flex align-items-center gap-2 ${isActive ? 'active fw-bold' : ''}`}
                      >
                        <BsTable size={18} />
                       
                      </NavLink>
                    </li>
                    <li className="nav-item mb-2">
                      <NavLink
                        to="/csv"
                        className={({ isActive }) => `nav-link text-white d-flex align-items-center gap-2 ${isActive ? 'active fw-bold' : ''}`}
                      >
                        <BsUpload size={18} />
                       
                      </NavLink>
                    </li>
                  </ul>
                </nav>

                {/* Logout */}
                <div className="p-2">
                  <button className="btn btn-outline-light w-100" onClick={handleSubmit}>
                    <BiLogOut size={20} />
                  </button>
                </div>
              </div>

              {/* Main Content */}
              <div
                style={{
                  marginLeft: '70px',
                  width: 'calc(100% - 70px)',
                  height: '100vh',
                  overflowY: 'auto',
                }}
              >
                {/* Top Navbar */}
                <div className='bg-white border-bottom px-3 py-2 d-flex justify-content-between align-items-center sticky-top'>
                  <div className='d-flex gap-3 align-items-center'>
                    <FiMenu size={20} onClick={handleClose} />
                    <h4 className='mb-0'>Navbar</h4>
                  </div>
                  <button className="btn btn-sm btn-outline-dark" onClick={handleSubmit}><BiLogOut size={20} /></button>
                </div>

                {/* Page Content */}
                <div className="p-3">
                  <Outlet />
                </div>
              </div>
            </div>
          ) : (
            // Closed sidebar view
            <>
              <div className='bg-white border-bottom px-3 py-2 d-flex justify-content-between align-items-center sticky-top'>
                <div className='d-flex gap-3 align-items-center'>
                  <FiMenu size={30} onClick={handleClose} />
                  <h4 className='mb-0'>Navbar</h4>
                </div>
    
                <button className="btn btn-sm btn-outline-dark" onClick={handleSubmit}><BiLogOut size={20} /></button>
              </div>
              <div className="p-3">
                <Outlet />
              </div>
            </>
          )}
        </div>


      </div>

    </div>

  )
}

export default Dashboard