import { useCart } from "../Context/CartContext";
export const Cart =()=>{
    const {
        cartItems,
        increaseQuantity,
        decreaseQuantity,
        removeFromCart,
        totalPrice,
    }=useCart();
    if(cartItems.length===0){
        return <h1 className="text-3xl mt-20 text-center font-bold">Your cart is Empty.🛒</h1>;
    }
    return (
        <div className="p-10">
            <h1 className="text-4xl font-bold mb-10">
                Your Cart
            </h1>
            <div className="flex flex-col gap-6">
                {cartItems.map((item)=>
                //  top container
                    <div key={item.id} 
                        className="bg-white rounded-2xl p-5 shadow-lg flex items-center justify-between">
                        {/* left side contains-img + details */}
                        <div className="flex items-center gap-5">
                            <img 
                            src={item.image}
                            alt={item.name}
                            className="w-[120px] h-[120px] object-cover"
                            />
                            {/* Details */}
                        <div >
                            <h2 className="text-2xl font-bold">
                                {item.name}
                            </h2>
                            <p className="text-lg text-gray-600">
                                ₹{item.price}
                            </p>
                        </div>
                        </div>
                        {/* right-side  */}
                        <div className="flex gap-5">
                        <button onClick={()=>decreaseQuantity(item.id)}
                            className="bg-red-500 text-white px-6 py-2 rounded-lg active:scale-95">
                                - </button>
                        <span className="text-2xl font-bold pt-1">{item.quantity}</span>
                        <button onClick={()=>increaseQuantity(item.id)}
                            className="bg-green-500 text-white px-6 py-2 rounded-lg active:scale-95">
                                + </button>
                        <button onClick={()=>removeFromCart(item.id)}
                            className="bg-black rounded-lg px-6 py-2 text-white active:scale-95"> Remove </button>
                        </div>
                    </div>
                )}
            </div>
            {/* Displaying total price */}
            <div className="mt-10 text-right ">
                <h1 className="text-4xl font-bold">
                    Total:₹{totalPrice}
                </h1>
            </div>
        </div>
    );
}
