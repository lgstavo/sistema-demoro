const mongoose = require('mongoose');

const TarefasSchema = new mongoose.Schema({
    tarefa: { type: String, required: true },
    dia: { type: String, required: true }, 
    responsavel: { type: String, required: true },
    isDone: { type: Boolean, default: false },
    criadoPor: {type: String, required:true},
    horario: { type: String, required: true },
    feitoPor: {type: String, required: false}
});

module.exports = mongoose.model('Tarefas', TarefasSchema, 'tarefas');