import { useEffect, useState } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';
import { CheckCircle, AlertTriangle, RefreshCw } from 'lucide-react';
import ApiKeyManager from '../components/ApiKeyManager';

const Dashboard = () => {
    const [health, setHealth] = useState(null);
    const [limit, setLimit] = useState(null);
    const [loading, setLoading] = useState(true);

    const checkHealth = async () => {
        setLoading(true);
        try {
            const token = localStorage.getItem('token');
            const res = await axios.get('/api/health', {
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });
            setHealth(res.data);
            setLimit(res.headers['x-rate-limit-remaining']);
        } catch (err) {
            console.error(err);
            setHealth('Error: ' + (err.response?.status || err.message));
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        checkHealth();
    }, []);

    return (
        <div className="min-h-screen pt-24 px-4 w-full flex flex-col items-center pb-20">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="w-full max-w-2xl bg-slate-800 rounded-2xl border border-slate-700 overflow-hidden"
            >
                <div className="p-6 border-b border-slate-700">
                    <h2 className="text-2xl font-bold flex items-center gap-2">
                        <CheckCircle className="text-green-400" />
                        System Status
                    </h2>
                </div>

                <div className="p-8 space-y-8">
                    <div className="flex items-center justify-between p-4 bg-slate-900 rounded-xl border border-slate-700">
                        <div>
                            <p className="text-slate-400 text-sm mb-1">Backend Connectivity</p>
                            <p className="text-lg font-mono text-green-400 font-bold">{loading ? 'Checking...' : health}</p>
                        </div>
                        <div className={`w-3 h-3 rounded-full ${health ? 'bg-green-500 shadow-[0_0_10px_rgba(34,197,94,0.5)]' : 'bg-red-500'}`} />
                    </div>

                    <div className="flex items-center justify-between p-4 bg-slate-900 rounded-xl border border-slate-700">
                        <div>
                            <p className="text-slate-400 text-sm mb-1">Rate Limit Tokens</p>
                            <p className="text-3xl font-bold text-white">{limit !== null ? limit : '--'}</p>
                            <p className="text-xs text-slate-500">Remaining requests/min</p>
                        </div>
                        <AlertTriangle className="text-yellow-500 opacity-50" />
                    </div>

                    <motion.button
                        whileTap={{ scale: 0.95 }}
                        onClick={checkHealth}
                        className="w-full py-3 bg-violet-600/10 text-violet-400 border border-violet-600/20 rounded-xl font-bold hover:bg-violet-600/20 transition-all flex items-center justify-center gap-2"
                    >
                        <RefreshCw size={18} className={loading ? "animate-spin" : ""} />
                        Refresh Status
                    </motion.button>
                </div>
            </motion.div>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="w-full max-w-2xl mt-8"
            >
                <ApiKeyManager />
            </motion.div>
        </div>
    );
};

export default Dashboard;
