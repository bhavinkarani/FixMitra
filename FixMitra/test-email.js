#!/usr/bin/env node

// Simple test script to verify email integration
const http = require('http');

const testData = {
  name: "Test User",
  email: "test@example.com",
  phone: "+91 9876543210",
  service: "mobile",
  product: "Screen Replacement",
  deviceType: "iPhone 13",
  message: "My phone screen is cracked and needs replacement. Please help!"
};

const options = {
  hostname: 'localhost',
  port: 3000,
  path: '/api/contact',
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  }
};

const req = http.request(options, (res) => {
  console.log(`Status: ${res.statusCode}`);
  
  let data = '';
  res.on('data', (chunk) => {
    data += chunk;
  });
  
  res.on('end', () => {
    console.log('Response:', data);
    if (res.statusCode === 200) {
      console.log('\n✅ Email integration working!');
      console.log('Check your email inbox for the confirmation message');
    } else {
      console.log('\n❌ Error sending email');
    }
    process.exit(res.statusCode === 200 ? 0 : 1);
  });
});

req.on('error', (error) => {
  console.error('Request error:', error);
  process.exit(1);
});

console.log('Testing email integration with sample data...');
console.log('Sending to: http://localhost:3000/api/contact\n');
req.write(JSON.stringify(testData));
req.end();
