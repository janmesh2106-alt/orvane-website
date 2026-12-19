export interface EnquiryInput {
  name: string;
  email: string;
  company: string;
  website: string;
  improvementArea: string;
  processDescription: string;
}

export interface EnquiryErrors {
  name?: string;
  email?: string;
  company?: string;
  website?: string;
  improvementArea?: string;
  processDescription?: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function isValidOptionalUrl(raw: string): boolean {
  const trimmed = raw.trim();
  if (!trimmed) return true;
  const candidate = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
  try {
    const parsed = new URL(candidate);
    return parsed.hostname.includes('.') && !parsed.hostname.startsWith('.') && !parsed.hostname.endsWith('.');
  } catch {
    return false;
  }
}

export function validateEnquiry(input: EnquiryInput): EnquiryErrors {
  const errors: EnquiryErrors = {};

  if (!input.name.trim()) {
    errors.name = 'Please enter your name.';
  } else if (input.name.trim().length < 2) {
    errors.name = 'Please enter at least 2 characters.';
  }

  const email = input.email.trim();
  if (!email) {
    errors.email = 'Please enter your business email.';
  } else if (!EMAIL_PATTERN.test(email)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!input.company.trim()) {
    errors.company = 'Please enter your company or organisation name.';
  }

  if (!isValidOptionalUrl(input.website)) {
    errors.website = 'Please enter a valid website URL (e.g. company.com) or leave blank.';
  }

  if (!input.improvementArea.trim()) {
    errors.improvementArea = 'Please select what you would like to improve.';
  }

  if (!input.processDescription.trim()) {
    errors.processDescription = 'Please briefly describe the current business process.';
  } else if (input.processDescription.trim().length < 20) {
    errors.processDescription = 'Please share a little more detail (at least 20 characters).';
  }

  return errors;
}

export function hasValidationErrors(errors: EnquiryErrors): boolean {
  return Object.keys(errors).length > 0;
}

export function formatEnquiryBrief(input: EnquiryInput): string {
  const websiteLine = input.website.trim() ? input.website.trim() : 'Not provided';
  return [
    'ORVANE — Business Enquiry',
    '──────────────────────────────',
    `Name: ${input.name.trim()}`,
    `Business Email: ${input.email.trim()}`,
    `Company: ${input.company.trim()}`,
    `Website: ${websiteLine}`,
    `Focus Area: ${input.improvementArea.trim()}`,
    '',
    'Current Business Process:',
    input.processDescription.trim(),
  ].join('\n');
}

export function buildEnquiryMailto(recipientEmail: string, input: EnquiryInput): string {
  const subject = `ORVANE Enquiry — ${input.company.trim()} (${input.improvementArea.trim()})`;
  const body = formatEnquiryBrief(input);
  return `mailto:${encodeURIComponent(recipientEmail)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
