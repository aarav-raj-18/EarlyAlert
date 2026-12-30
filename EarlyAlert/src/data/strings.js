export const STRINGS = {
  app: {
    name: 'EarlyAlert',
    tagline: 'Community symptom awareness by pincode',
    nav: {
      home: 'Home',
      report: 'Report',
      tips: 'Tips',
      about: 'About',
      login: 'Login',
      portal: 'Portal',
    },
    footerDisclaimer:
      'Awareness tool only — self-reported and unverified. Not a medical diagnosis.',
    emergencyShortcut: 'Emergency: 112',
  },

  home: {
    eyebrow: 'HackTheCure 2026 · Disease Detection & Prevention',
    headline: 'Spot rising symptoms in your area early',
    subtitle:
      'Check anonymous community symptom totals for your pincode, see the local alert level, and take precautions sooner.',
    reportButton: 'Report Symptoms',
    searchTitle: 'Check your pincode',
    searchDescription:
      'Enter a 6-digit Indian pincode to view the last 24 hours and 7 days of community totals.',
    privacyLine: 'No name. No phone number. No GPS.',
    demoHintTitle: 'Try sample demo pincodes',
    demoHintSubtitle: 'After running supabase/seed.sql in Supabase:',
    demoPins: [
      { pin: '800001', label: '800001 · High alert' },
      { pin: '800002', label: '800002 · Medium alert' },
      { pin: '800003', label: '800003 · Low alert' },
    ],
    howItWorksTitle: 'How EarlyAlert helps',
    steps: [
      {
        title: 'Anonymous report',
        body: 'Select symptoms and your pincode in under 30 seconds. No account or phone number needed.',
      },
      {
        title: 'Community totals',
        body: 'Individual reports stay private. Areas only show symptom breakdowns at 5+ reports in 24 hours.',
      },
      {
        title: 'Early precautions',
        body: 'Spot unusual rises earlier and read practical prevention tips matched to the top symptoms.',
      },
    ],
    whoUsesTitle: 'Built for everyday communities',
    audiences: [
      {
        title: 'Students',
        body: 'Check your school, college, or hostel area before symptoms spread.',
      },
      {
        title: 'Parents',
        body: 'Decide when to take extra care with hygiene, rest, and doctor visits.',
      },
      {
        title: 'Volunteers',
        body: 'Notice rising clusters early and share basic awareness tips locally.',
      },
    ],
  },

  pincodeSearch: {
    label: '6-digit pincode',
    placeholder: 'e.g. 800001',
    button: 'Check my area',
    invalidError: 'Enter a valid 6-digit pincode (cannot start with 0).',
  },

  report: {
    title: 'Report Symptoms',
    subtitle:
      'Share what symptoms you or your household are noticing today. Takes under 30 seconds.',
    privacyNote: 'No name. No phone number. No GPS.',
    fields: {
      pincode: 'Pincode',
      pincodeRequired: 'Required',
      pincodePlaceholder: 'e.g. 800001',
      pincodeHint: '6 digits, cannot start with 0.',
      pincodeError: 'Enter a valid 6-digit pincode (cannot start with 0).',
      locality: 'Locality',
      localityOptional: 'Optional',
      localityPlaceholder: 'e.g. Kankarbagh',
      localityHint: 'Max 60 characters. Stored for internal context, never displayed publicly.',
      ageGroup: 'Age group',
      ageGroupOptional: 'Optional',
      symptoms: 'Symptoms',
      symptomsRequired: 'Select at least one',
      symptomsError: 'Select at least one symptom.',
      onset: 'When did symptoms start?',
      onsetOptional: 'Optional',
    },
    emergencyTitle: 'Please get medical help now. Emergency: 112.',
    emergencyBody:
      'Breathing difficulty can be serious. Please contact a doctor or call 112 right away.',
    consent: 'My report will be added to public area totals.',
    submitButton: 'Submit anonymous report',
    submittingButton: 'Submitting...',
    alreadyReported: 'You have already reported today.',
    submitError: 'Could not submit. Please try again.',
    notConfigured:
      'Supabase is not configured yet. Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to .env.local and restart the dev server.',
  },

  dashboard: {
    eyebrow: 'Area summary',
    backHome: 'Check another pincode',
    reportHere: 'Report in this area',
    shareButton: 'Share',
    shareCopied: 'Link copied!',
    shareFailed: 'Could not copy link. Copy it from the address bar.',
    demoBannerTitle: 'Demo data',
    demoBannerBody:
      'This area includes seeded demo reports for HackTheCure 2026 testing and preview.',
    count24hLabel: 'Last 24 hours',
    count7dLabel: 'Last 7 days',
    countUnit: 'reports',
    countUnitSingular: 'report',
    chartTitle: 'Symptoms in the last 24 hours',
    chartSubtitle: 'Sorted highest first. People can select multiple symptoms per report.',
    mapTitle: 'Approximate pincode map',
    mapSubtitle: 'Shown from approximate pincode centre points — no GPS is collected.',
    mapNote:
      'Approximate pincode coordinates only (not exact homes or GPS). Verify points before public launch.',
    noBreakdownTitle: 'Breakdown hidden below 5 reports',
    noBreakdownBody:
      'For privacy and meaningful totals, symptom charts only appear when at least 5 reports are submitted in the last 24 hours.',
    tipsTitle: 'Tips for the top 3 symptoms',
    tipsSubtitle: 'Basic prevention guidance — review all tips anytime.',
    allTipsLink: 'View all prevention tips',
    disclaimer: 'Self-reported and unverified. Not a diagnosis.',
    loadingTitle: 'Loading area summary...',
    loadingBody: 'Fetching the latest community totals for this pincode.',
    invalidTitle: 'Invalid pincode',
    invalidBody:
      'Please enter a valid 6-digit pincode that does not start with 0.',
    errorTitle: 'Could not load this area',
    errorBody: 'A network error occurred while fetching area totals. Please try again.',
    notConfiguredTitle: 'Supabase not configured',
    notConfiguredBody:
      'Add your VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY values to .env.local, run supabase/schema.sql, and restart the dev server.',
    retryButton: 'Try again',
    levels: {
      no_data: {
        label: 'Not enough data',
        shortLabel: 'No data',
        message: 'Not enough reports yet to show a trend.',
      },
      low: {
        label: 'Low alert',
        shortLabel: 'Low',
        message: 'No unusual rise in reports. Keep up normal hygiene.',
      },
      medium: {
        label: 'Medium alert',
        shortLabel: 'Medium',
        message: 'Reports are rising. Take basic precautions.',
      },
      high: {
        label: 'High alert',
        shortLabel: 'High',
        message:
          'Reports are rising sharply. Take precautions and see a doctor if unwell.',
      },
    },
    thresholdsNote: 'These are demo thresholds, not medically validated.',
  },

  tips: {
    eyebrow: 'Prevention & care',
    title: 'Prevention Tips',
    subtitle:
      'Practical steps grouped by symptom type. Always consult a qualified doctor for medical advice.',
    doctorReviewNote: 'A doctor should review these tips before public launch.',
    ctaButton: 'Report Symptoms',
  },

  about: {
    eyebrow: 'Transparency & methodology',
    title: 'About EarlyAlert',
    subtitle:
      'EarlyAlert is a mobile-first community awareness tool for anonymous symptom reporting by pincode. It helps neighbours spot unusual rises early — it is not a diagnostic tool.',
    highlights: [
      { value: '< 30s', label: 'Anonymous report time' },
      { value: '5+', label: 'Reports before breakdown shows' },
      { value: '0', label: 'Accounts, GPS, or trackers' },
    ],
    missionEyebrow: 'Purpose',
    missionTitle: 'Why EarlyAlert exists',
    missionCards: [
      {
        tone: 'problem',
        title: 'The problem',
        body: 'Early symptom clusters often go unnoticed because people visit a clinic late and have no simple way to see if similar symptoms are rising nearby.',
      },
      {
        tone: 'approach',
        title: 'The approach',
        body: 'By combining quick, anonymous pincode reports into public totals, EarlyAlert surfaces local trends early so residents can take basic precautions sooner.',
      },
    ],
    alertEyebrow: 'Method',
    alertSectionTitle: 'How the alert level works',
    alertSectionIntro:
      'Each pincode compares the last 24 hours of reports against its recent baseline. Rules are evaluated top to bottom, and the first matching level is shown:',
    formulaItems: [
      {
        term: 'current',
        desc: 'Total reports in this pincode during the last 24 hours.',
      },
      {
        term: 'baseline',
        desc: 'Daily average of the 7 days before that, with a minimum value of 3.',
      },
    ],
    alertExamplePrefix: 'Example:',
    alertRules: [
      {
        key: 'no_data',
        header: 'Rule 1 · Not enough data',
        fillPercent: 18,
        rule: 'current < 5',
        message: 'Not enough reports yet to show a trend.',
        example: '3 reports in 24h → Not enough data (symptom chart stays hidden).',
      },
      {
        key: 'high',
        header: 'Rule 2 · ▲ High alert',
        fillPercent: 100,
        rule: 'current >= 20 and current >= 2 × baseline',
        message:
          'Reports are rising sharply. Take precautions and see a doctor if unwell.',
        example: '25 reports with baseline 3 → High alert (demo pincode 800001).',
      },
      {
        key: 'medium',
        header: 'Rule 3 · ◆ Medium alert',
        fillPercent: 58,
        rule: 'current >= 10 and current >= 1.5 × baseline',
        message: 'Reports are rising. Take basic precautions.',
        example: '12 reports with baseline 3 → Medium alert (demo pincode 800002).',
      },
      {
        key: 'low',
        header: 'Rule 4 · ● Low alert',
        fillPercent: 32,
        rule: 'otherwise',
        message: 'No unusual rise in reports. Keep up normal hygiene.',
        example: '6 reports with baseline 3 → Low alert (demo pincode 800003).',
      },
    ],
    thresholdsNote: 'These are demo thresholds, not medically validated.',
    dataEyebrow: 'Your data',
    dataSectionTitle: 'Privacy & data transparency',
    dataSectionIntro:
      'EarlyAlert is designed to collect the minimum needed for area-level awareness while keeping individuals anonymous.',
    storedTitle: 'What is stored',
    dataItems: [
      '6-digit pincode and selected symptom keys',
      'Optional age group (0-12, 13-18, 19-40, 41-60, 60+) and symptom onset window',
      'Optional locality text (max 60 characters) — never displayed on any public page',
      'A random anonymous browser token (UUID) kept in LocalStorage solely to limit reports to 1 per 24 hours',
      'Timestamp of submission and whether the row is seeded demo data',
    ],
    notStoredTitle: 'Never collected',
    notStoredItems: [
      'No user accounts, login, or passwords',
      'No names, email addresses, or phone numbers',
      'No GPS coordinates or device location tracking',
      'No analytics, cookies for ads, or third-party trackers',
    ],
    securityCalloutTitle: 'Database locked down by design',
    securityCalloutPrefix:
      'Row Level Security is enabled and direct table reads are blocked. The public API key can only call the',
    securityCalloutMiddle: 'and',
    securityCalloutSuffix: 'RPC functions.',
    limitsEyebrow: 'Honesty',
    limitsSectionTitle: 'Limits & what comes next',
    limitsTitle: 'Known limits of the tool',
    limitsItems: [
      'Clearing browser storage bypasses the 24-hour device limit.',
      'Reports are self-reported and unverified, so entries can be inaccurate or faked.',
      'Alert thresholds are demo values and have not been medically validated.',
      'EarlyAlert does not diagnose illness, replace a doctor, or provide emergency dispatch.',
    ],
    roadmapTitle: 'Planned next steps',
    roadmapItems: [
      'CAPTCHA protection',
      'Server-side rate limits',
      'Doctor-reviewed alert thresholds',
      'Hindi & English toggle',
      'Time filters & trend lines',
      'Expanded pincode heat map',
    ],
    faqEyebrow: 'FAQ',
    faqTitle: 'Common questions',
    faqs: [
      {
        question: 'Why are symptom charts hidden below 5 reports?',
        answer:
          'Showing a breakdown for 1 to 4 reports could make individual submissions easy to guess and is not enough data to suggest a real trend.',
      },
      {
        question: 'Is my locality name shown to other people?',
        answer:
          'No. The optional locality field (max 60 characters) is stored only for internal context and is never displayed on any public page or summary.',
      },
      {
        question: 'Why can I only submit once every 24 hours?',
        answer:
          'To reduce accidental duplicates and keep community totals more meaningful, each browser keeps a random UUID token that enforces a 24-hour cooldown.',
      },
      {
        question: 'Can EarlyAlert diagnose what illness I have?',
        answer:
          'No. EarlyAlert only tracks self-reported symptom counts by pincode for community awareness. Always consult a qualified doctor for medical advice.',
      },
    ],
    emergencyTitle: 'Need urgent medical help?',
    emergencyNote:
      'For urgent symptoms like breathing difficulty, seek medical help immediately or call 112.',
    checkAreaButton: 'Check a pincode',
  },

  login: {
    eyebrow: 'Coordinator & demo access',
    title: 'Sign in to EarlyAlert',
    subtitle:
      'Optional login for community coordinators or hackathon reviewers to view the live pincode overview.',
    anonymousNoteTitle: 'Public reporting stays anonymous',
    anonymousNoteBody:
      'Residents never need an account, email, phone number, or login to submit symptoms.',
    anonymousReportLink: 'Submit an anonymous report',
    emailLabel: 'Email address',
    emailPlaceholder: 'you@example.com',
    emailError: 'Enter a valid email address.',
    passwordLabel: 'Password',
    passwordPlaceholder: 'Enter your password',
    passwordError: 'Enter your password.',
    showPassword: 'Show',
    hidePassword: 'Hide',
    submitButton: 'Sign in',
    submittingButton: 'Signing in...',
    invalidCredentials: 'Invalid email or password. Please check and try again.',
    emailNotConfirmed:
      'This email is not confirmed yet. Enable "Auto Confirm User" or confirm the account in Supabase Auth.',
    genericError: 'Could not sign in right now. Please try again.',
    notConfigured:
      'Supabase is not configured yet. Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to .env.local.',
    securityNote:
      'Secured with Supabase Auth. No credentials are stored in frontend code.',
  },

  portal: {
    eyebrow: 'Coordinator portal',
    title: 'Live Area Overview',
    subtitle:
      'Real-time summary across monitored sample pincodes from your Supabase database.',
    signedInLabel: 'Signed in as',
    signOutButton: 'Sign out',
    refreshButton: 'Refresh totals',
    refreshingButton: 'Refreshing...',
    trackedTitle: 'Monitored pincodes',
    trackedSubtitle: 'Select any card to inspect its full symptom breakdown and prevention tips.',
    loadingText: 'Loading live area summaries...',
    errorText: 'Could not load live summaries. Please try again.',
    demoTag: 'Demo data',
    last24hLabel: '24h',
    last7dLabel: '7d',
    viewDetails: 'Open dashboard',
    quickActionsTitle: 'Quick actions',
    disclaimer:
      'All counts are self-reported, anonymous, and aggregated via get_area_summary.',
  },
}
