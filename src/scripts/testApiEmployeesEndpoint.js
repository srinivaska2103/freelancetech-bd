import http from 'http';
import { AuthService } from '../modules/auth/auth.service.js';

async function test() {
  const { accessToken } = AuthService.generateTokens({
    userId: '85b01521-183f-48f9-b697-b44ad5666e85',
    email: 'sri@gmail.com',
    role: 'CEO',
    companyId: '0aaf71cb-3781-40e7-a2f4-4bd31b38349e'
  });

  const req = http.request({
    hostname: 'localhost',
    port: 5000,
    path: '/api/v1/employees',
    method: 'GET',
    headers: {
      'Authorization': `Bearer ${accessToken}`
    }
  }, (res) => {
    let body = '';
    res.on('data', chunk => body += chunk);
    res.on('end', () => {
      console.log('Status:', res.statusCode);
      const json = JSON.parse(body);
      console.log('Employees returned for Srini:', json.data?.length);
      console.log('Employees:', json.data?.map(e => ({ code: e.employeeCode, email: e.user?.email, companyId: e.companyId })));
    });
  });

  req.end();
}

test();
