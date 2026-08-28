// src/admin/adminComponents/Dashboard.jsx
import React, { useState, useEffect } from 'react';
import { 
  Users, Clock, CheckCircle, Package,
  Eye, Search, ChevronLeft, ChevronRight, X,
} from 'lucide-react';
import { getCommandes, updateStatutCommande, logout } from '../../services/api';
import { useNavigate } from 'react-router-dom';
import GestionServices from './GestionServices';

// ─── Modal détails commande ──────────────────────────────────────────────────
function CommandeModal({ commande, onClose }) {
  if (!commande) return null;

  const statusColors = {
    en_attente: 'bg-yellow-100 text-yellow-800',
    vue:        'bg-blue-100 text-blue-800',
    confirmee:  'bg-green-100 text-green-800',
    terminee:   'bg-purple-100 text-purple-800',
  };

  const statusLabels = {
    en_attente: '🟡 En attente',
    vue:        '🔵 Vue',
    confirmee:  '🟢 Confirmée',
    terminee:   '🟣 Terminée',
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4"
      onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden">

        {/* Header */}
        <div className="bg-gradient-to-r from-gray-900 to-gray-800 px-6 py-4 flex items-center justify-between">
          <div>
            <h3 className="text-white font-black text-lg">Commande #{commande.id}</h3>
            <p className="text-gray-400 text-xs">
              {new Date(commande.created_at).toLocaleDateString('fr-FR', {
                day: 'numeric', month: 'long', year: 'numeric',
                hour: '2-digit', minute: '2-digit'
              })}
            </p>
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-white transition-colors">
            <X size={20} />
          </button>
        </div>

        <div className="p-6 space-y-4">

          {/* Statut */}
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-500">Statut</span>
            <span className={`px-3 py-1 rounded-full text-xs font-bold ${statusColors[commande.statut]}`}>
              {statusLabels[commande.statut]}
            </span>
          </div>

          <hr className="border-gray-100" />

          {/* Infos client */}
          <div>
            <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">
              Informations client
            </p>
            <div className="space-y-2">
              <div className="flex items-center justify-between bg-gray-50 rounded-xl px-4 py-3">
                <span className="text-sm text-gray-500">Nom</span>
                <span className="text-sm font-bold text-gray-900">{commande.client_nom}</span>
              </div>
              <div className="flex items-center justify-between bg-gray-50 rounded-xl px-4 py-3">
                <span className="text-sm text-gray-500">Téléphone</span>
                <a href={`tel:${commande.client_telephone}`}
                  className="text-sm font-bold text-red-600 hover:text-red-700">
                  {commande.client_telephone || '—'}
                </a>
              </div>
              {commande.client_email && (
                <div className="flex items-center justify-between bg-gray-50 rounded-xl px-4 py-3">
                  <span className="text-sm text-gray-500">Email</span>
                  <a href={`mailto:${commande.client_email}`}
                    className="text-sm font-bold text-red-600 hover:text-red-700">
                    {commande.client_email}
                  </a>
                </div>
              )}
            </div>
          </div>

          <hr className="border-gray-100" />

          {/* Commande */}
          <div>
            <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">
              Détails de la commande
            </p>
            <div className="space-y-2">
              <div className="flex items-center justify-between bg-gray-50 rounded-xl px-4 py-3">
                <span className="text-sm text-gray-500">Service</span>
                <span className="text-sm font-bold text-gray-900">{commande.service_demande}</span>
              </div>
              {commande.description && (
                <div className="bg-gray-50 rounded-xl px-4 py-3">
                  <p className="text-sm text-gray-500 mb-1">Description</p>
                  <p className="text-sm text-gray-900">{commande.description}</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 pb-6 flex gap-3">
          <a href={`tel:${commande.client_telephone}`}
            className="flex-1 bg-red-600 hover:bg-red-700 text-white font-bold py-3 rounded-xl transition text-center text-sm">
            📞 Appeler
          </a>
          {commande.client_email && (
            <a href={`mailto:${commande.client_email}`}
              className="flex-1 border border-gray-200 hover:border-gray-300 text-gray-700 font-bold py-3 rounded-xl transition text-center text-sm">
              ✉️ Email
            </a>
          )}
          <button onClick={onClose}
            className="px-4 border border-gray-200 hover:bg-gray-50 text-gray-500 rounded-xl transition text-sm">
            Fermer
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── Dashboard principal ─────────────────────────────────────────────────────
export default function Dashboard({ user, onLogout }) {
  const [activeTab, setActiveTab]     = useState('commandes');
  const [loading, setLoading]         = useState(true);
  const [commandes, setCommandes]     = useState([]);
  const [selectedCommande, setSelectedCommande] = useState(null); // ← modal
  const [stats, setStats] = useState({
    total: 0, en_attente: 0, confirmee: 0, terminee: 0,
  });
  const [search, setSearch]           = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;
  const navigate = useNavigate();

  const loadCommandes = async () => {
    setLoading(true);
    try {
      const data = await getCommandes(statusFilter === 'all' ? '' : statusFilter);
      setCommandes(data);
      setStats({
        total:      data.length,
        en_attente: data.filter(c => c.statut === 'en_attente').length,
        confirmee:  data.filter(c => c.statut === 'confirmee').length,
        terminee:   data.filter(c => c.statut === 'terminee').length,
      });
    } catch (error) {
      console.error('Erreur de chargement:', error);
      if (error.response?.status === 401) handleLogout();
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadCommandes(); }, [statusFilter]);

  const handleLogout = async () => {
    try { await logout(); } catch (e) { console.error(e); }
    onLogout();
    navigate('/admin');
  };

  const handleStatusChange = async (id, newStatut) => {
    try {
      await updateStatutCommande(id, newStatut);
      loadCommandes();
    } catch (error) {
      console.error('Erreur mise à jour statut:', error);
    }
  };

  const getStatusColor = (statut) => {
    const colors = {
      en_attente: 'bg-yellow-100 text-yellow-800',
      vue:        'bg-blue-100 text-blue-800',
      confirmee:  'bg-green-100 text-green-800',
      terminee:   'bg-purple-100 text-purple-800',
    };
    return colors[statut] || 'bg-gray-100 text-gray-800';
  };

  const filteredCommandes = commandes.filter(c => {
    const s = search.toLowerCase();
    return (
      c.client_nom.toLowerCase().includes(s) ||
      c.client_email?.toLowerCase().includes(s) ||
      c.client_telephone?.includes(search)
    );
  });

  const totalPages      = Math.ceil(filteredCommandes.length / itemsPerPage);
  const startIndex      = (currentPage - 1) * itemsPerPage;
  const paginatedCommandes = filteredCommandes.slice(startIndex, startIndex + itemsPerPage);

  const statCards = [
    { label: 'Total commandes', value: stats.total,      icon: Users,       color: 'text-blue-600 bg-blue-50'    },
    { label: 'En attente',      value: stats.en_attente, icon: Clock,       color: 'text-yellow-600 bg-yellow-50' },
    { label: 'Confirmées',      value: stats.confirmee,  icon: CheckCircle, color: 'text-green-600 bg-green-50'  },
    { label: 'Terminées',       value: stats.terminee,   icon: Package,     color: 'text-purple-600 bg-purple-50' },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-8">

        {/* ── Header ─────────────────────────────── */}
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">👋 Bonjour, {user?.name}</h1>
            <p className="text-gray-400 text-sm mt-0.5">Tableau de bord administrateur</p>
          </div>
          <button onClick={handleLogout}
            className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-xl transition-colors text-sm font-bold">
            Déconnexion
          </button>
        </div>

        {/* ── Onglets ────────────────────────────── */}
        <div className="flex gap-1 mb-8 border-b border-gray-200">
          <button
            onClick={() => setActiveTab('commandes')}
            className={`px-6 py-3 font-bold text-sm transition-all border-b-2 -mb-px ${
              activeTab === 'commandes'
                ? 'border-red-600 text-red-600'
                : 'border-transparent text-gray-500 hover:text-gray-700'
            }`}
          >
            📋 Commandes
            {stats.en_attente > 0 && (
              <span className="ml-2 bg-red-600 text-white text-xs px-2 py-0.5 rounded-full">
                {stats.en_attente}
              </span>
            )}
          </button>
          <button
            onClick={() => setActiveTab('services')}
            className={`px-6 py-3 font-bold text-sm transition-all border-b-2 -mb-px ${
              activeTab === 'services'
                ? 'border-red-600 text-red-600'
                : 'border-transparent text-gray-500 hover:text-gray-700'
            }`}
          >
            🛠 Services
          </button>
        </div>

        {/* ── Contenu Commandes ───────────────────── */}
        {activeTab === 'commandes' && (
          <div>
            {/* Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              {statCards.map((stat, i) => {
                const Icon = stat.icon;
                return (
                  <div key={i} className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-gray-500">{stat.label}</p>
                        <p className="text-3xl font-black text-gray-900 mt-1">{stat.value}</p>
                      </div>
                      <div className={`p-3 rounded-xl ${stat.color}`}>
                        <Icon size={24} />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Filtres */}
            <div className="flex flex-col sm:flex-row gap-4 mb-6">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                <input type="text"
                  placeholder="Rechercher par nom, email, téléphone..."
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:border-red-400 focus:ring-2 focus:ring-red-100"
                />
              </div>
              <select value={statusFilter}
                onChange={e => setStatusFilter(e.target.value)}
                className="px-4 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:border-red-400">
                <option value="all">Tous les statuts</option>
                <option value="en_attente">🟡 En attente</option>
                <option value="vue">🔵 Vue</option>
                <option value="confirmee">🟢 Confirmée</option>
                <option value="terminee">🟣 Terminée</option>
              </select>
              <button onClick={loadCommandes}
                className="px-4 py-2.5 bg-gray-600 hover:bg-gray-700 text-white rounded-xl transition-colors text-sm font-bold">
                🔄 Rafraîchir
              </button>
            </div>

            {/* Tableau */}
            {loading ? (
              <div className="flex items-center justify-center h-64 text-gray-400">Chargement...</div>
            ) : (
              <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-gray-50">
                      <tr>
                        {['#', 'Client', 'Contact', 'Service', 'Statut', 'Date', 'Actions'].map(h => (
                          <th key={h} className="px-6 py-3 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                      {paginatedCommandes.length === 0 ? (
                        <tr>
                          <td colSpan="7" className="px-6 py-12 text-center text-gray-400">
                            Aucune commande trouvée
                          </td>
                        </tr>
                      ) : (
                        paginatedCommandes.map(commande => (
                          <tr key={commande.id} className="hover:bg-gray-50 transition-colors">
                            <td className="px-6 py-4 text-sm font-medium text-gray-900">
                              #{commande.id}
                            </td>
                            <td className="px-6 py-4 font-medium text-gray-900">
                              {commande.client_nom}
                            </td>
                            <td className="px-6 py-4 text-sm text-gray-600">
                              <div>{commande.client_telephone || '—'}</div>
                              <div className="text-xs text-gray-400">{commande.client_email || '—'}</div>
                            </td>
                            <td className="px-6 py-4 text-sm text-gray-600">
                              {commande.service_demande}
                            </td>
                            <td className="px-6 py-4">
                              <select
                                value={commande.statut}
                                onChange={e => handleStatusChange(commande.id, e.target.value)}
                                className={`px-3 py-1 rounded-full text-xs font-bold border-0 cursor-pointer ${getStatusColor(commande.statut)}`}
                              >
                                <option value="en_attente">🟡 En attente</option>
                                <option value="vue">🔵 Vue</option>
                                <option value="confirmee">🟢 Confirmée</option>
                                <option value="terminee">🟣 Terminée</option>
                              </select>
                            </td>
                            <td className="px-6 py-4 text-sm text-gray-500">
                              {new Date(commande.created_at).toLocaleDateString('fr-FR')}
                            </td>
                            <td className="px-6 py-4">
                              <button
                                onClick={() => setSelectedCommande(commande)}
                                className="p-1.5 hover:bg-red-50 hover:text-red-600 rounded-lg transition-colors"
                              >
                                <Eye size={18} className="text-gray-400" />
                              </button>
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>

                {totalPages > 1 && (
                  <div className="px-6 py-4 border-t border-gray-100 flex items-center justify-between">
                    <p className="text-sm text-gray-500">{filteredCommandes.length} commande(s)</p>
                    <div className="flex gap-2">
                      <button onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                        disabled={currentPage === 1}
                        className="p-2 border border-gray-200 rounded-lg hover:bg-gray-50 disabled:opacity-50">
                        <ChevronLeft size={16} />
                      </button>
                      <span className="px-4 py-2 text-sm font-medium">{currentPage} / {totalPages}</span>
                      <button onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                        disabled={currentPage === totalPages}
                        className="p-2 border border-gray-200 rounded-lg hover:bg-gray-50 disabled:opacity-50">
                        <ChevronRight size={16} />
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {/* ── Contenu Services ────────────────────── */}
        {activeTab === 'services' && <GestionServices />}

      </div>

      {/* ── Modal détails commande ───────────────── */}
      <CommandeModal
        commande={selectedCommande}
        onClose={() => setSelectedCommande(null)}
      />
    </div>
  );
}