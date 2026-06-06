import { FAQItem, TestimonialItem, ChangelogItem, SimulationRule, MockNotification } from "./types";

export const DEFAULT_RULES: SimulationRule[] = [
  {
    id: "rule-1",
    appPackage: "com.whatsapp",
    matchField: "MESSAGE",
    matchType: "CONTAINS",
    pattern: "bitcoin, crypto, promo, win, discount",
    behavior: "BLOCK",
    isActive: true
  },
  {
    id: "rule-2",
    appPackage: "org.telegram.messenger",
    matchField: "GROUP_NAME",
    matchType: "CONTAINS",
    pattern: "Spam Group, Crypto Traders, Airdrop",
    behavior: "BLOCK",
    isActive: true
  },
  {
    id: "rule-3",
    appPackage: "com.google.android.apps.messaging",
    matchField: "SENDER",
    matchType: "EXACT",
    pattern: "Blocked Spammer, Unknown Bank Bot",
    behavior: "BLOCK",
    isActive: true
  },
  {
    id: "rule-4",
    appPackage: "com.whatsapp",
    matchField: "SENDER",
    matchType: "EXACT",
    pattern: "Boss, CEO",
    behavior: "WHITELISTED" as any, // Special whitelist behavior we handle
    isActive: true
  }
];

export const PRESET_NOTIFICATIONS: Omit<MockNotification, "id" | "timestamp">[] = [
  {
    appName: "WhatsApp",
    appPackage: "com.whatsapp",
    sender: "+1 234 567 8901",
    message: "Get 50% discount on bitcoin investment code: TRADERPRO50!",
    groupName: undefined,
    subText: undefined
  },
  {
    appName: "Telegram",
    appPackage: "org.telegram.messenger",
    sender: "Spam Bot v2",
    message: "Welcome to Airdrop Freebies standard channel!",
    groupName: "Crypto Traders",
    subText: undefined
  },
  {
    appName: "WhatsApp",
    appPackage: "com.whatsapp",
    sender: "Boss",
    message: "Please review the financial guidelines file immediately.",
    groupName: undefined,
    subText: undefined
  },
  {
    appName: "Slack",
    appPackage: "com.slack",
    sender: "Alex Developer",
    message: "Just pushed the APK self-recovery bugfix to main branch.",
    groupName: "#development",
    subText: undefined
  },
  {
    appName: "Messenger",
    appPackage: "com.facebook.orca",
    sender: "John Miller",
    message: "Are we still playing football tonight at 7 PM?",
    groupName: "Football Mates Chat",
    subText: undefined
  }
];

export const FAQ_DATA: FAQItem[] = [
  {
    id: "faq-1",
    question: "Is Notification Filter safe? Can it view my private messages or passwords?",
    answer: "Absolutely safe. Notification Filter functions completely offline. It creates an isolated Room SQLite database on your device. Zero analytics scripts, zero external tracking engines, and zero internet requests are performed. All evaluation is computed locally, satisfying peak privacy benchmarks.",
    category: "Security"
  },
  {
    id: "faq-2",
    question: "Why does Android show a scary warning when enabling the service?",
    answer: "Android warns you because the BIND_NOTIFICATION_LISTENER_SERVICE permission permits reading incoming notification details. This privilege is standard for apps that filter, bundle, or sync pings. Since our open-source codebase asks for zero network permission, no parsed text can leave your gadget.",
    category: "Security"
  },
  {
    id: "faq-3",
    question: "How does the Self-Recovery Rebind system fix the 'swiped background' bug?",
    answer: "On non-pixel devices with heavy battery skins, swiping away apps from the recent window causes the Android binder context to break. To fix this, we integrate an automated rebind routine. Whenever you launch the app, state-machine managers trigger 'requestRebind()' and briefly toggle service component states to forcefully force-start bindings back to normal.",
    category: "Troubleshooting"
  },
  {
    id: "faq-4",
    question: "How do I format rules using comma-separated values?",
    answer: "When writing rule pattern matchers, you can enter multiple keywords, senders, or chat groups split by commas (e.g. 'AirDrop, Bitcoin, Trader, Promo'). The intercept engine breaks these into substrings, trims margins, and checks elements sequentially in micro-seconds.",
    category: "Configuration"
  },
  {
    id: "faq-5",
    question: "Will this exhaust my phone's battery in the background?",
    answer: "Not at all. The processing cycle resolves in single-digit milliseconds per notification. Since the application maintains zero active background wakelocks and relies on system-driven event listeners, it rests completely idle until a fresh notification triggers.",
    category: "General"
  },
  {
    id: "faq-6",
    question: "Can I filter WhatsApp group spam while keeping direct chats untouched?",
    answer: "Yes. By targeting WhatsApp and choosing 'Group Name' as the trigger field, you only flag notifications with group chat markers, keeping direct peer-to-peer personal DMs safe and audible.",
    category: "Configuration"
  }
];

export const TESTIMONIALS_DATA: TestimonialItem[] = [
  {
    id: "test-1",
    name: "Marcus Aurelius",
    role: "Senior Android Architect",
    stars: 5,
    content: "Working with Android, I was fed up with background listener bindings dying randomly. The self-recovery rebinder built into this app works beautifully! Intercepts everything flawlessly.",
    avatarBg: "bg-emerald-500/10 text-emerald-400 border-emerald-500/30"
  },
  {
    id: "test-2",
    name: "Clara Vance",
    role: "Digital Well-Being Consultant",
    stars: 5,
    content: "My phone would chime 200 times a day with promo alerts and group chat noise. This local filter lets me configure whitelist rules so only urgent supervisor alerts break through. Life-changing focus tool.",
    avatarBg: "bg-blue-500/10 text-blue-400 border-blue-500/30"
  },
  {
    id: "test-3",
    name: "David K.",
    role: "Open-Source Contributor",
    stars: 5,
    content: "The fact that it runs purely offline with local SQLite Room DB rules is the main feature. Most spam blockers upload your logs to cloud servers, but this app respects true privacy.",
    avatarBg: "bg-amber-500/10 text-amber-400 border-amber-500/30"
  }
];

export const CHANGELOG_DATA: ChangelogItem[] = [
  {
    version: "v1.1.2",
    date: "June 2026",
    type: "Hotfix",
    title: "Robust Background Lifecycle & Group Metadata Upgrades",
    highlights: [
      "Resolved background termination bug by implementing MainActivity self-recovery rebind triggers.",
      "Optimized group notifications parsing inside WhatsApp/Telegram by scanning EXTRA_CONVERSATION_TITLE.",
      "Fixed localized database thread locking via improved Room transaction hooks."
    ]
  },
  {
    version: "v1.1.0",
    date: "April 2026",
    type: "Minor",
    title: "Multi-Matcher Rules & Direct Interface Overhauls",
    highlights: [
      "Added support for comma-separated multiple targets inside SENDER and MESSAGE patterns.",
      "Created Quiet-Hours filters allowing scheduling rules by weekly hour frames.",
      "Revamped Logs dashboard with interactive rule-tracing tags."
    ]
  },
  {
    version: "v1.0.0",
    date: "January 2026",
    type: "Major",
    title: "Initial Stable Release",
    highlights: [
      "Robust NotificationListenerService intercept routines with instant rule validation.",
      "Local storage via sandboxed Room Database files.",
      "Custom blacklist/whitelist triggers for user pings."
    ]
  }
];
