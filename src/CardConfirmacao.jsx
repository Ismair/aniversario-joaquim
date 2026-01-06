import React, { useState } from 'react';
import { Calendar, Clock, MapPin, CheckCircle, Shield, User } from 'lucide-react';

const CardConfirmacao = () => {
  const [nome, setNome] = useState('');

  const confirmarPresenca = () => {
    if (!nome.trim()) {
      alert("Por favor, digite seu nome antes de confirmar!");
      return;
    }

    const seuNumero = "5547991325494"; // SUBSTITUA PELO SEU NÚMERO (DDI + DDD + Número)
    const mensagem = encodeURIComponent(`Olá! Eu (${nome}) confirmo minha presença na Missão de 3 anos do Joaquim! 🛡️🦸‍♂️`);
    const url = `https://wa.me/${seuNumero}?text=${mensagem}`;
    
    window.open(url, '_blank');
  };

  return (
    <div className="min-h-screen bg-gray-200 flex items-center justify-center p-4 font-sans">
      {/* Container Principal */}
      <div className="max-w-[380px] w-full bg-[#1a365d] rounded-[32px] overflow-hidden shadow-2xl border-[6px] border-gray-800">
        
        {/* Header Tema Vingadores */}
        <div className="pt-10 pb-6 px-6 text-center bg-gradient-to-b from-blue-900 to-[#1a365d]">
          <h2 className="text-yellow-400 font-black text-4xl uppercase tracking-tighter italic leading-none drop-shadow-md">
            MISSÃO:<br/>ANIVERSÁRIO
          </h2>
          <p className="text-white font-bold text-sm mt-2 tracking-[0.2em] uppercase opacity-90">
            Vingadores, Avante!
          </p>
        </div>

        {/* Card Branco Interno */}
        <div className="mx-4 mb-6 bg-white rounded-2xl p-6 shadow-inner">
          <div className="text-center mb-6">
            <h1 className="text-4xl font-black text-red-600 uppercase tracking-tight">
              JOAQUIM
            </h1>
            <p className="text-gray-500 font-bold uppercase text-sm tracking-widest leading-none mt-1">
              Comemora 3 Anos
            </p>
            <div className="h-1.5 w-16 bg-blue-800 mx-auto mt-3 rounded-full"></div>
          </div>

          {/* Grid de Informações */}
          <div className="space-y-4 mb-6">
            <div className="flex items-center gap-4">
              <div className="bg-blue-100 p-2 rounded-lg"><Calendar className="text-blue-800" size={20} /></div>
              <span className="font-bold text-gray-700">31 de Janeiro de 2025</span>
            </div>
            <div className="flex items-center gap-4">
              <div className="bg-red-100 p-2 rounded-lg"><Clock className="text-red-600" size={20} /></div>
              <span className="font-bold text-gray-700">Às 14:00h</span>
            </div>
            <div className="flex items-center gap-4">
              <div className="bg-blue-100 p-2 rounded-lg"><MapPin className="text-blue-800" size={20} /></div>
              <div>
                <span className="font-bold text-gray-800 block leading-none">Cubo da Festa</span>
                <span className="text-[10px] text-gray-500 font-bold uppercase">QG dos Heróis</span>
              </div>
            </div>
          </div>

          {/* Campo de Nome */}
          <div className="relative mb-4">
            <label className="text-[10px] font-bold text-blue-900 uppercase ml-2 mb-1 block">Nome do Convidado:</label>
            <div className="flex items-center border-2 border-gray-200 rounded-xl px-3 focus-within:border-blue-600 transition-colors">
              <User size={18} className="text-gray-400" />
              <input 
                type="text" 
                value={nome}
                onChange={(e) => setNome(e.target.value)}
                placeholder="Ex: Pedro e Família"
                className="w-full p-3 outline-none text-gray-700 font-medium"
              />
            </div>
          </div>

          {/* Botão de Ação */}
          <button 
            onClick={confirmarPresenca}
            className="w-full bg-red-600 hover:bg-red-700 text-white font-black py-4 rounded-xl shadow-[0_4px_0_rgb(153,27,27)] active:shadow-none active:translate-y-1 transition-all uppercase tracking-wider flex items-center justify-center gap-2"
          >
            <CheckCircle size={22} />
            Confirmar Missão
          </button>
        </div>

        {/* Footer S.H.I.E.L.D. */}
        <div className="pb-6 flex justify-center items-center gap-2 opacity-40">
          <Shield size={12} className="text-white" />
          <p className="text-[10px] text-white font-bold uppercase tracking-[0.3em]">
            S.H.I.E.L.D. Protocol - 2025
          </p>
        </div>
      </div>
    </div>
  );
};

export default CardConfirmacao;