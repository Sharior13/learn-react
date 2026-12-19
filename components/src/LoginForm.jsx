import { useState } from "react";

const LoginForm = (props)=>{

    const [name, setName] = useState('');
    const [password, setPassword] = useState('');
    const [errMsg, setErrMsg] = useState('');

    const handleSubmit = (e)=>{
        e.preventDefault();
        if(!name.trim() || !password.trim()){
            setErrMsg("Please enter both username and password!");
            return;
        }
        props.onLoginSuccess?.(name.trim());
    };

    return (
        <>
        <section id="container">
            <div id="card">    
                <p>Please login to continue.</p>
                <form onSubmit={handleSubmit} id="login-form">
                    <input value={name} type="text" placeholder="Username" onChange={({target})=>setName(target.value)} />
                    <input value={password} type="password" placeholder="Password" onChange={({target})=>setPassword(target.value)} />
                    <button type="submit">Login</button>
                </form>
                <p id="error-msg">{errMsg}</p>
            </div>
        </section>
        </>
    );
};

export default LoginForm;