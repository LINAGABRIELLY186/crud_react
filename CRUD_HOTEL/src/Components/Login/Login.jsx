import {FaUser, FaLock } from 'react-icons/fa';
import { useState } from 'react';
import "./Login.css";

const Login = () => {
    const [username, setusername ] = useState("");
    const [password, setpassword ] = useState("");

    const handleSubmit =(event)=>{
        event.preventDefault();
        
        alert("Enviando os dados...")
    };

  return (
    <div className="container">
        <form onSubmit={handleSubmit}>
            <h1>Acesse ao PetsHotel</h1>
            <div className='input-field'> 
                <input type="email" placeholder='E-mail' 
                onChange={(e)=> setusername(e.target.value)}/>
                <FaUser className='Icon'/>
                </div>
            <div className='input-field'>
                <input type="password" placeholder='Senha'
                onChange={(e)=> setpassword(e.target.value)}/>
                <FaLock className='Icon'/>
                </div>

                <div className='recall-forget'>
                    <label>
                        <input type="checkbox" />
                        Lembre de mim
                    </label>

                    <a href="#">Esqueceu a senha?</a>
                </div>
                <button>Entrar</button>

                <div className="signup-link">
                    <p>Não tem conta? <a href="#">Cadastre-se</a></p>

                </div>
        </form>
    </div>
  )
}

export default Login
