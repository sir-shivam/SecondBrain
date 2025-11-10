import { Documenticon } from "../../Icons/DocumentIcon";
import { Linkicon } from "../../Icons/LinkIcon";
import { TwitterIcon } from "../../Icons/TwitterIcon";
import { YoutubeIcon } from "../../Icons/Youtube";
import { BrainIcon } from "./BrainIcon";
import { Sidebaritems } from "./Sidebaritems";

export function Sidebar(){
    return(<div className="h-screen bg-white border-r w-96 position-fixed left-0 top-0">

         <div className="flex-col">
            <div className="flex">
            <div className="">
                <BrainIcon/>
            </div>
            <div className="pb-14 pt-3 pl-6 font-bold text-2xl" >
               Second Brain
            </div>
            </div>
            <div className="pl-6 font-semibold">
            <Sidebaritems text={"Twitter"} icon={<TwitterIcon/>}/>
            <Sidebaritems text={"Videos"} icon={<YoutubeIcon/>}/>
            <Sidebaritems text={"Documents"} icon={<Documenticon/>}/>
            <Sidebaritems text={"Links"} icon={<Linkicon/>}/>
            </div>
         </div>

    </div>)
}