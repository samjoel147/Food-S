import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import AuthContext from '../context/AuthContext';
import axios from 'axios';
import { toast } from 'react-toastify';
import { API_URL } from '../config';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [role, setRole] = useState('user'); // Default to user
    const { login } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            // Note: In a real app, role is usually determined by the backend upon login.
            // But here we send credentials and the backend verifies against the user found.
            const { data } = await axios.post(`${API_URL}/auth/login`, { email, password });
            
            // Optional: Client-side check if the logged in user matches the selected role for better UX
            if(data.role !== role) {
               toast.warn(`Logged in as ${data.role} despite selecting ${role}`);
            }

            login(data);
            toast.success('Login Successful');
            navigate('/');
        } catch (error) {
            toast.error(error.response?.data?.message || 'Login Failed');
        }
    };

    return (
        <div className="container">
            <div className="card" style={{ maxWidth: '450px', margin: '50px auto' }}>
                <h2 style={{ textAlign: 'center', marginBottom: '20px' }}>Login</h2>
                <form onSubmit={handleSubmit}>
                    <div style={{ marginBottom: '15px' }}>
                        <label style={{ display: 'block', marginBottom: '5px', color: '#ccc' }}>Select Role</label>
                        <select value={role} onChange={(e) => setRole(e.target.value)}>
                            <option value="user">User</option>
                            <option value="admin">Admin</option>
                        </select>
                    </div>

                    <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required />
                    <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} required />
                    
                    <button type="submit" className="btn" style={{ width: '100%' }}>Login as {role.charAt(0).toUpperCase() + role.slice(1)}</button>
                    
                    <p style={{ marginTop: '15px', textAlign: 'center', color: '#888' }}>
                        New here? <a href="/register" style={{ color: 'var(--primary)', textDecoration: 'none' }}>Register</a>
                    </p>
                </form>
            </div>
        </div>
    );
};

export default Login;
