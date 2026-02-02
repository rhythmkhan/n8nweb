import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Database, Table, RefreshCw, Eye } from 'lucide-react';
import { motion } from 'framer-motion';
import { supabase } from '../../lib/supabaseClient';
import AdminAuthGuard from '../../components/AdminAuthGuard';

interface TableInfo {
    table_name: string;
    row_count?: number;
}

const DatabaseAdminPage: React.FC = () => {
    const [tables, setTables] = useState<TableInfo[]>([]);
    const [selectedTable, setSelectedTable] = useState<string>('');
    const [tableData, setTableData] = useState<any[]>([]);
    const [columns, setColumns] = useState<string[]>([]);
    const [loading, setLoading] = useState(true);
    const [dataLoading, setDataLoading] = useState(false);

    useEffect(() => {
        fetchTables();
    }, []);

    const fetchTables = async () => {
        if (!supabase) {
            setLoading(false);
            return;
        }

        // List of known tables (since we can't query information_schema without special permissions)
        const knownTables = [
            'blog_posts_cms',
            'user_roles',
            'media_library',
            'content_history'
        ];

        setTables(knownTables.map(name => ({ table_name: name })));
        setLoading(false);
    };

    const viewTable = async (tableName: string) => {
        if (!supabase) return;

        setSelectedTable(tableName);
        setDataLoading(true);

        try {
            const { data, error } = await supabase
                .from(tableName)
                .select('*')
                .limit(50);

            if (error) throw error;

            if (data && data.length > 0) {
                setColumns(Object.keys(data[0]));
                setTableData(data);
            } else {
                setColumns([]);
                setTableData([]);
            }
        } catch (error) {
            console.error('Error fetching table data:', error);
            alert('Failed to load table data');
        } finally {
            setDataLoading(false);
        }
    };

    return (
        <AdminAuthGuard requiredRole="super_admin">
            <div className="min-h-screen bg-gray-50">
                {/* Header */}
                <div className="bg-white border-b border-gray-200">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-4">
                                <Link to="/admin" className="text-gray-400 hover:text-gray-600">
                                    <ArrowLeft size={24} />
                                </Link>
                                <div>
                                    <h1 className="text-3xl font-bold text-gray-900">Database Browser</h1>
                                    <p className="mt-1 text-sm text-gray-500">View your database tables</p>
                                </div>
                            </div>
                            <button
                                onClick={fetchTables}
                                className="inline-flex items-center gap-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition"
                            >
                                <RefreshCw size={16} />
                                Refresh
                            </button>
                        </div>
                    </div>
                </div>

                {/* Main Content */}
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                    <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
                        {/* Tables List */}
                        <div className="lg:col-span-1">
                            <div className="bg-white rounded-xl border border-gray-200 p-4">
                                <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                                    <Table size={20} />
                                    Tables
                                </h2>
                                {loading ? (
                                    <div className="text-center py-4">
                                        <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-accent-violet mx-auto"></div>
                                    </div>
                                ) : (
                                    <div className="space-y-2">
                                        {tables.map((table) => (
                                            <button
                                                key={table.table_name}
                                                onClick={() => viewTable(table.table_name)}
                                                className={`w-full text-left px-4 py-3 rounded-lg transition ${selectedTable === table.table_name
                                                        ? 'bg-accent-violet text-white'
                                                        : 'bg-gray-50 hover:bg-gray-100 text-gray-700'
                                                    }`}
                                            >
                                                <div className="flex items-center gap-2">
                                                    <Database size={16} />
                                                    <span className="text-sm font-medium truncate">{table.table_name}</span>
                                                </div>
                                            </button>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Table Data */}
                        <div className="lg:col-span-3">
                            {!selectedTable ? (
                                <div className="bg-white rounded-xl border border-gray-200 p-12 text-center">
                                    <Eye className="mx-auto text-gray-400 mb-4" size={48} />
                                    <h3 className="text-lg font-semibold text-gray-900 mb-2">No Table Selected</h3>
                                    <p className="text-gray-500">Select a table from the left to view its data</p>
                                </div>
                            ) : dataLoading ? (
                                <div className="bg-white rounded-xl border border-gray-200 p-12 text-center">
                                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-accent-violet mx-auto"></div>
                                    <p className="text-gray-500 mt-4">Loading data...</p>
                                </div>
                            ) : tableData.length === 0 ? (
                                <div className="bg-white rounded-xl border border-gray-200 p-12 text-center">
                                    <Database className="mx-auto text-gray-400 mb-4" size={48} />
                                    <h3 className="text-lg font-semibold text-gray-900 mb-2">Table is Empty</h3>
                                    <p className="text-gray-500">No data in {selectedTable}</p>
                                </div>
                            ) : (
                                <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
                                    <div className="px-6 py-4 bg-gray-50 border-b border-gray-200">
                                        <h3 className="font-semibold text-gray-900">{selectedTable}</h3>
                                        <p className="text-sm text-gray-500">{tableData.length} rows (showing first 50)</p>
                                    </div>
                                    <div className="overflow-x-auto">
                                        <table className="w-full">
                                            <thead className="bg-gray-50 border-b border-gray-200">
                                                <tr>
                                                    {columns.map((col) => (
                                                        <th
                                                            key={col}
                                                            className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                                                        >
                                                            {col}
                                                        </th>
                                                    ))}
                                                </tr>
                                            </thead>
                                            <tbody className="divide-y divide-gray-200">
                                                {tableData.map((row, index) => (
                                                    <tr key={index} className="hover:bg-gray-50">
                                                        {columns.map((col) => (
                                                            <td key={col} className="px-6 py-4 text-sm text-gray-900">
                                                                {typeof row[col] === 'object'
                                                                    ? JSON.stringify(row[col])
                                                                    : row[col]?.toString().substring(0, 100) || '-'}
                                                            </td>
                                                        ))}
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Warning */}
                    <div className="mt-8 bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                        <div className="flex gap-3">
                            <Database className="text-yellow-600 shrink-0" size={20} />
                            <div>
                                <h3 className="font-semibold text-yellow-900 mb-1">Read-Only View</h3>
                                <p className="text-sm text-yellow-800">
                                    This is a read-only database browser. To modify data, use the specific admin pages (Blog Posts, Users, etc.)
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </AdminAuthGuard>
    );
};

export default DatabaseAdminPage;
