
import React, { useState } from 'react';
import './App.css';

function App() {

  const [uname, setUname] = useState('');
  const [email, setEmail] = useState('');
  const [upwd, setUpwd] = useState('');
  const [cpwd, setCpwd] = useState('');

  function Form(e) {
    e.preventDefault();

    if (!uname || !email || !upwd || !cpwd) {
      alert("Please fill all fields");
    }
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      alert("Please enter a valid email");
    }
    else if (upwd.length < 5) {
      alert("Password must contain at least 5 characters");
    }
    else if (upwd !== cpwd) {
      alert("Password does not match");
    }
    else {
      alert("Login Successful!");
    }
  }

  function Reset() {
    setUname('');
    setEmail('');
    setUpwd('');
    setCpwd('');
  }

  return (
    <div className="container">

      <div className="form-box">

        <h1>Form Validation</h1>
        <p className="subtitle">Please enter your details</p>

        <form onSubmit={Form}>

          <label>Username</label>
          <input
            type="text"
            value={uname}
            placeholder="Enter username"
            onChange={(e) => setUname(e.target.value)}
          />

          <label>Email</label>
          <input
            type="email"
            value={email}
            placeholder="Enter email"
            onChange={(e) => setEmail(e.target.value)}
          />

          <label>Password</label>
          <input
            type="password"
            value={upwd}
            placeholder="Enter password"
            onChange={(e) => setUpwd(e.target.value)}
          />

          <label>Confirm Password</label>
          <input
            type="password"
            value={cpwd}
            placeholder="Confirm password"
            onChange={(e) => setCpwd(e.target.value)}
          />

          <button type="submit">Login</button>

          <button type="button" className="reset-btn" onClick={Reset}>
            Reset
          </button>

        </form>

      </div>

    </div>
  );
}

export default App;
