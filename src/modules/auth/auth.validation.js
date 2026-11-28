import { UserRoles, UserStatuses } from '../../utils/constants.js';

export const validateLogin = (req, res, next) => {
  const { email, password } = req.body;
  if (!email || typeof email !== 'string' || !email.includes('@')) {
    return res.status(400).json({ success: false, message: 'A valid email address is required.' });
  }
  if (!password || typeof password !== 'string') {
    return res.status(400).json({ success: false, message: 'Password is required.' });
  }
  next();
};

export const validateRefreshToken = (req, res, next) => {
  const refreshToken = req.body.refreshToken || req.cookies?.refreshToken;
  if (!refreshToken) {
    return res.status(400).json({ success: false, message: 'Refresh token is required.' });
  }
  req.refreshTokenValue = refreshToken;
  next();
};

export const validateChangePassword = (req, res, next) => {
  const { currentPassword, newPassword } = req.body;
  if (!currentPassword || typeof currentPassword !== 'string') {
    return res.status(400).json({ success: false, message: 'Current password is required.' });
  }
  if (!newPassword || typeof newPassword !== 'string' || newPassword.length < 8) {
    return res.status(400).json({
      success: false,
      message: 'New password must be at least 8 characters long.'
    });
  }
  if (currentPassword === newPassword) {
    return res.status(400).json({
      success: false,
      message: 'New password cannot be the same as current password.'
    });
  }
  next();
};

export const validateForgotPassword = (req, res, next) => {
  const { email } = req.body;
  if (!email || typeof email !== 'string' || !email.includes('@')) {
    return res.status(400).json({ success: false, message: 'A valid email address is required.' });
  }
  next();
};

export const validateSendOtp = (req, res, next) => {
  const { email } = req.body;
  if (!email || typeof email !== 'string' || !email.includes('@')) {
    return res.status(400).json({ success: false, message: 'A valid email address is required.' });
  }
  next();
};

export const validateVerifyOtp = (req, res, next) => {
  const { email, otp } = req.body;
  if (!email || typeof email !== 'string' || !email.includes('@')) {
    return res.status(400).json({ success: false, message: 'A valid email address is required.' });
  }
  if (!otp || typeof otp !== 'string' || !/^\d{6}$/.test(otp.trim())) {
    return res.status(400).json({ success: false, message: 'A 6-digit verification code is required.' });
  }
  next();
};

export const validateResetPassword = (req, res, next) => {
  const { token, newPassword } = req.body;
  if (!token || typeof token !== 'string') {
    return res.status(400).json({ success: false, message: 'Reset token is required.' });
  }
  if (!newPassword || typeof newPassword !== 'string' || newPassword.length < 8) {
    return res.status(400).json({
      success: false,
      message: 'New password must be at least 8 characters long.'
    });
  }
  next();
};

export const validateStatusUpdate = (req, res, next) => {
  const { status } = req.body;
  const allowed = [UserStatuses.ACTIVE, UserStatuses.INACTIVE, UserStatuses.SUSPENDED];
  if (!status || !allowed.includes(status)) {
    return res.status(400).json({
      success: false,
      message: `Invalid status. Allowed values: ${allowed.join(', ')}.`
    });
  }
  next();
};

export const validateCreateAccount = (req, res, next) => {
  const { email, password, firstName, lastName, role } = req.body;

  if (!email || typeof email !== 'string' || !email.includes('@')) {
    return res.status(400).json({ success: false, message: 'A valid email address is required.' });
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

  // Security: Public/general account creation cannot assign CEO role
  const allowedRoles = [
    UserRoles.HR_MANAGER,
    UserRoles.PROJECT_MANAGER,
    UserRoles.TEAM_LEADER,
    UserRoles.EMPLOYEE,
    UserRoles.FINANCE_MANAGER
  ];

  if (role && !allowedRoles.includes(role)) {
    return res.status(400).json({
      success: false,
      message: `Invalid role specified. Allowed employee roles: ${allowedRoles.join(', ')}.`
    });
  }

  next();
};

export const validateCompanySignup = (req, res, next) => {
  const { companyName, ceoName, email } = req.body;
  if (!companyName || typeof companyName !== 'string' || companyName.trim().length < 2) {
    return res.status(400).json({
      success: false,
      message: 'Company Name must be at least 2 characters.'
    });
  }
  if (!ceoName || typeof ceoName !== 'string' || ceoName.trim().length < 2) {
    return res.status(400).json({
      success: false,
      message: 'CEO Name must be at least 2 characters.'
    });
  }
  if (!email || typeof email !== 'string' || !email.includes('@') || !email.includes('.')) {
    return res.status(400).json({
      success: false,
      message: 'A valid CEO Email Address is required.'
    });
  }
  next();
};

export const validateVerifyCompanySignupOtp = (req, res, next) => {
  const { email, otp } = req.body;
  if (!email || typeof email !== 'string' || !email.includes('@')) {
    return res.status(400).json({
      success: false,
      message: 'A valid CEO Email Address is required.'
    });
  }
  if (!otp || typeof otp !== 'string' || !/^\d{6}$/.test(otp.trim())) {
    return res.status(400).json({
      success: false,
      message: 'A valid 6-digit verification code is required.'
    });
  }
  next();
};
