import React, { useEffect, useState } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from './AuthContext';
import { supabase } from '../lib/supabaseClient';

interface AdminAuthGuardProps {
    children: React.ReactNode;
    requiredRole?: 'super_admin' | 'admin' | 'editor';
}

export const AdminAuthGuard: React.FC<AdminAuthGuardProps> = ({
    children,
    requiredRole = 'editor'
}) => {
    const { user, loading } = useAuth();
    const location = useLocation();
    const [isAuthorized, setIsAuthorized] = useState<boolean | null>(null);
    const [checking, setChecking] = useState(true);

    useEffect(() => {
        const checkAdminRole = async () => {
            if (!user) {
                setIsAuthorized(false);
                setChecking(false);
                return;
            }

            try {
                // Check user role in database
                const { data, error } = await supabase
                    .from('user_roles')
                    .select('role')
                    .eq('user_id', user.id)
                    .maybeSingle();

                if (error) {
                    console.error('Error checking admin role:', error);
                    setIsAuthorized(false);
                    setChecking(false);
                    return;
                }

                if (!data) {
                    setIsAuthorized(false);
                    setChecking(false);
                    return;
                }

                // Check if user has required role or higher
                const roleHierarchy = {
                    'super_admin': 3,
                    'admin': 2,
                    'editor': 1,
                    'viewer': 0
                };

                const userRoleLevel = roleHierarchy[data.role as keyof typeof roleHierarchy] || 0;
                const requiredRoleLevel = roleHierarchy[requiredRole] || 0;

                setIsAuthorized(userRoleLevel >= requiredRoleLevel);
                setChecking(false);
            } catch (err) {
                console.error('Error in admin auth guard:', err);
                setIsAuthorized(false);
                setChecking(false);
            }
        };

        checkAdminRole();
    }, [user, requiredRole]);

    // Show loading state
    if (loading || checking) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-white">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-accent-violet mx-auto mb-4"></div>
                    <p className="text-text-secondary">Verifying access...</p>
                </div>
            </div>
        );
    }

    // Not authenticated
    if (!user) {
        return <Navigate to="/sign-in" state={{ from: location }} replace />;
    }

    // Not authorized
    if (isAuthorized === false) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-white px-4">
                <div className="max-w-md text-center">
                    <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                        <svg className="w-8 h-8 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                        </svg>
                    </div>
                    <h1 className="text-2xl font-bold text-text-primary mb-2">Access Denied</h1>
                    <p className="text-text-secondary mb-6">
                        You don't have permission to access this admin area. Contact your administrator for access.
                    </p>
                    <button
                        onClick={() => window.location.href = '/'}
                        className="px-6 py-2 bg-accent-violet text-white rounded-full hover:shadow-lg transition"
                    >
                        Go to Homepage
                    </button>
                </div>
            </div>
        );
    }

    // Authorized, render children
    return <>{children}</>;
};

export default AdminAuthGuard;
