'use client';
import { useParams } from "next/navigation"
function page() {
    const parm=useParams()
    console.log(parm);
    
  return (
    <div style={{background:'blue'}}>
        <h1> this is details article :{parm.showArticle}</h1>
    </div>
  )
}

export default page