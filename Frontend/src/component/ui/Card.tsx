import { ReactElement } from "react";
import { PlusIcon } from "../../Icons/PlusIcon";
import { ShareIcon } from "../../Icons/ShareIcon";
import { Deleteicon } from "../../Icons/DeleteIcon";

interface cardInterface {
    title:String;
    link?:any;
    type:"twitter"|"youtube";
}
type select = {
    twitter:ReactElement;
    youtube:ReactElement;
}
const opt:select = {
    twitter:<PlusIcon size="lg"/>,
    youtube:<ShareIcon size="lg"/>
}
export function Card({link,title,type}:cardInterface){
   return(<div>
      <div className="p-4 bg-white rounded-md  max-w-72 border-gray-200 border">
         <div className="flex justify-between">
            <div className="flex items-center text-gray-500 text-md">
                <div className="pr-2">
                  {opt[type]}
                </div>  
                   {title}
        
            </div>
             
            <div className="flex items-center text-gray-500 text-md">
                 <div className="pr-2">
                 <ShareIcon size="lg"/>
                </div>
                 <Deleteicon size="lg"/>
            </div>
            
         </div>
         <div className="pt-4">
              {type==="youtube" && <iframe className="w-full" src={link.replace("watch","embed")} title="YouTube video player" frameBorder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen></iframe>}
              {type==="twitter" && <blockquote className="twitter-tweet">
                <a href={link.replace("x.com","twitter.com")}></a> 
             </blockquote>}
         </div>
         
      </div>
   </div>)
}
// 
// https://twitter.com/username/status/807811447862468608