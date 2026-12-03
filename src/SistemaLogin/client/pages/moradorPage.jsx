import { useState, useContext } from 'react';
import api from '../services/api';
import { useNavigate, Link } from 'react-router-dom';
import '../base.css';
import { tarefasMoradores } from '../data';
import TarefaMorador from '../components/TarefaMorador';
import Tarefa from '../components/Tarefa';
import Header from '../components/Header';
import {AuthContext} from '../context/AuthContext.jsx'; 

function MoradorPage (){
    const [menuAtivo, setMenuAtivo] = useState(false);

    // Função para fechar o menu ao clicar em um link
    const fecharMenu = () => setMenuAtivo(false);
    const { user, signOut } = useContext(AuthContext);
    const navigate = useNavigate()
    
    const handleSair = () => {
        signOut();
        navigate('/login', {replace: true});
    };


    return (
        
        <div className="min-h-screen bg-[linear-gradient(180deg,#f5f7ff,#e4e9ff)] font-['Jost',system-ui,sans-serif] text-[#10132e] antialiased">
            <Header/>
            <div className="grid gap-1">
                <h1 className="text-4xl font-['Absolut'] text-[#000471] sm:text-5xl">
                    Olá, <span className="font-[AbsolutHandwritten] text-[#1c21b8]">{user.name}</span>
                </h1>
            </div>

            <div className="tarefas">
                <span className="texto-tarefas">Tarefas</span> 
            </div>    
            <section id="tarefas" className="tarefas">
                {<TarefaMorador dado={tarefasMoradores}/>}
            </section>

            <button
                type="submit"
                onClick={handleSair}
                className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-[#1c21b8] px-5 font-bold text-white transition-colors hover:bg-[#12168a] focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[#1c21b8]"
            >
                Log-out 
            </button>
        

        </div>
    );
}

export default MoradorPage;