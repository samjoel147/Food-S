import React, { createContext, useState } from 'react';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
    const [cart, setCart] = useState([]);

    const addToCart = (item, qty = 1) => {
        const exist = cart.find(x => x._id === item._id);
        if (exist) {
            setCart(cart.map(x => x._id === item._id ? { ...exist, qty: exist.qty + qty } : x));
        } else {
            setCart([...cart, { ...item, qty }]);
        }
    };

    const removeFromCart = (id) => {
        setCart(cart.filter(x => x._id !== id));
    };

    const clearCart = () => {
        setCart([]);
    };

    return (
        <CartContext.Provider value={{ cart, addToCart, removeFromCart, clearCart }}>
            {children}
        </CartContext.Provider>
    );
};

export default CartContext;
