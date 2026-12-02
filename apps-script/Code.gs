/**
 * STE Website - Google Apps Script Form Handler
 * No Google Sheet required. Every form submission is emailed directly.
 *
 * Recipients:
 *   - steindiamkt@gmail.com
 *   - damnart.seo@gmail.com
 *
 * Setup:
 * 1. Sign in to https://script.google.com with steindiamkt@gmail.com
 *    (or damnart.seo@gmail.com).
 * 2. Create a new project and paste this file as Code.gs.
 * 3. Deploy > New deployment > Select type: Web app.
 *      - Execute as: Me
 *      - Who has access: Anyone
 * 4. Copy the Web app URL and paste it into:
 *      src/lib/appsScript.ts -> APPS_SCRIPT_URL
 * 5. Submit a test enquiry from the website to confirm delivery.
 */

const NOTIFY_EMAILS = ['steindiamkt@gmail.com', 'damnart.seo@gmail.com'];
const SUBJECT_PREFIX = '[STE Website]';
const SENDER_NAME = 'Standard Test Equipment Website';
const SITE_TIMEZONE = 'Asia/Kolkata';
const REQUIRED_FIELDS = ['name', 'email', 'message'];

const FIELD_LABELS = [
  ['formType', 'Form Type'],
  ['name', 'Name'],
  ['email', 'Email'],
  ['phone', 'Phone'],
  ['category', 'Category'],
  ['product', 'Product'],
  ['quantity', 'Quantity'],
  ['message', 'Message'],
  ['page', 'Page URL'],
];

function doPost(e) {
  try {
    const params = parseParams_(e);

    for (let i = 0; i < REQUIRED_FIELDS.length; i++) {
      const field = REQUIRED_FIELDS[i];
      if (!String(params[field] || '').trim()) {
        return json_({ result: 'error', message: 'Missing required field: ' + field });
      }
    }

    if (!isValidEmail_(params.email)) {
      return json_({ result: 'error', message: 'Please provide a valid email address.' });
    }

    const formType = String(params.formType || 'Contact Form').trim();
    const timestamp = Utilities.formatDate(
      new Date(),
      SITE_TIMEZONE,
      'dd MMM yyyy, hh:mm a'
    );
    const subject =
      SUBJECT_PREFIX + ' New ' + formType + ' from ' + String(params.name).trim();

    const mail = {
      to: NOTIFY_EMAILS.join(','),
      subject: subject,
      htmlBody: buildEmailHtml_(formType, params, timestamp),
      name: SENDER_NAME,
    };

    if (isValidEmail_(params.email)) {
      mail.replyTo = String(params.email).trim();
    }

    MailApp.sendEmail(mail);

    return json_({ result: 'success' });
  } catch (err) {
    console.error('Form submission failed: ' + (err && err.stack ? err.stack : err));
    return json_({
      result: 'error',
      message: 'Unable to send your enquiry right now. Please email us directly.',
    });
  }
}

function doGet() {
  return json_({ result: 'ok', recipients: NOTIFY_EMAILS });
}

function parseParams_(e) {
  if (!e) return {};

  if (e.postData && e.postData.contents) {
    try {
      const parsed = JSON.parse(e.postData.contents);
      if (parsed && typeof parsed === 'object') return parsed;
    } catch (ignored) {
      // Fall through to form-encoded parameters.
    }
  }

  return e.parameter || {};
}

function buildEmailHtml_(formType, params, timestamp) {
  const rows = [['Form Type', formType], ['Received', timestamp]]
    .concat(
      FIELD_LABELS.filter(function (row) {
        return row[0] !== 'formType';
      })
    )
    .filter(function (row) {
      return row[0] === 'Received' || String(params[row[0]] || '').trim() !== '';
    })
    .map(function (row) {
      let value = escapeHtml_(String(params[row[0]]).trim());
      value = value.replace(/\r?\n/g, '<br>');
      return (
        '<tr>' +
        '<td style="padding:8px 12px;background:#f1f5f9;font-weight:bold;border:1px solid #e2e8f0;vertical-align:top;white-space:nowrap;">' +
        escapeHtml_(row[1]) +
        '</td>' +
        '<td style="padding:8px 12px;border:1px solid #e2e8f0;">' +
        value +
        '</td>' +
        '</tr>'
      );
    })
    .join('');

  return (
    '<div style="font-family:Arial,Helvetica,sans-serif;font-size:14px;color:#0f172a;">' +
    '<h2 style="margin:0 0 4px;">New website enquiry</h2>' +
    '<p style="margin:0 0 16px;color:#475569;">Received from the Standard Test Equipment website.</p>' +
    '<table style="border-collapse:collapse;min-width:420px;">' +
    rows +
    '</table>' +
    '</div>'
  );
}

function isValidEmail_(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(value || '').trim());
}

function escapeHtml_(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(
    ContentService.MimeType.JSON
  );
}
