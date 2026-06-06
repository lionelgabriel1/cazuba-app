"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [selectedCurso, setSelectedCurso] = useState<any | null>(null);
  const [showAllCoursesMobile, setShowAllCoursesMobile] = useState(false);
  const [activeFaq, setActiveFaq] = useState<number | null>(null);
  
  // Estados para navegação inteligente, leve e livre de travamentos
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("inicio");
  const sectionsRef = useRef<{ id: string; offset: number; height: number }[]>([]);

  const menuItems = [
    { id: "inicio", label: "Início" },
    { id: "sobre", label: "Sobre Nós" },
    { id: "cursos", label: "Cursos" },
    { id: "depoimentos", label: "Depoimentos" },
    { id: "faq", label: "Dúvidas" },
    { id: "contactos", label: "Contactos" }
  ];

  // Matriz Curricular Real do Cazuba Centro de Treinamento
  const cursos = [
    { 
      nome: "Informática Profissional", 
      duracao: "3 Meses", 
      destaque: true, 
      tag: "Mais Procurado", 
      desc: "Domine o ecossistema digital do mercado corporativo moderno. Do zero ao gerenciamento avançado de arquivos e planilhas.", 
      conteudo: [
        "Introdução ao Sistema Operacional Windows e Gestão de Arquivos",
        "Microsoft Word Avançado: Formatação de Relatórios e Documentos Oficiais",
        "Microsoft Excel Operacional: Fórmulas, Gráficos, Tabelas Dinâmicas e Dashboards",
        "Microsoft PowerPoint: Apresentações Cultas e de Alto Impacto",
        "Internet, Segurança da Informação, E-mail Corporativo e Armazenamento em Nuvem"
      ] 
    },
    { 
      nome: "Marketing Digital", 
      duracao: "2 Meses", 
      destaque: true, 
      tag: "Alta Demanda", 
      desc: "Aprenda a criar estratégias de vendas reais, gerenciar redes sociais profissionalmente e dominar anúncios pagos.", 
      conteudo: [
        "Algoritmos das Redes Sociais: Instagram, Facebook e WhatsApp Business",
        "Criação de Conteúdo Estratégico, Linha Editorial e Identidade Visual",
        "Gestão de Tráfego Pago: Primeiros passos em anúncios focados em Luanda/Moxico",
        "Branding, Posicionamento Digital e Funil de Vendas Prático",
        "Métricas de Análise e Relatórios de Desempenho para Clientes"
      ] 
    },
    { 
      nome: "Contabilidade Geral", 
      duracao: "3 Meses", 
      destaque: false, 
      desc: "Introdução prática às rotinas contabilísticas, lançamentos, balanços e organização patrimonial das empresas.", 
      conteudo: [
        "Princípios Contabilísticos Universais e Plano de Contas Geral (PGC)",
        "Lançamentos de Débito e Crédito em Diário e Razão",
        "Estruturação de Balanço Patrimonial",
        "Demonstração de Resultados (DRE) Passo a Passo",
        "Fiscalidade Angolana: Noções Básicas de Impostos (IVA, IRT)"
      ] 
    },
    { 
      nome: "Recursos Humanos", 
      duracao: "2 Meses", 
      destaque: false, 
      desc: "Capacitação completa em processos de contratação, gestão de equipas e rotinas administrativas laborais.", 
      conteudo: [
        "Processos Modernos de Recrutamento, Seleção e Entrevistas",
        "Integração de Pessoal (Onboarding) e Treinamentos de Liderança",
        "Cálculos Laborais: Salários, Horas Extraordinárias, Férias e Descontos",
        "Processamento e Emissão de Folha de Pagamento",
        "Noções Práticas sobre a Lei Geral do Trabalho em Angola"
      ] 
    },
    { 
      nome: "Gestão Empresarial", 
      duracao: "3 Meses", 
      destaque: false, 
      desc: "Desenvolva uma visão estratégica em administração de negócios, planeamento financeiro e empreendedorismo.", 
      conteudo: [
        "Modelos de Negócios inovadores e Planeamento Estratégico",
        "Gestão Financeira Básica: Fluxo de Caixa, Custos e Lucro",
        "Liderança Assertiva, Gestão de Tempo e Motivação de Equipas",
        "Técnicas de Negociação, Vendas e Atendimento ao Cliente de Excelência",
        "Desenvolvimento de Projetos Empreendedores Locais"
      ] 
    },
    { 
      nome: "Designer Gráfico Profissional", 
      duracao: "3 Meses", 
      destaque: false, 
      desc: "Entre no mercado visual criando logótipos, cartazes e artes corporativas utilizando as ferramentas padrão da indústria.", 
      conteudo: [
        "Fundamentos do Design Visual, Teoria das Cores e Tipografia",
        "Adobe Photoshop: Tratamento, Edição Avançada e Composição de Imagens",
        "Adobe Illustrator: Vetorização, Desenhos Técnico e Identidade Visual",
        "Criação de Peças Publicitárias para Redes Sociais e Impressão",
        "Preparação e Fechamento de Arquivos para Gráficas e Digital"
      ] 
    }
  ];

  const faqs = [
    { q: "Os certificados do Cazuba CT são válidos?", a: "Sim! Todos os nossos certificados são emitidos em conformidade com as normas de formação profissional e contam com uma chave de autenticidade digital única e QR Code para validação imediata por qualquer entidade empregadora." },
    { q: "Quais são os horários e turnos disponíveis?", a: "Para se ajustar à sua rotina, oferecemos turmas nos períodos da manhã, tarde e noite, além de turmas intensivas e especiais aos sábados para quem já trabalha." },
    { q: "Quais são as modalidades de pagamento disponíveis?", a: "Facilitamos o seu acesso ao ensino. É possível pagar a taxa total do curso com desconto no ato da matrícula ou optar pelo parcelamento mensal via transferência bancária, depósito ou diretamente na secretaria do centro." },
    { q: "O centro fornece computadores para as aulas?", a: "Com certeza. Nossos laboratórios são modernos e equipados com computadores individuais de alta performance para garantir que 100% das suas aulas práticas sejam aproveitadas ao máximo." }
  ];

  const depoimentos = [
    { nome: "Mateus Manuel", curso: "Ex-aluno de Informática", texto: "O método prático do Cazuba CT fez toda a diferença. Graças ao domínio do Excel e ferramentas digitais que aprendi nos laboratórios, consegui o meu primeiro emprego na área administrativa.", foto: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=150&h=150&q=80" },
    { nome: "Cláudia Simão", curso: "Ex-aluna de Marketing Digital", texto: "Excelente infraestrutura e formadores atenciosos. O curso abriu a minha mente para o mercado moderno. Hoje aplico as estratégias de vendas e gerencio redes sociais de empresas locais com total confiança.", foto: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&h=150&q=80" }
  ];

  // Recalcula o topo das seções para manter o scroll tracker preciso
  const updateDimensions = () => {
    sectionsRef.current = menuItems.map((item) => {
      const el = document.getElementById(item.id);
      return { id: item.id, offset: el ? el.offsetTop : 0, height: el ? el.offsetHeight : 0 };
    });
  };

  useEffect(() => {
    updateDimensions();
    window.addEventListener("resize", updateDimensions);
    
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const scrollY = window.scrollY;
          setIsScrolled(scrollY > 20);

          // Detecção ultraleve da seção ativa (blindado para performance mobile)
          const currentScroll = scrollY + 120; 
          const currentSection = sectionsRef.current.find(
            (sec) => currentScroll >= sec.offset && currentScroll < sec.offset + sec.height
          );
          if (currentSection && currentSection.id !== activeSection) {
            setActiveSection(currentSection.id);
          } ticking = false;
        }); ticking = true;
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("resize", updateDimensions);
      window.removeEventListener("scroll", handleScroll);
    };
  }, [activeSection]);

  // Função nativa de Smooth Scroll otimizada
  const handleMenuClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault(); setIsMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const headerOffset = 70;
      const offsetPosition = element.getBoundingClientRect().top + window.pageYOffset - headerOffset;
      window.scrollTo({ top: offsetPosition, behavior: "smooth" });
    }
  };

  return (
    <main className="min-h-screen bg-cazuba-gray antialiased selection:bg-cazuba-gold/20 selection:text-cazuba-blue font-lato text-neutral-800">
      
      {/* ─── HEADER PROFESSIONAL ─── */}
      <header className={`sticky top-0 z-50 transition-all duration-300 will-change-transform ${
        isScrolled ? "bg-cazuba-white/95 backdrop-blur-md shadow-sm py-2.5" : "bg-cazuba-white py-4 shadow-sm"
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
          {/* Logo */}
          <div className="flex items-center gap-3 cursor-pointer" onClick={(e: any) => handleMenuClick(e, "inicio")}>
            <div className="relative w-11 h-11 overflow-hidden rounded-xl border border-neutral-100/50">
              <Image src="/logo.png" alt="Cazuba CT" fill priority className="object-contain" />
            </div>
            <div className="flex flex-col">
              <span className="font-poppins font-bold text-lg text-cazuba-blue tracking-wider leading-none">CAZUBA</span>
              <span className="text-[8px] uppercase tracking-widest text-neutral-500 font-bold mt-1">Centro de Treinamento</span>
            </div>
          </div>
          {/* Menu Desktop */}
          <nav className="hidden md:flex items-center gap-7 font-poppins font-bold text-xs tracking-wider uppercase">
            {menuItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a key={item.id} href={`#${item.id}`} onClick={(e) => handleMenuClick(e, item.id)}
                  className={`transition-colors duration-200 relative py-1 hover:text-cazuba-gold ${
                    isActive ? "text-cazuba-gold font-extrabold" : "text-cazuba-blue/70"
                  }`}> {item.label}
                  {isActive && <span className="absolute bottom-0 left-0 w-full h-[2px] bg-cazuba-gold rounded-full" />}
                </a>
              );
            })}
          </nav>
          {/* Botão de Inscrição */}
          <a href="#cursos" onClick={(e: any) => handleMenuClick(e, "cursos")} className="hidden md:block bg-cazuba-gold text-cazuba-blue font-poppins font-bold px-5 py-2.5 rounded-xl hover:bg-cazuba-blue hover:text-white transition-all text-xs uppercase tracking-wider transform active:scale-95">
            Matrícula Aberta
          </a>
          {/* Menu Hambúrguer Mobile */}
          <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="md:hidden text-cazuba-blue p-2 focus:outline-none" aria-label="Menu">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" /></svg>
          </button>
        </div>

        {/* Menu Mobile */}
        {isMenuOpen && (
          <div className="md:hidden bg-cazuba-white/98 backdrop-blur-md border-t border-neutral-100 px-4 pt-2 pb-6 space-y-1 shadow-lg animate-fadeIn">
            {menuItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a key={item.id} href={`#${item.id}`} onClick={(e) => handleMenuClick(e, item.id)}
                  className={`block py-3.5 px-2 font-poppins font-bold text-sm tracking-wide border-b border-neutral-50/50 ${
                    isActive ? "text-cazuba-gold bg-cazuba-gray/40 pl-4 rounded-xl border-b-transparent" : "text-cazuba-blue"
                  }`}>
                  {item.label}
                </a>
              );
            })}
          </div>
        )}
      </header>

      {/* ─── INÍCIO (Hero) ─── */}
      <section id="inicio" className="relative bg-cazuba-blue text-cazuba-white min-h-[90vh] flex items-center overflow-hidden scroll-mt-20">
        <div className="absolute inset-0 z-0">
          <Image src="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=2000&auto=format&fit=crop" alt="Estudantes" fill priority className="object-cover opacity-30" />
          <div className="absolute inset-0 bg-gradient-to-r from-cazuba-blue/90 via-cazuba-blue/60 to-transparent"></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 relative z-10 w-full grid md:grid-cols-5 gap-12 items-center">
          <div className="md:col-span-3 space-y-7 text-center md:text-left">
            <div className="inline-flex items-center gap-2 bg-white/10 text-cazuba-gold text-[10px] sm:text-xs font-bold uppercase tracking-widest px-4 py-2.5 rounded-full border border-white/10 backdrop-blur-md">
              <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></span>
              INSCRIÇÕES ABERTAS — Vagas Limitadas
            </div>
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-poppins font-extrabold tracking-tight leading-[1.1] drop-shadow-sm">
              Capacitando talentos,<br />construindo futuros.
            </h2>
            <p className="text-base sm:text-lg text-neutral-100 max-w-xl font-light leading-relaxed drop-shadow-sm">
              A sua ponte para o mercado de trabalho moderno no município do Hoje-ya-Henda. Treinamento prático, certificação válida e suporte especializado à sua disposição.
            </p>
            <div className="pt-5 flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <a href="#cursos" onClick={(e: any) => handleMenuClick(e, "cursos")} className="bg-cazuba-gold text-cazuba-blue font-poppins font-bold text-center px-8 py-4.5 rounded-xl shadow-xl hover:bg-white hover:text-cazuba-blue transition-all text-sm uppercase tracking-wide">
                Quero Me Inscrever Agora
              </a>
              <a href="#sobre" onClick={(e: any) => handleMenuClick(e, "sobre")} className="border border-white/30 text-white font-medium text-center px-8 py-4.5 rounded-xl hover:bg-white/10 transition-colors backdrop-blur-sm text-sm">
                Conhecer o Centro
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ─── SOBRE NÓS ─── */}
      <section id="sobre" className="py-24 bg-cazuba-white border-y border-neutral-100/60 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-16 items-center">
          <div className="space-y-6">
            <h2 className="text-3xl font-poppins font-bold text-cazuba-blue border-l-4 border-cazuba-gold pl-4">A Nossa Instituição</h2>
            <p className="text-neutral-600 leading-relaxed text-base">
              Fundado em Luanda, Angola, o Cazuba Centro de Treinamento foi idealizado para preencher uma lacuna essencial na formação técnica no município do Hoje-ya-Henda. Nosso foco não é apenas emitir diplomas, mas garantir que cada aluno domine as ferramentas exigidas no ambiente de negócios moderno e empreendedor.
            </p>
            <div className="grid sm:grid-cols-2 gap-5 pt-3">
              <div className="bg-cazuba-gray/50 p-5 rounded-2xl border border-neutral-100/50">
                <h4 className="font-poppins font-bold text-cazuba-blue text-sm uppercase tracking-wide">Foco Prático</h4>
                <p className="text-xs text-neutral-500 font-light mt-1">Nossos laboratórios contam com cenários práticos que simulam o dia a dia corporativo real.</p>
              </div>
              <div className="bg-cazuba-gray/50 p-5 rounded-2xl border border-neutral-100/50">
                <h4 className="font-poppins font-bold text-cazuba-blue text-sm uppercase tracking-wide">Validação Rápida</h4>
                <p className="text-xs text-neutral-500 font-light mt-1">Conclusão ágil com alta carga horária de exercícios práticos para rápida absorção.</p>
              </div>
            </div>
          </div>
          <div className="bg-cazuba-gray/30 p-8 rounded-3xl border border-neutral-100/60 space-y-5">
            <div>
              <h3 className="text-xl font-poppins font-bold text-cazuba-blue">Corpo Diretivo</h3>
              <p className="text-xs text-neutral-400 font-light mt-1">Nossa liderança comprometida com a excelência educacional</p>
            </div>
            <div className="space-y-4">
              <div className="flex items-center gap-4 bg-cazuba-white p-5 rounded-2xl shadow-sm border border-neutral-100/50">
                <div className="flex-shrink-0 w-13 h-13 rounded-full bg-cazuba-blue text-white font-bold font-poppins flex items-center justify-center text-lg">AM</div>
                <div>
                  <p className="font-semibold text-sm text-neutral-800">Anselmo Antonio Cazuba Manuel</p>
                  <p className="text-xs text-cazuba-blue font-bold tracking-wide uppercase mt-0.5">Fundador / Diretor Geral</p>
                </div>
              </div>
              <div className="flex items-center gap-4 bg-cazuba-white p-5 rounded-2xl shadow-sm border border-neutral-100/50">
                <div className="flex-shrink-0 w-13 h-13 rounded-full bg-cazuba-gold text-cazuba-blue font-bold font-poppins flex items-center justify-center text-lg">EC</div>
                <div>
                  <p className="font-semibold text-sm text-neutral-800">Eliana Venâncio de Carvalho</p>
                  <p className="text-xs text-cazuba-blue font-bold tracking-wide uppercase mt-0.5">Fundadora / Diretora Pedagógica</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── CURSOS ─── */}
      <section id="cursos" className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-20">
        <div className="text-center max-w-xl mx-auto space-y-3 mb-16">
          <h2 className="text-3xl font-poppins font-bold text-cazuba-blue">Nossos Cursos Profissionais</h2>
          <p className="text-neutral-500 text-sm font-light">Aulas 100% práticas ministradas por formadores qualificados. Clique para expandir e avaliar a matriz curricular.</p>
        </div>
        
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {cursos.map((curso, idx) => {
            const mobileVisibilityClass = !curso.destaque && !showAllCoursesMobile ? "hidden md:flex" : "flex";
            return (
              <div key={idx} className={`p-6 rounded-2xl border flex flex-col justify-between transition-all duration-300 ${
                curso.destaque 
                  ? "bg-cazuba-blue text-white border-cazuba-blue shadow-lg shadow-cazuba-blue/10 md:scale-[1.02] hover:shadow-xl" 
                  : "bg-cazuba-white text-neutral-800 border-neutral-200/70 hover:shadow-md"
              } ${mobileVisibilityClass}`}>
                
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className={`text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-md ${
                      curso.destaque ? "bg-cazuba-gold text-cazuba-blue" : "bg-cazuba-gray text-neutral-500 border border-neutral-200/50"
                    }`}>{curso.tag || "Matrículas Abertas"}</span>
                    <span className={`text-xs font-medium ${curso.destaque ? "text-neutral-300" : "text-neutral-400"}`}>🕒 {curso.duracao}</span>
                  </div>
                  <h3 className="text-xl font-poppins font-bold tracking-tight">{curso.nome}</h3>
                  <p className={`text-sm leading-relaxed font-light ${curso.destaque ? "text-neutral-200" : "text-neutral-500"}`}>{curso.desc}</p>
                </div>

                <div className="pt-6">
                  <button onClick={() => setSelectedCurso(curso)} className={`w-full py-3 rounded-xl font-poppins text-xs font-bold uppercase tracking-wider transition-colors ${
                    curso.destaque ? "bg-cazuba-gold text-cazuba-blue hover:bg-white" : "bg-cazuba-blue text-white hover:bg-cazuba-gold hover:text-cazuba-blue"
                  }`}>
                    Ver Matriz Curricular
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {!showAllCoursesMobile && (
          <div className="text-center pt-12 md:hidden">
            <button onClick={() => setShowAllCoursesMobile(true)} className="bg-cazuba-white text-cazuba-blue font-poppins font-bold px-8 py-4 rounded-xl shadow-sm border border-neutral-200 text-sm inline-flex items-center gap-2">
              Ver Todos os Cursos <span>↓</span>
            </button>
          </div>
        )}
      </section>

      {/* ─── DEPOIMENTOS ─── */}
      <section id="depoimentos" className="py-24 bg-cazuba-white border-y border-neutral-100/60 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-xl mx-auto space-y-3 mb-16">
            <h2 className="text-3xl font-poppins font-bold text-cazuba-blue">Quem já se formou aprova</h2>
            <p className="text-neutral-500 text-sm font-light">Histórias de sucesso de alunos reais que transformaram as suas realidades profissionais através das nossas qualificações.</p>
          </div>
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {depoimentos.map((dep, idx) => (
              <div key={idx} className="bg-cazuba-gray/20 p-7 rounded-2xl border border-neutral-100 shadow-sm flex flex-col justify-between">
                <p className="text-neutral-600 text-sm font-light italic leading-relaxed">"{dep.texto}"</p>
                <div className="flex items-center gap-3 pt-5 mt-5 border-t border-neutral-100/50">
                  <div className="relative w-11 h-11 rounded-full overflow-hidden bg-neutral-200">
                    <img src={dep.foto} alt={dep.nome} className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <h4 className="font-poppins font-bold text-neutral-800 text-sm">{dep.nome}</h4>
                    <p className="text-xs text-cazuba-blue font-medium">{dep.curso}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── FAQ (Perguntas Frequentes) ─── */}
      <section id="faq" className="py-24 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-20">
        <div className="text-center space-y-3 mb-12">
          <h2 className="text-3xl font-poppins font-bold text-cazuba-blue">Perguntas Frequentes</h2>
          <p className="text-neutral-500 text-sm font-light">Tudo o que precisa de saber sobre o funcionamento das nossas turmas e matrículas.</p>
        </div>
        <div className="space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = activeFaq === idx;
            return (
              <div key={idx} className="border border-neutral-200/60 rounded-xl overflow-hidden bg-cazuba-white shadow-sm transition-all">
                <button onClick={() => setActiveFaq(isOpen ? null : idx)} className="w-full p-5 text-left font-poppins font-semibold text-neutral-800 hover:text-cazuba-blue transition-colors flex justify-between items-center text-sm sm:text-base">
                  <span>{faq.q}</span>
                  <span className={`text-cazuba-gold font-bold text-xl transform transition-transform duration-200 ${isOpen ? "rotate-45" : ""}`}>＋</span>
                </button>
                {isOpen && (
                  <div className="p-5 pt-0 text-sm text-neutral-600 border-t border-neutral-50 font-light leading-relaxed animate-fadeIn bg-cazuba-gray/10">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* ─── MODAL DINÂMICO ─── */}
      {selectedCurso && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl border border-neutral-100/80 transform scale-100 animate-fadeIn">
            <div className="bg-cazuba-blue text-white p-6 relative">
              <span className="text-[10px] font-bold uppercase tracking-widest bg-cazuba-gold text-cazuba-blue px-2.5 py-1 rounded-md">Curso Profissional</span>
              <h3 className="text-2xl font-poppins font-bold mt-2 tracking-tight">{selectedCurso.nome}</h3>
              <p className="text-xs text-neutral-300 font-light mt-1">Duração do treinamento: {selectedCurso.duracao}</p>
              <button onClick={() => setSelectedCurso(null)} className="absolute top-6 right-6 text-white/70 hover:text-white text-2xl font-light focus:outline-none">&times;</button>
            </div>
            <div className="p-6 space-y-5">
              <h4 className="font-poppins font-bold text-cazuba-blue text-xs uppercase tracking-wider">Conteúdo Programático Prático:</h4>
              <ul className="space-y-3">
                {selectedCurso.conteudo.map((item: string, i: number) => (
                  <li key={i} className="text-sm flex items-start gap-3 text-neutral-600 font-light leading-relaxed">
                    <span className="text-cazuba-gold text-xs mt-0.5">✔</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="pt-4 border-t border-neutral-100 flex items-center justify-between text-[11px] text-neutral-400 font-medium">
                <span>📜 Certificado com QR Code</span>
                <span>🖥 Aulas Práticas</span>
              </div>
              <a href={`https://wa.me/244938747141?text=Olá! Gostaria de obter mais informações e realizar a minha inscrição no curso de ${encodeURIComponent(selectedCurso.nome)}.`}
                target="_blank" rel="noopener noreferrer"
                className="w-full bg-cazuba-gold text-cazuba-blue font-poppins font-bold py-3.5 rounded-xl text-xs text-center uppercase tracking-wider shadow-md mt-2 block hover:bg-cazuba-blue hover:text-white transition-colors"
              >
                Falar com Consultor na Secretaria
              </a>
            </div>
          </div>
        </div>
      )}

      {/* ─── CONTACTOS & FOOTER ─── */}
      <footer id="contactos" className="bg-neutral-900 text-neutral-400 pt-16 pb-8 border-t border-neutral-800 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-12 pb-12 border-b border-neutral-800">
          <div className="space-y-3">
            <p className="font-poppins font-bold text-white text-lg tracking-wider">CAZUBA CT</p>
            <p className="text-xs text-neutral-500 max-w-xs leading-relaxed font-light">Formação profissional estratégica com foco prático absoluto e alinhada com as principais demandas do mercado de trabalho moderno.</p>
          </div>
          <div className="space-y-3">
            <p className="font-poppins font-bold text-white text-xs uppercase tracking-wider">Navegação do Portal</p>
            <ul className="space-y-2 text-sm font-light">
              {menuItems.map((item) => (
                <li key={item.id}><a href={`#${item.id}`} onClick={(e) => handleMenuClick(e, item.id)} className="hover:text-cazuba-gold transition-colors block">Centro - {item.label}</a></li>
              ))}
            </ul>
          </div>
          <div className="space-y-3">
            <p className="font-poppins font-bold text-white text-xs uppercase tracking-wider">Secretaria e Atendimento</p>
            <ul className="space-y-2 text-xs font-light">
              <li className="flex items-start gap-2">📍 <span>Município do Hoje-ya-Henda, Angola</span></li>
              <li className="flex items-center gap-2">📞 <span>+244 938 747 141 / 927 639 802</span></li>
              <li className="flex items-center gap-2">📧 <span className="text-cazuba-gold hover:underline">contacto@cazubatreinamento.com</span></li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 text-center text-[11px] text-neutral-600 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p>© 2026 CAZUBA Centro de Treinamento. Todos os direitos reservados.</p>
          <p className="font-medium tracking-wide">Desenvolvido via IA + Vibe Coding Ecosystem</p>
        </div>
      </footer>
    </main>
  );
}