import {useState} from 'react';
import Decrement from './Decrement';
import Increment from './Increment';

const Parent=()=>{
    const[count,setCount]=useState(0);
    return(
        <div>
            <h2>Count: {count}</h2>
            <Decrement onDecrement={()=>setCount(prev=> prev-1)}/>
            <Increment onIncrement={()=>setCount(prev=> prev+1)}/>
        </div>
    );
};

export default Parent;

