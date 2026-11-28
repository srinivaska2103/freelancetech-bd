import PDFDocument from 'pdfkit';
import fs from 'fs';
import path from 'path';

/**
 * Number to Indian English words converter for tax invoices
 */
function numberToWords(num) {
  const a = [
    '', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten',
    'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen', 'Seventeen', 'Eighteen', 'Nineteen'
  ];
  const b = ['', '', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety'];

  const n = ('000000000' + num.toString()).substr(-9).match(/^(\d{2})(\d{2})(\d{2})(\d{1})(\d{2})$/);
  if (!n) return '';
  let str = '';
  str += (n[1] != 0) ? (a[Number(n[1])] || b[n[1][0]] + ' ' + a[n[1][1]]) + ' Crore ' : '';
  str += (n[2] != 0) ? (a[Number(n[2])] || b[n[2][0]] + ' ' + a[n[2][1]]) + ' Lakh ' : '';
  str += (n[3] != 0) ? (a[Number(n[3])] || b[n[3][0]] + ' ' + a[n[3][1]]) + ' Thousand ' : '';
  str += (n[4] != 0) ? (a[Number(n[4])] || b[n[4][0]] + ' ' + a[n[4][1]]) + ' Hundred ' : '';
  str += (n[5] != 0) ? ((str != '') ? 'and ' : '') + (a[Number(n[5])] || b[n[5][0]] + ' ' + a[n[5][1]]) + ' ' : '';
  return str.trim() + ' Rupees Only';
}

/**
 * Generate official VEXA TECH GST Tax Invoice PDF
 */
export const generateTaxInvoicePdf = async (invoice) => {
  return new Promise((resolve, reject) => {
    try {
      const uploadDir = 'uploads/invoices';
      if (!fs.existsSync(uploadDir)) {
        fs.mkdirSync(uploadDir, { recursive: true });
      }

      const fileName = `tax-invoice-${invoice.invoiceNo}-${Date.now()}.pdf`;
      const filePath = path.join(uploadDir, fileName);
      const writeStream = fs.createWriteStream(filePath);

      const doc = new PDFDocument({ margin: 40, size: 'A4' });
      doc.pipe(writeStream);

      // Company Branding Header
      doc.rect(40, 40, 515, 60).fill('#2563EB');
      doc.fillColor('#FFFFFF').fontSize(20).font('Helvetica-Bold').text('VEXA TECH BUSINESS SUITE', 55, 52);
      doc.fontSize(9).font('Helvetica').text('Corporate IT Solutions & Enterprise Business Consulting', 55, 76);
      doc.text('GSTIN: 36AAECV1234F1Z8 | CIN: U72200TG2026PTC123456', 55, 88);

      doc.fillColor('#111827').moveDown(3);

      // Invoice Meta & Client Block
      const metaY = 115;
      doc.fontSize(14).font('Helvetica-Bold').text('TAX INVOICE', 40, metaY);
      doc.fontSize(9).font('Helvetica')
        .text(`Invoice Number: ${invoice.invoiceNo}`, 40, metaY + 18)
        .text(`Invoice Date: ${new Date(invoice.issueDate).toLocaleDateString('en-IN')}`, 40, metaY + 30)
        .text(`Due Date: ${new Date(invoice.dueDate).toLocaleDateString('en-IN')}`, 40, metaY + 42)
        .text(`Place of Supply: ${invoice.placeOfSupply || 'Telangana (36)'}`, 40, metaY + 54);

      // Client Box
      doc.fontSize(10).font('Helvetica-Bold').text('Billed To (Client):', 330, metaY);
      doc.fontSize(9).font('Helvetica')
        .text(invoice.client?.companyName || 'Valued Client', 330, metaY + 16, { width: 220 })
        .text(`Client Code: ${invoice.client?.clientCode || 'N/A'}`, 330, metaY + 28)
        .text(`GSTIN: ${invoice.clientGstin || invoice.client?.taxNumber || 'URP (Unregistered Person)'}`, 330, metaY + 40)
        .text(`Address: ${invoice.billingAddress || invoice.client?.address || 'On File'}`, 330, metaY + 52, { width: 220 });

      if (invoice.project) {
        doc.text(`Project Ref: ${invoice.project.name} (${invoice.project.projectCode})`, 330, metaY + 68);
      }

      // Items Table Header
      const tableY = 205;
      doc.rect(40, tableY, 515, 22).fill('#F1F5F9');
      doc.fillColor('#0F172A').fontSize(8.5).font('Helvetica-Bold');
      doc.text('Description', 45, tableY + 6, { width: 200 });
      doc.text('HSN/SAC', 245, tableY + 6, { width: 55 });
      doc.text('Qty', 305, tableY + 6, { width: 35, align: 'right' });
      doc.text('Unit (₹)', 345, tableY + 6, { width: 65, align: 'right' });
      doc.text('Taxable (₹)', 415, tableY + 6, { width: 65, align: 'right' });
      doc.text('Total (₹)', 485, tableY + 6, { width: 65, align: 'right' });

      // Items Rows
      let currentY = tableY + 26;
      doc.font('Helvetica').fontSize(8.5);

      (invoice.items || []).forEach((item) => {
        const itemQty = item.quantity || 1;
        const unitP = parseFloat(item.unitPrice || 0);
        const taxable = parseFloat(item.taxableAmount || (itemQty * unitP));
        const lineTot = parseFloat(item.totalPrice || taxable);

        doc.fillColor('#1E293B');
        doc.text(item.description, 45, currentY, { width: 195 });
        doc.text(item.hsnSac || '998314', 245, currentY, { width: 55 });
        doc.text(itemQty.toString(), 305, currentY, { width: 35, align: 'right' });
        doc.text(unitP.toFixed(2), 345, currentY, { width: 65, align: 'right' });
        doc.text(taxable.toFixed(2), 415, currentY, { width: 65, align: 'right' });
        doc.text(lineTot.toFixed(2), 485, currentY, { width: 65, align: 'right' });

        currentY += 20;
      });

      doc.moveTo(40, currentY).lineTo(555, currentY).stroke('#E2E8F0');
      currentY += 10;

      // Summary Totals Block
      const subtotal = parseFloat(invoice.subtotal || 0).toFixed(2);
      const discount = parseFloat(invoice.discount || 0).toFixed(2);
      const cgst = parseFloat(invoice.cgstAmount || 0).toFixed(2);
      const sgst = parseFloat(invoice.sgstAmount || 0).toFixed(2);
      const igst = parseFloat(invoice.igstAmount || 0).toFixed(2);
      const totalAmount = parseFloat(invoice.totalAmount || 0).toFixed(2);
      const paidAmount = parseFloat(invoice.paidAmount || 0).toFixed(2);
      const creditNote = parseFloat(invoice.creditNoteAmount || 0).toFixed(2);
      const balanceDue = Math.max(0, parseFloat(invoice.totalAmount || 0) - parseFloat(invoice.paidAmount || 0) - parseFloat(invoice.creditNoteAmount || 0)).toFixed(2);

      // Amount in words
      const wordsBoxY = currentY;
      doc.rect(40, wordsBoxY, 260, 60).fill('#F8FAFC');
      doc.fillColor('#475569').fontSize(8).font('Helvetica-Bold').text('Amount in Words:', 48, wordsBoxY + 8);
      doc.fillColor('#0F172A').fontSize(8.5).font('Helvetica').text(numberToWords(Math.round(parseFloat(totalAmount))), 48, wordsBoxY + 22, { width: 245 });

      // Terms & Bank Details
      doc.fontSize(8).font('Helvetica-Bold').text('Bank & Remittance Details:', 40, wordsBoxY + 70);
      doc.fontSize(7.5).font('Helvetica')
        .text('Bank: HDFC Bank Ltd | A/C: 50200088992211 | IFSC: HDFC0001234', 40, wordsBoxY + 82)
        .text('UPI ID: vexatech@hdfcbank | Account Type: Current Account', 40, wordsBoxY + 92);

      // Financial Calculation Table on Right
      const rightX = 330;
      let calcY = currentY;

      doc.fontSize(8.5).font('Helvetica');
      doc.text('Subtotal:', rightX, calcY, { width: 120 });
      doc.text(`₹ ${subtotal}`, 465, calcY, { width: 85, align: 'right' });
      calcY += 14;

      if (parseFloat(discount) > 0) {
        doc.text('Discount:', rightX, calcY, { width: 120 });
        doc.text(`- ₹ ${discount}`, 465, calcY, { width: 85, align: 'right' });
        calcY += 14;
      }

      if (parseFloat(cgst) > 0) {
        doc.text(`CGST (${((invoice.taxRate || 18)/2)}%):`, rightX, calcY, { width: 120 });
        doc.text(`₹ ${cgst}`, 465, calcY, { width: 85, align: 'right' });
        calcY += 14;
      }

      if (parseFloat(sgst) > 0) {
        doc.text(`SGST (${((invoice.taxRate || 18)/2)}%):`, rightX, calcY, { width: 120 });
        doc.text(`₹ ${sgst}`, 465, calcY, { width: 85, align: 'right' });
        calcY += 14;
      }

      if (parseFloat(igst) > 0) {
        doc.text(`IGST (${invoice.taxRate || 18}%):`, rightX, calcY, { width: 120 });
        doc.text(`₹ ${igst}`, 465, calcY, { width: 85, align: 'right' });
        calcY += 14;
      }

      doc.rect(rightX, calcY, 225, 20).fill('#E0EAFF');
      doc.fillColor('#1E40AF').fontSize(9.5).font('Helvetica-Bold');
      doc.text('Total Invoice Amount:', rightX + 6, calcY + 5, { width: 120 });
      doc.text(`₹ ${totalAmount}`, 465, calcY + 5, { width: 85, align: 'right' });
      calcY += 25;

      doc.fillColor('#0F172A').fontSize(8.5).font('Helvetica');
      doc.text('Paid / Allocated Amount:', rightX, calcY, { width: 120 });
      doc.text(`₹ ${paidAmount}`, 465, calcY, { width: 85, align: 'right' });
      calcY += 14;

      if (parseFloat(creditNote) > 0) {
        doc.text('Credit Note Adjustments:', rightX, calcY, { width: 120 });
        doc.text(`- ₹ ${creditNote}`, 465, calcY, { width: 85, align: 'right' });
        calcY += 14;
      }

      doc.font('Helvetica-Bold').fillColor(parseFloat(balanceDue) > 0 ? '#DC2626' : '#16A34A');
      doc.text('Net Balance Due:', rightX, calcY, { width: 120 });
      doc.text(`₹ ${balanceDue}`, 465, calcY, { width: 85, align: 'right' });

      // Footer
      const footerY = 730;
      doc.moveTo(40, footerY).lineTo(555, footerY).stroke('#CBD5E1');
      doc.fontSize(7.5).font('Helvetica').fillColor('#64748B')
        .text('Terms: All invoices are subject to VEXA TECH standard terms. Dispute jurisdiction is Hyderabad, Telangana.', 40, footerY + 8)
        .text('Authorized Signatory: Srinivas, Chief Executive Officer | VEXA TECH Systems India', 40, footerY + 20);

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

