import React, { useState, useEffect } from 'react';
import { Shield, Trash2, RefreshCw, LogOut, MessageSquare, Calendar, Clock, Lock, Inbox, Mail, User, HelpCircle } from 'lucide-react';
import { API_URL } from '../config';

const AdminDashboard = () => {
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [password, setPassword] = useState('');
    const [messages, setMessages] = useState([]);
    const [contacts, setContacts] = useState([]);
    const [activeTab, setActiveTab] = useState('contacts'); // 'contacts' or 'messages'
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    useEffect(() => {
        const savedPassword = localStorage.getItem('adminToken');
        if (savedPassword) {
            setPassword(savedPassword);
            verifyLogin(savedPassword);
        }
    }, []);

    const verifyLogin = async (pwd) => {
        setLoading(true);
        setError(null);
        try {
            const res = await fetch(`${API_URL}/login`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ password: pwd })
            });
            const data = await res.json();

            if (data.success) {
                setIsAuthenticated(true);
                localStorage.setItem('adminToken', pwd);
                fetchDashboardData(pwd);
            } else {
                localStorage.removeItem('adminToken');
                setError('Invalid password');
            }
        } catch (err) {
            setError('Login failed. Server might be offline.');
        } finally {
            setLoading(false);
        }
    };

    const handleLogin = (e) => {
        e.preventDefault();
        verifyLogin(password);
    };

    const fetchDashboardData = async (pwd = password) => {
        setLoading(true);
        try {
            // Fetch messages (anonymous feedback)
            const msgRes = await fetch(`${API_URL}/messages`, {
                headers: { 'x-admin-password': pwd }
            });
            let msgData = [];
            if (msgRes.ok) {
                const data = await msgRes.json();
                msgData = data.messages || [];
            }

            // Fetch contacts (structured inquiries)
            const contactRes = await fetch(`${API_URL}/contacts`, {
                headers: { 'x-admin-password': pwd }
            });
            let contactData = [];
            if (contactRes.ok) {
                const data = await contactRes.json();
                contactData = data.contacts || [];
            }

            setMessages(msgData);
            setContacts(contactData);
        } catch (err) {
            console.error('Error fetching dashboard data:', err);
        } finally {
            setLoading(false);
        }
    };

    const handleDeleteContact = async (id) => {
        if (!window.confirm('Are you sure you want to delete this inquiry?')) return;

        try {
            const res = await fetch(`${API_URL}/contacts?id=${id}`, {
                method: 'DELETE',
                headers: { 'x-admin-password': password }
            });

            if (res.ok) {
                setContacts(contacts.filter(item => (item.id || item._id) !== id));
            } else {
                const data = await res.json();
                alert(data.error || 'Failed to delete inquiry');
            }
        } catch (err) {
            alert('Failed to delete inquiry');
        }
    };

    const handleDeleteMessage = async (id) => {
        if (!window.confirm('Are you sure you want to delete this feedback message?')) return;

        try {
            const res = await fetch(`${API_URL}/messages?id=${id}`, {
                method: 'DELETE',
                headers: { 'x-admin-password': password }
            });

            if (res.ok) {
                setMessages(messages.filter(item => (item.id || item._id) !== id));
            } else {
                const data = await res.json();
                alert(data.error || 'Failed to delete message');
            }
        } catch (err) {
            alert('Failed to delete message');
        }
    };

    const handleLogout = () => {
        setIsAuthenticated(false);
        setPassword('');
        setMessages([]);
        setContacts([]);
        localStorage.removeItem('adminToken');
    };

    const formatDate = (dateString) => {
        const date = new Date(dateString);
        return new Intl.DateTimeFormat('en-US', {
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
            year: 'numeric'
        }).format(date);
    };

    if (!isAuthenticated) {
        return (
            <div className="min-h-screen bg-slate-950 flex items-center justify-center p-4">
                <div className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-3xl p-8 shadow-2xl relative overflow-hidden">
                    {/* Glowing design elements */}
                    <div className="absolute top-0 right-0 w-24 h-24 bg-blue-500/10 rounded-full blur-2xl pointer-events-none" />
                    
                    <div className="text-center mb-8">
                        <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-500/10 rounded-full mb-4 border border-blue-500/20">
                            <Lock className="w-8 h-8 text-blue-400" />
                        </div>
                        <h1 className="text-2xl font-bold text-white tracking-tight">Admin Portal</h1>
                        <p className="text-slate-400 mt-2">Enter credentials to unlock the message center</p>
                    </div>

                    <form onSubmit={handleLogin} className="space-y-6">
                        <div className="space-y-2">
                            <input
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="Enter admin password"
                                className="w-full px-4 py-3 bg-slate-950 border border-slate-800 rounded-xl text-white placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-blue-500/50"
                                autoFocus
                            />
                        </div>
                        {error && <p className="text-red-400 text-sm text-center font-medium">{error}</p>}
                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full py-3.5 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-xl transition-all disabled:opacity-50 shadow-lg shadow-blue-600/25 cursor-pointer"
                        >
                            {loading ? 'Verifying Credentials...' : 'Access Dashboard'}
                        </button>
                    </form>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-slate-950 text-slate-200 p-4 md:p-8">
            <div className="max-w-6xl mx-auto">
                {/* Header */}
                <header className="flex flex-col sm:flex-row justify-between items-center gap-4 mb-10 pb-6 border-b border-slate-800">
                    <div className="flex items-center gap-3">
                        <div className="p-2.5 bg-blue-600/10 rounded-xl border border-blue-500/20">
                            <Shield className="w-6 h-6 text-blue-400" />
                        </div>
                        <div>
                            <h1 className="text-2xl font-extrabold text-white tracking-tight">Message Control Center</h1>
                            <p className="text-xs text-slate-500">Manage form submissions & anonymous feedback</p>
                        </div>
                    </div>
                    
                    <div className="flex items-center gap-4">
                        <button
                            onClick={() => fetchDashboardData()}
                            className="p-2.5 hover:bg-slate-800 text-slate-400 hover:text-white rounded-xl transition-colors border border-slate-800"
                            title="Refresh Data"
                        >
                            <RefreshCw className={`w-5 h-5 ${loading ? 'animate-spin' : ''}`} />
                        </button>
                        <button
                            onClick={handleLogout}
                            className="flex items-center gap-2 px-4 py-2.5 bg-red-500/10 text-red-400 hover:bg-red-500/20 rounded-xl transition-colors border border-red-500/20 font-semibold"
                        >
                            <LogOut className="w-4 h-4" />
                            Logout
                        </button>
                    </div>
                </header>

                {/* Stat cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-10">
                    <button 
                        onClick={() => setActiveTab('contacts')}
                        className={`p-6 rounded-2xl border text-left transition-all duration-300 ${
                            activeTab === 'contacts' 
                                ? 'bg-blue-600/10 border-blue-500/30 shadow-lg' 
                                : 'bg-slate-900/40 border-slate-800 hover:border-slate-700'
                        }`}
                    >
                        <div className="flex justify-between items-start">
                            <div>
                                <p className="text-slate-400 text-xs font-bold uppercase tracking-wider">Structured Inquiries</p>
                                <h3 className="text-3xl font-extrabold text-white mt-2">{contacts.length}</h3>
                            </div>
                            <div className="p-3 bg-blue-500/10 rounded-xl text-blue-400">
                                <Inbox className="w-6 h-6" />
                            </div>
                        </div>
                    </button>

                    <button 
                        onClick={() => setActiveTab('messages')}
                        className={`p-6 rounded-2xl border text-left transition-all duration-300 ${
                            activeTab === 'messages' 
                                ? 'bg-purple-600/10 border-purple-500/30 shadow-lg' 
                                : 'bg-slate-900/40 border-slate-800 hover:border-slate-700'
                        }`}
                    >
                        <div className="flex justify-between items-start">
                            <div>
                                <p className="text-slate-400 text-xs font-bold uppercase tracking-wider">Anonymous Feedback</p>
                                <h3 className="text-3xl font-extrabold text-white mt-2">{messages.length}</h3>
                            </div>
                            <div className="p-3 bg-purple-500/10 rounded-xl text-purple-400">
                                <MessageSquare className="w-6 h-6" />
                            </div>
                        </div>
                    </button>
                </div>

                {/* Content Area */}
                <div className="space-y-6">
                    <div className="flex items-center justify-between">
                        <h2 className="text-xl font-bold text-white tracking-tight flex items-center gap-2">
                            {activeTab === 'contacts' ? 'Structured Inquiries Log' : 'Anonymous Feedback Log'}
                            <span className="text-xs font-mono px-2 py-0.5 bg-slate-800 text-slate-400 rounded-full">
                                {activeTab === 'contacts' ? contacts.length : messages.length}
                            </span>
                        </h2>
                    </div>

                    {activeTab === 'contacts' ? (
                        /* Contact Inquiries Grid */
                        <div className="grid gap-6">
                            {contacts.length === 0 ? (
                                <div className="text-center py-20 bg-slate-900/20 rounded-2xl border border-slate-850">
                                    <Inbox className="w-12 h-12 text-slate-700 mx-auto mb-4" />
                                    <p className="text-slate-500">No contact inquiries found</p>
                                </div>
                            ) : (
                                contacts.map((item) => {
                                    const id = item.id || item._id;
                                    return (
                                        <div key={id} className="group bg-slate-900/60 border border-slate-850 rounded-2xl p-6 hover:border-blue-500/20 transition-all shadow-md">
                                            <div className="flex flex-col sm:flex-row justify-between sm:items-start gap-4 mb-4 border-b border-white/5 pb-4">
                                                <div className="space-y-1">
                                                    <div className="flex items-center gap-2">
                                                        <User className="w-4 h-4 text-blue-400" />
                                                        <h3 className="text-lg font-bold text-white">{item.name}</h3>
                                                    </div>
                                                    <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-slate-400">
                                                        <a href={`mailto:${item.email}`} className="flex items-center gap-1 hover:text-blue-400 transition-colors">
                                                            <Mail className="w-3.5 h-3.5" /> {item.email}
                                                        </a>
                                                        {item.subject && (
                                                            <span className="flex items-center gap-1 text-slate-500">
                                                                <HelpCircle className="w-3.5 h-3.5" /> Subj: {item.subject}
                                                            </span>
                                                        )}
                                                    </div>
                                                </div>
                                                <div className="flex items-center gap-3">
                                                    <span className="flex items-center gap-1 bg-slate-950 px-2.5 py-1 rounded text-xs text-slate-500 font-mono">
                                                        <Calendar className="w-3 h-3 text-slate-600" />
                                                        {formatDate(item.created_at)}
                                                    </span>
                                                    <button
                                                        onClick={() => handleDeleteContact(id)}
                                                        className="text-slate-500 hover:text-red-400 p-1.5 hover:bg-slate-800 rounded-lg transition-all"
                                                        title="Delete Inquiry"
                                                    >
                                                        <Trash2 className="w-4 h-4" />
                                                    </button>
                                                </div>
                                            </div>
                                            <p className="text-slate-300 leading-relaxed whitespace-pre-wrap text-sm">{item.message}</p>
                                        </div>
                                    );
                                })
                            )}
                        </div>
                    ) : (
                        /* Anonymous Feedback Grid */
                        <div className="grid gap-6">
                            {messages.length === 0 ? (
                                <div className="text-center py-20 bg-slate-900/20 rounded-2xl border border-slate-850">
                                    <MessageSquare className="w-12 h-12 text-slate-700 mx-auto mb-4" />
                                    <p className="text-slate-500">No anonymous messages found</p>
                                </div>
                            ) : (
                                messages.map((item) => {
                                    const id = item.id || item._id;
                                    return (
                                        <div key={id} className="group bg-slate-900/60 border border-slate-850 rounded-2xl p-6 hover:border-purple-500/20 transition-all shadow-md">
                                            <div className="flex justify-between items-start gap-4 mb-4 border-b border-white/5 pb-4">
                                                <div className="flex items-center gap-3 text-xs text-slate-500 font-mono">
                                                    <span className="flex items-center gap-1 bg-slate-950 px-2 py-1 rounded">
                                                        <Calendar className="w-3 h-3 text-slate-600" />
                                                        {formatDate(item.created_at)}
                                                    </span>
                                                    <span className="flex items-center gap-1">
                                                        <Clock className="w-3 h-3" />
                                                        ID: {id.toString().slice(-6)}
                                                    </span>
                                                </div>
                                                <button
                                                    onClick={() => handleDeleteMessage(id)}
                                                    className="text-slate-500 hover:text-red-400 p-1.5 hover:bg-slate-800 rounded-lg transition-all"
                                                    title="Delete Message"
                                                >
                                                    <Trash2 className="w-4 h-4" />
                                                </button>
                                            </div>
                                            <p className="text-slate-300 leading-relaxed whitespace-pre-wrap text-sm">{item.message}</p>
                                        </div>
                                    );
                                })
                            )}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;
