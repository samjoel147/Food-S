import React, { useEffect, useState, useContext } from 'react';
import axios from 'axios';
import CartContext from '../context/CartContext';
import { toast } from 'react-toastify';
import { API_URL } from '../config';

const Menu = () => {
    const [foods, setFoods] = useState([]);
    const { addToCart } = useContext(CartContext);

    useEffect(() => {
        const fetchFood = async () => {
            try {
                const { data } = await axios.get(`${API_URL}/food`);
                setFoods(data);
            } catch (error) {
                console.error(error);
            }
        };
        fetchFood();
    }, []);

    const handleAddToCart = (food) => {
        addToCart(food);
        toast.success(`${food.name} added to cart`);
    };

    return (
        <div className="container">
            <h2 style={{ textAlign: 'center', margin: '30px 0' }}>Our Menu</h2>
            <div className="food-grid">
                {foods.map(food => (
                    <FoodItem key={food._id} food={food} />
                ))}
            </div>
        </div>
    );
};

const FoodItem = ({ food }) => {
    const { addToCart } = useContext(CartContext);
    const [isSelecting, setIsSelecting] = useState(false);
    const [count, setCount] = useState(1);

    const handleConfirmAdd = () => {
        addToCart(food, count);
        toast.success(`${count} x ${food.name} added to cart`);
        setIsSelecting(false);
        setCount(1);
    };

    return (
        <div className="card food-card">
            <img src={food.image} alt={food.name} />
            <div className="food-info">
                <h3>{food.name}</h3>
                <p style={{ color: '#aaa' }}>{food.category}</p>
                <div className="flex-between" style={{ alignItems: 'center' }}>
                    <span style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>₹{food.price}</span>
                    
                    {!isSelecting ? (
                        <button onClick={() => setIsSelecting(true)} className="btn">
                            Add
                        </button>
                    ) : (
                        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '10px' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', background: '#333', padding: '5px', borderRadius: '50px' }}>
                                <button 
                                    onClick={() => setCount(Math.max(1, count - 1))} 
                                    style={{ width: '30px', height: '30px', borderRadius: '50%', border: 'none', background: '#555', color: 'white', cursor: 'pointer', fontWeight: 'bold' }}
                                >-</button>
                                <span style={{ fontWeight: 'bold', minWidth: '20px', textAlign: 'center' }}>{count}</span>
                                <button 
                                    onClick={() => setCount(count + 1)} 
                                    style={{ width: '30px', height: '30px', borderRadius: '50%', border: 'none', background: 'var(--primary)', color: 'white', cursor: 'pointer', fontWeight: 'bold' }}
                                >+</button>
                            </div>
                            <button onClick={handleConfirmAdd} className="btn" style={{ fontSize: '0.8rem', padding: '8px 15px' }}>
                                Add to Cart
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Menu;
