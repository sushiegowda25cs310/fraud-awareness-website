export const GOLDEN_RULES = [
  {
    number: '01',
    rule: 'Never share your OTP.',
    detail: 'One-Time Passwords authorize logins and money transfers. No genuine bank or service ever needs you to read them aloud.',
  },
  {
    number: '02',
    rule: 'Never share your UPI PIN.',
    detail: 'Your UPI PIN is strictly for sending money—never for receiving funds, claiming cashback, or verifying refunds.',
  },
  {
    number: '03',
    rule: 'Never trust unknown links.',
    detail: 'Avoid clicking links in unexpected SMS, WhatsApp messages, or emails claiming urgent account blocks or prizes.',
  },
  {
    number: '04',
    rule: 'Always verify before paying.',
    detail: 'Double-check the recipient name, UPI ID, and amount—and call friends directly if they message asking for urgent money.',
  },
  {
    number: '05',
    rule: 'Report suspicious activity.',
    detail: 'If you notice financial fraud or suspicious activity, inform your bank and report promptly at cybercrime.gov.in or helpline 1930.',
  },
]

export const SAFETY_CATEGORIES = [
  {
    id: 'payment-safety',
    title: 'Payment Safety',
    iconName: 'Wallet',
    subtitle: 'Protect every UPI, card, and bank transfer you make.',
    tips: [
      'Verify the recipient before making payments.',
      'Never approve unknown payment requests.',
      'Remember that receiving money does not require entering your UPI PIN.',
      'Check transaction details before confirming.',
    ],
    extraNote:
      'Always confirm credit alerts directly inside your official banking or UPI app rather than trusting forwarded payment screenshots.',
  },
  {
    id: 'password-account-safety',
    title: 'Password and Account Safety',
    iconName: 'Lock',
    subtitle: 'Keep your email, banking, and digital accounts locked tight.',
    tips: [
      'Use strong and unique passwords.',
      'Never share OTPs, PINs or passwords.',
      'Enable two-factor authentication where available.',
      'Avoid reusing passwords.',
    ],
    extraNote:
      'Consider a passphrase made of unrelated words and numbers, and update passwords immediately if a service reports a breach.',
  },
  {
    id: 'link-website-safety',
    title: 'Link and Website Safety',
    iconName: 'GlobeLock',
    subtitle: 'Spot cloned web pages and deceptive urgent alerts before clicking.',
    tips: [
      'Avoid clicking unknown links.',
      'Verify website addresses.',
      'Prefer official websites and applications.',
      'Be careful with messages demanding immediate action.',
    ],
    extraNote:
      'Look closely at spelling in web addresses (for example, swapped letters or extra words) before typing any personal information.',
  },
  {
    id: 'social-media-safety',
    title: 'Social Media Safety',
    iconName: 'ShieldUser',
    subtitle: 'Defend your identity and avoid impersonation traps online.',
    tips: [
      'Avoid sharing excessive personal information.',
      'Verify suspicious messages.',
      'Use privacy settings.',
      'Be cautious of unknown profiles.',
    ],
    extraNote:
      'Avoid posting phone numbers, home addresses, birthdates, or travel schedules publicly where scammers can misuse them.',
  },
  {
    id: 'senior-citizen-safety',
    title: 'Senior Citizen Safety',
    iconName: 'HeartHandshake',
    subtitle: 'Clear, calm habits to keep older adults safe from phone and tech scams.',
    tips: [
      'Be careful with unexpected calls claiming to be from banks or government offices.',
      'Never share confidential banking information.',
      'Ask a trusted person for help when uncertain.',
      'Never install remote-access applications at an unknown caller’s request.',
    ],
    extraNote:
      'Remember: it is always okay to hang up politely, take your time, and verify with a family member or by visiting your local bank branch.',
  },
]
