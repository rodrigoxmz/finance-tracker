import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../services/api';
import Card from '../components/Card';
import { ArrowLeft, Save } from 'lucide-react';

const CATEGORIES = {
    income: ['Salário', 'Freelance', 'Investimentos', 'Outros'],
    expense: ['Moradia', 'Alimentação', 'Transporte', 'Lazer', 'Saúde', 'Educação', 'Outros']
};

const AddTransaction = () => {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        title: '',
        amount: '',
        type: 'expense',
        category: 'Outros',
        date: new Date().toISOString().split('T')[0]
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value,
            // Reset category if type changes to ensure validity
            ...(name === 'type' ? { category: CATEGORIES[value][0] } : {})
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            await api.addTransaction({
                ...formData,
                amount: Number(formData.amount)
            });
            navigate('/');
        } catch (error) {
            console.error('Error adding transaction:', error);
            alert('Erro ao salvar transação');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-2xl mx-auto">
            <div className="flex items-center gap-4 mb-6">
                <button
                    onClick={() => navigate(-1)}
                    className="p-2 hover:bg-white/10 rounded-full transition-colors"
                >
                    <ArrowLeft className="text-slate-400" />
                </button>
                <h1 className="text-2xl font-bold text-white">Nova Transação</h1>
            </div>

            <Card>
                <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Type Selection */}
                    <div className="grid grid-cols-2 gap-4">
                        <button
                            type="button"
                            onClick={() => handleChange({ target: { name: 'type', value: 'income' } })}
                            className={`p-4 rounded-xl border-2 transition-all font-semibold ${formData.type === 'income'
                                    ? 'border-emerald-500 bg-emerald-500/20 text-emerald-400'
                                    : 'border-slate-700 hover:border-slate-600 text-slate-400'
                                }`}
                        >
                            Entrada
                        </button>
                        <button
                            type="button"
                            onClick={() => handleChange({ target: { name: 'type', value: 'expense' } })}
                            className={`p-4 rounded-xl border-2 transition-all font-semibold ${formData.type === 'expense'
                                    ? 'border-rose-500 bg-rose-500/20 text-rose-400'
                                    : 'border-slate-700 hover:border-slate-600 text-slate-400'
                                }`}
                        >
                            Saída
                        </button>
                    </div>

                    {/* Amount */}
                    <div>
                        <label className="block text-sm font-medium text-slate-400 mb-2">Valor</label>
                        <div className="relative">
                            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">R$</span>
                            <input
                                type="number"
                                name="amount"
                                required
                                step="0.01"
                                min="0.01"
                                value={formData.amount}
                                onChange={handleChange}
                                className="pl-10 text-xl font-semibold"
                                placeholder="0,00"
                            />
                        </div>
                    </div>

                    {/* Title */}
                    <div>
                        <label className="block text-sm font-medium text-slate-400 mb-2">Descrição</label>
                        <input
                            type="text"
                            name="title"
                            required
                            value={formData.title}
                            onChange={handleChange}
                            placeholder="Ex: Compras do mês"
                        />
                    </div>

                    {/* Category */}
                    <div>
                        <label className="block text-sm font-medium text-slate-400 mb-2">Categoria</label>
                        <select
                            name="category"
                            value={formData.category}
                            onChange={handleChange}
                        >
                            {CATEGORIES[formData.type].map(cat => (
                                <option key={cat} value={cat}>{cat}</option>
                            ))}
                        </select>
                    </div>

                    {/* Date */}
                    <div>
                        <label className="block text-sm font-medium text-slate-400 mb-2">Data</label>
                        <input
                            type="date"
                            name="date"
                            required
                            value={formData.date}
                            onChange={handleChange}
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full btn-primary flex items-center justify-center gap-2 mt-8"
                    >
                        {loading ? 'Salvando...' : (
                            <>
                                <Save size={20} />
                                Salvar Transação
                            </>
                        )}
                    </button>
                </form>
            </Card>
        </div>
    );
};

export default AddTransaction;
