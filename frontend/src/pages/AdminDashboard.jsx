import React, { useEffect, useState, useContext } from 'react';
import axios from 'axios';
import AuthContext from '../context/AuthContext';
import { toast } from 'react-toastify';
import { Link } from 'react-router-dom';

const AdminDashboard = () => {
    const [orders, setOrders] = useState([]);
    const [foods, setFoods] = useState([]);
    const [secretKey, setSecretKey] = useState(''); // Current secret key (masked or fetched)
    const [newSecretKey, setNewSecretKey] = useState('');
    const { user } = useContext(AuthContext);

    const config = user ? { headers: { Authorization: `Bearer ${user.token}` } } : null;

    useEffect(() => {
        if (!user) return;
        const fetchData = async () => {
            try {
                const orderRes = await axios.get('http://localhost:5000/api/orders', config);
                const foodRes = await axios.get('http://localhost:5000/api/food');
                // Fetch secret key
                const secretRes = await axios.get('http://localhost:5000/api/config/secret-key', config);
                
                setOrders(orderRes.data);
                setFoods(foodRes.data);
                setSecretKey(secretRes.data.secretKey);
            } catch (error) {
                console.error(error);
            }
        };
        fetchData();
    }, [user]);

    const handleStatusUpdate = async (id, status) => {
        try {
            await axios.put(`http://localhost:5000/api/orders/${id}`, { status }, config);
            toast.success('Order Status Updated');
            setOrders(orders.map(o => o._id === id ? { ...o, status } : o));
        } catch (error) {
            toast.error('Update Failed');
        }
    };

    const handleDeleteFood = async (id) => {
        if (window.confirm('Are you sure?')) {
            try {
                await axios.delete(`http://localhost:5000/api/food/${id}`, config);
                toast.success('Food Deleted');
                setFoods(foods.filter(f => f._id !== id));
            } catch (error) {
                toast.error('Delete Failed');
            }
        }
    };

    const handleUpdateSecret = async (e) => {
        e.preventDefault();
        try {
            const { data } = await axios.put('http://localhost:5000/api/config/secret-key', { secretKey: newSecretKey }, config);
            toast.success('Secret Key Updated');
            setSecretKey(data.secretKey);
            setNewSecretKey('');
        } catch (error) {
            toast.error('Update Failed');
        }
    };

    const [editingFood, setEditingFood] = useState(null);

    const handleUpdateFood = async (e) => {
        e.preventDefault();
        try {
            const { _id, name, price, image, category } = editingFood;
            const { data } = await axios.put(`http://localhost:5000/api/food/${_id}`, { name, price, image, category }, config);
            toast.success('Food Updated');
            setFoods(foods.map(f => f._id === _id ? data : f));
            setEditingFood(null);
        } catch (error) {
            toast.error('Update Failed');
        }
    };

    return (
        !user ? <div className="container" style={{ marginTop: '50px' }}><h2>Please Log In</h2></div> :
        <div className="container">
            {editingFood && (
                <div style={{
                    position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
                    backgroundColor: 'rgba(0,0,0,0.8)', zIndex: 1000,
                    display: 'flex', alignItems: 'center', justifyContent: 'center'
                }}>
                    <div className="card" style={{ width: '400px', border: '3px solid var(--primary)' }}>
                        <h3>Edit Food</h3>
                        <form onSubmit={handleUpdateFood}>
                            <input 
                                type="text" placeholder="Name" value={editingFood.name} 
                                onChange={(e) => setEditingFood({ ...editingFood, name: e.target.value })} required 
                            />
                            <input 
                                type="number" placeholder="Price" value={editingFood.price} 
                                onChange={(e) => setEditingFood({ ...editingFood, price: e.target.value })} required 
                            />
                            <input 
                                type="text" placeholder="Image URL" value={editingFood.image} 
                                onChange={(e) => setEditingFood({ ...editingFood, image: e.target.value })} required 
                            />
                            <input 
                                type="text" placeholder="Category" value={editingFood.category} 
                                onChange={(e) => setEditingFood({ ...editingFood, category: e.target.value })} required 
                            />
                            <div className="flex-between">
                                <button type="button" onClick={() => setEditingFood(null)} className="btn-outline">Cancel</button>
                                <button type="submit" className="btn">Update</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            <div className="flex-between" style={{ margin: '30px 0' }}>
                <h2>Admin Dashboard</h2>
                <Link to="/admin/add-food" className="btn">Add New Food</Link>
            </div>

            {/* Security Section */}
            <div className="card" style={{ marginBottom: '30px', borderLeft: '5px solid var(--primary)' }}>
                <h3>Security Settings</h3>
                <div style={{ display: 'flex', alignItems: 'center', gap: '20px', marginTop: '15px' }}>
                    <div>
                        <p style={{ color: '#ccc', marginBottom: '5px' }}>Current Admin Secret Key:</p>
                        <code style={{ background: '#000', padding: '5px 10px', borderRadius: '4px', color: '#0f0' }}>{secretKey}</code>
                    </div>
                    <form onSubmit={handleUpdateSecret} style={{ display: 'flex', gap: '10px', flex: 1, alignItems: 'flex-end' }}>
                        <div style={{ flex: 1 }}>
                            <input 
                                type="text" 
                                placeholder="Enter New Secret Key" 
                                value={newSecretKey} 
                                onChange={(e) => setNewSecretKey(e.target.value)} 
                                style={{ marginBottom: 0 }}
                                required
                            />
                        </div>
                        <button type="submit" className="btn">Update Key</button>
                    </form>
                </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                <div>
                    <h3>Pending Approvals</h3>
                    {orders.filter(o => ['Pending', 'Processing'].includes(o.status)).map(order => (
                        <div key={order._id} className="card" style={{ padding: '15px', borderLeft: '5px solid var(--secondary)' }}>
                            <p><strong>ID:</strong> {order._id}</p>
                            <p><strong>User:</strong> {order.userId?.name} ({order.userId?.email})</p>
                            <p><strong>Total:</strong> ₹{order.totalAmount}</p>
                            <p><strong>Status:</strong> {order.status}</p>
                            <div style={{ marginTop: '10px' }}>
                                <button onClick={() => handleStatusUpdate(order._id, 'Pending')} className="btn-outline" style={{ marginRight: '5px' }}>Pending</button>
                                <button onClick={() => handleStatusUpdate(order._id, 'Completed')} className="btn" style={{ marginRight: '5px' }}>Complete</button>
                                <button onClick={() => handleStatusUpdate(order._id, 'Cancelled')} className="btn" style={{ backgroundColor: '#ff4d4f' }}>Cancel</button>
                            </div>
                        </div>
                    ))}

                    <h3 style={{ marginTop: '30px' }}>Order History</h3>
                    {orders.filter(o => ['Completed', 'Cancelled'].includes(o.status)).map(order => (
                        <div key={order._id} className="card" style={{ padding: '15px', opacity: 0.8 }}>
                            <p><strong>ID:</strong> {order._id}</p>
                            <p><strong>User:</strong> {order.userId?.name} ({order.userId?.email})</p>
                            <p><strong>Total:</strong> ₹{order.totalAmount}</p>
                            <p><strong>Status:</strong> <span style={{ color: order.status === 'Completed' ? '#0f0' : '#f00' }}>{order.status}</span></p>
                            <div style={{ marginTop: '10px' }}>
                                <button onClick={() => handleStatusUpdate(order._id, 'Pending')} className="btn-outline" style={{ marginRight: '5px', fontSize: '0.8rem' }}>Reopen</button>
                            </div>
                        </div>
                    ))}
                </div>

                <div>
                    <h3>Manage Menu</h3>
                    {foods.map(food => (
                        <div key={food._id} className="card flex-between" style={{ padding: '10px' }}>
                            <div style={{ display: 'flex', alignItems: 'center' }}>
                                <img src={food.image} alt={food.name} style={{ width: '40px', height: '40px', objectFit: 'cover', marginRight: '10px', borderRadius: '4px' }} />
                                <div>
                                    <h4>{food.name}</h4>
                                    <p>₹{food.price}</p>
                                </div>
                            </div>
                            <div>
                                <button onClick={() => setEditingFood(food)} className="btn-outline" style={{ marginRight: '5px', fontSize: '0.8rem' }}>Edit</button>
                                <button onClick={() => handleDeleteFood(food._id)} className="btn" style={{ backgroundColor: '#ff4d4f', padding: '5px 10px', fontSize: '0.8rem' }}>Delete</button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;
