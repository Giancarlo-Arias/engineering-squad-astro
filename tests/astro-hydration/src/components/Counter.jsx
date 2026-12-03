import React, {useState,useEffect} from "react";
export default function Counter({id}) {
 const [count,setCount]=useState(0);
 const [ready,setReady]=useState(false);
 useEffect(()=>setReady(true),[]);
 return <button id={id} data-ready={String(ready)} onClick={()=>setCount(n=>n+1)}>{id}: {count}</button>;
}
