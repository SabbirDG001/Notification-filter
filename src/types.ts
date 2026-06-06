export interface SimulationRule {
  id: string;
  appPackage: string; // e.g. "com.whatsapp", "org.telegram.messenger"
  matchField: "SENDER" | "MESSAGE" | "GROUP_NAME" | "ANY";
  matchType: "EXACT" | "CONTAINS" | "ANY";
  pattern: string; // comma-separated or single string
  behavior: "BLOCK" | "ALLOW" | "SILENCE";
  isActive: boolean;
}

export interface MockNotification {
  id: string;
  appName: string;
  appPackage: string;
  sender: string;
  message: string;
  groupName?: string;
  subText?: string;
  timestamp: string;
}

export interface SimulationLog {
  id: string;
  notification: MockNotification;
  matchedRuleId?: string;
  matchedRuleDescription?: string;
  status: "ALLOWED_BY_DEFAULT" | "BLOCKED_BY_RULE" | "SILENCED_BY_TIME" | "WHITELISTED";
  explanation: string;
  timestamp: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: "General" | "Security" | "Configuration" | "Troubleshooting";
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  stars: number;
  content: string;
  avatarBg: string;
}

export interface ChangelogItem {
  version: string;
  date: string;
  type: "Major" | "Minor" | "Hotfix";
  title: string;
  highlights: string[];
}
