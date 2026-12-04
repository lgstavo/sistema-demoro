import React, { useState, useEffect } from 'react';
import api from '../services/api';
import '../base.css';

const Admin = () => {
    const [tarefa, setTarefa] = useState('');
    const [dia, setDia] = useState(''); 
    const [horario, setHorario] = useState('');
    const [responsavel, setResponsavel] = useState('');
    const [lista, setLista] = useState([]);

    useEffect(() => {
        carregarTarefas();
    }, []);

    const carregarTarefas = async () => {
        try {
            const response = await api.get('/tarefas');
            setLista(response.data); 
        } catch (error) {
            console.error("Erro ao buscar tarefas", error);
        }
    };

        const compartilharTarefas = () => {
            if (navigator.share) {
                navigator.share({
                    title: 'Tarefas da Rep',
                    text: 'Galera, as tarefas da semana já estão no app Demorô! Entrem para conferir.',
                    url: window.location.href,
                })
                .then(() => console.log('Compartilhado com sucesso'))
                .catch((error) => console.log('Erro ao compartilhar', error));
            } else {
                alert("Seu navegador não suporta compartilhamento nativo.");
            }
    };


    const handleAddTask = async (e) => {
        e.preventDefault();
        if(!tarefa || !dia || !horario || !responsavel) {
            alert("Preencha todos os campos!");
            return;
        }
        try {
            await api.post('/tarefas', { tarefa, dia, horario, responsavel });
            
            alert("Tarefa adicionada!");
            
            setTarefa(''); 
            setDia(''); 
            setHorario(''); 
            setResponsavel('');
            
            carregarTarefas();
        } catch (error) {
            console.error("Erro completo:", error);
            if (error.response) {
                console.log("RESPOSTA DO SERVIDOR:", error.response.data);
                alert(`Erro do servidor: ${error.response.data.message || JSON.stringify(error.response.data)}`);
            } else {
                alert("Erro ao criar tarefa (sem resposta do servidor)");
            }
        }
    };

    const handleDelete = async (id) => {
        if(window.confirm("Tem certeza que quer apagar essa tarefa?")) {
            try {
                await api.delete(`/tarefas/${id}`);
                carregarTarefas();
            } catch (error) {
                alert("Erro ao deletar");
            }
        }
    };

    const formatarDia = (diaString) => {
        if(!diaString) return "";
        // Se vier no formato ISO do banco (2023-12-25T00...)
        const dataLimpa = diaString.split('T')[0]; 
        const [ano, mes, dia] = dataLimpa.split('-');
        return `${dia}/${mes}/${ano}`;
    }

    return (
        <div className="bg-white min-h-[100vh] w-full flex flex-col border-box overflow-y-auto p-5 items-center lg:justify-start lg:pt-20">
            
            <div className="hero-section p-10 border border-solid border-[#eee] rounded-x1 shadow-[0_4px_12px_rgba(0,0,0,0.1)]">
                <span className="flex justify-center items-center font-[AbsolutHandwritten] text-azul-demoro text-[7vw] lg:text-[3vw]">Painel Admin</span>
                <p className="font-[Absolut] text-azul-demoro mb-5 flex justify-center">Adicionar nova tarefa</p>

                <form onSubmit={handleAddTask} className="flex flex-col gap-3 w-full max-w-full">
                    <input 
                        type="text" 
                        placeholder="Descrição da Tarefa" 
                        value={tarefa}
                        onChange={e => setTarefa(e.target.value)}
                        className="p-3 border-2 border-solid border-azul-demoro outline-none text-[1rem]"
                    />
                    
                    <div className="flex w-full gap-2">
                        <input 
                            type="date" 
                            value={dia}
                            onChange={e => setDia(e.target.value)}
                            className="p-3 border-2 border-solid border-azul-demoro outline-none text-[1rem]"
                        />
                        <input 
                            type="time" 
                            value={horario}
                            onChange={e => setHorario(e.target.value)}
                            className="p-3 border-2 border-solid border-azul-demoro outline-none text-[1rem]"
                        />
                    </div>

                    <select 
                        value={responsavel}
                        onChange={e => setResponsavel(e.target.value)}
                        className="p-3 border-2 border-solid border-azul-demoro outline-none text-[1rem]"
                    >
                        <option value="" disabled>Selecione o responsável</option>
                        <option value="021">021</option>
                        <option value="022">022</option>
                        <option value="023">023</option>
                        <option value="024">024</option>
                        <option value="025">025</option>
                        <option value="Bixos">Bixos</option>
                    </select>
                    
                    <button type="submit" className="p-3 bg-azul-demoro border-none cursor-pointer text-white text-[1rem] mt-2">ADICIONAR TAREFA</button>
                </form>

                <div className="w-full h-[1px] bg-[#ccc] my-9"></div>

                <span className="font-[AbsolutHandwritten] text-[3rem] text-azul-demoro text-center mb-5">Gerenciar Tarefas</span>
                
                <div>
                    {/* Verificação de segurança: Só faz o map se lista for um array */}
                    {Array.isArray(lista) && lista.map(item => (
                        <div key={item._id} className="flex items-center justify-between rounded-[5px] border border-[#ccc] bg-[#f9f9f9] p-[15px] shadow-[0_2px_4px_rgba(0,0,0,0.05)]">
                            <div className="text-left flex flex-col">
                                <div className="inline-block flex-row">
                                    <strong className="text-[1.1rem] text-[#333]">{item.tarefa}</strong>
                                    
                                    <span className={`${item.isDone ? 'text-[green]' : 'text-[orange]'} flex items-right font-bold text-[0.9rem] mt-1`}>
                                        {item.isDone ? "✓ Concluída" : "⏳ Pendente"}
                                    </span>
                                </div>                                
                                <small className="mt-1 text-[#659]" >
                                    {formatarDia(item.dia)} às {item.horario} • {item.responsavel}
                                </small>
                                
                            </div>
                            
                            <button onClick={compartilharTarefas} className="border-1 mx-1 p-1 border-azul-demoro align-center flex justify-center rounded-lg cursor-pointer hover:opacity-30 transition-opacity duration-300 hover:text-azul-demoro">
                                <span>Cobrar no Grupo 📣</span>
                            </button>
                            
                            <button 
                                onClick={() => handleDelete(item._id)}
                                className="bg-[#dc3545] text-white border-none w-[30px] h-[30px] cursor-pointer rounded-sm text-bold flex items-center justify-center hover:bg-[#9e1d2a] transition-colors duration-200"
                                aria-label="Deletar tarefa"
                            >
                                X
                            </button>
                        </div>
                    ))}
                    
                    {/* Se a lista estiver vazia, mostra aviso */}
                    {lista.length === 0 && <p className="text-center text-[#999]" >Nenhuma tarefa cadastrada.</p>}
                </div>

            </div>
        </div>
    );
};

export default Admin;