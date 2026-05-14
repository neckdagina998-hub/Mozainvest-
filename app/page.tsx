'use client';
import { useState, useEffect } from 'react';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from '../lib/firebase';
import Login from '../components/auth/Login';
import Dashboard from '../components/dashboard/Dashboard';

export default function Page() {
    const [user, setUser] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (user) => {
            setUser(user);
            setLoading(false);
        });
        return () => unsubscribe();
    }, []);

    if (loading) return (
        <div className="flex h-screen items-center justify-center bg-black text-white">
            Loading...
        </div>
    );

    return (
        <main className="min-h-screen bg-gray-50 dark:bg-black">
            {user ? <Dashboard user={user} /> : <Login />}
        </main>
    );
}
