import { useState } from "react";

const InputField = ({onNewThought})=>{
    const [text, setText] = useState('');
    const handleAdd = (e)=>{
        e.preventDefault();
        if(!text.trim()){
            return;
        }
        onNewThought(text.trim());
        setText('');
    };

    return (
        <section>
            <form onSubmit={handleAdd}>
                <h4>Enter your thoughts</h4>
                <input value={text} type="text" onChange={({target})=>{setText(target.value)}}/>
                <button type="submit">Add thought</button>
            </form>
        </section>
    );
};

export default InputField;