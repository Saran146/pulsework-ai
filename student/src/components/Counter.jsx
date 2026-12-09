import {useEffect,useState} from 'react';
import { Button } from "@/components/ui/button";
function Counter() {
    const [count, setCount] = useState(0);
    function increase(){
        setCount(count + 1);
    }
    function decrease(){
        setCount(count - 1);
    }
    useEffect(()=>{
        console.log("count update");
    },[count]);
    return (
<>
<h3>Counter app</h3>
<p>{count}</p>
<Button onClick={increase}>Increase</Button>
<Button onClick={decrease}>Decrease</Button>
</>
    )

}
export default Counter