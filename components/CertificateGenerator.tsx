import React from 'react';
import { Download, Share2, Award } from 'lucide-react';
import { motion } from 'framer-motion';

interface CertificateProps {
    studentName: string;
    courseName: string;
    completionDate: string;
    certificateId: string;
}

const CertificateGenerator: React.FC<CertificateProps> = ({
    studentName,
    courseName,
    completionDate,
    certificateId
}) => {
    const downloadCertificate = () => {
        // In production, generate actual PDF using jsPDF or similar
        alert('Certificate download started! (PDF generation would happen here)');
    };

    const shareCertificate = () => {
        const url = `${window.location.origin}/certificate/${certificateId}`;
        navigator.clipboard.writeText(url);
        alert('Certificate link copied to clipboard!');
    };

    return (
        <div className="max-w-4xl mx-auto">
            {/* Certificate Preview */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white rounded-2xl border-4 border-accent-violet p-12 mb-6 relative overflow-hidden"
                style={{
                    backgroundImage: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)'
                }}
            >
                {/* Decorative Elements */}
                <div className="absolute top-0 left-0 w-32 h-32 bg-accent-violet/10 rounded-full -translate-x-16 -translate-y-16"></div>
                <div className="absolute bottom-0 right-0 w-40 h-40 bg-accent-cyan/10 rounded-full translate-x-20 translate-y-20"></div>

                {/* Header */}
                <div className="text-center mb-8 relative z-10">
                    <Award className="mx-auto text-accent-violet mb-4" size={64} />
                    <h1 className="text-4xl font-bold bg-gradient-to-r from-accent-violet to-accent-cyan bg-clip-text text-transparent mb-2">
                        Certificate of Completion
                    </h1>
                    <p className="text-gray-600">The N8N BD - n8n Training Platform</p>
                </div>

                {/* Content */}
                <div className="text-center mb-8 relative z-10">
                    <p className="text-lg text-gray-700 mb-4">This certifies that</p>
                    <h2 className="text-3xl font-bold text-gray-900 mb-4">{studentName}</h2>
                    <p className="text-lg text-gray-700 mb-4">has successfully completed</p>
                    <h3 className="text-2xl font-semibold text-accent-violet mb-6">{courseName}</h3>
                    <p className="text-gray-600">Awarded on {completionDate}</p>
                </div>

                {/* Footer */}
                <div className="grid grid-cols-2 gap-8 pt-8 border-t-2 border-gray-300 relative z-10">
                    <div className="text-center">
                        <div className="mb-2 border-b-2 border-gray-400 pb-2">
                            <p className="text-sm text-gray-600">Instructor Signature</p>
                        </div>
                        <p className="text-sm font-medium text-gray-900">Seratul Alim</p>
                        <p className="text-xs text-gray-600">Head Instructor</p>
                    </div>
                    <div className="text-center">
                        <div className="mb-2 border-b-2 border-gray-400 pb-2">
                            <p className="text-sm text-gray-600">Certificate ID</p>
                        </div>
                        <p className="text-sm font-mono font-medium text-gray-900">{certificateId}</p>
                        <p className="text-xs text-gray-600">Verify at then8nbd.com/verify</p>
                    </div>
                </div>
            </motion.div>

            {/* Actions */}
            <div className="flex gap-4 justify-center">
                <button
                    onClick={downloadCertificate}
                    className="px-6 py-3 bg-gradient-to-r from-accent-violet to-accent-cyan text-white rounded-lg hover:opacity-90 transition flex items-center gap-2 font-medium"
                >
                    <Download size={20} />
                    Download PDF
                </button>
                <button
                    onClick={shareCertificate}
                    className="px-6 py-3 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition flex items-center gap-2 font-medium"
                >
                    <Share2 size={20} />
                    Share Certificate
                </button>
            </div>

            {/* Info */}
            <div className="mt-8 bg-blue-50 border border-blue-200 rounded-lg p-4">
                <h4 className="font-semibold text-blue-900 mb-2">Share Your Achievement!</h4>
                <p className="text-sm text-blue-800">
                    Add this certificate to your LinkedIn profile or share it on social media to showcase your n8n automation skills.
                </p>
            </div>
        </div>
    );
};

export default CertificateGenerator;
