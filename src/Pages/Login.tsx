import React, { useEffect, useState } from 'react';
import { useAppDispatch, useAppSelector } from '../Store/hooks/useAppDispatch';
import { login } from '../Store/features/auth/authSlice';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const dispatch = useAppDispatch();
  const [username, setUsername] = useState('');
  const isLoggedIn = useAppSelector((state) => state.auth.isLoggedIn);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!username.trim()) return;
    dispatch(login({ username: username.trim(), isLoggedIn: true }));
  };
  
  const navigate = useNavigate()
  useEffect (() =>{
 if( isLoggedIn && isLoggedIn == true){
       navigate("/")
    }
  }, [isLoggedIn])
   


  return (

<div className="min-vh-100 d-flex align-items-center justify-content-center  p-3"
 style={{
    backgroundImage: "url('/public/assets/csv.jpg')",
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    backgroundRepeat: 'no-repeat',
  }}
>
<form
  onSubmit={handleSubmit}
  className="p-4 rounded shadow w-100"
  style={{
    maxWidth: '400px',
    backgroundColor: 'rgba(255, 255, 255, 0.2)', // translucent white
    backdropFilter: 'blur(30px)', // frosted glass effect
    WebkitBackdropFilter: 'blur(10px)', // Safari support
    border: '1px solid rgba(255, 255, 255, 0.3)',
  }}
>
  <div className='d-flex gap-2 justify-content-center'>
    <img src='../public/assets/logo.png' width={45} height={45}></img>
     <h2 className="text-center mb-4"> Login</h2>
  </div>
 
  <div className="mb-3">
    <input
      type="text"
      className="form-control"
      placeholder="Username"
      value={username}
      onChange={(e) => setUsername(e.target.value)}
      autoFocus
    />
  </div>
  <button type="submit" className="btn buttoncolour w-100">
    Login
  </button>

  <h6 className='text-center mt-4'>  Use the dummy username for login</h6>
</form>

</div>

  );
};

export default Login;
