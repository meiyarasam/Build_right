import { useState, useEffect } from 'react';
import axios from 'axios';
import { Loader2, AlertCircle, LogOut } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
    const [enquiries, setEnquiries] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const navigate = useNavigate();

    useEffect(() => {
        // Simple auth check (mock)
        const isAuthenticated = localStorage.getItem('isAdmin');
        if (!isAuthenticated) {
            navigate('/login');
            return;
        }

        const fetchEnquiries = async () => {
            try {
                const res = await axios.get('http://localhost:5000/api/enquiry');
                setEnquiries(res.data);
                setLoading(false);
            } catch (err) {
                setError('Failed to fetch enquiries');
                setLoading(false);
            }
        };

        fetchEnquiries();
    }, [navigate]);

    const handleLogout = () => {
        localStorage.removeItem('isAdmin');
        navigate('/login');
    };

    if (loading) return <div className="flex justify-center items-center h-screen"><Loader2 className="animate-spin h-10 w-10 text-primary" /></div>;

    return (
        <div className="min-h-screen bg-slate-50 pt-24 pb-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
                <div className="flex justify-between items-center mb-8">
                    <h1 className="text-3xl font-bold text-slate-900">Admin Dashboard</h1>
                    <button
                        onClick={handleLogout}
                        className="flex items-center text-red-600 hover:text-red-700 font-bold"
                    >
                        <LogOut className="mr-2 h-5 w-5" /> Logout
                    </button>
                </div>

                {error && (
                    <div className="bg-red-50 text-red-600 p-4 rounded mb-6 flex items-center">
                        <AlertCircle className="w-5 h-5 mr-2" />
                        {error}
                    </div>
                )}

                <div className="bg-white shadow overflow-hidden sm:rounded-lg">
                    <div className="px-4 py-5 sm:px-6 border-b border-slate-200">
                        <h3 className="text-lg leading-6 font-medium text-slate-900">
                            Recent Enquiries
                        </h3>
                    </div>
                    <ul className="divide-y divide-slate-200">
                        {enquiries.length === 0 ? (
                            <li className="px-4 py-8 text-center text-slate-500">No enquiries found.</li>
                        ) : (
                            enquiries.map((enquiry) => (
                                <li key={enquiry._id} className="px-4 py-4 sm:px-6 hover:bg-slate-50 transition-colors">
                                    <div className="flex items-center justify-between">
                                        <p className="text-sm font-bold text-primary truncate">
                                            {enquiry.projectType}
                                        </p>
                                        <div className="ml-2 flex-shrink-0 flex">
                                            <p className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">
                                                {new Date(enquiry.createdAt).toLocaleDateString()}
                                            </p>
                                        </div>
                                    </div>
                                    <div className="mt-2 sm:flex sm:justify-between">
                                        <div className="sm:flex">
                                            <p className="flex items-center text-sm text-slate-500 mr-6">
                                                <span className="font-bold mr-1">From:</span> {enquiry.name}
                                            </p>
                                            <p className="flex items-center text-sm text-slate-500 mr-6">
                                                <span className="font-bold mr-1">Phone:</span> {enquiry.phone}
                                            </p>
                                            <p className="flex items-center text-sm text-slate-500">
                                                <span className="font-bold mr-1">Email:</span> {enquiry.email}
                                            </p>
                                        </div>
                                    </div>
                                    <div className="mt-2 text-sm text-slate-700 bg-slate-50 p-3 rounded">
                                        {enquiry.message}
                                    </div>
                                </li>
                            ))
                        )}
                    </ul>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
