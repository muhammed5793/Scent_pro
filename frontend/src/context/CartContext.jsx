import React, { createContext, useState, useEffect } from 'react';

const CartContext = createContext();

export default CartContext;

export const CartProvider = ({ children }) => {
    const [cartItems, setCartItems] = useState([]);
    const [savedForLater, setSavedForLater] = useState([]);

    useEffect(() => {
        const storedCart = localStorage.getItem('cartItems');
        const storedSaved = localStorage.getItem('savedForLater');
        if (storedCart) setCartItems(JSON.parse(storedCart));
        if (storedSaved) setSavedForLater(JSON.parse(storedSaved));
    }, []);

    const addToCart = (product, qty) => {
        const item = {
            product: product.id,
            name: product.name,
            image_url: product.image_url,
            price: product.price,
            size_ml: product.size_ml,
            qty: Number(qty)
        };

        const existItem = cartItems.find(x => x.product === item.product);
        if (existItem) {
            const newCart = cartItems.map(x => x.product === existItem.product ? item : x);
            setCartItems(newCart);
            localStorage.setItem('cartItems', JSON.stringify(newCart));
        } else {
            const newCart = [...cartItems, item];
            setCartItems(newCart);
            localStorage.setItem('cartItems', JSON.stringify(newCart));
        }
    };

    const removeFromCart = (id) => {
        const newCart = cartItems.filter(x => x.product !== id);
        setCartItems(newCart);
        localStorage.setItem('cartItems', JSON.stringify(newCart));
    };

    const clearCart = () => {
        setCartItems([]);
        localStorage.removeItem('cartItems');
    };

    const cartTotal = cartItems.reduce((acc, item) => acc + item.qty * item.price, 0).toFixed(2);

    const saveForLater = (id) => {
        const item = cartItems.find(x => x.product === id);
        if (item) {
            const newCart = cartItems.filter(x => x.product !== id);
            setCartItems(newCart);
            localStorage.setItem('cartItems', JSON.stringify(newCart));

            const newSaved = [...savedForLater, item];
            setSavedForLater(newSaved);
            localStorage.setItem('savedForLater', JSON.stringify(newSaved));
        }
    };

    const moveToCart = (id) => {
        const item = savedForLater.find(x => x.product === id);
        if (item) {
            const newSaved = savedForLater.filter(x => x.product !== id);
            setSavedForLater(newSaved);
            localStorage.setItem('savedForLater', JSON.stringify(newSaved));

            const newCart = [...cartItems, item];
            setCartItems(newCart);
            localStorage.setItem('cartItems', JSON.stringify(newCart));
        }
    };

    const removeSaved = (id) => {
        const newSaved = savedForLater.filter(x => x.product !== id);
        setSavedForLater(newSaved);
        localStorage.setItem('savedForLater', JSON.stringify(newSaved));
    };

    return (
        <CartContext.Provider value={{
            cartItems, savedForLater, addToCart, removeFromCart, clearCart, cartTotal,
            saveForLater, moveToCart, removeSaved
        }}>
            {children}
        </CartContext.Provider>
    );
};
