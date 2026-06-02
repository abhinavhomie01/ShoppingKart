import { Link } from "react-router-dom";
import { useCart } from "../Context/CartContext"
export const Product = ({product})=>{
    const { cartItems,
        addToCart,
        increaseQuantity,
        decreaseQuantity,
    } = useCart();
    const cartItem = cartItems.find((item)=>item.id===product.id);

    return (
        <div className="relative">
            <div className="absolute top-3 right-3 z-10">
                {
                    cartItem ? (
                        <div className="flex items-center gap-2 bg-white px-2 py-1 rounded-full shadow-lg active:scale-95">
                            <button onClick={()=>decreaseQuantity(product.id)}
                                className="bg-red-500 text-white rounded-full w-6 h-6">-</button>
                            <span className="font-bold">{cartItem.quantity}</span>
                            <button onClick={()=>increaseQuantity(product.id)}
                                className="bg-green-500 text-white rounded-full w-6 h-6">+</button>
                        </div>
                    )
                    : (
                        <button onClick={()=>addToCart(product)}
                        className="bg-sky-900 text-white px-3 py-2 mt-2 mr-2 rounded-full active:scale-95 shadow-lg hover:bg-sky-700" 
                        >🛒</button>
                    )
                }
            </div>
        <Link to={`/product/${product.id}`}>
        <div className="bg-sky-900 w-[250px] h-[300px] rounded-xl shadow-xl/30 p-4 hover:scale-102 transition flex-shrink-0">
            <img 
            src={product.image}
            alt={product.name}
            className="h-48 w-full object-cover rounded-lg"
            />
            <h2 className="text-lg text-sky-100 text-center font-bold">
                {product.name}
            </h2>
            <p className="text-lg text-sky-200 text-center font-semibold">
                ₹{product.price}
            </p>
        </div>
        </Link>
        </div>
    );
}