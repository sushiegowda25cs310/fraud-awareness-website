export const SCENARIOS_DATA = [
  {
    id: 'bank-kyc-sms',
    title: 'Urgent Bank Account Block Message',
    channel: 'SMS Alert',
    senderLabel: '+91-98XXXXXX12 (Unknown Number)',
    scenarioText:
      '"URGENT: Dear Customer, your bank account will be permanently blocked today at 5:00 PM due to incomplete KYC. Verify immediately at bank-kyc-help.example.invalid to avoid penalty."',
    question: 'What is the main suspicious sign in this message?',
    options: [
      {
        id: 'a',
        text: 'It creates artificial panic with a short deadline and uses an unofficial web link from a random phone number.',
        isCorrect: true,
      },
      {
        id: 'b',
        text: 'Banks only send KYC alerts on Sundays.',
        isCorrect: false,
      },
      {
        id: 'c',
        text: 'It is safe as long as you do not reply to the SMS.',
        isCorrect: false,
      },
    ],
    warningSigns: [
      'Sent from an ordinary 10-digit personal mobile number instead of an official bank sender ID.',
      'Creates panic ("permanently blocked today") so you click without thinking.',
      'Points to an unfamiliar external link rather than your bank’s official website or app.',
    ],
    correctAction:
      'Do not click the link or reply. Open your official banking app directly or call the helpline number printed on your debit card to check your KYC status.',
  },
  {
    id: 'fake-support-call',
    title: 'Helpful "Customer Care" Executive Call',
    channel: 'Phone Call',
    senderLabel: 'Caller from Unverified Web Search Number',
    scenarioText:
      'After searching online for a payment app’s customer care number, you call a listing. The agent says: "Sir/Madam, your refund of ₹1,250 is ready. Please install a screen-support app so I can guide you, then enter your UPI PIN to receive the refund."',
    question: 'Why should you immediately treat this call as a scam?',
    options: [
      {
        id: 'a',
        text: 'The refund amount is too small for customer care to handle.',
        isCorrect: false,
      },
      {
        id: 'b',
        text: 'Genuine support never asks you to install remote-access apps or enter a UPI PIN to receive a refund.',
        isCorrect: true,
      },
      {
        id: 'c',
        text: 'Customer care calls only work on landlines.',
        isCorrect: false,
      },
    ],
    warningSigns: [
      'Unverified helpline numbers from search engines or social comments are often planted by scammers.',
      'Asking you to install a remote-access/screen-sharing app lets them watch your passwords and OTPs.',
      'Asking for a UPI PIN to "receive" money—entering a PIN only ever sends money out.',
    ],
    correctAction:
      'Hang up immediately, do not install any remote-access app, and never enter your UPI PIN. Only use the "Help & Support" section inside the official app.',
  },
  {
    id: 'high-paying-job',
    title: 'Too-Good-To-Be-True Remote Job Offer',
    channel: 'Messaging App',
    senderLabel: 'HR_Recruiter_Official (Personal Account)',
    scenarioText:
      '"Congratulations! You are selected for a Work-From-Home Data Entry Internship paying ₹40,000/month for just 1 hour a day—no interview needed! Pay a ₹1,999 refundable security & laptop delivery fee via UPI to start tomorrow."',
    question: 'Which red flag proves this job offer is fraudulent?',
    options: [
      {
        id: 'a',
        text: 'Work-from-home internships are never available for students.',
        isCorrect: false,
      },
      {
        id: 'b',
        text: 'No legitimate employer asks candidates to pay an upfront "security fee" after zero interview for unrealistically easy high pay.',
        isCorrect: true,
      },
      {
        id: 'c',
        text: 'The job starts tomorrow instead of Monday.',
        isCorrect: false,
      },
    ],
    warningSigns: [
      'Unrealistic earnings (₹40,000/month for 1 hour a day) with no skill check or interview.',
      'Demanding an upfront registration, training, or security deposit.',
      'Sent from an unverified personal messaging account rather than a verified company email.',
    ],
    correctAction:
      'Never pay money to secure a job or internship. Block the sender and cross-check any opportunity on the official company careers page.',
  },
  {
    id: 'prize-winner-trap',
    title: 'Surprise Mega Lottery Notification',
    channel: 'Email / Chat',
    senderLabel: 'lucky.prize.desk@example.invalid',
    scenarioText:
      '"CONGRATULATIONS!! Your mobile number has won a Brand New Sedan & ₹5,00,000 Cash in our Mega Annual Draw! Claim within 24 hours by paying ₹3,500 toward processing and tax clearance."',
    question: 'What makes this message an obvious scam?',
    options: [
      {
        id: 'a',
        text: 'You cannot win a lottery you never entered, and real prizes never require you to send upfront processing fees.',
        isCorrect: true,
      },
      {
        id: 'b',
        text: 'The prize includes both a car and cash.',
        isCorrect: false,
      },
      {
        id: 'c',
        text: 'They gave you 24 hours instead of 48 hours.',
        isCorrect: false,
      },
    ],
    warningSigns: [
      'Claims you won a contest or lottery you never participated in.',
      'Demands advance payment for "taxes", "processing", or "courier charges".',
      'Uses artificial urgency ("claim within 24 hours") and an unofficial sender email.',
    ],
    correctAction:
      'Ignore, delete, and block the sender. Never transfer money or share bank account details to claim any surprise prize.',
  },
  {
    id: 'accidental-otp-request',
    title: 'Unknown Caller Requesting an OTP',
    channel: 'Phone Call + SMS',
    senderLabel: 'Unknown Caller',
    scenarioText:
      'You receive an SMS with a 6-digit verification code. Seconds later, an unknown caller says: "Excuse me, I accidentally typed your phone number while signing up for an online service. Could you please read out the 6-digit OTP you just got?"',
    question: 'How should you respond to this request?',
    options: [
      {
        id: 'a',
        text: 'Read out the OTP politely since it was probably an honest typing mistake.',
        isCorrect: false,
      },
      {
        id: 'b',
        text: 'Refuse to share the OTP—the caller is trying to hijack one of your accounts or authorize a payment using your code.',
        isCorrect: true,
      },
      {
        id: 'c',
        text: 'Share only the first three digits of the OTP.',
        isCorrect: false,
      },
    ],
    warningSigns: [
      'Scammers trigger password resets or payment logins on YOUR account, then trick you into handing over the OTP.',
      'Timing the phone call right after the SMS arrives is a classic social-engineering tactic.',
      'The OTP SMS itself usually warns "Do not share this code with anyone".',
    ],
    correctAction:
      'Never share any OTP with anyone—even if they claim it was sent by mistake. Check which service sent the SMS and change your password if needed.',
  },
  {
    id: 'suspicious-shopping-deal',
    title: '90% Off Flash Sale on Unknown Store',
    channel: 'Social Media Ad',
    senderLabel: 'mega-brand-outlet-sale.example.invalid',
    scenarioText:
      'A flashy social media ad advertises the latest ₹60,000 smartphone for just ₹4,999 ("Today Only – Stock Clearing!"). At checkout, Cash on Delivery is disabled and the page instructs you to pay via a personal UPI ID to confirm the order.',
    question: 'What reveals this online shopping offer as suspicious?',
    options: [
      {
        id: 'a',
        text: 'The unrealistically massive discount, newly invented website address, no Cash on Delivery, and request to pay a personal UPI ID.',
        isCorrect: true,
      },
      {
        id: 'b',
        text: 'The store is holding a stock-clearing sale.',
        isCorrect: false,
      },
      {
        id: 'c',
        text: 'Smartphones are never sold online.',
        isCorrect: false,
      },
    ],
    warningSigns: [
      'A 90% discount on a high-demand product is a classic bait price.',
      'Unfamiliar lookalike web address with no verifiable company contact details or return policy.',
      'Disabling Cash on Delivery and asking to pay a personal UPI ID removes buyer protection.',
    ],
    correctAction:
      'Close the page without paying. Purchase electronics and branded items only from trusted, verified online stores or official brand websites.',
  },
]
