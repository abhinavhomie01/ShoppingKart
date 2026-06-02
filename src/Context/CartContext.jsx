import { useEffect, createContext, useContext, useState } from "react";
export const CartContext = createContext();
export const CartProvider=({children})=>{
    const [cartItems, setCartItems]= useState(()=>{
        const savedCart = localStorage.getItem("cartItems");
        return savedCart?JSON.parse(savedCart):[];
    });
    useEffect(()=>{
        localStorage.setItem("cartItems",JSON.stringify(cartItems));
    }, [cartItems]);
    const addToCart=(product)=>{
        setCartItems((prev)=>{
            const existingItem=prev.find((item)=>item.id===product.id);
            if(existingItem){
                return prev.map((item)=>item.id===product.id
                ?{...item, quantity:item.quantity+1}
                :item
            )};
        return [...prev,{...product, quantity:1}];
        }
    )};
    const increaseQuantity = (id)=>{
        setCartItems((prev)=>prev.map(
            (item)=>item.id===id
            ? {...item, quantity:item.quantity+1}
            : item
        ))
    };
    const decreaseQuantity = (id)=>{
        setCartItems((prev)=>prev.map(
            (item)=>item.id===id
            ? {...item, quantity:item.quantity-1}
            : item
        ).filter((item)=>item.quantity>0)
    );
    };

    const removeFromCart=(id)=>{
        setCartItems((prev)=>prev.filter(
            (item)=>item.id!==id
        ));
    };
    const totalPrice=cartItems.reduce((total,item)=>total+item.price*item.quantity,0);

return (
    <CartContext.Provider value={{
        cartItems,
        addToCart,
        increaseQuantity,
        decreaseQuantity,
        removeFromCart,
        totalPrice
    }}>
    {children}
    </CartContext.Provider>
);
}

export const useCart=()=>{
  return useContext(CartContext);  
};