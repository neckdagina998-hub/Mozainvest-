'use client';
import { useEffect, useState } from 'react';
import { collection, query, where, onSnapshot } from 'firebase/firestore';
import { db } from '../../lib/firebase';

export default function History({ userId }: { userId: string }) {
    const [transactions, setTransactions] = useState<any[]>([]);

    useEffect(() => {
        const q = query(collection(db, 'transactions'), where('userId', '==', userId));
        const unsubscribe = onSnapshot(q, (snapshot) => {
            const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
            setTransactions(data);
        });
        return () => unsubscribe();
    }, [userId]);

    return (
        <div className="bg-gray-900 p-6 rounded-xl border border-gray-800">
            <h2 className="text-xl font-bold mb-4 text-white">Histórico</h2>
            {transactions.map((t: any) => (
                <div key={t.id} className="flex justify-between p-2 border-b border-gray-800">
                    <span className="text-gray-300">{t.type}</span>
                    <span className="text-white">${t.amount} ({t.status})</span>
                </div>
            ))}
        </div>
    );
}
