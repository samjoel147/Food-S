import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
    return (
        <div style={{
            backgroundImage: 'linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url(https://images.unsplash.com/photo-1504674900247-0877df9cc836?ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80)',
            height: '80vh',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'white',
            textAlign: 'center'
        }}>
            <div>
                <h1 style={{ fontSize: '3rem', marginBottom: '20px' }}>Delicious Food Delivered</h1>
                <p style={{ fontSize: '1.5rem', marginBottom: '30px' }}>Order your favorite meals from the best restaurants</p>
                <Link to="/menu" className="btn" style={{ fontSize: '1.2rem', padding: '15px 30px' }}>Order Now</Link>
            </div>
        </div>
    );
};

export default Home;
