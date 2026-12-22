import Counter from "./Counter.jsx";
import InputForm from "./InputForm.jsx";
import "./App.css"

const App = ()=>{
    return (
        <div id="main">
            <p>Counter:</p>
            <Counter />
            <br />
            <br />
            <p>Controlled text input:</p>
            <InputForm />
        </div>
    );
};

export default App;