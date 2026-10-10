const fs = require('fs');
const path = require('path');
const XLSX = require('xlsx');

const publicDir = path.join(__dirname, '..', 'public');
const templatesDir = path.join(publicDir, 'templates');

if (!fs.existsSync(templatesDir)) {
  fs.mkdirSync(templatesDir, { recursive: true });
}

const TEMPLATE_HEADERS = [
  'Lead ID',
  'Company Name',
  'Contact Person',
  'Email',
  'Phone',
  'WhatsApp',
  'Designation',
  'Website',
  'Source',
  'Industry',
  'Status',
  'Priority',
  'Assigned Staff',
  'First Contact Date',
  'Follow Up Date',
  'Contact Method',
  'Location',
  'Interested Services',
  'Estimated Value',
  'Notes',
];

const SAMPLE_ROWS = [
  {
    'Lead ID': 'LD-1001',
    'Company Name': 'Apex Digital Solutions LLC',
    'Contact Person': 'Sarah Jenkins',
    'Email': 'sarah.j@apexdigital.ae',
    'Phone': '+971 50 123 4567',
    'WhatsApp': '+971 50 123 4567',
    'Designation': 'Managing Director',
    'Website': 'https://apexdigital.ae',
    'Source': 'Website',
    'Industry': 'Technology',
    'Status': 'Interested',
    'Priority': 'High',
    'Assigned Staff': 'superadmin@next.com',
    'First Contact Date': '2026-10-01',
    'Follow Up Date': '2026-10-15',
    'Contact Method': 'Call',
    'Location': 'Downtown Dubai, Dubai, UAE',
    'Interested Services': 'Website Development, SEO',
    'Estimated Value': 25000,
    'Notes': 'Sample lead record. To retain an existing backup ID, enter LD-XXXX; to auto-generate next sequence ID, leave Lead ID empty.',
  },
];

