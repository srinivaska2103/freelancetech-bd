import { UserRoles } from '../../utils/constants.js';

export const validateCreateEmployee = (req, res, next) => {
  const { email, password, firstName, lastName, role } = req.body;

  if (!email || typeof email !== 'string' || !email.includes('@')) {
    return res.status(400).json({ success: false, message: 'A valid email is required.' });
  }
  if (!password || typeof password !== 'string' || password.length < 8) {
    return res.status(400).json({
      success: false,
      message: 'Password must be at least 8 characters long.'
    });
  }
  if (!firstName || typeof firstName !== 'string' || firstName.trim() === '') {
    return res.status(400).json({ success: false, message: 'First name is required.' });
  }
  if (!lastName || typeof lastName !== 'string' || lastName.trim() === '') {
    return res.status(400).json({ success: false, message: 'Last name is required.' });
  }

  const allowedRoles = [
    UserRoles.CEO,
    UserRoles.HR_MANAGER,
    UserRoles.PROJECT_MANAGER,
    UserRoles.TEAM_LEADER,
    UserRoles.EMPLOYEE,
    UserRoles.FINANCE_MANAGER,
    'ADMIN'
  ];

  if (role && !allowedRoles.includes(role)) {
    return res.status(400).json({
      success: false,
      message: `Role must be one of: ${allowedRoles.join(', ')}`
    });
  }

  next();
};

export const validateUpdateEmployee = (req, res, next) => {
  const { firstName, lastName, employmentType, role } = req.body;

  if (firstName !== undefined && (typeof firstName !== 'string' || firstName.trim() === '')) {
    return res.status(400).json({ success: false, message: 'First name cannot be empty.' });
  }
  if (lastName !== undefined && (typeof lastName !== 'string' || lastName.trim() === '')) {
    return res.status(400).json({ success: false, message: 'Last name cannot be empty.' });
  }
  if (employmentType && !['FULL_TIME', 'PART_TIME', 'CONTRACT', 'INTERN'].includes(employmentType)) {
    return res.status(400).json({ success: false, message: 'Invalid employmentType value.' });
  }

  const allowedRoles = [
    UserRoles.CEO,
    UserRoles.HR_MANAGER,
    UserRoles.PROJECT_MANAGER,
    UserRoles.TEAM_LEADER,
    UserRoles.EMPLOYEE,
    UserRoles.FINANCE_MANAGER,
    'ADMIN'
  ];
  if (role && !allowedRoles.includes(role)) {
    return res.status(400).json({
      success: false,
      message: `Role must be one of: ${allowedRoles.join(', ')}`
    });
  }

  next();
};

export const validateEmployeeStatus = (req, res, next) => {
  const { status } = req.body;
  if (!status || !['ACTIVE', 'INACTIVE'].includes(status)) {
    return res.status(400).json({
      success: false,
      message: "Status must be either 'ACTIVE' or 'INACTIVE'."
    });
  }
  next();
};

