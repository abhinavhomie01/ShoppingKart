import { createContext, useContext, useState} from "react"
export const FilterContext = createContext();
export const FilterProvider = ({children})=>{
    const [selectedCategory, setSelectedCategory]=useState("");
    const [minPrice,setMinPrice]=useState("");
    const [maxPrice,setMaxPrice]=useState("");
    return(
        <FilterContext.Provider value={{
            selectedCategory,
            setSelectedCategory,
            minPrice,
            setMinPrice,
            maxPrice,
            setMaxPrice,
        }}>
            {children}
        </FilterContext.Provider>
    );
}
export const useFilter=()=>{
    return useContext(FilterContext);
}