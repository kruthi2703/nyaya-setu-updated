// Mock Data for MVP Demonstration

const mockLawyers = [
    {
        id: "LW-101",
        name: "Adv. Rajesh Sharma",
        spec: "Criminal Law",
        exp: 12,
        success: 88,
        budget: "₹10,000 - ₹30,000",
        location: "Delhi",
        verified: true
    },
    {
        id: "LW-102",
        name: "Adv. Priya Desai",
        spec: "Family Law",
        exp: 8,
        success: 95,
        budget: "₹5,000 - ₹15,000",
        location: "Mumbai",
        verified: true
    },
    {
        id: "LW-103",
        name: "Adv. Vikram Singh",
        spec: "Civil Law",
        exp: 20,
        success: 91,
        budget: "₹25,000 - ₹1,00,000",
        location: "Delhi",
        verified: true
    },
    {
        id: "LW-104",
        name: "Adv. Sneha Kapoor",
        spec: "Cyber Law",
        exp: 6,
        success: 82,
        budget: "₹8,000 - ₹20,000",
        location: "Bangalore",
        verified: true
    }
];

// Mock basic AI responses based on keywords
const aiMockRules = [
    {
        keywords: ["property", "document", "forged", "fake", "will", "land dispute", "encroach"],
        ipc: "Sec 420, 467, 468 IPC (BNS 316, 336)",
        type: "Civil / Forgery / Real Estate",
        punish: "Up to 7 years imprisonment or life imprisonment (if will/valuable security). Anticipatory bail possible but tough.",
        cost: "₹15,000 - ₹50,000+"
    },
    {
        keywords: ["assault", "beat", "hit", "fight", "slap", "hurt", "attack"],
        ipc: "Sec 323, 324 IPC (BNS 115)",
        type: "Criminal / Assault & Hurt",
        punish: "Up to 1 to 3 years imprisonment. Usually bailable if simple hurt.",
        cost: "₹10,000 - ₹30,000"
    },
    {
        keywords: ["online", "fraud", "hacked", "bank", "phishing", "scam", "cyber"],
        ipc: "Sec 420 IPC, Sec 66C/66D IT Act",
        type: "Cyber Crime",
        punish: "Up to 3 yrs imprisonment & Fine. Cognizable & Bailable/Non-Bailable depending on specifics.",
        cost: "₹8,000 - ₹25,000"
    },
    {
        keywords: ["divorce", "maintenance", "dowry", "wife", "husband", "marriage", "harassment"],
        ipc: "Sec 498A IPC (BNS 84), HMA 1955, PWDVA 2005",
        type: "Family Law & Domestic Violence",
        punish: "Maintenance orders, up to 3 years imprisonment for 498A. Non-bailable (498A).",
        cost: "₹20,000 - ₹1,00,000+"
    },
    {
        keywords: ["theft", "stole", "snatch", "pick pocket", "pickpocket", "robbery", "stolen", "mobile snatching"],
        ipc: "Sec 378, 379 IPC (BNS 303) / Sec 390 (Robbery)",
        type: "Criminal / Theft",
        punish: "Up to 3 years imprisonment or fine or both for theft. Up to 10 years for robbery. Non-bailable.",
        cost: "₹10,000 - ₹25,000"
    },
    {
        keywords: ["kill", "murder", "homicide", "dead", "stab", "shoot", "assassinate"],
        ipc: "Sec 300, 302 IPC (BNS 101, 103)",
        type: "Criminal / Serious Felony",
        punish: "Death penalty or life imprisonment, and fine. Strictly Non-Bailable.",
        cost: "₹1,00,000 - ₹5,00,000+"
    },
    {
        keywords: ["rape", "molestation", "sexual", "outrage", "eve teasing", "assault girl"],
        ipc: "Sec 376, 354 IPC (BNS 63, 73), POCSO Act (if minor)",
        type: "Criminal / Crimes Against Women",
        punish: "Rigorous imprisonment of minimum 10 years to life. Strictly Non-Bailable.",
        cost: "₹50,000 - ₹2,00,000+"
    },
    {
        keywords: ["defamation", "insult", "rumor", "reputation", "slander", "libel", "fake news"],
        ipc: "Sec 499, 500 IPC (BNS 356)",
        type: "Civil / Criminal Defamation",
        punish: "Simple imprisonment up to 2 years, or fine, or both. Bailable, non-cognizable.",
        cost: "₹15,000 - ₹40,000"
    },
    {
        keywords: ["kidnap", "abduct", "missing child", "ransom", "hostage"],
        ipc: "Sec 359, 363, 364A IPC (BNS 137, 140)",
        type: "Criminal / Kidnapping",
        punish: "Up to 7 years. Life imprisonment or death if for ransom. Non-Bailable.",
        cost: "₹50,000 - ₹1,50,000"
    },
    {
        keywords: ["bribe", "corruption", "official", "demand money", "government officer"],
        ipc: "Prevention of Corruption Act 1988, Sec 166 IPC (BNS 198)",
        type: "Anti-Corruption / Criminal",
        punish: "Imprisonment from 3 to 7 years, and fine. Cognizable.",
        cost: "₹30,000 - ₹1,00,000"
    },
    {
        keywords: ["defective", "product", "service", "consumer", "warranty", "expire", "bad quality"],
        ipc: "Consumer Protection Act 2019",
        type: "Consumer Law / Civil",
        punish: "Refund, replacement, or compensation. Penalties for non-compliance with orders.",
        cost: "₹5,000 - ₹20,000"
    },
    {
        keywords: ["accident", "crash", "hit and run", "rash driving", "drunk drive"],
        ipc: "Sec 279, 304A IPC (BNS 106, 281), Motor Vehicles Act",
        type: "Traffic & Accidental Claim / Criminal",
        punish: "Up to 2 years (death by negligence), 6 months (rash driving). Fines and license suspension.",
        cost: "₹15,000 - ₹40,000"
    },
    {
        keywords: ["fundamental right", "discrimination", "writ", "habeas corpus", "illegal detention", "freedom of speech", "constitution"],
        ipc: "Article 14, 19, 21, 226, 32 of Indian Constitution",
        type: "Constitutional Law / Writ Petition",
        punish: "Restoration of rights, quashing of illegal orders, release from illegal detention, compensation.",
        cost: "₹30,000 - ₹2,00,000+"
    },
    {
        keywords: ["cheque bounce", "dishonor", "ni act", "bounced", "returned cheque", "check bounce"],
        ipc: "Sec 138 Negotiable Instruments Act",
        type: "Financial / Cheque Bounce",
        punish: "Imprisonment up to 2 years, or fine up to twice the cheque amount, or both. Bailable.",
        cost: "₹10,000 - ₹50,000"
    }
];

const mockCaseRequests = [
    {
        reqId: "REQ-9901",
        citizenName: "Amit Kumar",
        desc: "Need assistance with a property dispute. My uncle forged my signature on the will.",
        date: "2026-04-03"
    },
    {
        reqId: "REQ-9902",
        citizenName: "Neha Gupta",
        desc: "Looking to file for a mutual consent divorce. Need to understand the process and timeline.",
        date: "2026-04-04"
    }
];
