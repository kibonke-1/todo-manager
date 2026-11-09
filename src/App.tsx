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
function App(){
  const [isRegistered, setIsRegistered] = useState<boolean>(true);
  return(
    <div className="min-h-screen bg-white text-black hover:underline text-green">
      {isRegistered ? (
        <Login onSwitchToRegister={() => setIsRegistered(false)} />
      ) : (
        <Register onSwitchToLogin={() => setIsRegistered(true)} />
      )}
    </div>
  );
}
export default App;