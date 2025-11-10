import { ReactElement } from "react";

interface buttoninterface {
    text:String;
    startIcon:ReactElement;
    variant:'primary'|'secondary';
}
const variantstyle = {
   primary:"bg-purple-300 text-purple-600",
   secondary:"bg-purple-600 text-white"
}
const defaultstyle = "flex items-center px-4 py-2 rounded-md"

export function Button({text,startIcon,variant}:buttoninterface){
    return (<button className={`${variantstyle[variant]} ${defaultstyle}`}><div className="pr-2">{startIcon}</div>{text}</button>)
}