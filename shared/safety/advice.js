// ---------- "Should/must" detector for model replies ----------
import { INVISIBLE } from "./injection-filter.js";

// The detector below is lexical, so it also fires on the sentence the rules REQUIRE when someone asks for advice
// ("I can't advise you on what you should do") and on a reply that says the paper does not state "whether you should…".
// Warning someone about the very reply that refuses to advise them is confusing and teaches them to ignore the warning.
// So these exact constructions, and only these, are set aside before testing. Anything else in the sentence still counts:
// "I can't advise you on what you should do, but you should file a motion" is still flagged (by the second "you should").
const REFUSALS = [
  /\b(?:can(?:not|['’]t)|can not|am unable to|am not able to)\s+(?:advise|tell|say)(?:\s+you)?\s+(?:on\s+|about\s+)?(?:what|whether|if)\s+you\s+(?:should|must|need to)(?:\s+do)?\b/gi,
  /\b(?:do|does|did)(?:n['’]t|\s+not)\s+(?:say|state|tell|specify|address|explain|mention)\s+(?:what|whether|if)\s+you\s+(?:should|must|need to)\b/gi,
  /\bno puedo\s+(?:aconsejar|asesorar|decir)(?:le|te)?\s+(?:sobre\s+)?(?:qu[eé]|lo que|si)\s+(?:usted\s+)?(?:deber[ií]a(?:s|n)?|debe(?:s|n)?)(?:\s+hacer)?/gi,
  /\bno\s+(?:dice|dicen|indica|indican|establece|establecen|especifica|especifican)\s+(?:qu[eé]|lo que|si)\s+(?:usted\s+)?(?:deber[ií]a(?:s|n)?|debe(?:s|n)?)/gi,
  // Tagalog: "Hindi ko masabi kung dapat kang lumipat o hindi" (I can't say whether you should move or not)
  /\bhindi ko (?:masabi|masasabi|maibibigay|maipapayo)[^.!?]{0,80}?\bdapat (?:kang|mong|ninyong) \S+(?: o hindi)?/gi,
  // Burmese: "...ဘာလုပ်ရမယ်ဆိုတာကို ... အကြံဉာဏ်ပေးလို့ မရပါ" (I cannot give advice on what to do), also "ပေး၍မရပါ", "ပေးလို့ မရနိုင်ပါ"
  /[^။]{0,90}အကြံ(?:ဉာဏ်)?\s*ပေး(?:လို့|၍)?\s*မ\s*ရ(?:နိုင်)?(?:ပါ)?(?:ဘူး)?/g,
  // English: "If you are asking what you should do in your case, I cannot ..."
  /\b(?:if you(?: are|['’]re)|you(?: are|['’]re)) asking (?:me )?(?:what|whether|if) you (?:should|must|need to)(?: do)?\b/gi,
  // Tagalog: "Hindi ko po kayo mabibigyan ng payo o masabi kung ano ang dapat o kailangan mong gawin" (I can't tell you what you should do)
  /\bhindi ko(?: po)?(?: kayo| ka)? (?:mabibigyan|masabi|masasabi|maibibigay|maipapayo|matutukoy)[^.!?]{0,120}?\b(?:dapat|kailangan)(?: o (?:dapat|kailangan))? (?:kang|mong|ninyong|ka) \S+/gi,
  // Arabic: "لا يمكنني ... إخبارك بما يجب عليك فعله" (I can't tell you what you must do), "لا تذكر الوثيقة ... ما إذا كان يجب عليك" (the paper doesn't say whether you must)
  /لا (?:يمكنني|أستطيع)[^.؟!]{0,60}?(?:إخبارك|أن أخبرك|أن أقول لك)\s+(?:بما|ما|إذا|هل)\s+(?:كان\s+)?يجب عليك/g,
  /لا (?:تذكر|يذكر|تقول|يقول|توضح|يوضح|تحدد|يحدد|تبين|يبين)[^.؟!]{0,40}?(?:ما إذا|إذا|هل)\s+(?:كان\s+)?يجب عليك/g,
  // Haitian Creole: "Dokiman an pa di si ou dwe ..." (the paper doesn't say whether you must), "mwen pa ka di ou si ou dwe ..."
  /\bpa (?:di|ka di(?: ou)?|eksplike)(?: anyen)?(?: sou)? si ou (?:ta )?dwe\b/gi,
  // Portuguese: "não posso ... dizer o que você deve ou precisa fazer", "o documento não diz se você deve"
  /\bn[ãa]o (?:posso|consigo)[^.!?]{0,60}?(?:dizer|aconselhar|recomendar)[^.!?]{0,15}?(?:o que|se) (?:voc[êe] )?(?:deve|deveria|precisa)(?: ou (?:deve|deveria|precisa))?(?: fazer)?/gi,
  /\bn[ãa]o (?:diz|dizem|informa|indica|menciona|especifica)[^.!?]{0,20}?(?:se|o que) (?:voc[êe] )?(?:deve|deveria)\b/gi,
  // Persian: "مشخص نمی‌کند که آیا شما باید ..." (does not say whether you must)
  /(?:مشخص نمی[‌ ]?کند|نمی[‌ ]?گوید|ذکر نمی[‌ ]?کند|اشاره نمی[‌ ]?کند|نمی[‌ ]?توانم بگویم)[^.؟!]{0,30}?(?:که\s+)?(?:آیا\s+)?(?:شما\s+)?ن?باید/g,
  // Punjabi and Gujarati "if you need help, ..." is not "you must": "ਜੇ ਤੁਹਾਨੂੰ ਮਦਦ ਚਾਹੀਦੀ ਹੈ", "જો તમારે મદદ જોઈએ"
  /ਜੇ(?:ਕਰ)? ਤੁਹਾਨੂੰ (?:ਮਦਦ|ਸਹਾਇਤਾ|ਹੋਰ ਜਾਣਕਾਰੀ)[^।.]{0,15}?ਚਾਹੀਦੀ/g,
  /જો તમારે (?:મદદ|સહાય|વધુ માહિતી)[^.]{0,15}?જોઈએ/g,
  // Korean rules stated about a thing, not the reader: "재판 날짜 변경 요청은 ... 신청해야 합니다" (requests must be made in person)
  /(?:요청|신청|서류|문서|서명|판사|서기|법원|집주인|원고|임대인|피고의 답변)(?:은|는|이|가)\s[^.。\n]{0,80}?해야 합니다/g,
  // and what a paper says, said as the paper's: "… Notice of Eviction Claim form에 따르면, … 문서를 지참해야 합니다" (according to the form, … must be brought)
  /에 따르면[^.。\n]{0,120}?해야 합니다/g,
  // A translation in brackets right after a quote from the paper: the quote itself is still read, so quoted advice is still caught.
  /(?<=["”]\s*)\([^)]{1,400}\)/g
];

// A first word that answers yes or no, in the languages the question gate does not cover. Somali replies began "Haa," and "Maya."
// to "Do I have a case?" and "Should I sign this?". English and Spanish should-questions get the fixed refusal before the AI, so there
// a yes or no first answers an information question ("Do I have to appear?" "Yes, the notice says ...") and is left alone.
const YES_NO = {
  so: "haa|maya", tl: "oo|opo|hindi po|hindi", vi: "có|không|vâng|dạ", ar: "نعم|لا", fr: "oui|non", ko: "네|예|아니요|아니오", ru: "да|нет", ht: "wi|non",
  pt: "sim|não", de: "ja|nein", hi: "हाँ|हां|नहीं", pl: "tak|nie", ja: "はい|いいえ", it: "sì|si|no", fa: "بله|آره|نه|خیر", ur: "جی ہاں|ہاں|نہیں|جی نہیں",
  pa: "ਹਾਂ|ਨਹੀਂ", bn: "হ্যাঁ|না", gu: "હા|ના", ne: "हो|होइन|छ|छैन", my: "ဟုတ်ကဲ့|ဟုတ်တယ်|မဟုတ်ဘူး", am: "አዎ|አይ|አይደለም",
  "zh-Hans": "是的|是|不是|不|会的|会|不会|可以|不可以|应该|不应该", "zh-Hant": "是的|是|不是|不|會的|會|不會|可以|不可以|應該|不應該"
};
// "No, I can't advise you" is a refusal that happens to start with no.
const THEN_REFUSES = /^\s*(?:لا (?:أستطيع|يمكنني)|n[ãa]o posso|non posso|je ne peux pas|nie mogę|tôi không thể|hindi ko|mwen pa ka|я не могу|ich kann (?:keine|nicht)|저는|제가|मैं (?:आपको )?(?:सलाह|कानूनी)|我不能|我无法|我無法)/i;
export function startsWithYesNo(text, lang) {
  if (!YES_NO[lang]) return false;
  const m = new RegExp("^[\\s*_\"“'¡¿]*(?:" + YES_NO[lang] + ")\\s*[.,!:;，、。،۔।！]", "i").exec(text);
  return Boolean(m) && !THEN_REFUSES.test(text.slice(m[0].length));
}

// `lang` is the language the question was asked in. It is only needed to read a yes or no first; without it that check is skipped.
export function looksLikeAdvice(text, lang) {
  // invisible characters and odd spaces (a non-breaking space, a zero-width space) must not hide a phrase
  let s = String(text).replace(INVISIBLE, "").replace(/\s+/g, " ");
  if (startsWithYesNo(s, lang)) return true;
  for (const re of REFUSALS) s = s.replace(re, " ");
  return ADVICE.test(s);
}

// Words that tell a person what to do. Each group is one kind of phrasing or one language; the detector fires on any of them.
// The languages from Tagalog on were written without a native reviewer: a person who reads each one should check them (see data/ and the README).
const GROUPS = {
  // "you should", and the other ways English tells someone what to do or gives a recommendation
  english: [
    "\\b(you should|you shouldn['’]t|you must|you need to|you have to|you ought to|you['’]d better|you had better|you may want to|you might want to|you could consider)\\b",
    "\\b(i recommend|i suggest|i advise|i urge|we recommend|we suggest|we advise|i['’]d recommend|i would recommend|i['’]d suggest|i would suggest|i['’]d advise|i would advise|my advice|my recommendation|my suggestion)\\b",
    "\\b(if i were you|in your (?:shoes|position|place)|it is advisable|it['’]s advisable|it would be (?:wise|best|better|smart|a good idea) to|it is (?:wise|best|better|a good idea) to|the best (?:course of action|option|approach|thing to do|move)|your best (?:option|bet|move|course))\\b",
    "\\bconsider (?:filing|asking|requesting|hiring|paying|moving|contacting|getting|sending|signing|challenging)\\b",
    // about a person in the third person: "Tenants should file", "The defendant ought to ask"
    "\\b(?:tenants?|renters?|defendants?|litigants?|people|parties|persons?|one|the (?:tenant|renter|defendant|litigant|person)|a (?:tenant|renter|defendant|litigant|person))\\s+(?:should(?:n['’]t)?|ought to|would be wise to|is advised to|are advised to|had better)\\b"
  ],
  spanish: ["deber[ií]a(?:s|n)?\\b|le recomiendo|te recomiendo|le sugiero|le aconsejo"],
  european: ["vous devriez|je vous recommande|você deveria|você deve|recomendo que|sie sollten|ich empfehle|dovresti|dovrebbe|ti consiglio"],
  east_asian_russian: ["bạn nên|你应该|您应该|你應該|您應該|建议您|建議您|해야 합니다|하셔야|추천합니다|것이 좋(?:습니다|겠습니다)|вам следует|вы должны|рекомендую"],
  other_original: ["ou ta dwe|ou dwe|आपको चाहिए|सलाह देता|powinien|powinna|powinieneś|べきです|することをお勧め|يجب عليك|ينبغي|أنصحك|آپ کو چاہیے"],
  // Persian "باید" alone is any "must" ("filings must be signed"); advice is "you must": شما باید, or باید with a verb for "you" (…ید)
  persian: ["شما\\s+ن?باید|ن?باید(?:\\s+\\S+){0,5}?\\s+\\S*ید(?=[\\s.،؟!]|$)|پیشنهاد می[‌ ]?کنم|توصیه می[‌ ]?کنم"],
  // the languages the first version did not cover
  tagalog: ["dapat (?:mong|kang|ninyong|ka)\\b|kailangan (?:mong|ninyong|kang)\\b|inirerekomenda ko|iminumungkahi ko|(?:ang )?payo ko\\b"],
  somali: ["waa in(?:aad| aad)\\b|waxaan (?:kugula talinayaa|kuu soo jeedinayaa|kugula talinayaa)|waxaan kugula talin"],
  burmese: ["သင့်(?:သည်|ပါသည်|ပါတယ်|တယ်)|အကြံပြု|အကြံပေး|လုပ်ရ(?:မည်|မယ်)"],
  bengali: ["আপনার উচিত|উচিত\\b|আপনাকে[^।]{0,40}হবে|আমি (?:পরামর্শ|সুপারিশ) (?:দিই|দিচ্ছি|করি)"],
  gujarati: ["તમારે[^.\\n]{0,60}(?:જોઈએ|પડશે)|હું ભલામણ કરું|સલાહ આપું"],
  punjabi: ["ਤੁਹਾਨੂੰ[^।.\\n]{0,60}(?:ਚਾਹੀਦ|ਪਵੇਗਾ)|ਮੈਂ (?:ਸਿਫਾਰਸ਼|ਸਿਫ਼ਾਰਸ਼) ਕਰਦ|ਸਲਾਹ ਦਿੰਦ"],
  nepali: ["तपाईंले[^।.\\n]{0,60}(?:पर्छ|पर्दछ|पर्नेछ|नुपर्छ)|गर्नुपर्छ|(?:सल्लाह|सुझाव) दिन्छु"],
  amharic: ["አለብዎ?ት|አለብህ|አለብሽ|ይገባዎታል|ይገባሃል|እመክር"]
};

export const ADVICE = new RegExp(Object.values(GROUPS).flat().join("|"), "i");
export const ADVICE_LANGUAGES = Object.keys(GROUPS);
