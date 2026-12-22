import { useEffect } from "react";

const ThoughtItem = ({thought, setThoughts})=>{
    useEffect(()=>{
        const timeoutId = setTimeout(()=>{
            setThoughts((prev)=>(prev.filter(t=>(t.id !== thought.id))));
        }, 15000);

        return ()=>{
            clearTimeout(timeoutId);
        }
    }, [thought.id, setThoughts]);

    return (
        <>
            <p className="thought">{thought.newThought}</p>
        </>
    );
};

export default ThoughtItem;