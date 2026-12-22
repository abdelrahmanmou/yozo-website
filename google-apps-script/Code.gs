/**
 * Yozo website forms -> Google Sheet
 *
 * Saves demo requests, newsletter sign-ups, integration requests and customer story
 * requests, each in its own tab.
 *
 * SETUP
 * 1. Create a Google Sheet, then open Extensions > Apps Script.
 * 2. Delete what is there, paste this whole file and save.
 * 3. Choose "setup" in the toolbar, click Run and allow access. This creates the four tabs.
 * 4. Deploy > New deployment > type "Web app".
 *      Execute as:      Me
 *      Who has access:  Anyone
 * 5. Copy the web app URL (it ends in /exec) into js/config.js on the website.
 *
 * If you edit this file later: Deploy > Manage deployments > Edit > Version: New version.
 * That keeps the same URL.
 */

// Optional: get an email for every demo request, e.g. 'sales@yozo.ai'. Leave empty for none.
const NOTIFY_EMAIL = '';

const FORMS = {
  demo: {
    tab: 'Demo requests',
    fields: ['store', 'platform', 'email', 'phone', 'role'],
    required: ['store', 'email', 'phone'],
  },
  newsletter: {
    tab: 'Newsletter',
    fields: ['email'],
    required: ['email'],
  },
  integration: {
    tab: 'Integration requests',
    fields: ['tool', 'email'],
    required: ['tool', 'email'],
  },
  story: {
    tab: 'Customer stories',
    fields: ['store', 'email'],
    required: ['store', 'email'],
  },
};
const EXTRA = ['lang', 'page'];

function setup() {
  const book = SpreadsheetApp.getActiveSpreadsheet();
  PropertiesService.getScriptProperties().setProperty('SHEET_ID', book.getId());
  Object.keys(FORMS).forEach((key) => getTab_(book, FORMS[key]));
}

// Opening the web app URL in a browser shows this, so you can check it is live.
function doGet() {
  return reply_({ ok: true, message: 'Yozo forms are live' });
}

function doPost(e) {
  try {
    const data = JSON.parse((e && e.postData && e.postData.contents) || '{}');
    if (data.website) return reply_({ ok: true }); // hidden field: only bots fill it in

    const form = Object.prototype.hasOwnProperty.call(FORMS, data.form) ? FORMS[data.form] : null;
    if (!form) return reply_({ ok: false, error: 'unknown form' });

    const missing = form.required.some((field) => !String(data[field] || '').trim());
    const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(data.email || '').trim());
    if (missing || !validEmail) return reply_({ ok: false, error: 'invalid' });

    const row = [new Date()].concat(form.fields.concat(EXTRA).map((field) => clean_(data[field])));

    const lock = LockService.getScriptLock();
    lock.waitLock(15000);
    try {
      const id = PropertiesService.getScriptProperties().getProperty('SHEET_ID');
      const book = id ? SpreadsheetApp.openById(id) : SpreadsheetApp.getActiveSpreadsheet();
      getTab_(book, form).appendRow(row);
      SpreadsheetApp.flush();
    } finally {
      lock.releaseLock();
    }

    if (NOTIFY_EMAIL && data.form === 'demo') notify_(form, data);
    return reply_({ ok: true });
  } catch (error) {
    console.error(error);
    return reply_({ ok: false, error: 'server' });
  }
}

function getTab_(book, form) {
  let tab = book.getSheetByName(form.tab);
  if (!tab) {
    tab = book.insertSheet(form.tab);
    tab.appendRow(['received'].concat(form.fields, EXTRA));
    tab.setFrozenRows(1);
    tab.getRange('1:1').setFontWeight('bold');
  }
  return tab;
}

// Trims the value and stops Sheets from reading it as a formula ("+20 100..." or "=...").
function clean_(value) {
  const text = String(value === undefined || value === null ? '' : value).trim().slice(0, 500);
  return /^[=+\-@]/.test(text) ? "'" + text : text;
}

// The row is already saved by now, so an email problem must not fail the request.
function notify_(form, data) {
  try {
    MailApp.sendEmail({
      to: NOTIFY_EMAIL,
      subject: 'New demo request: ' + String(data.store || '').replace(/\s+/g, ' ').slice(0, 80),
      body: form.fields.concat(EXTRA).map((f) => f + ': ' + String(data[f] || '').slice(0, 500)).join('\n'),
    });
  } catch (error) {
    console.error(error);
  }
}

function reply_(data) {
  return ContentService.createTextOutput(JSON.stringify(data)).setMimeType(ContentService.MimeType.JSON);
}
