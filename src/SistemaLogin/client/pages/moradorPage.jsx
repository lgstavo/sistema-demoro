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
            <Header>
                <button
                type="submit"
                onClick={handleSair}
                className="inline-flex min-h-[44px] items-center justify-center rounded-sm bg-white px-5 font-bold text-azul-demoro cursor-pointer transition-colors hover:bg-[#12168a] hover:text-white focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[#1c21b8]"
                >
                    Log-out 
                </button>
            </Header>
            <div className="grid gap-1 pt-20 flex align-center items-center justify-center">
                <h1 className="text-4xl font-['Absolut'] text-[#000471] sm:text-5xl">
                    Fala, <span className="font-[AbsolutHandwritten] text-[#1c21b8]">{user.name}.</span>
                    <span className='font-[Absolut] text-[#1c21b8] text-3xl'> Bão?</span> 
                </h1>
            </div>

            <div role = "group" className="flex justify-center mt-4 w-1/2 rounded-full bg-white p-1 lg:w-1/4 mx-auto shadow-[0_8px_24px_rgb(0_4_113/0.12)]">
                <button 
                    type="button"
                    aria-pressed="false"
                    className="min-h-10 rounded-full px-4 font-[Absolut] text-[#000471] aria-pressed:bg-[#1c21b8] aria-pressed:text-white"
                    >
                        Minhas tarefas
                    </button>
                <button
                    type="button"
                    aria-pressed="true"
                    className="min-h-10 rounded-full px-4 font-[Absolut] text-[#000471] aria-pressed:bg-[#1c21b8] aria-pressed:text-white"
                    >
                      Todas
                    </button>                
            </div>    
            <section id="tarefas" className="mt-10 mx-auto flex justify-center w-1/2">
                {<TarefaMorador dado={tarefasMoradores}/>}
            </section>

        

        </div>
    );
}

export default MoradorPage;