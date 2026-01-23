import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import AuthContext from '../context/AuthContext';
import axios from 'axios';
import { toast } from 'react-toastify';
import { API_URL } from '../config';

const Register = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [role, setRole] = useState('user');
    const [secretKey, setSecretKey] = useState('');
    const { login } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const payload = { name, email, password, role };
            if (role === 'admin') {
                payload.secretKey = secretKey;
            }

            const { data } = await axios.post(`${API_URL}/auth/register`, payload);
            login(data);
            toast.success('Registration Successful');
            navigate('/');
        } catch (error) {
            toast.error(error.response?.data?.message || 'Registration Failed');
        }
    };

    return (
        <div className="container">
            <div className="card" style={{ maxWidth: '450px', margin: '50px auto' }}>
                <h2 style={{ textAlign: 'center', marginBottom: '20px' }}>Register</h2>
                <form onSubmit={handleSubmit}>
                    <div style={{ marginBottom: '15px' }}>
                        <label style={{ display: 'block', marginBottom: '5px', color: '#ccc' }}>I am a...</label>
                        <select value={role} onChange={(e) => setRole(e.target.value)}>
                            <option value="user">User</option>
                            <option value="admin">Admin</option>
                        </select>
                    </div>

                    <input type="text" placeholder="Full Name" value={name} onChange={(e) => setName(e.target.value)} required />
                    <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required />
                    <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} required />

                    {role === 'admin' && (
                        <div style={{ animation: 'fadeIn 0.5s' }}>
                            <label style={{ display: 'block', marginBottom: '5px', color: 'var(--primary)' }}>Admin Secret Key</label>
                            <input 
                                type="password" 
                                placeholder="Enter Admin Secret Key" 
                                value={secretKey} 
                                onChange={(e) => setSecretKey(e.target.value)} 
                                required 
                                style={{ borderColor: 'var(--primary)' }}
                            />
                        </div>
                    )}

                    <button type="submit" className="btn" style={{ width: '100%' }}>Register as {role.charAt(0).toUpperCase() + role.slice(1)}</button>
                    
                    <p style={{ marginTop: '15px', textAlign: 'center', color: '#888' }}>
                        Already have an account? <a href="/login" style={{ color: 'var(--primary)', textDecoration: 'none' }}>Login</a>
                    </p>
                </form>
            </div>
            <style>
                {`
                    @keyframes fadeIn {
                        from { opacity: 0; transform: translateY(-10px); }
                        to { opacity: 1; transform: translateY(0); }
                    }
                `}
            </style>
        </div>
    );
};

export default Register;
