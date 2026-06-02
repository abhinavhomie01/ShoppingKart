export const fetchProducts = async(page)=>{
    const response = await fetch(`http://localhost:3000/products?page=${page}&limit=100`);
    if(!response.ok){
        throw new Error("Failed to fetch products");
    }
    const data=await response.json();
    return data;
    }

