import { useState } from "react";
import './App.css';
import LoginForm from './LoginForm.jsx';
import Welcome from './Welcome.jsx';

function App() {
  const [username, setUsername] = useState(null);

  const handleLoginSuccess = (name)=>{
    setUsername(name);
  };

  const handleLogout = ()=>{
    setUsername(null);
  };

  return (
    <>
    {username? <Welcome username={username} onLogout={handleLogout} /> : <LoginForm onLoginSuccess={handleLoginSuccess} />}
    </>
  )
}

export default App
