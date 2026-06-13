import { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function Login() {
  const [role, setRole] = useState('user');
  const [isSignup, setIsSignup] = useState(false);
  const navigate = useNavigate();

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [locality, setLocality] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const handleSignup = async () => {
    try {
      if (password !== confirmPassword) {
        return alert('Passwords do not match');
      }

      await axios.post('http://localhost:5000/api/auth/signup', {
        name,
        email,
        phone,
        locality,
        password,
      });

      alert('Account Created Successfully');
      setIsSignup(false);
    } catch (err) {
      alert(err.response?.data?.message || 'Signup Failed');
    }
  };

  const handleLogin = async () => {
    try {
      const res = await axios.post('http://localhost:5000/api/auth/login', {
        email,
        password,
      });

      localStorage.setItem('token', res.data.token);
      localStorage.setItem('user', JSON.stringify(res.data.user));

      alert('Login Successful');
      navigate('/');
    } catch (err) {
      alert(err.response?.data?.message || 'Login Failed');
    }
  };

  return (
    <>

      <section
        style={{
          minHeight: '100vh',
          background: '#f8fff8',
          padding: '30px 8%',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1.1fr 0.9fr',
            background: 'white',
            borderRadius: '35px',
            overflow: 'hidden',
            width: '100%',
            maxWidth: '1400px',
            boxShadow: '0 20px 50px rgba(0,0,0,0.12)'
          }}
        >
          <div style={{ position: 'relative' }}>
            <img
              src='https://images.unsplash.com/photo-1542838132-92c53300491e'
              alt='warehouse'
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover'
              }}
            />

            <div
              style={{
                position: 'absolute',
                inset: 0,
                background: 'linear-gradient(rgba(23,23,79,0.4),rgba(23,23,79,0.7))',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'flex-end',
                padding: '50px',
                color: 'white'
              }}
            >
              <h1 style={{ fontSize: '52px', fontFamily: 'Poppins,sans-serif' }}>
                Grocery Hub
              </h1>
              <p style={{ fontSize: '18px', lineHeight: '1.8' }}>
                Connecting customers directly with trusted warehouse inventory.
              </p>
            </div>
          </div>

          <div style={{ padding: '45px 55px' }}>
            <span style={{ color: '#4caf50', fontWeight: '700', letterSpacing: '2px' }}>
              WELCOME BACK
            </span>

            <h2
              style={{
                color: '#17174f',
                fontSize: '36px',
                marginTop: '10px',
                fontFamily: 'Poppins,sans-serif'
              }}
            >
              {isSignup ? 'Create Account' : 'Login Account'}
            </h2>

            <div
              style={{
                display: 'flex',
                background: '#f4f8f4',
                borderRadius: '50px',
                padding: '6px',
                marginTop: '20px',
                marginBottom: '20px'
              }}
            >
              <button
                onClick={() => setRole('user')}
                style={{
                  flex: 1,
                  border: 'none',
                  padding: '14px',
                  borderRadius: '50px',
                  background: role === 'user' ? '#4caf50' : 'transparent',
                  color: role === 'user' ? 'white' : '#17174f',
                  fontWeight: '700',
                  cursor: 'pointer'
                }}
              >
                User
              </button>

              <button
                onClick={() => setRole('manager')}
                style={{
                  flex: 1,
                  border: 'none',
                  padding: '14px',
                  borderRadius: '50px',
                  background: role === 'manager' ? '#17174f' : 'transparent',
                  color: role === 'manager' ? 'white' : '#17174f',
                  fontWeight: '700',
                  cursor: 'pointer'
                }}
              >
                Manager
              </button>
            </div>

            {role === 'user' ? (
              <>
                {isSignup && (
                  <>
                    <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'12px', marginBottom:'15px' }}>
                      <input value={name} onChange={(e)=>setName(e.target.value)} type='text' placeholder='Full Name' style={{ padding:'14px', borderRadius:'15px', border:'1px solid #ddd' }} />
                      <input value={phone} onChange={(e)=>setPhone(e.target.value)} type='tel' placeholder='Phone Number' style={{ padding:'14px', borderRadius:'15px', border:'1px solid #ddd' }} />
                    </div>
                    <input value={locality} onChange={(e)=>setLocality(e.target.value)} type='text' placeholder='Locality / Area' style={{ width:'100%', padding:'14px', marginBottom:'12px', borderRadius:'15px', border:'1px solid #ddd' }} />
                  </>
                )}
                <input value={email} onChange={(e)=>setEmail(e.target.value)} type='email' placeholder='Email Address' style={{ width:'100%', padding:'14px', marginBottom:'15px', borderRadius:'15px', border:'1px solid #ddd' }} />
                <input value={password} onChange={(e)=>setPassword(e.target.value)} type='password' placeholder='Password' style={{ width:'100%', padding:'14px', marginBottom:'15px', borderRadius:'15px', border:'1px solid #ddd' }} />
                {isSignup && (
                  <input value={confirmPassword} onChange={(e)=>setConfirmPassword(e.target.value)} type='password' placeholder='Confirm Password' style={{ width:'100%', padding:'14px', marginBottom:'15px', borderRadius:'15px', border:'1px solid #ddd' }} />
                )}
                <button onClick={isSignup ? handleSignup : handleLogin} style={{ width:'100%', padding:'16px', border:'none', borderRadius:'50px', background:'linear-gradient(90deg,#4caf50,#2e7d32)', color:'white', fontWeight:'700', cursor:'pointer' }}>
                  {isSignup ? 'Create Account' : 'Login'}
                </button>

                <button style={{ width:'100%', padding:'16px', marginTop:'15px', borderRadius:'50px', border:'1px solid #ddd', background:'white', fontWeight:'700', cursor:'pointer' }}>
                  Continue with Google
                </button>

                <p style={{ marginTop:'25px', color:'#666' }}>
                  {isSignup ? 'Already have an account?' : 'New customer?'}
                  <span
                    onClick={() => setIsSignup(!isSignup)}
                    style={{
                      color:'#4caf50',
                      fontWeight:'700',
                      marginLeft:'6px',
                      cursor:'pointer'
                    }}
                  >
                    {isSignup ? 'Login' : 'Create Account'}
                  </span>
                </p>
              </>
            ) : (
              <>
                <input type='text' placeholder='Employee ID' style={{ width:'100%', padding:'14px', marginBottom:'15px', borderRadius:'15px', border:'1px solid #ddd' }} />
                <input type='password' placeholder='Manager Password' style={{ width:'100%', padding:'14px', marginBottom:'15px', borderRadius:'15px', border:'1px solid #ddd' }} />

                <button
                  onClick={() => navigate('/admin')}
                  style={{ width:'100%', padding:'16px', border:'none', borderRadius:'50px', background:'linear-gradient(90deg,#17174f,#222266)', color:'white', fontWeight:'700', cursor:'pointer' }}
                >
                  Manager Login
                </button>

                <p style={{ marginTop:'20px', color:'#666' }}>
                  Manager accounts are created only by the organization.
                </p>
              </>
            )}
          </div>
        </div>
      </section>

    </>
  );
}

export default Login;