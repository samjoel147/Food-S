import React, { useContext } from 'react';
import CartContext from '../context/CartContext';
import AuthContext from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { toast } from 'react-toastify';
import { API_URL } from '../config';

const Cart = () => {
    const { cart, removeFromCart, clearCart } = useContext(CartContext);
    const { user } = useContext(AuthContext);
    const navigate = useNavigate();

    const total = cart.reduce((a, c) => a + c.price * c.qty, 0);

    const placeOrder = async () => {
        if (!user) {
            toast.error('Please login to place order');
            navigate('/login');
            return;
        }
        try {
            const config = { headers: { Authorization: `Bearer ${user.token}` } };
            const orderItems = cart.map(item => ({ foodId: item._id, qty: item.qty }));
            
            await axios.post(`${API_URL}/orders`, {
                items: orderItems,
                totalAmount: total
            }, config);

            toast.success('Order Placed Successfully');
            clearCart();
            navigate('/orders');
        } catch (error) {
            toast.error('Order Failed');
        }
    };

    return (
        <div className="container">
            <h2 style={{ margin: '30px 0' }}>Shopping Cart</h2>
            {cart.length === 0 ? (
                <p>Your cart is empty.</p>
            ) : (
                <div className="card">
                    {cart.map(item => (
                        <div key={item._id} className="flex-between order-item">
                            <div style={{ display: 'flex', alignItems: 'center' }}>
                                <img src={item.image} alt={item.name} style={{ width: '50px', height: '50px', objectFit: 'cover', borderRadius: '4px', marginRight: '15px' }} />
                                <div>
                                    <h4>{item.name}</h4>
                                    <p>₹{item.price} x {item.qty}</p>
                                </div>
                            </div>
                            <button onClick={() => removeFromCart(item._id)} className="btn" style={{ backgroundColor: '#ff4d4f' }}>Remove</button>
                        </div>
                    ))}
                    <div style={{ marginTop: '20px', textAlign: 'right' }}>
                        <h3>Total: ₹{total.toFixed(2)}</h3>
                        <button onClick={placeOrder} className="btn" style={{ marginTop: '10px' }}>Place Order</button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Cart;
