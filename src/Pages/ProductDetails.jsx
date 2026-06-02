import { useParams } from "react-router-dom";
import { useProducts } from "../Context/ProductContext";
import { useCart } from "../Context/CartContext";
export const ProductDetails = ()=>{
 const { id } = useParams();
 const { products } = useProducts();
 const { addToCart } = useCart();
 const product = products.find((p)=>p.id===Number(id))
 if(!product){
    return <h1>Sorry! Product not found.😞</h1>
 }
 return (
    <div className="p-10 flex gap-12 ">
    <img 
    src={product.image}
    alt={product.name}
    className="w-[400px] h-[400px] object-contain rounded-xl "
    />
    <div className="mt-20">
    <h1 className="text-4xl font-bold mb-5">
        {product.name}
    </h1>
    <p className="text-2xl font-semibold mb-5">
        ₹{product.price}
    </p>
    <p className="text-lg text-gray-700 mb-5">
        {product.description}
    </p>
    <button className="bg-sky-900 text-white px-6 py-3 rounded-xl hover:bg-sky-800 transition active:scale-95 shadow-2xl/30"
    onClick={()=>addToCart(product)}>
        Add To Cart
    </button>
    </div>
    </div>
 );
}