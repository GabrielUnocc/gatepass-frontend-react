// Dados mockados para a lista de usuários
export const mockUsers = [
  {
    id: 1,
    name: 'Ana Silva',
    email: 'ana.silva@example.com',
    role: 'Admin',
    status: 'Ativo',
    avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=32&h=32&fit=crop&crop=face',
    createdAt: '2023-10-25',
  },
  {
    id: 2,
    name: 'Carlos Oliveira',
    email: 'carlos.oliveira@example.com',
    role: 'Operador',
    status: 'Ativo',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=32&h=32&fit=crop&crop=face',
    createdAt: '2023-11-10',
  },
  {
    id: 3,
    name: 'Mariana Costa',
    email: 'mariana.costa@example.com',
    role: 'Operador',
    status: 'Inativo',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=32&h=32&fit=crop&crop=face',
    createdAt: '2024-01-15',
  },
  {
    id: 4,
    name: 'Roberto Mendes',
    email: 'roberto.m@example.com',
    role: 'Admin',
    status: 'Ativo',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=32&h=32&fit=crop&crop=face',
    createdAt: '2024-02-01',
  },
  {
    id: 5,
    name: 'Fernanda Lima',
    email: 'fernanda.lima@example.com',
    role: 'Visitante',
    status: 'Ativo',
    avatar: 'https://images.unsplash.com/photo-1489424731084-a5d8b219a5bb?w=32&h=32&fit=crop&crop=face',
    createdAt: '2024-02-20',
  },
];

// Dados mockados para o registro de acessos
export const mockAccessLog = [
    { id: 101, personName: 'Carlos Oliveira', type: 'Entrada', timestamp: '2024-05-21T08:15:00Z', gate: 'Portão Principal' },
    { id: 102, personName: 'Ana Silva', type: 'Saída', timestamp: '2024-05-21T12:30:00Z', gate: 'Portão dos Fundos' },
    { id: 103, personName: 'Mariana Costa', type: 'Entrada', timestamp: '2024-05-21T14:05:00Z', gate: 'Portão Principal' },
    { id: 104, personName: 'Roberto Mendes', type: 'Entrada', timestamp: '2024-05-21T14:10:00Z', gate: 'Portão Principal' },
    { id: 105, personName: 'Fernanda Lima', type: 'Saída', timestamp: '2024-05-21T16:45:00Z', gate: 'Portão dos Fundos' },
];
