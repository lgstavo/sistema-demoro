import React, { useState, useEffect } from 'react';
import Tarefa from './Tarefa';
import api from '../services/api';

const TarefaMorador = () => { 
  const [lista, setLista] = useState([]);

  useEffect(() => {
    const fetchTasks = async () => {
        try {
            const response = await api.get('/tarefas');
            setLista(response.data);
        } catch (error) {
            console.error("Erro ao carregar tarefas:", error);
        }
    };
    fetchTasks();
  }, []);

  const handleToggleTask = async (idParaMudar) => {
    try {
        // 1. Muda a tela na hora, antes da resposta do servidor
        const novaLista = lista.map((item) => {
            if (item._id === idParaMudar) {
                return { ...item, isDone: !item.isDone };
            }
            return item;
        });
        setLista(novaLista);

        // 2. Pede ao servidor para salvar e guarda a resposta
        const response = await api.patch(`/tarefas/${idParaMudar}`);

        // 3. Troca a tarefa clicada pela versão do servidor (já com feitoPor)
        setLista((atual) => atual.map((item) => {
            if (item._id === idParaMudar) {
                return response.data;
            }
            return item;
        }));

      } catch (error) {
          console.error("Erro ao atualizar tarefa:", error);
          alert("Erro ao sincronizar. A página será recarregada.");
          window.location.reload();
      }

      if (navigator.vibrate) {
          navigator.vibrate(200);
      }
    };

    if (!lista || lista.length <= 0) {
      return <p className="text-center text-azul-demoro">Carregando tarefas...</p>;
    }

    return ( 
      <div>
        {lista.map((tarefa) => (
          <Tarefa 
            key={tarefa._id} 
            data={tarefa}
            onToggle={handleToggleTask}
          />
        ))}
      </div>
    );
  };

export default TarefaMorador;