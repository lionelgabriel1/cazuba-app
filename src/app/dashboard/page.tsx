// src/app/dashboard/page.tsx
import Dashboard from "../../components/Dashboard";

export default function DashboardPage() {
  return (
    <main className="min-h-screen bg-neutral-50">
      {/* Aqui podes adicionar componentes comuns a todas as páginas do dashboard,
        como uma Navbar de autenticação ou um Sidebar de navegação global.
        Por agora, vamos carregar diretamente o teu Dashboard.
      */}
      <Dashboard />
    </main>
  );
}