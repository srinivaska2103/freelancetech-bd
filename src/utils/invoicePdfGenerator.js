import PDFDocument from 'pdfkit';
import fs from 'fs';
import path from 'path';

export const generateInvoicePdf = async (invoice) => {
  return new Promise((resolve, reject) => {
    try {
      const uploadDir = 'uploads/invoices';
      if (!fs.existsSync(uploadDir)) {
        fs.mkdirSync(uploadDir, { recursive: true });
      }

      const fileName = `invoice-${invoice.invoiceNo}-${Date.now()}.pdf`;
      const filePath = path.join(uploadDir, fileName);
      const writeStream = fs.createWriteStream(filePath);

      const doc = new PDFDocument({ margin: 50, size: 'A4' });
      doc.pipe(writeStream);

      // Header
      doc.fontSize(22).font('Helvetica-Bold').text('VEXA TECH', { align: 'left' });
      doc.fontSize(10).font('Helvetica').text('Tax Invoice & Billing', { align: 'left' });
      doc.moveDown();

      // Invoice Meta
      doc.fontSize(16).font('Helvetica-Bold').text('INVOICE', { align: 'right' });
      doc.fontSize(10).font('Helvetica')
        .text(`Invoice No: ${invoice.invoiceNo}`, { align: 'right' })
        .text(`Issue Date: ${new Date(invoice.issueDate).toLocaleDateString()}`, { align: 'right' })
        .text(`Due Date: ${new Date(invoice.dueDate).toLocaleDateString()}`, { align: 'right' })
        .text(`Status: ${invoice.status}`, { align: 'right' });

      doc.moveDown(2);

      // Billed To Info
      doc.fontSize(12).font('Helvetica-Bold').text('Billed To:');
      doc.fontSize(10).font('Helvetica')
        .text(invoice.client?.companyName || 'Valued Client')
        .text(`Client Code: ${invoice.client?.clientCode || 'N/A'}`)
        .text(`Email: ${invoice.client?.email || 'N/A'}`);
      if (invoice.project) {
        doc.text(`Project: ${invoice.project.name} (${invoice.project.projectCode})`);
      }

      doc.moveDown(1.5);

      // Table Header
      const tableTop = doc.y;
      doc.font('Helvetica-Bold');
      doc.text('Item Description', 50, tableTop);
      doc.text('Qty', 320, tableTop, { width: 40, align: 'right' });
      doc.text('Unit Price (₹)', 380, tableTop, { width: 90, align: 'right' });
      doc.text('Total (₹)', 480, tableTop, { width: 70, align: 'right' });
      doc.moveDown();
      doc.moveTo(50, doc.y).lineTo(550, doc.y).stroke('#CCCCCC');
      doc.moveDown(0.5);

      // Line items
      doc.font('Helvetica');
      for (const item of invoice.items) {
        const itemY = doc.y;
        doc.text(item.description, 50, itemY, { width: 260 });
        doc.text(item.quantity.toString(), 320, itemY, { width: 40, align: 'right' });
        doc.text(parseFloat(item.unitPrice).toFixed(2), 380, itemY, { width: 90, align: 'right' });
        doc.text(parseFloat(item.totalPrice).toFixed(2), 480, itemY, { width: 70, align: 'right' });
        doc.moveDown();
      }

      doc.moveTo(50, doc.y).lineTo(550, doc.y).stroke('#CCCCCC');
      doc.moveDown();

      // Calculation Summary
      const subtotal = parseFloat(invoice.subtotal).toFixed(2);
      const discount = parseFloat(invoice.discount).toFixed(2);
      const taxAmount = parseFloat(invoice.taxAmount).toFixed(2);
      const totalAmount = parseFloat(invoice.totalAmount).toFixed(2);
      const paidAmount = parseFloat(invoice.paidAmount).toFixed(2);
      const balanceDue = (parseFloat(invoice.totalAmount) - parseFloat(invoice.paidAmount)).toFixed(2);

      const summaryX = 350;
      doc.text(`Subtotal:`, summaryX, doc.y, { width: 100 });
      doc.text(`₹ ${subtotal}`, 460, doc.y, { width: 90, align: 'right' });
      doc.moveDown(0.5);

      if (parseFloat(discount) > 0) {
        doc.text(`Discount (${invoice.discountRate || 0}%):`, summaryX, doc.y, { width: 100 });
        doc.text(`- ₹ ${discount}`, 460, doc.y, { width: 90, align: 'right' });
        doc.moveDown(0.5);
      }

      doc.text(`GST/Tax (${invoice.taxRate || 18}%):`, summaryX, doc.y, { width: 100 });
      doc.text(`₹ ${taxAmount}`, 460, doc.y, { width: 90, align: 'right' });
      doc.moveDown(0.5);

      doc.font('Helvetica-Bold');
      doc.text(`Total Amount:`, summaryX, doc.y, { width: 100 });
      doc.text(`₹ ${totalAmount}`, 460, doc.y, { width: 90, align: 'right' });
      doc.moveDown(0.5);

      doc.font('Helvetica');
      doc.text(`Paid Amount:`, summaryX, doc.y, { width: 100 });
      doc.text(`₹ ${paidAmount}`, 460, doc.y, { width: 90, align: 'right' });
      doc.moveDown(0.5);

      doc.font('Helvetica-Bold');
      doc.text(`Balance Due:`, summaryX, doc.y, { width: 100 });
      doc.text(`₹ ${balanceDue}`, 460, doc.y, { width: 90, align: 'right' });
      doc.moveDown(2);

      if (invoice.terms) {
        doc.fontSize(10).font('Helvetica-Bold').text('Terms & Conditions:');
        doc.font('Helvetica').text(invoice.terms);
      }

      doc.end();

      writeStream.on('finish', () => {
        resolve(`/uploads/invoices/${fileName}`);
      });
      writeStream.on('error', (err) => {
        reject(err);
      });
    } catch (error) {
      reject(error);
    }
  });
};

