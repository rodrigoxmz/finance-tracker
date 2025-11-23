import React, { useEffect, useState } from 'react';
import { api } from '../services/api';
import Card from '../components/Card';
import { ArrowUpCircle, ArrowDownCircle, Trash2, Filter } from 'lucide-react';

const Transactions = () => {
    const [transactions, setTransactions] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filter, setFilter] = useState('all'); // all, income, expense

    useEffect(() => {
        loadTransactions();
    }, []);

    const loadTransactions = async () => {
        try {
            const data = await api.getTransactions();
            setTransactions(data);
        } catch (error) {
            console.error('Error loading transactions:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('Tem certeza que deseja excluir esta transação?')) {
            try {
                await api.deleteTransaction(id);
                setTransactions(prev => prev.filter(t => t.id !== id));
            } catch (error) {
                console.error('Error deleting transaction:', error);
            }
        }
    };

    const filteredTransactions = transactions
        .filter(t => filter === 'all' || t.type === filter)
        .sort((a, b) => new Date(b.date) - new Date(a.date));

    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <h1 className="text-3xl font-bold text-white">Transações</h1>

                <div className="flex items-center gap-2 bg-slate-800/50 p-1 rounded-lg border border-slate-700">
                    <button
                        onClick={() => setFilter('all')}
                        className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${filter === 'all' ? 'bg-slate-600 text-white shadow-sm' : 'text-slate-400 hover:text-slate-200'
                            }`}
                    >
                        Todas
                    </button>
                    <button
                        onClick={() => setFilter('income')}
                        className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${filter === 'income' ? 'bg-emerald-600 text-white shadow-sm' : 'text-slate-400 hover:text-emerald-400'
                            }`}
                    >
                        Entradas
                    </button>
                    <button
                        onClick={() => setFilter('expense')}
                        className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${filter === 'expense' ? 'bg-rose-600 text-white shadow-sm' : 'text-slate-400 hover:text-rose-400'
                            }`}
                    >
                        Saídas
                    </button>
                </div>
            </div>

            <Card>
                {loading ? (
                    <div className="text-center py-10 text-slate-400">Carregando...</div>
                ) : (
                    <div className="space-y-4">
                        {filteredTransactions.map((t) => (
                            <div key={t.id} className="flex items-center justify-between p-4 rounded-xl bg-slate-800/30 hover:bg-slate-800/50 transition-all border border-transparent hover:border-slate-700 group">
                                <div className="flex items-center gap-4">
                                    <div className={`p-3 rounded-full ${t.type === 'income' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-rose-500/10 text-rose-400'
                                        }`}>
                                        {t.type === 'income' ? <ArrowUpCircle size={24} /> : <ArrowDownCircle size={24} />}
                                    </div>
                                    <div>
                                        <p className="font-semibold text-white text-lg">{t.title}</p>
                                        <p className="text-sm text-slate-400">{t.category} • {new Date(t.date).toLocaleDateString('pt-BR')}</p>
                                    </div>
                                </div>

                                <div className="flex items-center gap-6">
                                    <span className={`text-lg font-bold ${t.type === 'income' ? 'text-emerald-400' : 'text-rose-400'
                                        }`}>
                                        {t.type === 'income' ? '+' : '-'} R$ {Number(t.amount).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                                    </span>
                                    <button
                                        onClick={() => handleDelete(t.id)}
                                        className="p-2 text-slate-500 hover:text-rose-400 hover:bg-rose-500/10 rounded-lg transition-colors opacity-0 group-hover:opacity-100"
                                        title="Excluir"
                                    >
                                        <Trash2 size={18} />
                                    </button>
                                </div>
                            </div>
                        ))}

                        {filteredTransactions.length === 0 && (
                            <div className="text-center py-12">
                                <div className="inline-flex p-4 rounded-full bg-slate-800/50 mb-4">
                                    <Filter size={32} className="text-slate-500" />
                                </div>
                                <p className="text-slate-400 text-lg">Nenhuma transação encontrada</p>
                            </div>
                        )}
                    </div>
                )}
            </Card>
        </div>
    );
};

export default Transactions;
