import React from 'react';

const Tarefa = ({ data, onToggle }) => {
    const { _id, tarefa, dia, horario, responsavel, isDone, feitoPor } = data;

    const formatarData = (dataString) => {
        if (!dataString) return "";
        const [ano, mes, dia] = dataString.split('-');
        return `${dia}/${mes}/${ano}`;
    };

    return (
        <li className="grid gap-1 rounded-lg border border-l-[5px] border-[#d5d9ee] mt-4 border-l-[#1c21b8] bg-white px-4 py-3 shadow-[0_2px_6px_rgb(0_4_113/0.06)] has-[:checked]:border-l-[#1d7444] has-[:checked]:bg-[#f7fbf8]">
            <label className="flex cursor-pointer items-start gap-3">
                <input
                    type="checkbox"
                    checked={isDone}
                    onChange={() => onToggle(_id)}
                    className="peer mt-0.5 h-[1.4rem] w-[1.4rem] shrink-0 cursor-pointer accent-[#1d7444]"
                />
                <span className="font-[Absolut] peer-checked:text-[#4a4f6e] peer-checked:line-through">{tarefa}</span>
            </label>
            <p className="flex flex-wrap items-center gap-2 pl-9 text-sm text-[#4a4f6e]">
                <span className="font-[Absolut] text-[#000471]">{formatarData(dia)} às {horario}</span>
                <span className="rounded-full bg-[#eef1ff] px-2 text-xs font-[Absolut] leading-6 text-[#000471]">{responsavel}</span>
                {isDone && feitoPor && (
                    <span className="font-[Absolut] text-[#1d7444]">Feita por {feitoPor}</span>
                )}
            </p>
        </li>
    );
};

export default Tarefa;