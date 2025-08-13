import React, { useState, useEffect } from 'react';

// --- LOGIN SCREEN COMPONENT (WHITE THEME) ---
const LoginScreen = ({ onLogin, password, setPassword, error }) => {
    const handleSubmit = (e) => {
        e.preventDefault();
        onLogin();
    };

    return (
        <div className="flex items-center justify-center min-h-screen bg-slate-100">
            <div className="w-full max-w-sm p-8 space-y-6 bg-white rounded-2xl shadow-lg border border-slate-200">
                <h1 className="text-3xl font-bold text-center text-slate-900">Admin Panel</h1>
                <p className="text-center text-slate-500">Please enter the password to continue.</p>
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <input
                            type="password"
                            placeholder="Password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full px-4 py-3 text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>
                    {error && <p className="text-sm text-center text-red-500">{error}</p>}
                    <div>
                        <button
                            type="submit"
                            className="w-full px-4 py-3 font-bold text-white bg-blue-600 rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors"
                        >
                            Login
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

// --- ADMIN DASHBOARD COMPONENT (WHITE THEME) ---
const Dashboard = ({ registrations, onLogout }) => {
    const [activeTab, setActiveTab] = useState('summary');

    // Calculate statistics for the summary
    const totalRegistrations = registrations.length;
    // Correctly group by 'initiative' which is what our form saves
    const registrationsByInitiative = registrations.reduce((acc, reg) => {
        acc[reg.initiative] = (acc[reg.initiative] || 0) + 1;
        return acc;
    }, {});
    
    // Sort registrations by date to find the most recent one
    const sortedRegistrations = [...registrations].sort((a,b) => new Date(b.registeredAt) - new Date(a.registeredAt));
    const mostRecentRegistration = totalRegistrations > 0 
        ? new Date(sortedRegistrations[0].registeredAt).toLocaleString()
        : 'N/A';
        
    return (
        <div className="bg-slate-50 text-slate-900 min-h-screen p-8">
            <header className="flex justify-between items-center mb-8">
                <h1 className="text-4xl font-bold text-slate-900">Admin Dashboard</h1>
                <button 
                    onClick={onLogout}
                    className="px-4 py-2 font-semibold text-white bg-red-500 rounded-lg hover:bg-red-600 transition-colors"
                >
                    Logout
                </button>
            </header>

            {/* TABS */}
            <div className="mb-8 border-b border-slate-200">
                <nav className="flex space-x-4">
                    <button 
                        onClick={() => setActiveTab('summary')}
                        className={`py-2 px-4 font-medium ${activeTab === 'summary' ? 'border-b-2 border-blue-500 text-blue-600' : 'text-slate-500 hover:text-slate-800'}`}
                    >
                        Summary
                    </button>
                    <button 
                        onClick={() => setActiveTab('details')}
                        className={`py-2 px-4 font-medium ${activeTab === 'details' ? 'border-b-2 border-blue-500 text-blue-600' : 'text-slate-500 hover:text-slate-800'}`}
                    >
                        Registration Details
                    </button>
                </nav>
            </div>

            {/* CONTENT BASED ON ACTIVE TAB */}
            {activeTab === 'summary' && (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="p-6 bg-white rounded-lg shadow-md border border-slate-200">
                        <h3 className="text-lg font-semibold text-slate-500">Total Participants</h3>
                        <p className="text-4xl font-bold text-slate-900">{totalRegistrations}</p>
                    </div>
                    <div className="p-6 bg-white rounded-lg shadow-md border border-slate-200 md:col-span-2">
                        <h3 className="text-lg font-semibold text-slate-500">Participants per Initiative</h3>
                        {Object.keys(registrationsByInitiative).length > 0 ? (
                            <ul className="mt-2 space-y-1">
                                {Object.entries(registrationsByInitiative).map(([initiative, count]) => (
                                    <li key={initiative} className="flex justify-between text-slate-800">
                                        <span>{initiative}</span>
                                        <span className="font-bold">{count}</span>
                                    </li>
                                ))}
                            </ul>
                        ) : (<p className="text-slate-400">No data available.</p>)}
                    </div>
                    <div className="p-6 bg-white rounded-lg shadow-md border border-slate-200 md:col-span-3">
                         <h3 className="text-lg font-semibold text-slate-500">Most Recent Registration</h3>
                         <p className="text-xl font-bold text-slate-900">{mostRecentRegistration}</p>
                    </div>
                </div>
            )}
            
            {activeTab === 'details' && (
                <div className="bg-white rounded-lg shadow-md border border-slate-200 overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="bg-slate-100 border-b-2 border-slate-200">
                            <tr>
                                <th className="p-4 font-semibold">Initiative</th>
                                <th className="p-4 font-semibold">Participant Name</th>
                                <th className="p-4 font-semibold">Participant Email</th>
                                <th className="p-4 font-semibold">Registration Date</th>
                            </tr>
                        </thead>
                        <tbody>
                            {sortedRegistrations.length > 0 ? sortedRegistrations.map((reg, index) => (
                                // Corrected keys: reg.initiative, reg.registrantName, etc.
                                <tr key={index} className="border-b border-slate-100 hover:bg-slate-50">
                                    <td className="p-4">{reg.initiative}</td>
                                    <td className="p-4 font-medium">{reg.registrantName}</td>
                                    <td className="p-4 text-blue-600">{reg.registrantEmail}</td>
                                    <td className="p-4 text-sm text-slate-500">{new Date(reg.registeredAt).toLocaleString()}</td>
                                </tr>
                            )) : (
                                <tr>
                                    <td colSpan="4" className="p-4 text-center text-slate-500">No registrations found.</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
};

// --- MAIN ADMIN PAGE COMPONENT ---
export default function AdminPage() {
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [passwordInput, setPasswordInput] = useState('');
    const [error, setError] = useState('');
    const [registrations, setRegistrations] = useState([]);

    useEffect(() => {
        if (isAuthenticated) {
            try {
                // Corrected localStorage key to 'sdg11Registrations'
                const savedRegistrations = JSON.parse(localStorage.getItem('sdg11Registrations')) || [];
                setRegistrations(savedRegistrations);
            } catch (err) {
                console.error("Error parsing registrations from localStorage", err);
                setRegistrations([]);
            }
        }
    }, [isAuthenticated]);

    const handleLogin = () => {
        // ⚠️ WARNING: THIS IS NOT SECURE.
        const correctPassword = 'admin123'; 

        if (passwordInput === correctPassword) {
            setIsAuthenticated(true);
            setError('');
        } else {
            setError('Incorrect password. Please try again.');
        }
    };
    
    const handleLogout = () => {
        setIsAuthenticated(false);
        setPasswordInput('');
        setError('');
        setRegistrations([]);
    };

    if (!isAuthenticated) {
        return (
            <LoginScreen
                onLogin={handleLogin}
                password={passwordInput}
                setPassword={setPasswordInput}
                error={error}
            />
        );
    }

    return <Dashboard registrations={registrations} onLogout={handleLogout} />;
}