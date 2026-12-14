export const FRAUD_CATEGORIES = [
  'All',
  'Messaging & Email',
  'Payments & Banking',
  'Jobs & Rewards',
  'Web & Social',
]

export const FRAUDS_DATA = [
  {
    id: 'phishing-scams',
    title: 'Phishing Scams',
    category: 'Messaging & Email',
    iconName: 'MailWarning',
    riskLevel: 'High Risk',
    shortExplanation:
      'Fraudulent emails, SMS, or messages pretending to be from trusted banks, government services, or known companies to steal login or banking details.',
    howItHappens:
      'Scammers send urgent alerts claiming your account is suspended, KYC is overdue, or a delivery failed. They include a link leading to a fake lookalike login page that captures whatever details you type.',
    warningSigns: [
      'Urgent language threatening immediate account closure or legal penalty.',
      'Misspelled sender email addresses or unfamiliar domain extensions.',
      'Generic greetings like "Dear Customer" instead of your actual name.',
      'Links asking you to log in, update KYC, or enter card details immediately.',
    ],
    fictionalExample:
      'Fictional Example: You receive an SMS from an unknown mobile number: "ALERT: Your ABC National Bank account will be frozen in 2 hours. Update KYC now at abc-kyc-update.example.invalid". Clicking it opens a fake bank login screen asking for your password and PIN.',
    preventionTips: [
      'Never click login links inside unexpected SMS, WhatsApp, or email messages.',
      'Open your bank’s official app or type its official web address directly in your browser.',
      'Check the sender address carefully before trusting any alert.',
      'Contact your bank using the official number printed on the back of your debit card.',
    ],
  },
  {
    id: 'fake-customer-care',
    title: 'Fake Customer Care Scams',
    category: 'Payments & Banking',
    iconName: 'PhoneOff',
    riskLevel: 'High Risk',
    shortExplanation:
      'Fraudsters post fake helpline numbers online and pretend to be customer support agents to trick callers into sharing OTPs or installing screen-sharing apps.',
    howItHappens:
      'People search online for a bank, courier, or payment app helpline and call a fake number listed on unverified sites or maps. The scammer acts polite, claims to process a refund, and asks the victim to install a remote-access app or share a screen/OTP.',
    warningSigns: [
      'The caller asks you to download remote screen-sharing software.',
      'They ask you to read out an OTP, card CVV, or UPI PIN to "verify" a refund.',
      'The helpline number was found through a random web search or social media comment rather than the official app.',
      'They pressure you to act quickly without consulting anyone.',
    ],
    fictionalExample:
      'Fictional Example: Riya searches online for a courier company’s support number to track a delayed parcel. The person who answers asks her to install a remote-control app and make a "₹5 verification payment" to release the parcel, intending to view her banking screen.',
    preventionTips: [
      'Always find customer care numbers only inside the official app or official company website.',
      'Never install remote-access or screen-sharing apps on an unknown caller’s instructions.',
      'Remember that genuine support executives never ask for your OTP, PIN, or full card CVV.',
      'Hang up immediately if a caller pressures you to transfer money for a refund.',
    ],
  },
  {
    id: 'fake-job-internship',
    title: 'Fake Job and Internship Offers',
    category: 'Jobs & Rewards',
    iconName: 'Briefcase',
    riskLevel: 'Medium-High Risk',
    shortExplanation:
      'Deceptive job or internship offers promising high pay for minimal work, designed to extract registration fees or personal identity documents.',
    howItHappens:
      'Scammers contact students or job seekers via messaging apps or unofficial emails with guaranteed remote jobs or internships at well-known companies. Before onboarding, they demand fees for training, laptop delivery, security deposits, or document verification.',
    warningSigns: [
      'Unusually high salary or stipend offered with no real interview process.',
      'Requests to pay a "registration fee", "security deposit", or "training fee".',
      'Offer letters sent from free personal email accounts instead of official company domains.',
      'Simple copy-paste or "like/review" tasks promising instant daily payouts.',
    ],
    fictionalExample:
      'Fictional Example: Aarav receives a message offering a ₹45,000/month part-time remote internship at a major tech brand without any interview. The sender asks for ₹2,500 via UPI as a "refundable ID card and starter kit fee" before the first paycheck.',
    preventionTips: [
      'Legitimate employers do not charge applicants money to offer a job or internship.',
      'Verify openings on the company’s official careers website before applying or responding.',
      'Never share Aadhaar, PAN, or bank passbook photos with unverified recruiters.',
      'Consult college placement cells or trusted mentors when an offer sounds too good to be true.',
    ],
  },
  {
    id: 'lottery-prize-scams',
    title: 'Lottery and Prize Scams',
    category: 'Jobs & Rewards',
    iconName: 'Gift',
    riskLevel: 'Medium-High Risk',
    shortExplanation:
      'Messages claiming you won a cash prize, smartphone, or lottery you never entered, followed by demands for taxes or processing charges.',
    howItHappens:
      'Victims receive congratulatory messages or calls claiming they were randomly selected for a huge reward. To release the prize, the scammer demands advance payments for "GST", "customs clearance", or "processing fees", or collects bank details to steal funds.',
    warningSigns: [
      'You are told you won a contest, draw, or lottery that you never participated in.',
      'You must pay an upfront fee or share bank credentials to unlock the prize.',
      'Poor grammar, fake official stamps, or pressure to claim within hours.',
      'Requests to keep the prize confidential until fees are paid.',
    ],
    fictionalExample:
      'Fictional Example: An email declares that your phone number won ₹10,00,000 in an "International Digital Lucky Draw". To claim it, you are asked to transfer ₹4,999 toward "government tax clearance" first.',
    preventionTips: [
      'You cannot win a lottery or competition that you never entered.',
      'Never pay money in advance to receive a prize or gift.',
      'Delete and block suspicious prize notifications without replying.',
      'Warn family members—especially seniors and students—about fake lucky-draw calls.',
    ],
  },
  {
    id: 'upi-payment-scams',
    title: 'UPI and Online Payment Scams',
    category: 'Payments & Banking',
    iconName: 'QrCode',
    riskLevel: 'Critical Risk',
    shortExplanation:
      'Tricks using fake payment collect requests, QR codes, or spoofed payment screenshots to make users unknowingly send money instead of receiving it.',
    howItHappens:
      'Scammers posing as buyers on online marketplaces send a QR code or a UPI "Collect Request" claiming you must scan it or enter your UPI PIN to receive payment. In reality, entering your UPI PIN always debits money from your account.',
    warningSigns: [
      'Someone asks you to scan a QR code or enter your UPI PIN to receive money.',
      'You receive an unexpected "Pay" or "Approve Request" popup instead of a credit alert.',
      'A buyer rushes you to check a screenshot instead of waiting for your actual bank SMS.',
      'A message claims "Cashback credited—enter PIN to claim into bank".',
    ],
    fictionalExample:
      'Fictional Example: Neha lists an old study table for sale online. A buyer agrees immediately without bargaining and sends a QR code saying, "Scan this and enter your UPI PIN to accept ₹3,000." In reality, scanning and entering a PIN would deduct ₹3,000 from Neha’s account.',
    preventionTips: [
      'Receiving money NEVER requires scanning a QR code or entering your UPI PIN.',
      'Read every UPI prompt carefully—check whether it says "Paying to" or "Requesting money".',
      'Always verify incoming payments in your official bank statement or app balance, not via screenshots.',
      'Decline and block unknown UPI payment requests immediately.',
    ],
  },
  {
    id: 'otp-pin-password-scams',
    title: 'OTP, PIN and Password Scams',
    category: 'Payments & Banking',
    iconName: 'KeyRound',
    riskLevel: 'Critical Risk',
    shortExplanation:
      'Social engineering attempts where scammers invent excuses to make you reveal One-Time Passwords (OTPs), ATM PINs, or account passwords.',
    howItHappens:
      'A caller or contact claims an OTP was sent to your phone "by mistake" and begs for it, or pretends to be a bank officer verifying a card upgrade, blocking request, or reward points redemption.',
    warningSigns: [
      'Anyone—friend, stranger, or supposed bank staff—asks you to read back a 4- or 6-digit OTP.',
      'A caller claims they need your PIN to cancel an unauthorized transaction.',
      'The SMS carrying the OTP clearly mentions a transaction, login, or password reset you did not start.',
      'Sudden emotional urgency ("Please help, my account is stuck!").',
    ],
    fictionalExample:
      'Fictional Example: A stranger texts, "Hi, I mistakenly typed your mobile number while registering. Can you please forward the 6-digit code you just received?" That code is actually a password-reset OTP for your own email or wallet account.',
    preventionTips: [
      'Never share any OTP, ATM PIN, UPI PIN, CVV, or password with anyone under any circumstance.',
      'Read the full text of every OTP message before acting—check what action it authorizes.',
      'Do not share OTPs even if the caller knows your name, card last digits, or address.',
      'Change your password immediately if you receive unsolicited login OTPs.',
    ],
  },
  {
    id: 'fake-websites-links',
    title: 'Fake Websites and Suspicious Links',
    category: 'Web & Social',
    iconName: 'Link2Off',
    riskLevel: 'High Risk',
    shortExplanation:
      'Cloned websites and shortened links crafted to mimic official portals, banks, or government websites to steal credentials or install harmful files.',
    howItHappens:
      'Attackers register domain names with tiny spelling swaps (like replacing "o" with "0" or adding "-verify") and share shortened URLs via ads or chat groups. Visiting and submitting forms hands data directly to attackers.',
    warningSigns: [
      'Subtle typos in the web address (e.g., extra hyphens, wrong spelling, or unusual endings).',
      'Shortened URLs from unknown sources hiding the true destination.',
      'Pages with broken links, missing privacy policies, or aggressive countdown timers.',
      'Requests to download an ".apk" file outside official app stores.',
    ],
    fictionalExample:
      'Fictional Example: A viral message advertises "Free Govt Laptop Registration" at a link resembling an official portal (e.g., `gov-scheme-portal.example.invalid`). The site asks for bank account details and a ₹100 processing fee.',
    preventionTips: [
      'Inspect the full web address carefully before entering any personal or login details.',
      'Use official government portals ending in verified domains (such as `.gov.in` in India) and official app stores.',
      'Avoid installing apps from unknown links sent over chat or SMS.',
      'Bookmark frequently used banking and service sites instead of searching for them every time.',
    ],
  },
  {
    id: 'social-media-impersonation',
    title: 'Social Media Impersonation',
    category: 'Web & Social',
    iconName: 'UserX',
    riskLevel: 'Medium-High Risk',
    shortExplanation:
      'Scammers clone a friend’s, relative’s, or public figure’s profile photo and name to message contacts asking for emergency money transfers or OTPs.',
    howItHappens:
      'Fraudsters copy publicly visible photos and bio details from social media to create a duplicate account—or hijack an existing one. They then message friends pretending to face a medical or travel emergency and ask for quick UPI transfers.',
    warningSigns: [
      'A friend messages from a "new account" or unusual number urgently asking for money.',
      'They refuse to take a voice or video call, claiming their microphone is broken or they are in a meeting.',
      'The UPI ID or bank account name belongs to an unfamiliar third person.',
      'Requests for money or "help verifying my account by sending a code".',
    ],
    fictionalExample:
      'Fictional Example: You get a direct message from a profile using your cousin’s exact photo and name: "Hey, my wallet got stolen at the station! Please send ₹4,000 to my friend’s UPI right now, I’ll pay you back tonight."',
    preventionTips: [
      'Always verify emergency money requests by calling the person directly on their known phone number.',
      'Check if the recipient’s banking name matches your friend before confirming any payment.',
      'Set your social media profiles to private and limit who can view your friend list and photos.',
      'Enable two-factor authentication (2FA) on all social media accounts.',
    ],
  },
  {
    id: 'online-shopping-scams',
    title: 'Online Shopping Scams',
    category: 'Web & Social',
    iconName: 'ShoppingBag',
    riskLevel: 'Medium Risk',
    shortExplanation:
      'Fake online stores and social media ads offering branded gadgets or clothing at unrealistically low prices, taking advance payments without delivering.',
    howItHappens:
      'Scammers run flashy ads on social media offering 80–90% discounts on popular electronics or fashion. The checkout forces prepaid UPI or card payment—often disabling Cash on Delivery—and either never ships anything or ships worthless items.',
    warningSigns: [
      'Prices drastically lower than everywhere else (e.g., flagship smartphones for a fraction of retail price).',
      'No Cash on Delivery option, or push to pay via personal UPI ID over WhatsApp.',
      'Missing physical address, fake customer reviews, or newly created website.',
      'Aggressive "Only 2 left—offer ends in 5 minutes!" pressure.',
    ],
    fictionalExample:
      'Fictional Example: An ad on a social feed promotes "Branded Wireless Earbuds at ₹299 (90% Off Today Only)". After paying ₹299 through an unfamiliar link, the website disappears and no order confirmation arrives.',
    preventionTips: [
      'Shop on established, reputable platforms or official brand websites.',
      'Be skeptical of deals that look dramatically cheaper than normal market prices.',
      'Verify seller ratings, return policies, and contact details before ordering.',
      'Avoid transferring money directly to personal UPI IDs or bank accounts for store orders.',
    ],
  },
]
