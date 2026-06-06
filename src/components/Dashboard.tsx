"use client";

import React, { useState } from "react";

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState("resumo");

  const stats = [
    { label: "Cursos Ativos", value: "02", color: "text-cazuba-blue" },
    { label: "Presença", value: "94%", color: "text-emerald-600" },
    { label: "Certificados", value: "01", color: "text-cazuba-gold" }
  ];

  return (
    <div className="min-h-screen bg-neutral-50 p-4 md:p-8">
      {/* Cabeçalho do Dashboard */}
      <div className="max-w-6xl mx-auto mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-cazuba-blue font-poppins">Olá, Estudante!</h1>
          <p className="text-neutral-500 text-sm">Bem-vindo à sua área de gestão de treinamento.</p>
        </div>
        <div className="bg-white px-4 py-2 rounded-lg border border-neutral-200 shadow-sm text-xs font-medium text-neutral-600">
          ID: 2026-CZB-9921
        </div>
      </div>

      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-4 gap-8">
        
        {/* Sidebar de Navegação */}
        <aside className="lg:col-span-1 space-y-2">
          {["resumo", "cursos", "financeiro", "ajuda"].map((item) => (
            <button
              key={item}
              onClick={() => setActiveTab(item)}
              className={`w-full text-left px-4 py-3 rounded-xl font-medium text-sm capitalize transition-colors ${
                activeTab === item ? "bg-cazuba-blue text-white" : "bg-white text-neutral-600 hover:bg-neutral-100"
              }`}
            >
              {item}
            </button>
          ))}
        </aside>

        {/* Conteúdo Principal */}
        <main className="lg:col-span-3 space-y-8">
          
          {/* Cards de Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {stats.map((stat, i) => (
              <div key={i} className="bg-white p-6 rounded-2xl border border-neutral-200 shadow-sm">
                <p className="text-neutral-400 text-xs uppercase tracking-wider font-bold">{stat.label}</p>
                <p className={`text-3xl font-bold mt-2 ${stat.color}`}>{stat.value}</p>
              </div>
            ))}
          </div>

          {/* Área de Curso Ativo */}
          <section className="bg-white p-6 rounded-2xl border border-neutral-200 shadow-sm">
            <h3 className="font-poppins font-bold text-cazuba-blue mb-4">Cursos em Progresso</h3>
            <div className="space-y-6">
              <div>
                <div className="flex justify-between text-xs mb-2">
                  <span className="font-bold text-neutral-800">Informática Profissional</span>
                  <span className="text-cazuba-blue">65% concluído</span>
                </div>
                <div className="w-full bg-neutral-100 h-2 rounded-full overflow-hidden">
                  <div className="bg-cazuba-blue h-full w-[65%]"></div>
                </div>
              </div>
            </div>
          </section>

          {/* Agenda Rápida */}
          <section className="bg-white p-6 rounded-2xl border border-neutral-200 shadow-sm">
            <h3 className="font-poppins font-bold text-cazuba-blue mb-4">Próximas Aulas</h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 border border-neutral-100 rounded-lg bg-neutral-50">
                <span className="text-sm font-medium">Excel Avançado: Dashboards</span>
                <span className="text-xs text-neutral-400">Segunda, 09:00</span>
              </div>
              <div className="flex items-center justify-between p-3 border border-neutral-100 rounded-lg bg-neutral-50">
                <span className="text-sm font-medium">Segurança da Informação</span>
                <span className="text-xs text-neutral-400">Quarta, 14:00</span>
              </div>
            </div>
          </section>

        </main>
      </div>
    </div>
  );
}