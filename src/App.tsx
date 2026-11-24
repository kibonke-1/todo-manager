{/*import CompleteTodoButton from "./CompleteTodoButton";
function App(){
   const [isComplete, setIsComplete] = useState(false);
  return(
    <>
    <CompleteTodoButton
    isCompleted={isComplete}
    onComplete={() => setIsComplete(true)}

    />
    </>
  );
}
export default App;*/}


import { useState } from "react";
import Login from "./login";
import Register from "./registerform"
import Dashboard from "./components/Dashboard";
function App(){
  const [isRegistered, setIsRegistered] = useState<boolean>(true);
  const [isLogin, setIslogin] = useState<boolean>(false)
  return(
    <div className="min-h-screen bg-white text-black">
    {isLogin ?(
      <Dashboard
        onLogout={() => setIslogin(false)}
      
      />
    ): isRegistered ?(
      <Login
      onSwitchToRegister={() => setIsRegistered(false)}
      onLoginSuccess={() => setIslogin(true)} />
    ) : (
      <Register
      onSwitchToLogin={() => setIsRegistered(true)} />
    )}
    
    </div>
  );
}
export default App; 




