import { useState } from "react";

interface LoginProps {
  onSwitchToRegister: () => void;
}

function Login({ onSwitchToRegister }: LoginProps) {
  const [userEmail, setuserEmail] = useState<string>('');
  const [passCode, setpassCode] = useState<string>('');

  return(
    <div className="bg-white flex items-center justify-center min-h-screen">
      <form className="text-black p-8 rounded-xl shadow-md bg-white"> 
        <div className="text-xl font-bold mb-6 text-center text-gray-900">
          <h4>Welcome back</h4>
          <br />
          <label htmlFor="userEmail" className="block text-sm font-medium mb-1">
            Email: 
          </label>
          <input 
            type="email" 
            id="userEmail" 
            placeholder="user@gmail.com" 
            value={userEmail} 
            onChange={(event) => setuserEmail(event.target.value)} 
            className="w-full px-3 py-2 border border-gray-300 rounded-lg"
          />
        </div>
        <br />
        <div className="text-xl font-bold mb-6 text-center text-gray-900">
          <label htmlFor="passCode">passWord:</label>
          <input 
            type="password" 
            id="password" 
            placeholder="*******" 
            value={passCode} 
            onChange={(event) => setpassCode(event.target.value)} 
            className="w-full px-3 py-2 border border-gray-300 rounded-lg"
          />
        </div> 
        <br />
        <button type="submit" className="text-gray-400 font-medium hover:underline text-black">
          Login
        </button>  
        <br />
        <p className="text-gray-900 font-bold items-center">If you don't have account</p>  
        <button type="button" onClick={onSwitchToRegister} className="font-bold items-center text-blue-600 hover:underline">
          Register
        </button> 
      </form>
    </div>
  );
}

export default Login;