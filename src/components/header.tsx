import { Heart, Search } from "lucide-react";
import { Button } from "./ui/button";
import { BiCart } from "react-icons/bi";

// header
export default function Header() {
    return (
        <div className=" text-black w-full h-[100px]">
            <div className="text-[24px] font-bold pt-[30px] pl-[100px]">
                <h1>Exclusive</h1>
            </div>
            <div className="absolute left-[550px] top-[35px] text-[16px]">
                <ul className="inline-flex gap-24">
                    <li className="">
                        <a href="#">Home</a>
                    </li>
                    <li className="">
                        <a href="#">About</a>
                    </li>
                    <li className="">
                        <a href="#">Contact</a>
                    </li>
                    <li className="">
                        <a>Signup</a>
                    </li>
                </ul>
            </div>
            <div>
                <input
                    type="text"
                    placeholder="Search"
                    className="absolute right-[250px] top-[30px] w-[300px] h-[35px] rounded-md pl-2 text-black bg-slate-50"
                />
                <Search className="absolute right-[250px] top-[40px] text-black" />
                <Button className="absolute right-[150px] top-[30px] bg-white text-black "> 
                    <Heart className="" />
                </Button>
                <Button className="absolute right-[200px] top-[30px] bg-white text-black">
                    <BiCart className="" />
                </Button>
                
            </div>
        </div>
    );
}