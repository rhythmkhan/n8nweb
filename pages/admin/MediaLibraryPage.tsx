import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Upload, Image, Trash2, X, Check } from 'lucide-react';
import { motion } from 'framer-motion';
import { supabase } from '../../lib/supabaseClient';
import AdminAuthGuard from '../../components/AdminAuthGuard';

interface MediaFile {
    id: string;
    filename: string;
    url: string;
    size_bytes: number;
    created_at: string;
}

const MediaLibraryPage: React.FC = () => {
    const [media, setMedia] = useState<MediaFile[]>([]);
    const [selectedFiles, setSelectedFiles] = useState<Set<string>>(new Set());
    const [uploading, setUploading] = useState(false);
    const [copiedUrl, setCopiedUrl] = useState<string | null>(null);

    const handleUpload = async (files: FileList | null) => {
        if (!files || !supabase) return;

        setUploading(true);

        for (let i = 0; i < files.length; i++) {
            const file = files[i];
            const filename = `${Date.now()}-${file.name}`;

            try {
                // Upload to Supabase Storage
                const { data, error } = await supabase.storage
                    .from('media')
                    .upload(filename, file);

                if (error) throw error;

                // Get public URL
                const { data: urlData } = supabase.storage
                    .from('media')
                    .getPublicUrl(filename);

                // Save to database
                await supabase
                    .from('media_library')
                    .insert([{
                        filename: file.name,
                        original_filename: file.name,
                        url: urlData.publicUrl,
                        storage_path: filename,
                        size_bytes: file.size,
                        mime_type: file.type
                    }]);

            } catch (error) {
                console.error('Upload error:', error);
                alert(`Failed to upload ${file.name}`);
            }
        }

        setUploading(false);
        // Reload media list (you'd want to fetch from DB here)
    };

    const copyUrl = (url: string) => {
        navigator.clipboard.writeText(url);
        setCopiedUrl(url);
        setTimeout(() => setCopiedUrl(null), 2000);
    };

    return (
        <AdminAuthGuard>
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
                                    <h1 className="text-3xl font-bold text-gray-900">Media Library</h1>
                                    <p className="mt-1 text-sm text-gray-500">Upload and manage images</p>
                                </div>
                            </div>
                            <label className="inline-flex items-center gap-2 px-4 py-2 bg-accent-violet text-white rounded-lg hover:bg-opacity-90 transition cursor-pointer">
                                <Upload size={20} />
                                Upload Files
                                <input
                                    type="file"
                                    multiple
                                    accept="image/*"
                                    onChange={(e) => handleUpload(e.target.files)}
                                    className="hidden"
                                />
                            </label>
                        </div>
                    </div>
                </div>

                {/* Main Content */}
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                    {/* Upload Area */}
                    <div className="bg-white rounded-xl border-2 border-dashed border-gray-300 p-12 text-center mb-8">
                        <Image className="mx-auto text-gray-400 mb-4" size={48} />
                        <h3 className="text-lg font-semibold text-gray-900 mb-2">
                            Drag and drop files here
                        </h3>
                        <p className="text-gray-500 mb-4">or click the upload button above</p>
                        <p className="text-sm text-gray-400">Supports: JPG, PNG, GIF, WebP (max 10MB)</p>
                    </div>

                    {/* Coming Soon Message */}
                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
                        <h3 className="font-semibold text-blue-900 mb-2">🚧 Media Library Coming Soon</h3>
                        <p className="text-blue-800 text-sm">
                            Upload functionality requires Supabase Storage bucket configuration.
                            For now, you can use external image URLs in the blog editor.
                        </p>
                    </div>
                </div>
            </div>
        </AdminAuthGuard>
    );
};

export default MediaLibraryPage;
