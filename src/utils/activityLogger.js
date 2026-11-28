import prisma from '../config/prisma.js';

/**
 * Record an activity log entry
 * @param {Object} params
 * @param {string} [params.userId]
 * @param {string} params.action
 * @param {string} params.module
 * @param {string} [params.recordId]
 * @param {Object} [params.details]
 * @param {string} [params.ipAddress]
 * @param {string} [params.userAgent]
 */
export const recordActivity = async ({
  userId = null,
  action,
  module = 'AUTH',
  recordId = null,
  details = null,
  ipAddress = null,
  userAgent = null
}) => {
  try {
    await prisma.activityLog.create({
      data: {
        userId,
        action,
        module,
        recordId,
        details: details ? details : undefined,
        ipAddress,
        userAgent
      }
    });
  } catch (error) {
    console.error('Failed to record activity log:', error.message);
  }
};

