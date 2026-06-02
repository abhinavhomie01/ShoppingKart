import './App.css'
import { useState } from "react"
import { Navbar } from "./Components/Navbar";
import { Footer } from "./Components/Footer";
import { useQuery } from "@tanstack/react-query";
import { fetchProducts } from "./api/products";
import { Routes, Route} from "react-router-dom";
import { ProductDetails } from "./Pages/ProductDetails";
import { ProductContext } from "./Context/ProductContext";
import { SearchResults } from "./Pages/SearchResults";
import { Cart } from "./Pages/Cart";
import { Home } from "./Pages/Home";
import { Contact } from './Pages/Contact';
import { useLocation } from "react-router-dom"
function App(){
  const [page, setPage]=useState(1);
  const {data,isLoading,error}=useQuery({
    queryKey:["products",page],
    queryFn:()=>fetchProducts(page),
    
  });
  const location=useLocation();
  const products=data?.data || [];
  const totalPages=data?.totalPages || 1 ;
  if(isLoading){
    return <h1 className="text-3xl font-bold text-center mt-10">Loading...</h1>
  }
  if(error){
    return <h1 className="text-3xl font-bold text-center mt-10">{error.message}😞</h1>
  }
  
  return (
    <ProductContext.Provider value={{products}}>
    <div className="bg-blue-100 min-h-screen flex flex-col">
      <Navbar />
      <main className="grow">
      <Routes>
        <Route path="/" element={<Home products={products}/>}/>
        <Route path="/product/:id" element={<ProductDetails />}/>
        <Route path="/Cart" element={<Cart />}/>
        <Route path="/Search" element={<SearchResults />} />
        <Route path="/Contacts" element={<Contact />} />
      </Routes>
      </main>
      {
      location.pathname==="/" && (
        <div className="flex justify-center items-center gap-5 p-4">
        <button
        disabled={page===1}
        onClick={()=>setPage(page-1)}
        className="bg-sky-900 text-sky-200 px-5 py-2 rounded-lg active:scale-95">
          Prev
        </button>
        <h1 className="text-lg font-medium">
          Page {page}
        </h1>
        <button
        disabled={page===totalPages}
        onClick={()=>setPage(page+1)
        }
        className="bg-sky-900 text-sky-200 px-5 py-2 rounded-lg active:scale-95"
        >
          Next
        </button>
      </div>)
      }
      <Footer />
    </div>
    </ProductContext.Provider>
  );
}
export default App;