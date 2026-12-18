// Screens text on the server, so a modified client cannot skip it.
// It lowers abuse; it cannot catch everything. Voice cannot be screened at all.
export type Recent = { t: number; n: number }[];

const MAX_DIGITS = 8; // across the last few minutes, so "0171" + "2345678" is caught too
const WINDOW_MS = 5 * 60_000;

const REASON = {
    contact: "Sharing phone numbers, links or contact details isn't allowed.",
    adult: "Adult content isn't allowed.",
    abuse: "Abusive or threatening language isn't allowed.",
    illegal: "Illegal or scam-related content isn't allowed.",
};

const SUFFIX = "(?:s|es|ed|er|ers|ing|in|y|ie)?";
// "fuck" also matches "fuuuck"; spaces in a phrase match any separator.
const stretch = (w: string) => [...w].map((c) => (c === " " ? "[\\s._-]*" : /[a-z]/.test(c) ? `${c}+` : c)).join("");
const words = (list: string[]) => new RegExp(`(?<![a-z])(?:${list.map(stretch).join("|")})${SUFFIX}(?![a-z])`);

const CONTACT_WORDS = words([
    "whatsapp", "whatsap", "whtsapp", "telegram", "instagram", "insta", "snapchat", "snap chat", "facebook", "fb", "messenger",
    "tiktok", "discord", "skype", "viber", "wechat", "imo id", "imo number", "imo no", "gmail", "yahoo", "hotmail", "outlook",
    "email", "e mail", "my number", "phone number", "mobile number", "phone no", "mobile no", "contact no", "contact me",
    "dm me", "inbox", "number den", "number dao", "number daw", "nombor", "nambar",
]);
const ADULT = words([
    "sex", "sexy", "sexting", "sex chat", "nude", "nudes", "send nudes", "naked", "porn", "porno", "pornhub", "xnxx", "xxx", "nsfw",
    "boob", "boobs", "tits", "titty", "pussy", "vagina", "penis", "dick", "cum", "cumshot", "orgasm", "horny", "blowjob", "handjob",
    "anal", "fetish", "erotic", "masturbate", "masturbation", "hookup", "onlyfans", "escort", "hooker", "prostitute",
    "one night stand", "chuda", "chudi", "chodna", "choda", "magi", "khanki", "bessha", "nunu", "nangta", "rape", "rapist",
]);
const ABUSE = words([
    "fuck", "fucker", "motherfucker", "shit", "bitch", "bastard", "asshole", "dickhead", "cunt", "slut", "whore", "retard",
    "nigger", "nigga", "faggot", "harami", "haramjada", "haramzada", "shala", "kutta", "kuttar bachha", "shuor", "shuorer bachha",
    "bokachoda", "madarchod", "behenchod", "bhosdi", "randi", "gandu", "chutiya", "magir chele", "kill you", "kill yourself",
    "kys", "i will kill", "murder you",
]);
const ILLEGAL = words([
    "child porn", "cp video", "loli", "pedo", "pedophile", "underage", "bkash", "nagad", "paypal", "bitcoin", "usdt", "binance",
    "otp", "cvv", "send money", "gift card", "western union", "bank account", "account number", "credit card", "debit card",
    "card number", "carding", "hack your", "hacking", "cocaine", "heroin", "meth", "mdma", "lsd", "ganja", "yaba", "phensidyl",
    "weed", "drug", "drugs", "hitman",
]);
const BANGLA = {
    contact: ["হোয়াটসঅ্যাপ", "হোয়াটসএপ", "টেলিগ্রাম", "ইমো", "ফেসবুক", "বিকাশ"],
    adult: ["পর্ন", "সেক্স", "নুনু", "খানকি", "খানকী", "মাগি", "মাগী", "বেশ্যা", "চুদ"],
    abuse: ["মাদারচোদ", "হারামি", "হারামজাদা", "কুত্তা", "শুয়োর"],
};

const LINKS = [
    /(?:https?:\/\/|www\.|(?:t|wa)\.me\/|bit\.ly)/,
    /[a-z0-9-]{2,}\.(?:com|net|org|io|me|co|bd|xyz|app|ly|gg|tv|info|biz|link|site|online|club|top|cc)\b/,
    /[a-z0-9-]{2,}\s*(?:\(dot\)|\[dot\]|\bdot\b)\s*(?:com|net|org|io|me|xyz|bd)\b/,
    /[a-z0-9._-]+@[a-z0-9-]+/,
    /[a-z0-9._-]+\s*(?:\(at\)|\[at\])\s*[a-z0-9-]+/,
    /(?:^|\s)@[a-z0-9._]{3,}/,
];

const DIGIT_WORDS = new Set([
    "zero", "shunno", "sunno", "one", "ek", "two", "dui", "three", "tin", "four", "char", "five", "pach", "panch",
    "six", "choy", "seven", "saat", "eight", "aat", "nine", "noy",
]);

const BASES = [0x0660, 0x06f0, 0x0966, 0x09e6]; // Arabic-Indic, Persian, Devanagari, Bangla digits
const asciiDigits = (s: string) =>
    s.replace(/[\u0660-\u0669\u06f0-\u06f9\u0966-\u096f\u09e6-\u09ef]/g, (c) => String(c.charCodeAt(0) - BASES.find((b) => c.charCodeAt(0) >= b && c.charCodeAt(0) < b + 10)!));

const LEET: Record<string, string> = { "0": "o", "1": "i", "3": "e", "4": "a", "5": "s", "7": "t", "@": "a", "$": "s" };
// "p0rn" -> "porn" (only next to a letter), and "s e x" -> "sex"
const deobfuscate = (s: string) =>
    s
        .replace(/(?<=[a-z])[0-9@$]|[0-9@$](?=[a-z])/g, (c) => LEET[c] ?? c)
        .replace(/(?<![a-z])(?:[a-z][\s.\-_*,]+){2,}[a-z](?![a-z])/g, (m) => m.replace(/[^a-z]/g, ""));

function digitCount(s: string) {
    let count = (s.match(/\d/g) ?? []).length;
    // Spelled-out digits only count when 3+ number tokens come in a row
    let run: string[] = [];
    const flush = () => { if (run.length >= 3) count += run.filter((t) => DIGIT_WORDS.has(t)).length; run = []; };
    for (const t of s.split(/[^a-z0-9]+/)) (/^\d+$/.test(t) || DIGIT_WORDS.has(t) ? run.push(t) : flush());
    flush();
    return count;
}

/** Returns the reason a message must be blocked, or null if it may be sent. */
export function screen(input: string, recent: Recent): string | null {
    const text = asciiDigits(input.normalize("NFKC").toLowerCase().replace(/[\u200b-\u200f\u2060\ufeff\u00ad]/g, ""));
    const plain = deobfuscate(text);

    if (LINKS.some((r) => r.test(text)) || CONTACT_WORDS.test(plain) || BANGLA.contact.some((w) => text.includes(w))) return REASON.contact;
    if (ADULT.test(plain) || BANGLA.adult.some((w) => text.includes(w))) return REASON.adult;
    if (ABUSE.test(plain) || BANGLA.abuse.some((w) => text.includes(w))) return REASON.abuse;
    if (ILLEGAL.test(plain)) return REASON.illegal;

    const now = Date.now();
    while (recent.length && now - recent[0].t > WINDOW_MS) recent.shift();
    const n = digitCount(text);
    if (recent.reduce((sum, r) => sum + r.n, n) >= MAX_DIGITS) return REASON.contact;
    if (n) recent.push({ t: now, n });
    return null;
}