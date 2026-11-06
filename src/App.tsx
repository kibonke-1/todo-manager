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


import Login from "./login";
function App(){
  return(
    <div className="min-h-screen bg-white text-black">
      <Login />
    </div>
  );
}
export default App;