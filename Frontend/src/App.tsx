
import { Button } from './component/ui/Button'
import { PlusIcon } from './Icons/PlusIcon'
import { ShareIcon } from './Icons/ShareIcon'
import { Card } from './component/ui/Card'
import { Sidebar } from './component/ui/Sidebar'

function App() {

  return (
    <div className='flex'>
      <Sidebar/>
      <div className='p-4 w-full bg-gray-200'>
        
        <div className='flex justify-end gap-4 p-1'>
         <Button  variant={"primary"} startIcon={<ShareIcon size={"lg"}/>}  text={"Share"}></Button>
         <Button variant={"secondary"} startIcon={<PlusIcon size={"lg"} />}  text={"Add content"}></Button>
       </div>
      
       
      

  <div className='flex gap-4 p-4'>
       
      <Card title={"welcome"}link={"https://www.youtube.com/embed/GBU5Rf4h0cg?si=Uk_UvYGIlyHb7lhJ"} type={"youtube"}/>
      <Card title={"hey there"} link={" https://twitter.com/username/status/807811447862468608"} type={"twitter"}/>
 </div>
 </div>
  </div>
  ) 
}

export default App;