// =============================================================================
// 1. GENERATE EXCEL WORKBOOK (.xlsx)
// =============================================================================
function generateExcel() {
  const wb = XLSX.utils.book_new();

  // Sheet 1: Leads Import Data
  const ws1 = XLSX.utils.json_to_sheet(SAMPLE_ROWS, { header: TEMPLATE_HEADERS });
  ws1['!cols'] = [
    { wch: 14 }, // Lead ID
    { wch: 30 }, // Company Name
    { wch: 22 }, // Contact Person
    { wch: 28 }, // Email
    { wch: 18 }, // Phone
    { wch: 18 }, // WhatsApp
    { wch: 22 }, // Designation
    { wch: 26 }, // Website
    { wch: 16 }, // Source
    { wch: 20 }, // Industry
    { wch: 16 }, // Status
    { wch: 14 }, // Priority
    { wch: 26 }, // Assigned Staff
    { wch: 18 }, // First Contact Date
    { wch: 18 }, // Follow Up Date
    { wch: 16 }, // Contact Method
    { wch: 32 }, // Location
    { wch: 34 }, // Interested Services
    { wch: 16 }, // Estimated Value
    { wch: 45 }, // Notes
  ];
  XLSX.utils.book_append_sheet(wb, ws1, 'Leads Import');

  // Sheet 2: Field Reference Guide & Instructions
  const guideRows = [
    {
      'Column Name': 'Lead ID',
      'Requirement': 'Optional',
      'Allowed Values / Format': 'Leave blank OR enter LD-XXXX (e.g. LD-1001)',
      'Description': 'If left empty, system automatically generates sequential LD-XXXX IDs. If provided, existing backup ID is retained and updated without duplicate creation.',
    },
    {
      'Column Name': 'Company Name',
      'Requirement': 'REQUIRED',
      'Allowed Values / Format': 'Text (e.g. Apex Digital Solutions LLC)',
      'Description': 'Official business or trade license name of the prospective client.',
    },
    {
      'Column Name': 'Contact Person',
      'Requirement': 'REQUIRED',
      'Allowed Values / Format': 'Text (e.g. Sarah Jenkins)',
      'Description': 'Primary decision-maker or contact representative at the company.',
    },
    {
      'Column Name': 'Email',
      'Requirement': 'Recommended',
      'Allowed Values / Format': 'Valid Email (e.g. sarah.j@apexdigital.ae)',
      'Description': 'Direct business email address for proposals and outreach.',
    },
    {
      'Column Name': 'Phone',
      'Requirement': 'Recommended',
      'Allowed Values / Format': 'Phone Number (e.g. +971 50 123 4567)',
      'Description': 'Direct phone number including country code.',
    },
    {
      'Column Name': 'WhatsApp',
      'Requirement': 'Optional',
      'Allowed Values / Format': 'Mobile Number (e.g. +971 50 123 4567)',
      'Description': 'WhatsApp messaging number for quick client communication.',
    },
    {
      'Column Name': 'Designation',
      'Requirement': 'Optional',
      'Allowed Values / Format': 'Text (e.g. Managing Director, CEO, Marketing Head)',
      'Description': 'Job position or title of the contact person.',
    },
    {
      'Column Name': 'Website',
      'Requirement': 'Optional',
      'Allowed Values / Format': 'URL (e.g. https://apexdigital.ae)',
      'Description': 'Official company website domain.',
    },
    {
      'Column Name': 'Source',
      'Requirement': 'Optional',
      'Allowed Values / Format': 'Website, Referral, LinkedIn, Instagram, Cold Call, Google Ads, Meta Ads',
      'Description': 'Where the lead originated from. If not currently in CRM, it will be automatically added to Sources.',
    },
    {
      'Column Name': 'Industry',
      'Requirement': 'Optional',
      'Allowed Values / Format': 'Technology, Real Estate, Healthcare, Media, Retail, Hospitality, Finance',
      'Description': 'Industry sector of the client company.',
    },
    {
      'Column Name': 'Status',
      'Requirement': 'Optional (Default: New)',
      'Allowed Values / Format': 'New, Contacted, Interested, Follow-up, Proposal Sent, Negotiation, Won, Lost',
      'Description': 'Current stage of the sales pipeline.',
    },
    {
      'Column Name': 'Priority',
      'Requirement': 'Optional (Default: Medium)',
      'Allowed Values / Format': 'Low, Medium, High, Urgent',
      'Description': 'Urgency or deal priority level.',
    },
    {
      'Column Name': 'Assigned Staff',
      'Requirement': 'Optional',
      'Allowed Values / Format': 'Staff Name or Email (e.g. superadmin@next.com)',
      'Description': 'Staff member responsible for managing this lead. Matched by email or full name.',
    },
    {
      'Column Name': 'First Contact Date',
      'Requirement': 'Optional',
      'Allowed Values / Format': 'YYYY-MM-DD (e.g. 2026-10-01)',
      'Description': 'Date initial communication occurred.',
    },
    {
      'Column Name': 'Follow Up Date',
      'Requirement': 'Optional',
      'Allowed Values / Format': 'YYYY-MM-DD (e.g. 2026-10-15)',
      'Description': 'Scheduled next follow-up or meeting date.',
    },
    {
      'Column Name': 'Contact Method',
      'Requirement': 'Optional (Default: Call)',
      'Allowed Values / Format': 'Call, Email, WhatsApp, Meeting, LinkedIn',
      'Description': 'Preferred method of outreach.',
    },
    {
      'Column Name': 'Location',
      'Requirement': 'Optional',
      'Allowed Values / Format': 'Text (e.g. Downtown Dubai, Dubai, UAE)',
      'Description': 'Office address, city, emirate, or country.',
    },
    {
      'Column Name': 'Interested Services',
      'Requirement': 'Optional',
      'Allowed Values / Format': 'Comma-separated list (e.g. Website Development, SEO)',
      'Description': 'Services or solutions the client expressed interest in.',
    },
    {
      'Column Name': 'Estimated Value',
      'Requirement': 'Optional',
      'Allowed Values / Format': 'Number (e.g. 25000)',
      'Description': 'Estimated contract or project value in AED.',
    },
    {
      'Column Name': 'Notes',
      'Requirement': 'Optional',
      'Allowed Values / Format': 'Text',
      'Description': 'Internal remarks, background details, or special requests.',
    },
  ];

  const ws2 = XLSX.utils.json_to_sheet(guideRows);
  ws2['!cols'] = [
    { wch: 20 }, // Column Name
    { wch: 18 }, // Requirement
    { wch: 35 }, // Allowed Values / Format
    { wch: 65 }, // Description
  ];
  XLSX.utils.book_append_sheet(wb, ws2, 'Field Guide & Instructions');

  const xlsxPath = path.join(templatesDir, 'Next_Digital_CRM_Lead_Template.xlsx');
  XLSX.writeFile(wb, xlsxPath);
  console.log('Created Excel template at:', xlsxPath);
}

