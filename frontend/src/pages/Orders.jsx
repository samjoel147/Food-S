import React, { useEffect, useState, useContext } from 'react';
import axios from 'axios';
import AuthContext from '../context/AuthContext';
import { toast } from 'react-toastify';
import { API_URL } from '../config';

const Orders = () => {
    const [orders, setOrders] = useState([]);
    const { user } = useContext(AuthContext);

    useEffect(() => {
        const fetchOrders = async () => {
            try {
                const config = { headers: { Authorization: `Bearer ${user.token}` } };
                const { data } = await axios.get(`${API_URL}/orders/myorders`, config);
                setOrders(data);
            } catch (error) {
                toast.error('Failed to fetch orders');
            }
        };
        if (user) fetchOrders();
    }, [user]);

    return (
        <div className="container">
            <h2 style={{ margin: '30px 0' }}>My Orders</h2>
            {orders.length === 0 ? <p>No orders found.</p> : (
                <div>
                    <h3>Active Orders</h3>
                    {orders.filter(o => ['Pending', 'Processing'].includes(o.status)).map(order => (
                        <div key={order._id} className="card" style={{ borderLeft: '5px solid var(--primary)' }}>
                            <h3>Order ID: {order._id}</h3>
                            <p>Status: <span style={{ fontWeight: 'bold', color: 'orange' }}>{order.status}</span></p>
                            <div style={{ margin: '10px 0' }}>
                                {order.items.map((item, index) => (
                                    <p key={index}>
                                        {item.foodId ? item.foodId.name : 'Unknown Item'} x {item.qty}
                                    </p>
                                ))}
                            </div>
                            <h4 style={{ textAlign: 'right' }}>Total: ₹{order.totalAmount.toFixed(2)}</h4>
                        </div>
                    ))}

                    <h3 style={{ marginTop: '40px' }}>Past Orders</h3>
                    {orders.filter(o => ['Completed', 'Cancelled'].includes(o.status)).map(order => (
                        <div key={order._id} className="card" style={{ opacity: 0.7 }}>
                            <h3>Order ID: {order._id}</h3>
                            <p>Status: <span style={{ fontWeight: 'bold', color: order.status === 'Completed' ? '#0f0' : '#f00' }}>{order.status}</span></p>
                            <div style={{ margin: '10px 0' }}>
                                {order.items.map((item, index) => (
                                    <p key={index}>
                                        {item.foodId ? item.foodId.name : 'Unknown Item'} x {item.qty}
                                    </p>
                                ))}
                            </div>
                            <div className="flex-between">
                                <h4 style={{ textAlign: 'right' }}>Total: ₹{order.totalAmount.toFixed(2)}</h4>
                                <button 
                                    onClick={async () => {
                                        if(window.confirm('Delete this order history?')) {
                                            try {
                                                const config = { headers: { Authorization: `Bearer ${user.token}` } };
                                                await axios.delete(`${API_URL}/orders/${order._id}`, config);
                                                toast.success('Order Deleted');
                                                setOrders(orders.filter(o => o._id !== order._id));
                                            } catch (err) {
                                                toast.error('Deletion Failed');
                                            }
                                        }
                                    }}
                                    className="btn"
                                    style={{ backgroundColor: '#ff4d4f', padding: '5px 15px', fontSize: '0.9rem' }}
                                >
                                    Delete
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default Orders;
