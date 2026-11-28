import PDFDocument from 'pdfkit';
import fs from 'fs';
import path from 'path';

export const generatePaymentReceiptPdf = async (payment) => {
  return new Promise((resolve, reject) => {
    try {
      const uploadDir = 'uploads/receipts';
      if (!fs.existsSync(uploadDir)) {
        fs.mkdirSync(uploadDir, { recursive: true });
      }

      const receiptNumber = payment.receipts?.[0]?.receiptNumber || `REC-${payment.paymentNumber.replace('PAY-', '')}`;
      const fileName = `receipt-${receiptNumber}-${Date.now()}.pdf`;
      const filePath = path.join(uploadDir, fileName);
      const writeStream = fs.createWriteStream(filePath);

      const doc = new PDFDocument({ margin: 50, size: 'A4' });
      doc.pipe(writeStream);

      // Header
      doc.fontSize(22).font('Helvetica-Bold').text('FREELANCE TECH', { align: 'left' });
      doc.fontSize(10).font('Helvetica').text('Official Payment Receipt', { align: 'left' });
      doc.moveDown();

      // Receipt Meta
      doc.fontSize(16).font('Helvetica-Bold').text('PAYMENT RECEIPT', { align: 'right' });
      doc.fontSize(10).font('Helvetica')
        .text(`Receipt No: ${receiptNumber}`, { align: 'right' })
        .text(`Payment No: ${payment.paymentNumber}`, { align: 'right' })
        .text(`Date: ${new Date(payment.paymentDate).toLocaleDateString()}`, { align: 'right' })
        .text(`Status: ${payment.status}`, { align: 'right' });

      doc.moveDown(2);

      // Client Details
      doc.fontSize(12).font('Helvetica-Bold').text('Received From:');
      doc.fontSize(10).font('Helvetica')
        .text(payment.client?.companyName || 'Valued Client')
        .text(`Client Code: ${payment.client?.clientCode || 'N/A'}`)
        .text(`Email: ${payment.client?.email || 'N/A'}`);

      doc.moveDown(1.5);

      // Payment Details Box
      doc.fontSize(12).font('Helvetica-Bold').text('Payment Information:');
      doc.fontSize(10).font('Helvetica')
        .text(`Payment Type: ${payment.type}`)
        .text(`Payment Method: ${payment.paymentMethod}`)
        .text(`Reference No / Txn ID: ${payment.referenceNumber || 'N/A'}`)
        .text(`Amount Received: ₹ ${parseFloat(payment.amount).toFixed(2)}`);

      doc.moveDown(2);

      // Allocations Summary if present
      if (payment.allocations && payment.allocations.length > 0) {
        doc.fontSize(12).font('Helvetica-Bold').text('Allocations:');
        doc.moveDown(0.5);
        for (const alloc of payment.allocations) {
          const target = alloc.project?.name || alloc.invoice?.invoiceNo || alloc.milestone?.title || 'General Allocation';
          doc.fontSize(10).font('Helvetica').text(`- ${target}: ₹ ${parseFloat(alloc.amount).toFixed(2)}`);
        }
        doc.moveDown();
      }

      doc.moveTo(50, doc.y).lineTo(550, doc.y).stroke('#CCCCCC');
      doc.moveDown();

      doc.fontSize(10).font('Helvetica-Oblique').text('Thank you for your business. This is a computer-generated receipt.', { align: 'center' });

      doc.end();

      writeStream.on('finish', () => {
        resolve(`/uploads/receipts/${fileName}`);
      });
      writeStream.on('error', (err) => {
        reject(err);
      });
    } catch (error) {
      reject(error);
    }
  });
};

