import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../components/AuthContext';

const AdminTest: React.FC = () => {
    const { user } = useAuth();

    return (
        <div className="min-h-screen bg-gray-50 p-8">
            <div className="max-w-4xl mx-auto">
                <h1 className="text-3xl font-bold mb-4">Admin Test Page</h1>

                <div className="bg-white p-6 rounded-lg shadow mb-4">
                    <h2 className="text-xl font-semibold mb-2">Authentication Status</h2>
                    <p>User: {user ? user.email : 'Not logged in'}</p>
                    <p>User ID: {user?.id || 'N/A'}</p>
                </div>

                <div className="bg-white p-6 rounded-lg shadow">
                    <h2 className="text-xl font-semibold mb-2">Next Steps</h2>
                    <ol className="list-decimal list-inside space-y-2">
                        <li>Make sure you're logged in</li>
                        <li>Make sure you ran the SQL to make yourself super_admin</li>
                        <li>Check browser console for errors (F12)</li>
                    </ol>
                </div>

                <div className="mt-4">
                    <Link to="/" className="text-accent-violet hover:underline">
                        ← Back to Home
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default AdminTest;
