import { useProducts } from "../Context/ProductContext";
import { useFilter } from "../Context/FilterContext";
export const FilterModal = ({closeModal})=>{
    const {
        selectedCategory,
        setSelectedCategory,
        minPrice,
        maxPrice,
        setMinPrice,
        setMaxPrice,
    } = useFilter();
    const { products } =useProducts();
    const categories = [... new Set(products.map((product)=>product.category))]
    return (
        <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-50"
        onClick={closeModal}>
            {/* Close Filter Dialogue on clicking anywhere except for the filter box */}
            <div className="bg-gray-400 text-stone-800 p-8 rounded-2xl w-[400px] border" 
            onClick={(event)=>event.stopPropagation()}>
                <div className="flex justify-between items-center mb-6">
                <h1 className="text-3xl font-bold ">
                    Filters
                </h1>
                <button
                onClick={closeModal}
                className="text-lg text-stone-800 bg-red-700 px-3 rounded hover:bg-red-600 active:scale-95">
                    x
                </button>
                </div>
                <div className="mb-5">
                    <label className="font-semibold">Category</label>
                    <select
                    value={selectedCategory}
                    onChange={(event)=>{setSelectedCategory(event.target.value)}}
                    className="w-full border outline-none rounded-lg p-2 mt-2"
                    >
                        <option value="">All</option>
                        {
                            categories.map((category)=>(
                                <option key={category} value={category}>{category}</option>
                            ))
                        }
                    </select>
                </div>
                <div className="mb-5">
                    <label className="font-semibold">Min Price</label>
                    <input 
                    type="number"
                    value={minPrice}
                    onChange={(event)=>{
                        setMinPrice(event.target.value)
                    }}
                    className="w-full border outline-none rounded-lg p-2 mt-2"
                    />
                </div>
                <div className="mb-5">
                    <label className="font-semibold">Max Price</label>
                    <input 
                    type="number"
                    value={maxPrice}
                    onChange={(event)=>{
                        setMaxPrice(event.target.value)
                    }}
                    className="w-full border outline-none rounded-lg p-2 mt-2"
                    />
                </div>
                <div className="flex justify-center items-center">
                <button
                onClick={closeModal}
                className="bg-gray-700 px-6 py-2 rounded-xl text-stone-300 active:scale-95"
                >
                    Apply Filters
                </button>
                </div>
            </div>
        </div>
    );
}