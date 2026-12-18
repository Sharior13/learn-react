import { useState } from "react";

const InputForm = ()=>{
    const [text, setText] = useState('Type here');
    const handleChange = ({target})=>{
        setText(target.value);
    };
    return (
        <div id="input-div">
        <input type="text" onChange={handleChange} />
        <p>Type whatever you wish!</p>
        </div>
    );
};

export default InputForm;