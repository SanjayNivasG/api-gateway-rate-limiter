import { useState, useEffect } from 'react';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';
import { Key, Plus, Trash2, Copy, Check, ShieldAlert } from 'lucide-react';

const ApiKeyManager = () => {
    const [keys, setKeys] = useState([]);
    const [loading, setLoading] = useState(false);
    const [generating, setGenerating] = useState(false);
    const [copiedKey, setCopiedKey] = useState(null);

    useEffect(() => {
        fetchKeys();
    }, []);

    const fetchKeys = async () => {
        try {
            setLoading(true);
            const token = localStorage.getItem('token');
            const res = await axios.get('/api/keys', {
                headers: { Authorization: `Bearer ${token}` }
            });
            setKeys(res.data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const generateKey = async () => {
        try {
            setGenerating(true);
            const token = localStorage.getItem('token');
            const res = await axios.post('/api/keys/generate', {}, {
                headers: { Authorization: `Bearer ${token}` }
            });
            setKeys([...keys, res.data]);
        } catch (err) {
            console.error(err);
        } finally {
            setGenerating(false);
        }
    };

    const revokeKey = async (key) => {
        if (!confirm('Are you sure you want to revoke this API key? This action cannot be undone.')) return;

        try {
            const token = localStorage.getItem('token');
            await axios.delete(`/api/keys/${key}`, {
                headers: { Authorization: `Bearer ${token}` }
            });

            // update local state
            setKeys(keys.map(k => k.key === key ? { ...k, active: false } : k));
        } catch (err) {
            console.error(err);
        }
    };

    const copyToClipboard = (key) => {
        navigator.clipboard.writeText(key);
        setCopiedKey(key);
        setTimeout(() => setCopiedKey(null), 2000);
    };

    return (
        <div className="bg-slate-800 rounded-2xl p-6 border border-slate-700 shadow-xl">
            <div className="flex items-center justify-between mb-6">
                <div>
                    <h3 className="text-xl font-bold text-white flex items-center gap-2">
                        <Key className="text-violet-500" /> API Keys
                    </h3>
                    <p className="text-slate-400 text-sm mt-1">Manage api keys to access the platform programmatically.</p>
                </div>
                <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={generateKey}
                    disabled={generating}
                    className="flex items-center gap-2 bg-violet-600 hover:bg-violet-700 text-white px-4 py-2 rounded-lg font-medium text-sm transition-colors"
                >
                    <Plus size={16} /> {generating ? 'Generating...' : 'Generate New Key'}
                </motion.button>
            </div>

            <div className="space-y-4">
                <AnimatePresence>
                    {keys.length === 0 && !loading && (
                        <p className="text-slate-500 text-center py-4">No API keys found. Generate one to get started.</p>
                    )}
                    {keys.map((apiKey) => (
                        <motion.div
                            key={apiKey.id}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, height: 0 }}
                            className={`p-4 rounded-xl border ${apiKey.active ? 'bg-slate-900/50 border-slate-700' : 'bg-red-900/10 border-red-900/30'}`}
                        >
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-3 overflow-hidden">
                                    <div className={`p-2 rounded-lg ${apiKey.active ? 'bg-violet-500/10 text-violet-400' : 'bg-red-500/10 text-red-400'}`}>
                                        {apiKey.active ? <Key size={20} /> : <ShieldAlert size={20} />}
                                    </div>
                                    <div>
                                        <div className="flex items-center gap-2">
                                            <code className="text-slate-200 font-mono text-sm">{apiKey.key}</code>
                                            <button
                                                onClick={() => copyToClipboard(apiKey.key)}
                                                className="text-slate-500 hover:text-white transition-colors"
                                            >
                                                {copiedKey === apiKey.key ? <Check size={14} className="text-green-500" /> : <Copy size={14} />}
                                            </button>
                                        </div>
                                        <div className="flex items-center gap-2 mt-1">
                                            <span className={`text-xs px-2 py-0.5 rounded-full ${apiKey.active ? 'bg-green-500/10 text-green-500' : 'bg-red-500/10 text-red-500'}`}>
                                                {apiKey.active ? 'Active' : 'Revoked'}
                                            </span>
                                            <span className="text-xs text-slate-500">Created {new Date(apiKey.createdAt).toLocaleDateString()}</span>
                                        </div>
                                    </div>
                                </div>

                                {apiKey.active && (
                                    <motion.button
                                        whileHover={{ scale: 1.1, color: '#ef4444' }}
                                        whileTap={{ scale: 0.9 }}
                                        onClick={() => revokeKey(apiKey.key)}
                                        className="text-slate-500 p-2 hover:bg-slate-800 rounded-full transition-colors"
                                        title="Revoke Key"
                                    >
                                        <Trash2 size={18} />
                                    </motion.button>
                                )}
                            </div>
                        </motion.div>
                    ))}
                </AnimatePresence>
            </div>
        </div>
    );
};

export default ApiKeyManager;
