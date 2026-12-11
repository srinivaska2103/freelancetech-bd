import { Router } from 'express';
import { authenticate } from '../../middleware/auth.middleware.js';
import prisma from '../../config/prisma.js';

const router = Router();

router.get('/', authenticate, async (req, res, next) => {
  try {
    const q = (req.query.q || '').trim();
    const queryFilter = q ? { contains: q, mode: 'insensitive' } : undefined;

    const [clients, projects, invoices, employees] = await Promise.all([
      prisma.client.findMany({
        where: queryFilter ? { OR: [{ companyName: queryFilter }, { clientCode: queryFilter }] } : undefined,
        take: 5,
        select: { id: true, companyName: true, clientCode: true }
      }),
      prisma.project.findMany({
        where: queryFilter ? { OR: [{ name: queryFilter }, { projectCode: queryFilter }] } : undefined,
        take: 5,
        select: { id: true, name: true, projectCode: true }
      }),
      prisma.invoice.findMany({
        where: queryFilter ? { invoiceNo: queryFilter } : undefined,
        take: 5,
        select: { id: true, invoiceNo: true, totalAmount: true }
      }),
      prisma.employee.findMany({
        where: queryFilter
          ? {
              OR: [
                { employeeCode: queryFilter },
                { designation: { title: queryFilter } },
                { user: { firstName: queryFilter } },
                { user: { lastName: queryFilter } }
              ]
            }
          : undefined,
        take: 5,
        select: {
          id: true,
          employeeCode: true,
          designation: { select: { title: true } },
          user: { select: { firstName: true, lastName: true } }
        }
      })
    ]);

    return res.status(200).json({
      success: true,
      data: {
        clients: clients.map(c => ({
          id: c.id,
          title: c.companyName + (c.clientCode ? ` (${c.clientCode})` : ''),
          href: `/ceo/clients`
        })),
        projects: projects.map(p => ({
          id: p.id,
          title: `${p.projectCode || 'PRJ'} ${p.name}`,
          href: `/ceo/projects`
        })),
        invoices: invoices.map(i => ({
          id: i.id,
          title: `${i.invoiceNo} (₹${Number(i.totalAmount || 0).toLocaleString()})`,
          href: `/accounting/invoices`
        })),
        employees: employees.map(e => ({
          id: e.id,
          title: `${e.user?.firstName || ''} ${e.user?.lastName || ''} (${e.designation?.title || e.employeeCode})`.trim(),
          href: `/ceo/employees`
        }))
      }
    });
  } catch (err) {
    next(err);
  }
});

export default router;
