import { ClientStatuses, LeadStatuses } from '../../utils/constants.js';

export const validateCreateClient = (req, res, next) => {
  const { companyName, email } = req.body;
  if (!companyName || typeof companyName !== 'string' || companyName.trim() === '') {
    return res.status(400).json({ success: false, message: 'Company name is required.' });
  }
  if (!email || typeof email !== 'string' || !email.includes('@')) {
    return res.status(400).json({ success: false, message: 'A valid email is required.' });
  }
  if (req.body.status && !Object.values(ClientStatuses).includes(req.body.status)) {
    return res.status(400).json({
      success: false,
      message: `Status must be one of: ${Object.values(ClientStatuses).join(', ')}`
    });
  }
  next();
};

export const validateUpdateClient = (req, res, next) => {
  if (req.body.email && !req.body.email.includes('@')) {
    return res.status(400).json({ success: false, message: 'Invalid email address.' });
  }
  if (req.body.status && !Object.values(ClientStatuses).includes(req.body.status)) {
    return res.status(400).json({
      success: false,
      message: `Status must be one of: ${Object.values(ClientStatuses).join(', ')}`
    });
  }
  next();
};

export const validateCreateLead = (req, res, next) => {
  const { title, contactName, email } = req.body;
  if (!title || typeof title !== 'string' || title.trim() === '') {
    return res.status(400).json({ success: false, message: 'Lead title is required.' });
  }
  if (!contactName || typeof contactName !== 'string' || contactName.trim() === '') {
    return res.status(400).json({ success: false, message: 'Contact name is required.' });
  }
  if (!email || typeof email !== 'string' || !email.includes('@')) {
    return res.status(400).json({ success: false, message: 'A valid contact email is required.' });
  }
  next();
};

export const validateAddContact = (req, res, next) => {
  const { name, email } = req.body;
  if (!name || typeof name !== 'string' || name.trim() === '') {
    return res.status(400).json({ success: false, message: 'Contact name is required.' });
  }
  if (!email || typeof email !== 'string' || !email.includes('@')) {
    return res.status(400).json({ success: false, message: 'A valid contact email is required.' });
  }
  next();
};

