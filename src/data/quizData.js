export const QUIZ_QUESTIONS = [
  {
    id: 1,
    topic: 'UPI Safety',
    question:
      'Someone wants to buy an item you listed online and sends a QR code asking you to scan it and enter your UPI PIN to receive ₹2,000. What is true about this?',
    options: [
      'You must enter your UPI PIN whenever receiving more than ₹1,000.',
      'Scanning a QR code and entering your UPI PIN will actually SEND ₹2,000 out of your account.',
      'It is safe as long as the buyer sends a screenshot first.',
      'QR codes work both ways for sending and receiving money with a PIN.',
    ],
    correctIndex: 1,
    explanation:
      'Receiving money via UPI NEVER requires scanning a QR code or entering your UPI PIN. Entering a UPI PIN only authorizes money leaving your account.',
  },
  {
    id: 2,
    topic: 'OTP Protection',
    question:
      'A caller claiming to be from your bank says they need your 6-digit OTP to stop an unauthorized transaction. What should you do?',
    options: [
      'Share the OTP quickly so they can block the fraud.',
      'Share the OTP only if they know your full name.',
      'Refuse to share the OTP, hang up, and call your bank using its official number.',
      'Text the OTP to them instead of saying it aloud.',
    ],
    correctIndex: 2,
    explanation:
      'Genuine bank officials never ask for your OTP, PIN, or password. Fraudsters use that OTP to complete unauthorized logins or transactions.',
  },
  {
    id: 3,
    topic: 'Phishing & Suspicious Links',
    question:
      'You get an SMS from an unknown 10-digit number saying your electricity or bank account will be disconnected tonight unless you click a link immediately. What is this likely to be?',
    options: [
      'A routine automated bank reminder.',
      'A phishing scam trying to steal your login or payment information.',
      'A mandatory government update.',
      'A harmless promotional message you must reply "STOP" to.',
    ],
    correctIndex: 1,
    explanation:
      'Creating panic with urgent threats ("tonight" or "within 2 hours") and sending links from unknown numbers are classic signs of phishing.',
  },
  {
    id: 4,
    topic: 'Fake Customer Care',
    question:
      'What is the safest way to find the customer care number for your bank or payment app?',
    options: [
      'Search for the helpline on random blogs or social media comment sections.',
      'Call the first sponsored number that appears in an internet search without checking the website.',
      'Check inside the official app, official verified website, or the back of your bank card.',
      'Ask a stranger in an online group chat.',
    ],
    correctIndex: 2,
    explanation:
      'Scammers frequently plant fake helpline numbers online. Always use official apps, verified websites, or printed card numbers.',
  },
  {
    id: 5,
    topic: 'Remote-Access Apps',
    question:
      'A supposed tech-support agent asks you to install a remote-access / screen-sharing app on your phone to help process a refund. What is the correct action?',
    options: [
      'Install it so they can fix the issue faster.',
      'Never install remote-access apps on an unknown caller’s request—hang up immediately.',
      'Install it only while keeping Wi-Fi turned off.',
      'Allow screen sharing for 2 minutes only.',
    ],
    correctIndex: 1,
    explanation:
      'Remote-access apps allow scammers to watch your screen, read OTP notifications, and even control your banking apps.',
  },
  {
    id: 6,
    topic: 'Fake Job Offers',
    question:
      'An online recruiter offers you a high-paying internship with no interview and asks for ₹1,500 as a "refundable onboarding fee". What should you recognize?',
    options: [
      'Most top companies charge onboarding fees before interviews.',
      'This is a strong warning sign of a fake job/internship scam.',
      'Paying by UPI makes any job offer automatically verified.',
      'It is safe if the offer letter has a colorful logo.',
    ],
    correctIndex: 1,
    explanation:
      'Legitimate employers do not ask job applicants to pay money to get hired. Logos can easily be copied onto fake PDFs.',
  },
  {
    id: 7,
    topic: 'Social Media Impersonation',
    question:
      'A social media account using your close friend’s photo messages you asking for an urgent ₹5,000 transfer to an unfamiliar UPI ID. What should you do first?',
    options: [
      'Transfer the money immediately so your friend is not stuck.',
      'Reply on chat asking "Is this really you?" and pay if they say yes.',
      'Call your friend directly on their saved phone number to verify before sending any money.',
      'Send half the amount first as a test.',
    ],
    correctIndex: 2,
    explanation:
      'Scammers often clone profiles and imitate friends. Calling your friend on their real, saved phone number quickly exposes impersonation.',
  },
  {
    id: 8,
    topic: 'Password & Account Hygiene',
    question:
      'Which password practice provides the strongest protection for your online accounts?',
    options: [
      'Using your birthdate and name across all websites so you do not forget.',
      'Using a unique, strong password for every important account and enabling two-factor authentication (2FA).',
      'Saving your ATM PIN in your public social media bio.',
      'Sharing your email password with close acquaintances as a backup.',
    ],
    correctIndex: 1,
    explanation:
      'Unique passwords stop a breach on one site from compromising your other accounts, and 2FA adds a critical second layer of defense.',
  },
  {
    id: 9,
    topic: 'Online Shopping Safety',
    question:
      'Which of these is a major warning sign of a fake online shopping website?',
    options: [
      'Clear return policies and standard market pricing.',
      'Unbelievable 85–90% discounts on expensive brands, misspelled domain URLs, and forcing advance payment to a personal UPI ID.',
      'Offering multiple verified payment methods and official customer support.',
      'Having an HTTPS padlock icon on a well-known marketplace.',
    ],
    correctIndex: 1,
    explanation:
      'Unrealistically low prices paired with misspelled domains and requests to pay personal accounts instead of verified checkouts strongly indicate a shopping scam.',
  },
  {
    id: 10,
    topic: 'Cybercrime Reporting',
    question:
      'In India, which official national helpline number and portal are meant for reporting cyber financial fraud and cybercrime?',
    options: [
      'Helpline 1930 and https://cybercrime.gov.in/',
      'Any random helpline number found on social media posts.',
      'Private paid recovery websites promising instant refunds.',
      'Posting your bank details publicly on forums to ask for help.',
    ],
    correctIndex: 0,
    explanation:
      'In India, suspected cyber financial fraud should be reported promptly via the official helpline 1930 and the National Cyber Crime Reporting Portal (https://cybercrime.gov.in/), alongside contacting your bank.',
  },
]
