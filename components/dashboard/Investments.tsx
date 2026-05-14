'use client';
import { useState } from 'react';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { db } from '../../lib/firebase';

const PLANS = [
    { id: 'basic', name: 'Plano Básico', dailyReturn: '0.5%' },
    { id: 'pro', name: 'Plano Pro', dailyReturn: '1.2%' },
];

export default function Investments({ userId }: { userId: string }) {
    const handleInvest = async (planId: string) => {
        try {
            await addDoc(collection(db, 'investments'), {
                userId,
                planId,
                amount: 100, // Example amount
                startDate: serverTimestamp(),
                status: 'active'
            });
            alert('Investimento realizado!');
        } catch (error) {
            console.error(error);
        }
    };

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {PLANS.map(plan => (
                <div key={plan.id} className="p-6 bg-gray-900 rounded-xl border border-gray-800">
                    <h3 className="text-xl font-bold text-white">{plan.name}</h3>
                    <p className="text-gray-400">Retorno diário: {plan.dailyReturn}</p>
                    <button onClick={() => handleInvest(plan.id)} className="mt-4 w-full p-2 bg-green-600 rounded">Investir</button>
                </div>
            ))}
        </div>
    );
}
