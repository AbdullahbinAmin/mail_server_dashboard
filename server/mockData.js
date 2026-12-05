// Sample data for DEMO_MODE. Same shape as the live /api/stats response. All values are fake.
const mockData = {
  totalSent: 24655,
  totalDelivered: 24359,
  totalErrors: 296,
  totalBouncesOnly: 207,
  totalDeferredOnly: 89,

  gmailBounces: 112,
  gmailBouncesOnly: 81,
  gmailDeferredOnly: 31,

  yahooBounces: 30,
  yahooBouncesOnly: 18,
  yahooDeferredOnly: 12,

  outlookBounces: 45,
  outlookBouncesOnly: 29,
  outlookDeferredOnly: 16,

  otherBounces: 109,
  otherBouncesOnly: 79,
  otherDeferredOnly: 30,

  totalInvalid: 12,
  activeQueue: 18,
  outgoingSpamBounces: 7,
  incomingSpam: 143,
  topBouncedDomainsGmail: [
    { domain: 'example.com', count: 32 },
    { domain: 'test.org', count: 18 },
    { domain: 'randommail.net', count: 12 },
    { domain: 'newsletter-bounce.com', count: 8 },
    { domain: 'campaign-err.com', count: 5 }
  ],
  topBouncedDomainsOutlook: [
    { domain: 'marketing.com', count: 21 },
    { domain: 'promo-updates.net', count: 14 },
    { domain: 'bounces-r-us.org', count: 6 },
    { domain: 'hello-world.com', count: 4 }
  ],
  topBouncedDomainsYahoo: [
    { domain: 'yahoo.com', count: 15 },
    { domain: 'ymail.com', count: 8 },
    { domain: 'rocketmail.com', count: 3 }
  ],
  topSpamDomains: [
    { domain: 'gmail.com', count: 420 },
    { domain: 'hotmail.com', count: 310 },
    { domain: 'yahoo.com', count: 150 },
    { domain: 'aol.com', count: 85 }
  ],
  blockedDomains: [
    { domain: 'fake-domain123.com', count: 1 },
    { domain: 'not-a-real-site.org', count: 1 },
    { domain: 'invalid-email-host.net', count: 1 }
  ],
  topRecipientEmailsError: [
    { email: 'billing@acme-roofing.example', count: 15 },
    { email: 'info@hvac-services.example', count: 12 },
    { email: 'sales@signal-media.example', count: 10 },
    { email: 'jane.doe@example.com', count: 8 },
    { email: 'support@benefits-portal.example', count: 7 },
    { email: 'alex@startup-demo.example', count: 5 },
    { email: 'contact@cooling-pros.example', count: 4 },
    { email: 'john.smith@example.com', count: 4 },
    { email: 'team@marketing-agency.example', count: 3 },
    { email: 'typo-user@gamil.example', count: 2 }
  ],
  topRecipientDomainsError: [
    { domain: 'gmail.com', count: 120 },
    { domain: 'yahoo.com', count: 45 },
    { domain: 'outlook.com', count: 34 },
    { domain: 'hotmail.com', count: 22 },
    { domain: 'aol.com', count: 15 },
    { domain: 'icloud.com', count: 12 },
    { domain: 'protonmail.com', count: 8 },
    { domain: 'zoho.com', count: 5 },
    { domain: 'mail.com', count: 4 },
    { domain: 'yandex.com', count: 3 }
  ],
  topSenderEmailsVolume: [
    { email: 'newsletter@demo-company.example', count: 9120 },
    { email: 'sales@demo-company.example', count: 6410 },
    { email: 'support@demo-company.example', count: 4870 },
    { email: 'billing@demo-company.example', count: 2330 },
    { email: 'hr@demo-company.example', count: 1925 }
  ],
  historicalData: Array.from({ length: 30 }).map((_, i) => {
    const date = new Date();
    date.setDate(date.getDate() - (29 - i));
    const sent = Math.floor(Math.random() * 5000) + 15000;
    return {
      date: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      sent: sent,
      bounces: Math.floor(sent * 0.01),
      deferred: Math.floor(sent * 0.005),
      gmail: Math.floor(sent * 0.005),
      yahoo: Math.floor(sent * 0.002),
      outlook: Math.floor(sent * 0.001),
      invalid: Math.floor(sent * 0.008),
      spam: Math.floor(sent * 0.0005)
    };
  })
};

// Demo rows for the log pages (/api/logs). Deterministic, all addresses fake.
const DEMO_SENDERS = ['newsletter', 'sales', 'support', 'billing', 'hr', 'info', 'marketing', 'noreply'];
const DEMO_REASONS = {
  bounced: ['550 5.1.1 The email account that you tried to reach does not exist', '552 5.2.2 Mailbox full', '554 5.7.1 Message rejected as spam'],
  deferred: ['421 4.7.0 Try again later, closing connection', '451 4.7.1 Greylisted, please try again', '450 4.2.0 Temporary rate limit']
};
const PROVIDER_DOMAIN = { gmail: 'gmail.com', yahoo: 'yahoo.com', outlook: 'outlook.com', other: 'customer-mail.example' };

mockData.buildMockLogs = (type = 'errors', search = '') => {
  const now = Date.now();
  let rows;
  if (type === 'sender_volume') {
    rows = DEMO_SENDERS.map((name, i) => {
      const sent = 9000 - i * 1100;
      return { email: `${name}@demo-company.example`, count: sent + 40 - i * 3, sent_count: sent, bounced_count: 25 - i * 2, deferred_count: 15 - i };
    });
  } else {
    rows = Array.from({ length: 25 }).map((_, i) => {
      const status = type === 'sent' ? 'sent' : (i % 3 === 0 ? 'deferred' : 'bounced');
      const domain = PROVIDER_DOMAIN[type] || ['gmail.com', 'yahoo.com', 'outlook.com', 'customer-mail.example'][i % 4];
      const reasons = DEMO_REASONS[status] || ['250 2.0.0 OK queued'];
      return {
        date: new Date(now - i * 7 * 60000).toISOString().replace('T', ' ').substring(0, 19),
        queue_id: (0xA1B2C3 + i * 977).toString(16).toUpperCase(),
        email: `user${i + 1}@${domain}`,
        status,
        reason: type === 'spam' || type === 'outgoing_spam' ? '554 5.7.1 Message rejected as spam' : reasons[i % reasons.length]
      };
    });
  }
  if (search) rows = rows.filter(r => r.email.includes(String(search).toLowerCase()));
  return rows;
};

module.exports = mockData;
