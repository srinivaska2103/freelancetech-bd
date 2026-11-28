import PDFDocument from 'pdfkit';
import fs from 'fs';
import path from 'path';

export const generatePayslipPdf = async (payroll) => {
  return new Promise((resolve, reject) => {
    try {
      const uploadDir = 'uploads/payslips';
      if (!fs.existsSync(uploadDir)) {
        fs.mkdirSync(uploadDir, { recursive: true });
      }

      const fileName = `payslip-${payroll.payrollNo}-${Date.now()}.pdf`;
      const filePath = path.join(uploadDir, fileName);
      const writeStream = fs.createWriteStream(filePath);

      const doc = new PDFDocument({ margin: 50, size: 'A4' });
      doc.pipe(writeStream);

      // Header
      doc.fontSize(22).font('Helvetica-Bold').text('VEXA TECH', { align: 'left' });
      doc.fontSize(10).font('Helvetica').text('Human Resources & Payroll Department', { align: 'left' });
      doc.moveDown();

      // Payslip Meta
      doc.fontSize(16).font('Helvetica-Bold').text('SALARY PAYSLIP', { align: 'right' });
      doc.fontSize(10).font('Helvetica')
        .text(`Payslip No: ${payroll.payrollNo}`, { align: 'right' })
        .text(`Period: ${payroll.month.toString().padStart(2, '0')} / ${payroll.year}`, { align: 'right' })
        .text(`Status: ${payroll.status}`, { align: 'right' });

      doc.moveDown(2);

      // Employee Information Box
      doc.fontSize(12).font('Helvetica-Bold').text('Employee Details:');
      doc.fontSize(10).font('Helvetica')
        .text(`Name: ${payroll.employee?.user?.firstName || ''} ${payroll.employee?.user?.lastName || ''}`)
        .text(`Employee Code: ${payroll.employee?.employeeCode || 'N/A'}`)
        .text(`Department: ${payroll.employee?.department?.name || 'N/A'}`)
        .text(`Designation: ${payroll.employee?.designation?.title || 'N/A'}`);

      doc.moveDown(2);

      // Earnings & Deductions Table
      const basic = parseFloat(payroll.basicSalary).toFixed(2);
      const allowances = parseFloat(payroll.allowances).toFixed(2);
      const bonus = parseFloat(payroll.bonus || 0).toFixed(2);
      const deductions = parseFloat(payroll.deductions).toFixed(2);
      const net = parseFloat(payroll.netSalary).toFixed(2);

      const tableTop = doc.y;
      doc.font('Helvetica-Bold');
      doc.text('Earnings Component', 50, tableTop);
      doc.text('Amount (₹)', 200, tableTop, { width: 80, align: 'right' });
      doc.text('Deductions Component', 300, tableTop);
      doc.text('Amount (₹)', 460, tableTop, { width: 80, align: 'right' });
      doc.moveDown();
      doc.moveTo(50, doc.y).lineTo(550, doc.y).stroke('#CCCCCC');
      doc.moveDown(0.5);

      doc.font('Helvetica');
      const row1Y = doc.y;
      doc.text('Basic Salary', 50, row1Y);
      doc.text(basic, 200, row1Y, { width: 80, align: 'right' });
      doc.text('Taxes & Deductions', 300, row1Y);
      doc.text(deductions, 460, row1Y, { width: 80, align: 'right' });
      doc.moveDown();

      const row2Y = doc.y;
      doc.text('Allowances', 50, row2Y);
      doc.text(allowances, 200, row2Y, { width: 80, align: 'right' });
      doc.moveDown();

      if (parseFloat(bonus) > 0) {
        const row3Y = doc.y;
        doc.text('Performance Bonus', 50, row3Y);
        doc.text(bonus, 200, row3Y, { width: 80, align: 'right' });
        doc.moveDown();
      }

      doc.moveTo(50, doc.y).lineTo(550, doc.y).stroke('#CCCCCC');
      doc.moveDown(1.5);

      // Net Salary Summary
      const summaryX = 300;
      doc.fontSize(12).font('Helvetica-Bold');
      doc.text(`Net Salary Payable:`, summaryX, doc.y, { width: 140 });
      doc.text(`₹ ${net}`, 450, doc.y, { width: 90, align: 'right' });
      doc.moveDown(2);

      doc.fontSize(10).font('Helvetica-Oblique').text('Confidential Document. Generated automatically by VEXA TECH BMS.', { align: 'center' });

      doc.end();

      writeStream.on('finish', () => {
        resolve(`/uploads/payslips/${fileName}`);
      });
      writeStream.on('error', (err) => {
        reject(err);
      });
    } catch (error) {
      reject(error);
    }
  });
};

