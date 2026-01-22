import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Shield, Zap, Activity } from 'lucide-react';

const LandingPage = () => {
    return (
        <div className="min-h-screen pt-24 pb-12 px-4 sm:px-6 lg:px-8 flex flex-col items-center justify-center text-center">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="max-w-4xl"
            >
                <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-8 bg-gradient-to-r from-blue-400 via-violet-500 to-purple-500 text-transparent bg-clip-text">
                    The Next Generation <br /> API Platform
                </h1>
                <p className="text-xl md:text-2xl text-slate-400 mb-10 max-w-2xl mx-auto">
                    Secure, scalable, and rate-limited by default. Build your next big thing with our robust backend infrastructure.
                </p>

                <div className="flex flex-col sm:flex-row gap-4 justify-center mb-20">
                    <Link to="/register">
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="px-8 py-4 bg-violet-600 rounded-full font-bold text-lg flex items-center gap-2 mx-auto sm:mx-0 shadow-lg shadow-violet-500/30"
                        >
                            Start Building <ArrowRight size={20} />
                        </motion.button>
                    </Link>
                    <Link to="/message">
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="px-8 py-4 bg-slate-800 rounded-full font-bold text-lg border border-slate-700 hover:bg-slate-700 transition-colors"
                        >
                            View Documentation
                        </motion.button>
                    </Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
                    <FeatureCard
                        icon={<Zap className="text-yellow-400" />}
                        title="Blazing Fast"
                        desc="Optimized for speed with in-memory rate limiting."
                    />
                    <FeatureCard
                        icon={<Shield className="text-green-400" />}
                        title="Bank-Grade Security"
                        desc="Protected endpoints with Spring Security infrastructure."
                    />
                    <FeatureCard
                        icon={<Activity className="text-blue-400" />}
                        title="Real-time Analytics"
                        desc="Monitor traffic and health status instantly."
                    />
                </div>

            </motion.div>
        </div>
    );
};

const FeatureCard = ({ icon, title, desc }) => (
    <motion.div
        whileHover={{ y: -5 }}
        className="p-6 rounded-2xl bg-slate-800/50 border border-slate-700 backdrop-blur-sm"
    >
        <div className="mb-4 p-3 bg-slate-900 rounded-xl w-fit">{icon}</div>
        <h3 className="text-xl font-bold mb-2">{title}</h3>
        <p className="text-slate-400">{desc}</p>
    </motion.div>
);

export default LandingPage;
