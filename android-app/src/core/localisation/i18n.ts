import type { VerdictCategory } from "@/core/design-system/tokens";

export type AppLanguage = "bn" | "en";

export interface MobileDictionary {
  appName: string;
  tagline: string;
  nav: {
    home: string;
    check: string;
    alerts: string;
    learn: string;
    account: string;
  };
  home: {
    checkMessageCta: string;
    checkUrlCta: string;
    shareGuideTitle: string;
    shareGuideBody: string;
    recentAlertsTitle: string;
    safetyReminder: string;
  };
  check: {
    messageTab: string;
    urlTab: string;
    messagePlaceholder: string;
    urlPlaceholder: string;
    otpWarning: string;
    submitMessage: string;
    submitUrl: string;
    shareConfirmTitle: string;
    shareConfirmNotice: string;
    confirmAndCheck: string;
    clearDraft: string;
  };
  verdicts: Record<VerdictCategory, { label: string; summary: string }>;
  errors: {
    offline: string;
    networkTimeout: string;
    validationFailed: string;
    unauthenticated: string;
  };
}

export const MOBILE_DICTIONARY: Record<AppLanguage, MobileDictionary> = {
  bn: {
    appName: "সজাগ (SAJAG)",
    tagline: "টাকা পাঠানোর বা কোড দেওয়ার আগে এখানে যাচাই করুন।",
    nav: {
      home: "হোম",
      check: "যাচাই",
      alerts: "সতর্কতা",
      learn: "শিখুন",
      account: "অ্যাকাউন্ট",
    },
    home: {
      checkMessageCta: "সন্দেহজনক বার্তা যাচাই করুন",
      checkUrlCta: "সন্দেহজনক লিংক যাচাই করুন",
      shareGuideTitle: "শেয়ার করে সরাসরি যাচাই করুন",
      shareGuideBody:
        "SMS, WhatsApp বা ব্রাউজার থেকে লেখা বা লিংক সিলেক্ট করে Share > SAJAG চাপুন। আপনার সম্মতি ছাড়া কিছুই পাঠানো হবে না।",
      recentAlertsTitle: "সাম্প্রতিক যাচাইকৃত প্রতারণা সতর্কতা",
      safetyReminder:
        "মনে রাখবেন: কোনো ব্যাংক, বিকাশ/নগদ বা সরকারি প্রতিষ্ঠান কখনো আপনার OTP বা পিন চায় না।",
    },
    check: {
      messageTab: "বার্তা",
      urlTab: "লিংক (URL)",
      messagePlaceholder: "সন্দেহজনক SMS, WhatsApp বা ইমেইল বার্তা পেস্ট করুন...",
      urlPlaceholder: "https://example.com/...",
      otpWarning:
        "গোপন তথ্য (OTP, পিন, পাসওয়ার্ড) দেবেন না। জমা দেওয়ার আগে স্বয়ংক্রিয়ভাবে সংবেদনশীল তথ্য আড়াল করা হয়।",
      submitMessage: "বার্তা যাচাই করুন",
      submitUrl: "লিংক যাচাই করুন",
      shareConfirmTitle: "শেয়ার করা তথ্য যাচাইয়ের আগে নিশ্চিত করুন",
      shareConfirmNotice:
        "নিচের তথ্যটি অন্য অ্যাপ থেকে শেয়ার করা হয়েছে। আপনি চাইলে সম্পাদনা বা বাতিল করতে পারেন। জমা দিলে কেবল বিশ্লেষণের জন্য SAJAG সার্ভারে পাঠানো হবে।",
      confirmAndCheck: "নিশ্চিত করে যাচাই করুন",
      clearDraft: "মুছে ফেলুন",
    },
    verdicts: {
      likely_scam: {
        label: "প্রতারণার উচ্চ সম্ভাবনা",
        summary: "এই বার্তা বা লিংকে একাধিক গুরুতর প্রতারণার লক্ষণ পাওয়া গেছে।",
      },
      suspicious: {
        label: "সন্দেহজনক",
        summary: "কিছু ঝুঁকিপূর্ণ সংকেত রয়েছে; অগ্রসর হওয়ার আগে স্বাধীনভাবে যাচাই করুন।",
      },
      no_red_flags_found: {
        label: "কোনো সতর্ক সংকেত পাওয়া যায়নি",
        summary: "পরিচিত প্রতারণার লক্ষণ মেলেনি, তবে এটি সম্পূর্ণ নিরাপত্তার নিশ্চয়তা নয়।",
      },
      cant_tell: {
        label: "নিশ্চিত হওয়া যায়নি",
        summary: "পর্যাপ্ত তথ্য না থাকায় বা কারিগরি কারণে পরিষ্কার সিদ্ধান্ত দেওয়া যায়নি।",
      },
    },
    errors: {
      offline: "ইন্টারনেট সংযোগ নেই। নতুন যাচাইয়ের জন্য অনলাইন সংযোগ প্রয়োজন।",
      networkTimeout: "সার্ভারের সাথে সংযোগে সময় বেশি লাগছে। আবার চেষ্টা করুন।",
      validationFailed: "দয়া করে সঠিক তথ্য দিন (বার্তা ১০-২০০০ অক্ষর)।",
      unauthenticated: "অ্যাকাউন্ট ড্যাশবোর্ড দেখতে সাইন ইন করুন।",
    },
  },
  en: {
    appName: "SAJAG (সজাগ)",
    tagline: "Before you send money or share a code, check it here.",
    nav: {
      home: "Home",
      check: "Check",
      alerts: "Alerts",
      learn: "Learn",
      account: "Account",
    },
    home: {
      checkMessageCta: "Check a Suspicious Message",
      checkUrlCta: "Check a Suspicious Link",
      shareGuideTitle: "Share-to-Check from Any App",
      shareGuideBody:
        "Select text or a link in SMS, WhatsApp, or your browser, tap Share, and choose SAJAG. Nothing is uploaded without your confirmation.",
      recentAlertsTitle: "Verified Public Scam Alerts",
      safetyReminder:
        "Reminder: No bank, bKash/Nagad agent, or government office will ever ask for your OTP or PIN.",
    },
    check: {
      messageTab: "Message",
      urlTab: "URL",
      messagePlaceholder: "Paste suspicious SMS, WhatsApp, or email text...",
      urlPlaceholder: "https://example.com/...",
      otpWarning:
        "Do not submit OTPs, PINs, or passwords. Sensitive tokens are redacted before analysis.",
      submitMessage: "Check Message",
      submitUrl: "Check URL",
      shareConfirmTitle: "Review Shared Content Before Checking",
      shareConfirmNotice:
        "This content was shared from another app. You may edit or clear it. Only after you confirm will it be sent to SAJAG for analysis.",
      confirmAndCheck: "Confirm & Check",
      clearDraft: "Clear",
    },
    verdicts: {
      likely_scam: {
        label: "Likely scam",
        summary: "Multiple strong scam indicators were detected.",
      },
      suspicious: {
        label: "Suspicious",
        summary: "Risk signals detected; verify independently before acting.",
      },
      no_red_flags_found: {
        label: "No red flags found",
        summary: "No known scam indicators matched, though this does not guarantee safety.",
      },
      cant_tell: {
        label: "Can't tell",
        summary: "Insufficient evidence or a temporary processing issue prevented a clear verdict.",
      },
    },
    errors: {
      offline: "You are offline. Internet access is required for new scam checks.",
      networkTimeout: "Connection timed out. Please retry safely.",
      validationFailed: "Please enter valid input (10 to 2,000 characters for messages).",
      unauthenticated: "Sign in to access your personal dashboard.",
    },
  },
};