// =============================================================================
// 2. GENERATE CSV TEMPLATE (.csv)
// =============================================================================
function generateCsv() {
  function escapeCsvValue(val) {
    if (val === null || val === undefined) return '';
    const s = String(val);
    if (s.includes(',') || s.includes('"') || s.includes('\n') || s.includes('\r')) {
      return `"${s.replace(/"/g, '""')}"`;
    }
    return s;
  }

  const headerLine = TEMPLATE_HEADERS.map(escapeCsvValue).join(',');
  const rowLines = SAMPLE_ROWS.map((row) =>
    TEMPLATE_HEADERS.map((h) => escapeCsvValue(row[h] !== undefined ? row[h] : '')).join(',')
  );

  // Prepend UTF-8 BOM (\uFEFF) so Excel on Windows properly displays characters without encoding bugs
  const csvContent = '\uFEFF' + [headerLine, ...rowLines].join('\r\n') + '\r\n';
  const csvPath = path.join(templatesDir, 'Next_Digital_CRM_Lead_Template.csv');
  fs.writeFileSync(csvPath, csvContent, 'utf8');
  console.log('Created CSV template at:', csvPath);
}

// =============================================================================
// 3. GENERATE WORD TEMPLATE (.doc)
// =============================================================================
function generateWordDoc() {
  const docHtml = `<!DOCTYPE html>
<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word" xmlns="http://www.w3.org/TR/REC-html40">
<head>
  <meta charset="utf-8">
  <title>Next Digital CRM - Lead Import Template & Specification Guide</title>
  <!--[if gte mso 9]>
  <xml>
    <w:WordDocument>
      <w:View>Print</w:View>
      <w:Zoom>100</w:Zoom>
      <w:DoNotOptimizeForBrowser/>
    </w:WordDocument>
  </xml>
  <![endif]-->
  <style>
    body {
      font-family: 'Calibri', 'Segoe UI', Arial, sans-serif;
      font-size: 11pt;
      line-height: 1.5;
      color: #1a202c;
      margin: 40px;
    }
    .header-banner {
      background: #0b1426;
      color: #ffffff;
      padding: 24px 30px;
      border-radius: 8px;
      margin-bottom: 24px;
    }
    .header-banner h1 {
      margin: 0;
      font-size: 20pt;
      font-weight: 700;
      color: #38bdf8;
      letter-spacing: -0.5px;
    }
    .header-banner p {
      margin: 6px 0 0 0;
      font-size: 10.5pt;
      color: #94a3b8;
    }
    h2 {
      font-size: 14pt;
      color: #0284c7;
      border-bottom: 2px solid #e2e8f0;
      padding-bottom: 6px;
      margin-top: 28px;
      margin-bottom: 12px;
    }
    p, li {
      font-size: 10.5pt;
      color: #334155;
    }
    .info-box {
      background-color: #f0f9ff;
      border-left: 4px solid #0284c7;
      padding: 12px 16px;
      margin: 16px 0;
      border-radius: 4px;
    }
    .warning-box {
      background-color: #fffbeb;
      border-left: 4px solid #f59e0b;
      padding: 12px 16px;
      margin: 16px 0;
      border-radius: 4px;
    }
    table {
      width: 100%;
      border-collapse: collapse;
      margin-top: 14px;
      margin-bottom: 24px;
      font-size: 10pt;
    }
    th {
      background-color: #0f172a;
      color: #ffffff;
      font-weight: 600;
      text-align: left;
      padding: 10px 12px;
      border: 1px solid #1e293b;
    }
    td {
      padding: 9px 12px;
      border: 1px solid #cbd5e1;
      vertical-align: top;
    }
    tr:nth-child(even) td {
      background-color: #f8fafc;
    }
    .badge-req {
      background-color: #fee2e2;
      color: #991b1b;
      padding: 2px 6px;
      border-radius: 4px;
      font-weight: bold;
      font-size: 8.5pt;
    }
    .badge-opt {
      background-color: #f1f5f9;
      color: #475569;
      padding: 2px 6px;
      border-radius: 4px;
      font-size: 8.5pt;
    }
    .badge-smart {
      background-color: #e0e7ff;
      color: #3730a3;
      padding: 2px 6px;
      border-radius: 4px;
      font-weight: bold;
      font-size: 8.5pt;
    }
    code {
      font-family: 'Consolas', 'Courier New', monospace;
      background-color: #e2e8f0;
      color: #0f172a;
      padding: 2px 5px;
      border-radius: 3px;
      font-size: 9.5pt;
    }
    .footer {
      margin-top: 40px;
      border-top: 1px solid #e2e8f0;
      padding-top: 14px;
      font-size: 9pt;
      color: #94a3b8;
      text-align: center;
    }
  </style>
</head>
<body>
  <div class="header-banner">
    <h1>NEXT DIGITAL CRM</h1>
    <p>Bulk Lead Import Template &amp; Specification Guide • Enterprise Operations</p>
  </div>

  <h2>1. Overview &amp; Instructions</h2>
  <p>
    This template document provides the official column structure, validation constraints, and sample data for importing leads into the <strong>Next Digital CRM</strong>. You can use this document as a manual data entry template, copy the structured tables into Excel or Google Sheets, or export as CSV for automatic upload.
  </p>

  <div class="info-box">
    <strong>Smart Lead ID Detection Engine:</strong><br>
    <ul>
      <li><strong>To generate new automatic IDs:</strong> Leave the <code>Lead ID</code> column blank. The CRM will automatically assign the next sequential ID in format <code>LD-XXXX</code> (e.g. <code>LD-1002</code>, <code>LD-1003</code>).</li>
      <li><strong>To restore backups or update existing leads:</strong> Fill in the existing Lead ID (e.g. <code>LD-1001</code>). The CRM will match the record and update it safely without creating duplicate entries.</li>
    </ul>
  </div>

  <h2>2. Required &amp; Optional Column Specifications</h2>
  <table>
    <thead>
      <tr>
        <th style="width: 18%;">Column Header</th>
        <th style="width: 14%;">Requirement</th>
        <th style="width: 25%;">Accepted Values / Format</th>
        <th style="width: 43%;">Description &amp; Rules</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>Lead ID</strong></td>
        <td><span class="badge-smart">SMART ID</span></td>
        <td>Blank OR <code>LD-XXXX</code></td>
        <td>Leave blank for new sequential ID generation; provide existing ID to update backup records.</td>
      </tr>
      <tr>
        <td><strong>Company Name</strong></td>
        <td><span class="badge-req">REQUIRED</span></td>
        <td>Full Business Name</td>
        <td>Official company or trade license name (e.g. <em>Apex Digital Solutions LLC</em>).</td>
      </tr>
      <tr>
        <td><strong>Contact Person</strong></td>
        <td><span class="badge-req">REQUIRED</span></td>
        <td>Full Name</td>
        <td>Primary contact person or business owner (e.g. <em>Sarah Jenkins</em>).</td>
      </tr>
      <tr>
        <td><strong>Email</strong></td>
        <td><span class="badge-opt">Recommended</span></td>
        <td>Valid Email Address</td>
        <td>Primary business email address (e.g. <code>sarah.j@apexdigital.ae</code>).</td>
      </tr>
      <tr>
        <td><strong>Phone</strong></td>
        <td><span class="badge-opt">Recommended</span></td>
        <td>Phone with Country Code</td>
        <td>Primary telephone or mobile number (e.g. <code>+971 50 123 4567</code>).</td>
      </tr>
      <tr>
        <td><strong>WhatsApp</strong></td>
        <td><span class="badge-opt">Optional</span></td>
        <td>Mobile Number</td>
        <td>WhatsApp business or personal contact number.</td>
      </tr>
      <tr>
        <td><strong>Designation</strong></td>
        <td><span class="badge-opt">Optional</span></td>
        <td>Text</td>
        <td>Job title or executive role (e.g. <em>Managing Director, CEO</em>).</td>
      </tr>
      <tr>
        <td><strong>Website</strong></td>
        <td><span class="badge-opt">Optional</span></td>
        <td>Website URL</td>
        <td>Web address with http/https (e.g. <code>https://apexdigital.ae</code>).</td>
      </tr>
      <tr>
        <td><strong>Source</strong></td>
        <td><span class="badge-opt">Optional</span></td>
        <td>Website, Referral, LinkedIn, Instagram, Google Ads, Cold Call</td>
        <td>Channel from which lead was acquired. Automatically created in CRM if not present.</td>
      </tr>
      <tr>
        <td><strong>Industry</strong></td>
        <td><span class="badge-opt">Optional</span></td>
        <td>Technology, Real Estate, Healthcare, Media, Retail</td>
        <td>Commercial industry sector.</td>
      </tr>
      <tr>
        <td><strong>Status</strong></td>
        <td><span class="badge-opt">Optional</span></td>
        <td>New, Contacted, Interested, Follow-up, Proposal Sent, Negotiation, Won, Lost</td>
        <td>Default is <code>New</code> if left empty.</td>
      </tr>
      <tr>
        <td><strong>Priority</strong></td>
        <td><span class="badge-opt">Optional</span></td>
        <td>Low, Medium, High, Urgent</td>
        <td>Default is <code>Medium</code> if left empty.</td>
      </tr>
      <tr>
        <td><strong>Assigned Staff</strong></td>
        <td><span class="badge-opt">Optional</span></td>
        <td>Staff Email or Full Name</td>
        <td>Assigns to staff member in CRM (e.g. <code>superadmin@next.com</code>).</td>
      </tr>
      <tr>
        <td><strong>First Contact Date</strong></td>
        <td><span class="badge-opt">Optional</span></td>
        <td><code>YYYY-MM-DD</code> (e.g. 2026-10-01)</td>
        <td>Date lead was initially reached.</td>
      </tr>
      <tr>
        <td><strong>Follow Up Date</strong></td>
        <td><span class="badge-opt">Optional</span></td>
        <td><code>YYYY-MM-DD</code> (e.g. 2026-10-15)</td>
        <td>Target date for sales follow-up.</td>
      </tr>
      <tr>
        <td><strong>Contact Method</strong></td>
        <td><span class="badge-opt">Optional</span></td>
        <td>Call, Email, WhatsApp, Meeting, LinkedIn</td>
        <td>Preferred outreach channel. Default is <code>Call</code>.</td>
      </tr>
      <tr>
        <td><strong>Location</strong></td>
        <td><span class="badge-opt">Optional</span></td>
        <td>City, State, Country</td>
        <td>e.g. <em>Downtown Dubai, Dubai, UAE</em>.</td>
      </tr>
      <tr>
        <td><strong>Interested Services</strong></td>
        <td><span class="badge-opt">Optional</span></td>
        <td>Comma-separated list</td>
        <td>e.g. <em>Website Development, SEO, Performance Marketing</em>.</td>
      </tr>
      <tr>
        <td><strong>Estimated Value</strong></td>
        <td><span class="badge-opt">Optional</span></td>
        <td>Numeric (e.g. 25000)</td>
        <td>Estimated deal value in AED.</td>
      </tr>
      <tr>
        <td><strong>Notes</strong></td>
        <td><span class="badge-opt">Optional</span></td>
        <td>Free Text</td>
        <td>Internal background notes or initial conversation points.</td>
      </tr>
    </tbody>
  </table>

  <h2>3. Sample Data Record (Example)</h2>
  <table>
    <thead>
      <tr>
        <th>Lead ID</th>
        <th>Company Name</th>
        <th>Contact Person</th>
        <th>Phone</th>
        <th>Source</th>
        <th>Status</th>
        <th>Est. Value</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><code>LD-1001</code></td>
        <td><strong>Apex Digital Solutions LLC</strong></td>
        <td>Sarah Jenkins</td>
        <td>+971 50 123 4567</td>
        <td>Website</td>
        <td>Interested</td>
        <td>25,000 AED</td>
      </tr>
    </tbody>
  </table>

  <h2>4. Import Verification Steps</h2>
  <ol>
    <li>Save your prepared spreadsheet in <strong>Excel (.xlsx)</strong> or <strong>CSV (.csv)</strong> format.</li>
    <li>Navigate to <strong>Next Digital CRM &gt; Lead Management</strong>.</li>
    <li>Click <strong>Import Leads</strong> in the top toolbar.</li>
    <li>Drag &amp; drop your file into the upload zone.</li>
    <li>Review the <strong>Smart ID Detection Preview</strong> to verify valid rows and generated sequence numbers.</li>
    <li>Click <strong>Import Leads</strong> to complete the synchronization.</li>
  </ol>

  <div class="footer">
    Next Digital CRM • Enterprise Client &amp; Media Operations Platform • Confidential &amp; Proprietary
  </div>
</body>
</html>`;

  const docPath = path.join(templatesDir, 'Next_Digital_CRM_Lead_Template.doc');
  fs.writeFileSync(docPath, docHtml, 'utf8');
  console.log('Created Word template (.doc) at:', docPath);
}

try {
  generateExcel();
  generateCsv();
  generateWordDoc();
  console.log('All templates generated successfully!');
} catch (e) {
  console.error('Template generation error:', e);
  process.exit(1);
}
