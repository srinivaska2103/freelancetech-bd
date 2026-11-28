import PDFDocument from 'pdfkit';
import fs from 'fs';
import path from 'path';

export const generateQuotationPdf = async (quotation) => {
  return new Promise((resolve, reject) => {
    try {
      const uploadDir = 'uploads/quotations';
      if (!fs.existsSync(uploadDir)) {
        fs.mkdirSync(uploadDir, { recursive: true });
      }

      const fileName = `quotation-${quotation.quotationNo}-${Date.now()}.pdf`;
      const filePath = path.join(uploadDir, fileName);
      const writeStream = fs.createWriteStream(filePath);

      const doc = new PDFDocument({ margin: 50, size: 'A4' });
      doc.pipe(writeStream);

      // Header
      doc.fontSize(22).font('Helvetica-Bold').text('VEXA TECH', { align: 'left' });
      doc.fontSize(10).font('Helvetica').text('Business Management Systems & IT Solutions', { align: 'left' });
      doc.moveDown();

      // Quotation Info & Client Box
      doc.fontSize(16).font('Helvetica-Bold').text('QUOTATION', { align: 'right' });
      doc.fontSize(10).font('Helvetica')
        .text(`Quotation No: ${quotation.quotationNo}`, { align: 'right' })
        .text(`Date: ${new Date(quotation.issueDate).toLocaleDateString()}`, { align: 'right' })
        .text(`Valid Until: ${new Date(quotation.expiryDate).toLocaleDateString()}`, { align: 'right' });

      doc.moveDown(2);

      // Client / Lead Info
      doc.fontSize(12).font('Helvetica-Bold').text('Quotation For:');
      const targetName = quotation.client?.companyName || quotation.lead?.companyName || quotation.lead?.contactName || 'Valued Client';
      const targetEmail = quotation.client?.email || quotation.lead?.email || '';
      doc.fontSize(10).font('Helvetica').text(targetName);
      if (targetEmail) doc.text(targetEmail);
      doc.moveDown(1.5);

      // Line items table header
      const tableTop = doc.y;
      doc.font('Helvetica-Bold');
      doc.text('Service Description', 50, tableTop);
      doc.text('Qty', 320, tableTop, { width: 40, align: 'right' });
      doc.text('Unit Price (₹)', 380, tableTop, { width: 90, align: 'right' });
      doc.text('Total (₹)', 480, tableTop, { width: 70, align: 'right' });
      doc.moveDown();
      doc.moveTo(50, doc.y).lineTo(550, doc.y).stroke('#CCCCCC');
      doc.moveDown(0.5);

      // Items
      doc.font('Helvetica');
      for (const item of quotation.items) {
        const itemY = doc.y;
        doc.text(item.description, 50, itemY, { width: 260 });
        doc.text(item.quantity.toString(), 320, itemY, { width: 40, align: 'right' });
        doc.text(parseFloat(item.unitPrice).toFixed(2), 380, itemY, { width: 90, align: 'right' });
        doc.text(parseFloat(item.totalPrice).toFixed(2), 480, itemY, { width: 70, align: 'right' });
        doc.moveDown();
      }

      doc.moveTo(50, doc.y).lineTo(550, doc.y).stroke('#CCCCCC');
      doc.moveDown();

      // Calculation summary
      const subtotal = parseFloat(quotation.subtotal).toFixed(2);
      const discount = parseFloat(quotation.discount).toFixed(2);
      const taxAmount = parseFloat(quotation.taxAmount).toFixed(2);
      const totalAmount = parseFloat(quotation.totalAmount).toFixed(2);

      const summaryX = 350;
      doc.text(`Subtotal:`, summaryX, doc.y, { width: 100 });
      doc.text(`₹ ${subtotal}`, 460, doc.y, { width: 90, align: 'right' });
      doc.moveDown(0.5);

      if (parseFloat(discount) > 0) {
        doc.text(`Discount (${quotation.discountRate || 0}%):`, summaryX, doc.y, { width: 100 });
        doc.text(`- ₹ ${discount}`, 460, doc.y, { width: 90, align: 'right' });
        doc.moveDown(0.5);
      }

      doc.text(`GST/Tax (${quotation.taxRate || 18}%):`, summaryX, doc.y, { width: 100 });
      doc.text(`₹ ${taxAmount}`, 460, doc.y, { width: 90, align: 'right' });
      doc.moveDown(0.5);

      doc.font('Helvetica-Bold');
      doc.text(`Total Amount:`, summaryX, doc.y, { width: 100 });
      doc.text(`₹ ${totalAmount}`, 460, doc.y, { width: 90, align: 'right' });
      doc.moveDown(2);

      if (quotation.terms) {
        doc.fontSize(10).font('Helvetica-Bold').text('Terms & Conditions:');
        doc.font('Helvetica').text(quotation.terms);
      }

      doc.end();

      writeStream.on('finish', () => {
        resolve(`/uploads/quotations/${fileName}`);
      });
      writeStream.on('error', (err) => {
        reject(err);
      });
    } catch (error) {
      reject(error);
    }
  });
};

