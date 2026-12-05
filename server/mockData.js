const mockData = {
  totalBounces: 207,
  gmailBounces: 112,
  outlookBounces: 45,
  yahooBounces: 30,
  totalSent: 24655,
  totalDelivered: 24359,
  totalDeferred: 47,
  totalInvalid: 12,
  activeQueue: 18,
  totalSpam: 0,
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

module.exports = mockData;
