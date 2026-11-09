import {useState} from 'react';
interface registerprops{
        onSwitchToLogin: () => void;
}



function Register({ onSwitchToLogin}: registerprops){

   const [Names, SetNames] = useState <string>('');
   const [Email, setEmail] =useState <string>('');
   

    return(
        <>
          <input type="text" id="Names" placeholder="Names" value={Names} onChange={(event) => SetNames(event.target.value)}></input>
          <br />
          <input type="email" id="yourEmail" placeholder="yourEmail@gmail.com" value={Email} onChange={(event) => setEmail(event.target.value)}></input>
          <br />
          <button className="text-gray-900 font-bold ">RegisterNow</button>
          <p>Already have an account?{''}
            <span className="text-black text-font hover:underline text-green font-text" onClick={onSwitchToLogin} >log-in</span>
            </p>
        </>
    );
}
    
export default Register;