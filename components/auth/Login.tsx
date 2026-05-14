'use client';
import { useState } from 'react';
import { signInWithEmailAndPassword, createUserWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../../lib/firebase';

export default function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [isLogin, setIsLogin] = useState(true);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            if (isLogin) {
                await signInWithEmailAndPassword(auth, email, password);
            } else {
                await createUserWithEmailAndPassword(auth, email, password);
            }
        } catch (error) {
            console.error('Auth error:', error);
            alert('Authentication failed.');
        }
    };

    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-black text-white p-6">
            <h1 className="text-4xl font-bold text-green-500 mb-8">MozaInvest</h1>
            <form onSubmit={handleSubmit} className="w-full max-w-sm flex flex-col gap-4">
                <input type="email" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} className="p-3 bg-gray-900 border border-gray-700 rounded" />
                <input type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} className="p-3 bg-gray-900 border border-gray-700 rounded" />
                <button type="submit" className="p-3 bg-green-600 rounded font-bold">{isLogin ? 'Login' : 'Signup'}</button>
                <button type="button" onClick={() => setIsLogin(!isLogin)} className="text-sm text-gray-400">
                    {isLogin ? 'Need an account? Signup' : 'Have an account? Login'}
                </button>
            </form>
        </div>
    );
}
