

import { useState } from "react";

function Hel(){

const[datas,setdatas]=useState({
    name:"",
    age:"",
    dept:""

})

const[saved,setsaved]=useState()

const handleonchange=(e)=>{
    const fieldname=e.target.name
    const values=e.target.value
    setdatas({
        ...datas,
         [ fieldname]:values
    }
    )
}
const handleclicked=()=>{
        setsaved(datas)
        setdatas({
            name:"",
            age:"",
            dept:""
        })


    }
   



    return(<>
    <label htmlFor="">Enter your name:</label>&nbsp;&nbsp;
    <input type="text" name="name" onChange={handleonchange} value={datas.name} />
    <br /><br />

     <label htmlFor="">Enter your age:</label>&nbsp;&nbsp;
    <input type="text" name="age" onChange={handleonchange} value={datas.age}/>
<br /><br />

     <label htmlFor="">Enter your dept:</label>&nbsp;&nbsp;
    <input type="text" name="dept" onChange={handleonchange} value={datas.dept} />
    <br /><br />

    <button onClick={handleclicked}>submite</button>

    {saved && (
        <div>
          <h6>Your name is {saved.name}</h6>
          <h6>Your age is {saved.age}</h6>
          <h6>Your dept is {saved.dept}</h6>
        </div>
      )}
  


    </>)
}
export default Hel;
