import { useMemo } from 'react';
import { Users, UserCheck, TrendingUp, Clock, Activity } from 'lucide-react';
import { mockUsers, mockAccessLog } from '../data/mockData';

export default function Dashboard() {
  // --- Cálculo das Métricas (usando useMemo para performance) ---
  const metrics = useMemo(() => {
    const activeUsers = mockUsers.filter(u => u.status === 'Ativo').length;
    const today = new Date().toISOString().split('T')[0];
    const todayAccess = mockAccessLog.filter(log => log.timestamp.startsWith(today)).length;
    
    // Dados para o gráfico da semana (simplificado)
    const weeklyData = [
      { day: 'Seg', accesses: 12 },
      { day: 'Ter', accesses: 19 },
      { day: 'Qua', accesses: 15 },
      { day: 'Qui', accesses: 25 },
      { day: 'Sex', accesses: 22 },
      { day: 'Sáb', accesses: 8 },
      { day: 'Dom', accesses: 5 },
    ];
    const maxAccess = Math.max(...weeklyData.map(d => d.accesses));

    return {
      totalUsers: mockUsers.length,
      activeUsers,
      todayAccess,
      // Simulando visitantes no momento
      currentVisitors: Math.floor(Math.random() * 10) + 1, 
      weeklyData,
      maxAccess,
    };
  }, []);

  // --- Componentes Reutilizáveis para os Cards ---
  const MetricCard = ({ title, value, icon: Icon, gradient, trend }) => (
    <div className={`${gradient} rounded-xl shadow-lg p-6 text-white`}>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-blue-100 text-sm font-medium">{title}</p>
          <p className="text-3xl font-bold mt-2">{value}</p>
          {trend && <p className="text-sm text-blue-100 mt-1">{trend}</p>}
        </div>
        <Icon className="h-10 w-10 text-blue-200" />
      </div>
    </div>
  );

  return (
    <div>
      {/* Cabeçalho do Dashboard */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="mt-2 text-gray-600">Bem-vindo ao painel principal do GatePass! Aqui está um resumo da atividade.</p>
      </div>

      {/* Grid de Cards de Métricas */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <MetricCard
          title="Total de Usuários"
          value={metrics.totalUsers}
          icon={Users}
          gradient="bg-gradient-to-r from-blue-500 to-blue-600"
        />
        <MetricCard
          title="Usuários Ativos"
          value={metrics.activeUsers}
          icon={UserCheck}
          gradient="bg-gradient-to-r from-green-500 to-green-600"
        />
        <MetricCard
          title="Acessos Hoje"
          value={metrics.todayAccess}
          icon={Activity}
          gradient="bg-gradient-to-r from-purple-500 to-purple-600"
        />
        <MetricCard
          title="Visitantes no Momento"
          value={metrics.currentVisitors}
          icon={Clock}
          gradient="bg-gradient-to-r from-orange-500 to-orange-600"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Gráfico de Atividade Semanal */}
        <div className="bg-white p-6 rounded-xl shadow-lg">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Atividade dos Últimos 7 Dias</h2>
          <div className="flex items-end justify-between h-40 px-2" aria-label="Gráfico de acessos semanais">
            {metrics.weeklyData.map((data) => (
              <div key={data.day} className="flex flex-col items-center flex-1">
                <div className="w-full flex flex-col items-center">
                  <span className="text-xs text-gray-500 mb-1">{data.accesses}</span>
                  <div
                    className="w-full bg-blue-500 rounded-t-md transition-all duration-500 hover:bg-blue-600"
                    style={{ height: `${(data.accesses / metrics.maxAccess) * 100}%` }}
                  ></div>
                </div>
                <span className="text-xs text-gray-600 mt-2">{data.day}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Tabela de Últimas Atividades */}
        <div className="bg-white p-6 rounded-xl shadow-lg">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Últimas Atividades</h2>
          <div className="space-y-3">
            {mockAccessLog.slice(0, 5).map((log) => (
              <div key={log.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                <div className="flex items-center space-x-3">
                  <div className={`p-2 rounded-full ${log.type === 'Entrada' ? 'bg-green-100' : 'bg-red-100'}`}>
                    <Activity className={`h-4 w-4 ${log.type === 'Entrada' ? 'text-green-600' : 'text-red-600'}`} />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-900">{log.personName}</p>
                    <p className="text-xs text-gray-500">{log.gate}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className={`text-xs font-semibold ${log.type === 'Entrada' ? 'text-green-600' : 'text-red-600'}`}>
                    {log.type}
                  </p>
                  <p className="text-xs text-gray-500">
                    {new Date(log.timestamp).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
