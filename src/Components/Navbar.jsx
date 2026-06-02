import { Link } from "react-router-dom";
import { SearchBar } from "./SearchBar"
export const Navbar = ()=>{
    return (
        <nav className="bg-sky-900 text-sky-300 px-8 py-4 flex justify-between items-center">
            <h1 className="text-2xl text-slate-200 font-bold">
                ShoppingKart
            </h1>
            <SearchBar />
            <ul className="flex gap-8 text-lg">
                <Link to="/">
                <li className="cursor-pointer hover:text-sky-100">
                    Home
                </li>
                </Link>
                <Link to="/Cart">
                <li className="cursor-pointer hover:text-sky-100">
                    Cart
                </li>
                </Link>
                <Link to="/Contacts">
                <li className="cursor-pointer hover:text-sky-100">
                    Contacts
                </li>
                </Link>
            </ul>
        </nav>
    );
}