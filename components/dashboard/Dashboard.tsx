'use client';
import { useEffect, useState } from 'react';
import { doc, getDoc } from 'firebase/firestore';
import { signOut } from 'firebase/auth';
import { auth, db } from '../../lib/firebase';
import Deposit from './Deposit';
import Investments from './Investments';
import History from './History';
import AdminDashboard from '../admin/AdminDashboard';

export default function Dashboard({ user }: { user: any }) {
    const [profile, setProfile] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState<'dashboard' | 'deposit' | 'invest' | 'history' | 'admin'>('dashboard');

    useEffect(() => {
        const fetchProfile = async () => {
            if (user) {
                const docRef = doc(db, 'users', user.uid);
                const docSnap = await getDoc(docRef);
                if (docSnap.exists()) {
                    setProfile(docSnap.data());
                } else {
                    setProfile({ balance: 0, role: 'user' });
                }
                setLoading(false);
            }
        };
        fetchProfile();
    }, [user]);

    if (loading) return <div className="text-white">Loading...</div>;

    const handleSignOut = () => signOut(auth);

    return (
        <div className="p-6 bg-black min-h-screen text-white">
            <div className="flex justify-between items-center mb-6">
              <h1 className="text-2xl font-bold text-green-500">MozaInvest</h1>
              <button onClick={handleSignOut} className="text-sm bg-gray-800 px-3 py-1 rounded">Sign Out</button>
            </div>
            
            <div className="flex gap-4 mb-6 flex-wrap">
                <button onClick={() => setActiveTab('dashboard')} className={`p-2 ${activeTab === 'dashboard' ? 'text-green-500 border-b-2 border-green-500' : 'text-gray-500'}`}>Dashboard</button>
                <button onClick={() => setActiveTab('deposit')} className={`p-2 ${activeTab === 'deposit' ? 'text-green-500 border-b-2 border-green-500' : 'text-gray-500'}`}>Depositar</button>
                <button onClick={() => setActiveTab('invest')} className={`p-2 ${activeTab === 'invest' ? 'text-green-500 border-b-2 border-green-500' : 'text-gray-500'}`}>Investir</button>
                <button onClick={() => setActiveTab('history')} className={`p-2 ${activeTab === 'history' ? 'text-green-500 border-b-2 border-green-500' : 'text-gray-500'}`}>Histórico</button>
                {profile?.role === 'admin' && (
                    <button onClick={() => setActiveTab('admin')} className={`p-2 ${activeTab === 'admin' ? 'text-green-500 border-b-2 border-green-500' : 'text-gray-500'}`}>Admin</button>
                )}
            </div>

            {activeTab === 'dashboard' && (
                <div className="grid grid-cols-1 gap-4">
                    <div className="p-6 bg-gray-900 rounded-xl border border-gray-800">
                        <p className="text-gray-400">Total Balance</p>
                        <h2 className="text-4xl font-bold text-white">${profile?.balance?.toFixed(2) || '0.00'}</h2>
                    </div>
                </div>
            )}

            {activeTab === 'deposit' && <Deposit userId={user.uid} />}
            {activeTab === 'invest' && <Investments userId={user.uid} />}
            {activeTab === 'history' && <History userId={user.uid} />}
            {activeTab === 'admin' && profile?.role === 'admin' && <AdminDashboard />}
        </div>
    );
}
