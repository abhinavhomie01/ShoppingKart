import { useSearch } from "../Context/SearchContext";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FilterModal } from "./FilterModal";
export const SearchBar = ()=>{
    const [ showModal, setShowModal ] = useState(false);
    const { searchTerm, setSearchTerm } =useSearch();
    const navigate = useNavigate();
    const pressEnter = (e)=>{
        if(e.key==="Enter"){
            navigate(`/Search?q=${searchTerm}`);
        }
    }
    return (
        <div className="flex gap-4 items-center ">
            <input 
            type="text"
            value={searchTerm}
            onChange={(event)=>setSearchTerm(event.target.value)}
            placeholder="Search your product..."
            className="bg-white text-black w-[500px] px-[14px] py-[4px] rounded-md border outline-none"
            onKeyDown={pressEnter}
            />
            <button className="bg-sky-200 text-sky-800 px-6 py-2 rounded-lg cursor-pointer hover:bg-sky-100 active:scale-95"
            onClick={()=>setShowModal(true)}
            >Filter</button>
            {
                showModal && <FilterModal closeModal={()=>setShowModal(false)} />
            }
        </div>
    );
}