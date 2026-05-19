import { jsPDF } from 'jspdf';

export function generateCertificatePDF(opts: {
  recipientName: string;
  company: string;
  videoTitle: string;
  certificateId: string;
  issuedAt: string;
}): void {
  const { recipientName, company, videoTitle, certificateId, issuedAt } = opts;
  const doc = new jsPDF({ orientation: 'landscape', unit: 'mm', format: 'a4' });

  const W = doc.internal.pageSize.getWidth();
  const H = doc.internal.pageSize.getHeight();

  // Background
  doc.setFillColor(8, 8, 20);
  doc.rect(0, 0, W, H, 'F');

  // Gradient accent bar (top)
  doc.setFillColor(99, 102, 241);
  doc.rect(0, 0, W, 6, 'F');

  // Gradient accent bar (bottom)
  doc.setFillColor(139, 92, 246);
  doc.rect(0, H - 6, W, 6, 'F');

  // Subtle border
  doc.setDrawColor(99, 102, 241);
  doc.setLineWidth(0.5);
  doc.roundedRect(10, 10, W - 20, H - 20, 4, 4, 'S');

  // Logo/brand mark
  doc.setFillColor(99, 102, 241);
  doc.roundedRect(W / 2 - 10, 22, 20, 20, 4, 4, 'F');

  // TrainAI text in box
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(9);
  doc.setFont('helvetica', 'bold');
  doc.text('Tv2', W / 2, 34, { align: 'center' });

  // Brand name
  doc.setFontSize(16);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(255, 255, 255);
  doc.text('TrainAI', W / 2, 50, { align: 'center' });

  // "Certificate of Completion" title
  doc.setFontSize(11);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(148, 163, 184); // slate-400
  doc.text('CERTIFICATE OF COMPLETION', W / 2, 62, { align: 'center' });

  // Decorative line
  doc.setDrawColor(99, 102, 241);
  doc.setLineWidth(0.8);
  doc.line(W / 2 - 40, 66, W / 2 + 40, 66);

  // "This certifies that"
  doc.setFontSize(11);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(148, 163, 184);
  doc.text('This certifies that', W / 2, 78, { align: 'center' });

  // Recipient name
  doc.setFontSize(28);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(255, 255, 255);
  doc.text(recipientName, W / 2, 94, { align: 'center' });

  // Company
  if (company) {
    doc.setFontSize(12);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(148, 163, 184);
    doc.text(company, W / 2, 104, { align: 'center' });
  }

  // "has successfully completed"
  doc.setFontSize(11);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(148, 163, 184);
  doc.text('has successfully completed the AI training module', W / 2, 116, { align: 'center' });

  // Video title
  doc.setFontSize(16);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(165, 180, 252); // indigo-300
  const titleLines = doc.splitTextToSize(`"${videoTitle}"`, W - 60);
  doc.text(titleLines, W / 2, 128, { align: 'center' });

  // Divider
  doc.setDrawColor(51, 65, 85);
  doc.setLineWidth(0.3);
  doc.line(30, 148, W - 30, 148);

  // Bottom row: Date, cert ID, powered by
  const bottomY = 162;

  // Left: Issue date
  doc.setFontSize(9);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(255, 255, 255);
  doc.text('DATE ISSUED', 45, bottomY - 6);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(148, 163, 184);
  doc.text(issuedAt, 45, bottomY + 1);

  // Center: Compliance badge
  doc.setFillColor(16, 185, 129); // emerald-500
  doc.roundedRect(W / 2 - 35, bottomY - 10, 70, 14, 3, 3, 'F');
  doc.setFontSize(8);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(255, 255, 255);
  doc.text('STATE FUNDING COMPLIANT', W / 2, bottomY - 1, { align: 'center' });

  // Right: Certificate ID
  doc.setFontSize(9);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(255, 255, 255);
  doc.text('CERTIFICATE ID', W - 45, bottomY - 6, { align: 'right' });
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(148, 163, 184);
  doc.text(certificateId, W - 45, bottomY + 1, { align: 'right' });

  doc.save(`TrainAI-Certificate-${recipientName.replace(/\s+/g, '-')}.pdf`);
}
