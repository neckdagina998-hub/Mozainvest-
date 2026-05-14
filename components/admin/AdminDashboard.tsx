'use client';
import { useState, useEffect } from 'react';
import { collection, getDocs, updateDoc, doc } from 'firebase/firestore';
import { db } from '../../lib/firebase';

export default function AdminDashboard() {
    const [users, setUsers] = useState<any[]>([]);

    useEffect(() => {
        const fetchUsers = async () => {
            const querySnapshot = await getDocs(collection(db, 'users'));
            setUsers(querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
        };
        fetchUsers();
    }, []);

    const blockUser = async (uid: string, blocked: boolean) => {
        await updateDoc(doc(db, 'users', uid), { blocked });
        alert('Usuário atualizado');
    };

    return (
        <div className="p-6 bg-gray-900 rounded-xl border border-gray-800 text-white">
            <h2 className="text-xl font-bold mb-4">Painel de Administração</h2>
            {users.map(user => (
                <div key={user.id} className="flex justify-between p-2 border-b border-gray-800">
                    <span>{user.email}</span>
                    <button onClick={() => blockUser(user.id, !user.blocked)} className="text-red-500">
                        {user.blocked ? 'Desbloquear' : 'Bloquear'}
                    </button>
                </div>
            ))}
        </div>
    );
}
