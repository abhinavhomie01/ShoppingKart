import { useSearchParams } from "react-router-dom";
import { useProducts } from "../Context/ProductContext";
import { useFilter } from "../Context/FilterContext";
import { Product } from "../Components/Product"
export const SearchResults= ()=>{
    const { products } = useProducts();
    const { 
        selectedCategory,
        minPrice,
        maxPrice,

     } = useFilter();
    const [searchParams] = useSearchParams();
    const query=searchParams.get("q") || "";
    const filteredProducts=products.filter((product)=>{
        const matcheSearch=product.name.toLowerCase().includes(query.toLowerCase());
        const matchesCategory=selectedCategory===""||product.category===selectedCategory;
        const matchesMinPrice=minPrice===""||product.price>=Number(minPrice);
        const matchesMaxPrice=maxPrice===""||product.price<=Number(maxPrice);
        return (
            matcheSearch &&
            matchesCategory &&
            matchesMaxPrice &&
            matchesMinPrice
        );
    });
    return (
        <div className="p-8">
            <h1 className="text-3xl font-bold mb-8 ">
                Search Results for "{query}"
            </h1>
            {
                filteredProducts.length===0
                ?
                (
                    <h1 className="text-2xl">
                        No Products Found 😞
                    </h1>
                )
                :(
                    <div className="flex flex-wrap gap-6">
                        {filteredProducts.map((product)=>(
                            <Product key={product.id} product={product}/>
                        ))}
                    </div>
                )
            }
        </div>
    );
}