
import { Camera, Computer, Gamepad, Headphones } from "lucide-react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { BiMobile } from "react-icons/bi";
import { FaComputer } from "react-icons/fa6";
import { BsSmartwatch } from "react-icons/bs";

export default function Category() {
    return (
        <div className="ml-[300px]">
            <div className="inline-flex">
                <Button className="bg-red-500 text-white p-2 rounded"></Button>
                <p className="text-[16px] font-semibold text-red-500">Catagory</p>
            </div>
            <div>
                <p className="text-[36px] font-semibold">Browse By Category</p>
            </div>
            <div className="inline-flex mt-10">
                <Card className=" w-[170px] h-[140px]"><BiMobile className="w-[50px] h-[50px] ml-[60px] mt-6"/> <p className="text-[16px] font-thin  ml-[60px] mt-[10px]">Phones</p></Card>
                <Card className=" w-[170px] h-[140px] ml-6"><FaComputer className="w-[50px] h-[50px] ml-[60px] mt-6"/> <p className="text-[16px] font-thin  ml-[60px] mt-[10px]">Phones</p></Card>
                <Card className=" w-[170px] h-[140px] ml-6"><BsSmartwatch className="w-[50px] h-[50px] ml-[60px] mt-6"/> <p className="text-[16px] font-thin  ml-[60px] mt-[10px]">Phones</p></Card>   
                <Card className=" w-[170px] h-[140px] ml-6"><Camera className="w-[50px] h-[50px] ml-[60px] mt-6"/> <p className="text-[16px] font-thin  ml-[60px] mt-[10px]">Phones</p></Card>
                <Card className=" w-[170px] h-[140px] ml-6"><Headphones className="w-[50px] h-[50px] ml-[60px] mt-6"/> <p className="text-[16px] font-thin  ml-[60px] mt-[10px]">Phones</p></Card>
                <Card className="w-[170px] h-[140px] ml-6"><Gamepad className="w-[50px] h-[50px] ml-[60px] mt-6"/> <p className="text-[16px] font-thin  ml-[60px] mt-[10px]">Phones</p></Card>
            </div>
        </div>
    );
}