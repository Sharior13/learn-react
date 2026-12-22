import { useState } from 'react';
import InputField from './InputField.jsx';
import Thoughts from './Thoughts.jsx';
import './App.css'

function App() {
  const [thoughts, setThoughts] = useState([]);
  const handleNewThought = (newThought)=>{
    setThoughts((prev)=>[
      ...prev,
      {id: crypto.randomUUID(),
        newThought
      }
    ]);
  };

  return (
    <section>
      <Thoughts thoughts={thoughts} setThoughts={setThoughts} />
      <InputField onNewThought={handleNewThought}/>
    </section>
  )
}

export default App;