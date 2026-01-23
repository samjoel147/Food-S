import React, { useState, useContext } from 'react';
import axios from 'axios';
import AuthContext from '../context/AuthContext';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';
import { API_URL } from '../config';

const AddFood = () => {
    const [name, setName] = useState('');
    const [price, setPrice] = useState('');
    const [image, setImage] = useState('');
    const [category, setCategory] = useState('');
    const { user } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const config = { headers: { Authorization: `Bearer ${user.token}` } };
            await axios.post(`${API_URL}/food`, { name, price, image, category }, config);
            toast.success('Food Added Successfully');
            navigate('/admin');
        } catch (error) {
            toast.error('Failed to add food');
        }
    };

    return (
        <div className="container">
            <div className="card" style={{ maxWidth: '500px', margin: '50px auto' }}>
                <h2>Add Food Item</h2>
                <form onSubmit={handleSubmit}>
                    <input type="text" placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} required />
                    <input type="number" placeholder="Price" value={price} onChange={(e) => setPrice(e.target.value)} required />
                    <input type="text" placeholder="Image URL" value={image} onChange={(e) => setImage(e.target.value)} required />
                    <input type="text" placeholder="Category" value={category} onChange={(e) => setCategory(e.target.value)} required />
                    <button type="submit" className="btn" style={{ width: '100%' }}>Add Food</button>
                </form>
            </div>
        </div>
    );
};

export default AddFood;
