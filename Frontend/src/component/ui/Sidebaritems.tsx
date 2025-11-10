import { ReactElement } from "react";

interface Siderbaritemprops{
    text:String;
    icon:ReactElement
}

export function Sidebaritems({text,icon}:Siderbaritemprops){
    return (<div className="flex pb-8 gap-3 items-center">
            <div className="cursor-pointer">{icon}</div> 
            <div className="cursor-pointer">{text} </div>
    </div>)
}