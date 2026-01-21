import { Award, Calendar, CheckCircle,Download, Linkedin, Share2 } from 'lucide-react';
import React from 'react';

import { cn } from '../../utils/cn';
import { Button } from '../ui/Button';
import { Card, CardContent } from '../ui/Card';

interface CertificateCardProps {
  recipientName: string;
  courseTitle: string;
  issueDate: string;
  certificateId: string;
  className?: string;
}

export const CertificateCard: React.FC<CertificateCardProps> = ({
  recipientName,
  courseTitle,
  issueDate,
  certificateId,
  className,
}) => {
  const handleDownloadPDF = () => {
    // Mock PDF download
    console.log('Downloading PDF for certificate:', certificateId);
    alert('PDF Download started (Mock)');
  };

  const handleShareLinkedIn = () => {
    // Mock LinkedIn sharing
    const shareUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(
      typeof window !== 'undefined' ? window.location.origin : '' + '/certificate/verify?id=' + certificateId
    )}`;
    if (typeof window !== 'undefined') {
      window.open(shareUrl, '_blank');
    }
  };

  return (
    <div className={cn('flex flex-col gap-6 w-full max-w-4xl mx-auto', className)}>
      <Card variant="elevated" className="relative overflow-hidden border-4 border-brand-primary/20">
        {/* Certificate Decorative Elements */}
        <div className="absolute top-0 left-0 w-32 h-32 bg-brand-primary/10 rounded-br-full -ml-8 -mt-8" />
        <div className="absolute bottom-0 right-0 w-32 h-32 bg-brand-secondary/10 rounded-tl-full -mr-8 -mb-8" />
        
        <CardContent className="p-8 md:p-12 flex flex-col items-center text-center space-y-8 relative z-10">
          <div className="w-20 h-20 bg-brand-primary/10 rounded-full flex items-center justify-center mb-4">
            <Award className="w-12 h-12 text-brand-primary" />
          </div>
          
          <div className="space-y-2">
            <h2 className="text-sm font-bold uppercase tracking-widest text-brand-primary">Certificate of Completion</h2>
            <p className="text-text-secondary italic">This is to certify that</p>
          </div>
          
          <h3 className="text-3xl md:text-5xl font-serif font-bold text-text-primary border-b-2 border-border-primary pb-2 px-4 md:px-8">
            {recipientName}
          </h3>
          
          <div className="space-y-4">
            <p className="text-text-secondary">has successfully completed the course</p>
            <h4 className="text-xl md:text-3xl font-bold text-text-primary">{courseTitle}</h4>
          </div>
          
          <div className="flex flex-wrap justify-center gap-8 md:gap-16 pt-8 w-full border-t border-border-primary/50">
            <div className="flex flex-col items-center gap-1">
              <span className="text-[10px] md:text-xs uppercase tracking-wider text-text-tertiary font-bold">Issue Date</span>
              <div className="flex items-center gap-2 text-text-secondary">
                <Calendar className="w-4 h-4" />
                <span className="text-sm md:text-base font-medium">{issueDate}</span>
              </div>
            </div>
            
            <div className="flex flex-col items-center gap-1">
              <span className="text-[10px] md:text-xs uppercase tracking-wider text-text-tertiary font-bold">Verification ID</span>
              <div className="flex items-center gap-2 text-text-secondary">
                <CheckCircle className="w-4 h-4" />
                <span className="text-sm md:text-base font-mono font-medium uppercase">{certificateId}</span>
              </div>
            </div>
          </div>
          
          <div className="pt-4 flex items-center gap-2 opacity-50 grayscale transition-all hover:grayscale-0 hover:opacity-100">
            <span className="text-xs font-bold text-text-tertiary">Verified by EducationPlatform</span>
          </div>
        </CardContent>
      </Card>
      
      <div className="flex flex-wrap justify-center gap-3 md:gap-4">
        <Button variant="primary" onClick={handleDownloadPDF} className="gap-2">
          <Download className="w-4 h-4" />
          Download PDF
        </Button>
        <Button variant="outline" onClick={handleShareLinkedIn} className="gap-2">
          <Linkedin className="w-4 h-4 text-[#0077b5]" />
          Add to LinkedIn
        </Button>
        <Button variant="ghost" className="gap-2">
          <Share2 className="w-4 h-4" />
          Share URL
        </Button>
      </div>
    </div>
  );
};
