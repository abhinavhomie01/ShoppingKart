import { Product } from "./Product";
export const CategorySection=({ title, products })=>{

    const filteredProducts=products.filter(product=> product.category===title);
    return (
        <div className="px-8 py-6">
            <h2 className="text-2xl font-bold mb-4 text-sky-900">
                {title}
            </h2>
            <div className="flex gap-6 pb-4 overflow-x-auto hide-scrollbar">
                {filteredProducts.map( (product) => (
                     <Product key={product.id} product={product}/>)
    )}
            </div>
        </div>
    );
}