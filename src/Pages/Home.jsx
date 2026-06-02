import { CategorySection } from "../Components/CategorySection";
export const Home=({products})=>{
    const categories=[...new Set(products.map((product)=>product.category))];
    return (
        <div>{
                categories.map((category)=>(<CategorySection 
                key={category} title={category} products={products}
                />))
              }
        </div>
    );
}