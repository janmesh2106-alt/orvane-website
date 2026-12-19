import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildEnquiryMailto,
  formatEnquiryBrief,
  hasValidationErrors,
  isValidOptionalUrl,
  validateEnquiry,
} from './enquiry';

test('validateEnquiry rejects empty required fields', () => {
  const errors = validateEnquiry({
    name: '',
    email: '',
    company: '',
    website: '',
    improvementArea: '',
    processDescription: '',
  });
  assert.equal(hasValidationErrors(errors), true);
  assert.ok(errors.name);
  assert.ok(errors.email);
  assert.ok(errors.company);
  assert.ok(errors.improvementArea);
  assert.ok(errors.processDescription);
  assert.equal(errors.website, undefined);
});

test('validateEnquiry validates email and optional website URL', () => {
  const errors = validateEnquiry({
    name: 'Aarav Mehta',
    email: 'invalid-email',
    company: 'Northstar Staffing',
    website: 'not a valid url',
    improvementArea: 'Workflow Automation',
    processDescription: 'Our team manually copies candidate enquiries from email into our CRM every day.',
  });
  assert.ok(errors.email);
  assert.ok(errors.website);
  assert.equal(errors.name, undefined);
  assert.equal(errors.company, undefined);
});

test('isValidOptionalUrl allows blank, bare domains, and https URLs', () => {
  assert.equal(isValidOptionalUrl(''), true);
  assert.equal(isValidOptionalUrl('example.com'), true);
  assert.equal(isValidOptionalUrl('https://orvane.co/services'), true);
  assert.equal(isValidOptionalUrl('localhost'), false);
  assert.equal(isValidOptionalUrl('bad url'), false);
});

test('buildEnquiryMailto encodes recipient, subject, and body accurately', () => {
  const input = {
    name: 'Priya Nair',
    email: 'priya@agency.example',
    company: 'Fieldwork Digital',
    website: 'https://fieldwork.example',
    improvementArea: 'Business Intelligence & Reporting',
    processDescription: 'We export four spreadsheets every Friday to build client performance summaries.',
  };
  const brief = formatEnquiryBrief(input);
  assert.match(brief, /Fieldwork Digital/);
  assert.match(brief, /Business Intelligence & Reporting/);

  const mailto = buildEnquiryMailto('janmesh2106@gmail.com', input);
  assert.ok(mailto.startsWith('mailto:janmesh2106%40gmail.com?subject='));
  assert.ok(mailto.includes(encodeURIComponent('Fieldwork Digital')));
});
