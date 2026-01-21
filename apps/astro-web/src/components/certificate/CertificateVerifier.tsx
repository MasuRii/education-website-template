import { AlertCircle, CheckCircle2, Search, ShieldCheck } from 'lucide-react';
import React, { useCallback, useEffect, useState } from 'react';

import { Button } from '../ui/Button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/Card';
import { Input } from '../ui/Input';
import { CertificateCard } from './CertificateCard';

interface CertificateData {
  recipientName: string;
  courseTitle: string;
  issueDate: string;
  certificateId: string;
}

const MOCK_CERTIFICATES: Record<string, CertificateData> = {
  'CERT-REACT-2026-001': {
    recipientName: 'Alice Johnson',
    courseTitle: 'Advanced React 19 Patterns',
    issueDate: 'January 15, 2026',
    certificateId: 'CERT-REACT-2026-001',
  },
  'CERT-ASTRO-2026-002': {
    recipientName: 'Alice Johnson',
    courseTitle: 'Astro 5.0 Performance Optimization',
    issueDate: 'January 20, 2026',
    certificateId: 'CERT-ASTRO-2026-002',
  },
};

export const CertificateVerifier: React.FC = () => {
  const [certId, setCertId] = useState('');
  const [isVerifying, setIsVerifying] = useState(false);
  const [verifiedCert, setVerifiedCert] = useState<CertificateData | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleVerify = useCallback(async (idToVerify?: string) => {
    const id = idToVerify || certId.trim().toUpperCase();
    if (!id) {
      setError('Please enter a certificate ID');
      return;
    }

    setIsVerifying(true);
    setError(null);
    setVerifiedCert(null);

    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 1500));

    const cert = MOCK_CERTIFICATES[id];
    if (cert) {
      setVerifiedCert(cert);
      // Update URL without reload
      const newUrl = `${window.location.pathname}?id=${id}`;
      window.history.pushState({ path: newUrl }, '', newUrl);
    } else {
      setError('Certificate not found. Please verify the ID and try again.');
    }
    
    setIsVerifying(false);
  }, [certId]);

  useEffect(() => {
    // Check for ID in URL on mount
    const params = new URLSearchParams(window.location.search);
    const id = params.get('id');
    if (id) {
      // Use timeout to avoid cascading renders lint error
      setTimeout(() => {
        setCertId(id);
        handleVerify(id);
      }, 0);
    }
  }, [handleVerify]);

  return (
    <div className="space-y-12">
      <Card variant="default" className="max-w-2xl mx-auto border-brand-primary/20 bg-brand-primary/5">
        <CardHeader className="text-center">
          <div className="mx-auto w-12 h-12 bg-brand-primary/10 rounded-full flex items-center justify-center mb-4">
            <ShieldCheck className="w-6 h-6 text-brand-primary" />
          </div>
          <CardTitle className="text-2xl">Verify a Certificate</CardTitle>
          <CardDescription>
            Enter the Verification ID found at the bottom of the certificate to confirm its authenticity.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form 
            onSubmit={(e) => {
              e.preventDefault();
              handleVerify();
            }}
            className="flex flex-col sm:flex-row gap-3"
          >
            <div className="relative flex-grow">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-tertiary" />
              <Input
                type="text"
                placeholder="e.g. CERT-REACT-2026-001"
                value={certId}
                onChange={(e) => setCertId(e.target.value)}
                className="pl-10"
                disabled={isVerifying}
              />
            </div>
            <Button 
              type="submit" 
              variant="primary" 
              isLoading={isVerifying}
              className="sm:w-32"
            >
              Verify
            </Button>
          </form>

          {error && (
            <div className="mt-4 p-4 bg-error-lighter/10 border border-error-lighter/20 rounded-lg flex items-start gap-3 text-error-dark">
              <AlertCircle className="w-5 h-5 mt-0.5 flex-shrink-0" />
              <p className="text-sm font-medium">{error}</p>
            </div>
          )}
        </CardContent>
      </Card>

      {verifiedCert && (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="flex flex-col items-center text-center space-y-2">
            <div className="flex items-center gap-2 text-success-dark font-bold">
              <CheckCircle2 className="w-5 h-5" />
              <span>Verified Authentic Certificate</span>
            </div>
            <p className="text-text-secondary text-sm">
              This record matches our official database. The certificate was issued on {verifiedCert.issueDate}.
            </p>
          </div>
          
          <CertificateCard 
            recipientName={verifiedCert.recipientName}
            courseTitle={verifiedCert.courseTitle}
            issueDate={verifiedCert.issueDate}
            certificateId={verifiedCert.certificateId}
          />
        </div>
      )}

      {isVerifying && !verifiedCert && (
        <div className="py-12 flex flex-col items-center justify-center space-y-4">
          <div className="w-12 h-12 border-4 border-brand-primary border-t-transparent rounded-full animate-spin" />
          <p className="text-text-secondary font-medium">Checking official records...</p>
        </div>
      )}
    </div>
  );
};
