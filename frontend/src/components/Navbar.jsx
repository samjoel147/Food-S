import React from 'react';
import { Link } from 'react-router-dom';
import { useContext } from 'react';
import AuthContext from '../context/AuthContext';
import CartContext from '../context/CartContext';

const Navbar = () => {
    const { user, logout } = useContext(AuthContext);
    const { cart } = useContext(CartContext);

    return (
        <nav className="navbar">
            <div className="container nav-content">
                <Link to="/" style={{ fontSize: '28px', fontWeight: 'bold', textDecoration: 'none', color: '#FF4500' }}>
                    FoodSys
                </Link>
                <div className="nav-links">
                    <Link to="/">Home</Link>
                    <Link to="/menu">Menu</Link>
                    {user ? (
                        <>
                            <Link to="/cart">Cart ({cart.reduce((a, c) => a + c.qty, 0)})</Link>
                            <Link to="/orders">My Orders</Link>
                            {user.role === 'admin' && <Link to="/admin">Admin</Link>}
                            <button onClick={logout} className="btn" style={{ marginLeft: '20px' }}>Logout</button>
                        </>
                    ) : (
                        <>
                            <Link to="/login">Login</Link>
                            <Link to="/register">Register</Link>
                        </>
                    )}
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
