import { useState, useMemo } from 'react';
import { Search, Plus, MoreVertical, UserCheck, UserX } from 'lucide-react';
import { mockUsers } from '../data/mockData';

export default function Users() {
  const [searchTerm, setSearchTerm] = useState('');

  // Filtra os usuários com base no termo de busca
  const filteredUsers = useMemo(() => {
    return mockUsers.filter(user =>
      user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [searchTerm]);

  const handleEdit = (userId) => {
    alert(`Editar usuário com ID: ${userId}`);
  };

  const handleDelete = (userId) => {
    alert(`Excluir usuário com ID: ${userId}`);
  };

  return (
    <div>
      {/* Cabeçalho da Página */}
      <div className="mb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Usuários</h1>
          <p className="mt-1 text-sm text-gray-500">Gerencie todos os usuários do sistema.</p>
        </div>
        <button className="mt-4 sm:mt-0 inline-flex items-center px-4 py-2 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500">
          <Plus className="w-4 h-4 mr-2" />
          Adicionar Usuário
        </button>
      </div>

      {/* Barra de Busca */}
      <div className="mb-6">
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search className="h-5 w-5 text-gray-400" />
          </div>
          <input
            type="text"
            placeholder="Buscar por nome ou e-mail..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg leading-5 bg-white placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-1 focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
          />
        </div>
      </div>

      {/* Tabela de Usuários */}
      <div className="bg-white shadow overflow-hidden sm:rounded-md">
        <ul className="divide-y divide-gray-200">
          {/*
            A MÁGICA ACONTECE AQUI!
            Usamos chaves {} para executar JavaScript dentro do JSX.
            Fazemos um map no array filteredUsers.
            Para cada 'user', RETORNAMOS um elemento <li> com o conteúdo formatado.
          */}
          {filteredUsers.length > 0 ? (
            filteredUsers.map((user) => (
              <li key={user.id}>
                <div className="px-6 py-4 flex items-center justify-between hover:bg-gray-50 transition-colors">
                  <div className="flex items-center">
                    <img className="h-10 w-10 rounded-full" src={user.avatar} alt={user.name} />
                    <div className="ml-4">
                      <p className="text-sm font-medium text-gray-900">{user.name}</p>
                      <p className="text-sm text-gray-500">{user.email}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      user.status === 'Ativo' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                    }`}>
                      {user.status === 'Ativo' ? <UserCheck className="w-3 h-3 mr-1" /> : <UserX className="w-3 h-3 mr-1" />}
                      {user.status}
                    </span>
                    <span className="text-sm text-gray-500">{user.role}</span>
                     <div className="flex space-x-2">
                        <button onClick={() => handleEdit(user.id)} className="text-blue-600 hover:text-blue-900 text-sm font-medium">Editar</button>
                        <button onClick={() => handleDelete(user.id)} className="text-red-600 hover:text-red-900 text-sm font-medium">Excluir</button>
                    </div>
                  </div>
                </div>
              </li>
            ))
          ) : (
            <li className="px-6 py-8 text-center">
              <p className="text-gray-500">Nenhum usuário encontrado.</p>
            </li>
          )}
        </ul>
      </div>
    </div>
  );
}
