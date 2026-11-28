/**
 * Centralized HTTP Request & Response Terminal Logger Middleware
 *
 * Requirements:
 * - Format:
 *     [INCOMING] POST /api/v1/auth/otp/send
 *     [OUTGOING] POST /api/v1/auth/otp/send → 200 OK (25ms)
 * - Log every API request exactly once.
 * - Log the corresponding response exactly once.
 * - Skip static file requests (/uploads, favicon.ico) and health checks (/api/v1/health, /health).
 * - Accurately capture status code, status text, and response time in milliseconds.
 * - Capture both successful and failed responses (400, 401, 403, 404, 500).
 */

const HTTP_STATUS_NAMES = {
  200: 'OK',
  201: 'CREATED',
  202: 'ACCEPTED',
  204: 'NO CONTENT',
  301: 'MOVED PERMANENTLY',
  302: 'FOUND',
  304: 'NOT MODIFIED',
  400: 'BAD REQUEST',
  401: 'UNAUTHORIZED',
  403: 'FORBIDDEN',
  404: 'NOT FOUND',
  409: 'CONFLICT',
  422: 'UNPROCESSABLE ENTITY',
  429: 'TOO MANY REQUESTS',
  500: 'ERROR',
  502: 'BAD GATEWAY',
  503: 'SERVICE UNAVAILABLE'
};

// ANSI color codes for prominent terminal output
const COLORS = {
  cyan: '\x1b[36m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  red: '\x1b[31m',
  magenta: '\x1b[35m',
  bold: '\x1b[1m',
  dim: '\x1b[2m',
  reset: '\x1b[0m'
};

export const requestLogger = (req, res, next) => {
  const method = req.method;
  const url = req.originalUrl || req.url;

  // Ignore static assets, root HTML views, and health checks to keep terminal clean
  if (
    url.startsWith('/uploads') ||
    url === '/favicon.ico' ||
    url === '/' ||
    url === '/api/v1/health' ||
    url === '/health'
  ) {
    return next();
  }

  const startTime = process.hrtime();

  // 1. Log incoming API request exactly once
  console.log(`${COLORS.bold}${COLORS.cyan}[INCOMING]${COLORS.reset} ${COLORS.bold}${method}${COLORS.reset} ${url}`);

  // 2. Log outgoing API response exactly once on finish or close
  let responseLogged = false;

  const logResponse = () => {
    if (responseLogged) return;
    responseLogged = true;

    const diff = process.hrtime(startTime);
    const durationMs = Math.round(diff[0] * 1e3 + diff[1] * 1e-6);
    const statusCode = res.statusCode || 500;
    const statusText = HTTP_STATUS_NAMES[statusCode] || res.statusMessage || (statusCode >= 400 ? 'ERROR' : 'OK');

    const statusColor = statusCode >= 500 
      ? COLORS.red 
      : statusCode >= 400 
      ? COLORS.yellow 
      : statusCode >= 300 
      ? COLORS.cyan 
      : COLORS.green;

    console.log(
      `${COLORS.bold}${statusColor}[OUTGOING]${COLORS.reset} ${COLORS.bold}${method}${COLORS.reset} ${url} → ${statusColor}${statusCode} ${statusText}${COLORS.reset} ${COLORS.dim}(${durationMs}ms)${COLORS.reset}`
    );
  };

  res.once('finish', logResponse);
  res.once('close', logResponse);

  next();
};

export default requestLogger;
