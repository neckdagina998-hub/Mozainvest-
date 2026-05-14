'use client';
import { useState } from 'react';
import { doc, updateDoc, collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '../../lib/firebase';

export default function Deposit({ userId }: { userId: string }) {
    const [amount, setAmount] = useState('');
    const [method, setMethod] = useState<'e-Mola' | 'M-Pesa'>('e-Mola');
    const [status, setStatus] = useState<'idle' | 'submitting' | 'success'>('idle');

    const handleDeposit = async (e: React.FormEvent) => {
        e.preventDefault();
        setStatus('submitting');
        
        try {
            await addDoc(collection(db, 'transactions'), {
                userId,
                amount: parseFloat(amount),
                type: 'deposit',
                method,
                status: 'pending',
                createdAt: serverTimestamp()
            });
            setStatus('success');
            setAmount('');
        } catch (error) {
            console.error(error);
            setStatus('idle');
            alert('Failed to submit deposit.');
        }
    };

    return (
        <div className="p-6 bg-gray-900 rounded-xl border border-gray-800">
            <h2 className="text-xl font-bold mb-4 text-white">Novo Depósito</h2>
            <form onSubmit={handleDeposit} className="flex flex-col gap-4">
                <select 
                    value={method} 
                    onChange={(e) => setMethod(e.target.value as any)}
                    className="p-3 bg-black border border-gray-700 rounded text-white"
                >
                    <option value="e-Mola">e-Mola</option>
                    <option value="M-Pesa">M-Pesa</option>
                </select>
                <input 
                    type="number" 
                    placeholder="Valor" 
                    value={amount} 
                    onChange={e => setAmount(e.target.value)} 
                    className="p-3 bg-black border border-gray-700 rounded text-white"
                    required
                />
                
                <div className="p-4 bg-black rounded border border-green-900">
                    <p className="text-sm text-gray-400">Pague para:</p>
                    <p className="text-lg font-bold text-green-500">+258 84 000 0000</p>
                    <button type="button" className="text-xs text-gray-500 underline mt-1">Copiar número</button>
                </div>

                <button 
                  type="submit" 
                  disabled={status === 'submitting'}
                  className="p-3 bg-green-600 rounded font-bold text-white disabled:opacity-50"
                >
                    {status === 'submitting' ? 'A processar...' : 'Confirmar Pgto'}
                </button>
            </form>
            {status === 'success' && <p className="text-green-500 mt-4 text-center">Depósito pendente de aprovação.</p>}
        </div>
    );
}
