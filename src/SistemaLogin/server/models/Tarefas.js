const mongoose = require('mongoose');

const TarefasSchema = new mongoose.Schema({
    tarefa: { type: String, required: true },
    dia: { type: Date, required: true }, 
    responsavel: { type: String, required: true },
    isDone: { type: Boolean, default: false },
    criadoPor: {type: String, default:true}
});

module.exports = mongoose.model('Tarefas', TarefasSchema, 'tarefas');