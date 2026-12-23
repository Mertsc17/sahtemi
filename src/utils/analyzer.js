const MAX_INPUT_LENGTH = 5000;

const RISKY_TLDS = [
  '.xyz',
  '.top',
  '.site',
  '.click',
  '.online',
  '.info',
  '.vip',
  '.shop',
  '.link',
  '.club',
];

const SHORTENERS = [
  'bit.ly',
  'tinyurl.com',
  'cutt.ly',
  'is.gd',
  'shorturl.at',
  'rebrand.ly',
  't.ly',
  'rb.gy',
];

const OFFICIAL_DOMAIN_WHITELIST = [
  'turkiye.gov.tr',
  'vatandas.uyap.gov.tr',
  'uyap.gov.tr',
  'ptt.gov.tr',
  'gonderitakip.ptt.gov.tr',
  'pttem.com',
  'pttavm.com',
  'gib.gov.tr',
  'ivd.gib.gov.tr',
  'egm.gov.tr',
  'sgk.gov.tr',
  'mhrs.gov.tr',
];

const MULTI_PART_TR_TLDS = [
  '.gov.tr',
  '.com.tr',
  '.edu.tr',
  '.org.tr',
  '.net.tr',
  '.bel.tr',
  '.pol.tr',
  '.av.tr',
  '.gen.tr',
];

const COMMON_TLDS = new Set([
  'com',
  'net',
  'org',
  'tr',
  'gov',
  'edu',
  'xyz',
  'top',
  'site',
  'click',
  'online',
  'info',
  'vip',
  'shop',
  'link',
  'club',
  'ly',
  'gd',
  'at',
  'gy',
  'io',
  'co',
  'me',
  'app',
  'dev',
  'biz',
  'pro',
]);

const FILE_EXTENSIONS = new Set([
  'pdf',
  'jpg',
  'jpeg',
  'png',
  'gif',
  'webp',
  'svg',
  'docx',
  'doc',
  'txt',
  'xlsx',
  'xls',
  'pptx',
  'ppt',
  'csv',
  'zip',
  'rar',
  'mp3',
  'mp4',
]);

const SPOOFED_URL_KEYWORDS = [
  'edevlet',
  'e-devlet',
  'edeviet',
  'e-deviet',
  'turkiye',
  'turklye',
  'ptt',
  'uyap',
  'icra',
  'gib',
  'vergi',
  'kargo',
];

const INSTITUTION_KEYWORDS = [
  'e-devlet',
  'edevlet',
  'ptt',
  'sgk',
  'gib',
  'vergi',
  'icra',
  'mahkeme',
  'uyap',
  'hgs',
  'polis',
  'jandarma',
  'egm',
  'mhrs',
];

const URGENCY_KEYWORDS = [
  'acil',
  'acilen',
  'aciliyet',
  'hemen',
  'bugün son',
  'son gün',
  'bloke',
  'kapatılacak',
  'kapanacak',
  'ceza',
  'icra takibi',
  'dava açıldı',
  'haciz',
  'ödeme yapın',
  'askıya alındı',
  'çalındı',
];

const DATA_MONEY_KEYWORDS = [
  'şifre',
  'sms kodu',
  'onay kodu',
  'otp',
  'cvv',
  'kart numara',
  'kart',
  'iban',
  'tc kimlik',
  'para gönder',
  'hesaba aktar',
];

const FAMILY_SCAM_KEYWORDS = [
  'yeni numaram',
  'telefonum bozuldu',
  'acil para lazım',
];

const TOPIC_KEYWORDS = {
  edevlet: [
    'e-devlet',
    'edevlet',
    'e-deviet',
    'edeviet',
    'turkiye.gov',
    'turklye',
    'uyap',
    'icra',
    'mahkeme',
    'dava',
    'haciz',
    'savcılık',
  ],
  ptt: ['pttavm', 'ptt kargo', 'kargo', 'gönderi', 'teslimat', 'paket', 'kurye'],
  gib: ['gib', 'vergi', 'maliye', 'mtv'],
  banka: [
    'banka',
    'kart',
    'iban',
    'kredi',
    'hesap',
    'hesab',
    'havale',
    'eft',
    'cvv',
    'şifre',
    'bloke',
    'ziraat',
    'garanti',
    'iş bankası',
    'akbank',
    'yapı kredi',
    'vakıfbank',
    'halkbank',
    'enpara',
    'papara',
  ],
};

const PREFIX_MATCH_KEYWORDS = new Set([
  'şifre',
  'sifre',
  'kart',
  'kart numara',
  'ceza',
  'kargo',
  'gönderi',
  'gonderi',
  'paket',
  'banka',
  'hesap',
  'hesab',
  'onay kodu',
  'sms kodu',
]);

const TR_ASCII_MAP = {
  ç: 'c',
  Ç: 'c',
  ğ: 'g',
  Ğ: 'g',
  ı: 'i',
  I: 'i',
  İ: 'i',
  ö: 'o',
  Ö: 'o',
  ş: 's',
  Ş: 's',
  ü: 'u',
  Ü: 'u',
};

const LEADING_PUNCTUATION = new Set(['(', '[', '{', '<', '"', "'"]);
const TRAILING_PUNCTUATION = new Set([
  '.',
  ',',
  '!',
  '?',
  ';',
  ':',
  ')',
  "'",
  '"',
  ']',
  '}',
  '>',
]);

const IPV4_REGEX = /^(?:\d{1,3}\.){3}\d{1,3}$/;
const CASE_TRICK_REGEX = /(?:[a-z][A-Z])|(?:[A-Z]l[A-Z])|(?:[-.]I[a-z])/;
const ZERO_WIDTH_ALWAYS_REGEX =
  /[\u200B\u200C\u200E\u2060-\u2064\u2066\u202E\u180E\u115F\uFEFF\u00AD\u034F]/;
const ZERO_WIDTH_ALWAYS_GLOBAL_REGEX =
  /[\u200B\u200C\u200E\u2060-\u2064\u2066\u202E\u180E\u115F\uFEFF\u00AD\u034F]/g;
const EMOJI_CHAR_REGEX = /\p{Extended_Pictographic}/u;
const HOMOGLYPH_SCRIPT_REGEX = /[\u0400-\u04FF\u0370-\u03FF]/;
const LATIN_CHAR_REGEX = /[a-zA-Z]/;
const UNIT_REGEX = /^\d+(?:[.,]\d+)?[μµ][a-zA-Z]{1,3}$/;
const VALID_HOST_LABEL_REGEX = /^[\p{L}\p{N}-]+$/u;
const VALID_TLD_REGEX = /^[\p{L}]{2,24}$/u;

function escapeRegExp(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function toTurkishLower(str) {
  let out = '';
  for (let i = 0; i < str.length; i += 1) {
    const ch = str[i];
    if (ch === '\u0307') continue;
    out += ch.toLocaleLowerCase('tr-TR').replace(/\u0307/g, '');
  }
  return out;
}

function toAsciiLower(str) {
  let out = '';
  for (let i = 0; i < str.length; i += 1) {
    const ch = str[i];
    if (ch === '\u0307') continue;
    out += TR_ASCII_MAP[ch] || ch.toLowerCase().replace(/\u0307/g, '');
  }
  return out;
}

function trimTokenEdges(token) {
  let start = 0;
  let end = token.length;
  while (start < end && LEADING_PUNCTUATION.has(token[start])) {
    start += 1;
  }
  while (end > start && TRAILING_PUNCTUATION.has(token[end - 1])) {
    end -= 1;
  }
  return token.slice(start, end);
}

function hasSuspiciousZeroWidth(str) {
  if (ZERO_WIDTH_ALWAYS_REGEX.test(str)) {
    return true;
  }
  const chars = Array.from(str);
  for (let i = 0; i < chars.length; i += 1) {
    if (chars[i] === '\u200D') {
      const prev = i > 0 ? chars[i - 1] : '';
      const next = i + 1 < chars.length ? chars[i + 1] : '';
      const prevIsEmoji = EMOJI_CHAR_REGEX.test(prev) || prev === '\uFE0F';
      const nextIsEmoji = EMOJI_CHAR_REGEX.test(next);
      if (!prevIsEmoji && !nextIsEmoji) {
        return true;
      }
    }
  }
  return false;
}

function stripInvisibleChars(str) {
  const withoutAlways = str.replace(ZERO_WIDTH_ALWAYS_GLOBAL_REGEX, '');
  const chars = Array.from(withoutAlways);
  let out = '';
  for (let i = 0; i < chars.length; i += 1) {
    if (chars[i] === '\u200D') {
      const prev = i > 0 ? chars[i - 1] : '';
      const next = i + 1 < chars.length ? chars[i + 1] : '';
      const prevIsEmoji = EMOJI_CHAR_REGEX.test(prev) || prev === '\uFE0F';
      const nextIsEmoji = EMOJI_CHAR_REGEX.test(next);
      if (prevIsEmoji || nextIsEmoji) {
        out += chars[i];
      }
    } else {
      out += chars[i];
    }
  }
  return out;
}

function getRawAuthority(rawUrl) {
  const withoutProtocol = rawUrl.replace(/^https?:\/\//i, '');
  return withoutProtocol.split(/[/?#]/)[0];
}

function hasAtSignTrick(rawUrl) {
  return getRawAuthority(rawUrl).includes('@');
}

function getRawHostname(rawUrl) {
  const authority = getRawAuthority(rawUrl);
  const withoutAuth = authority.includes('@')
    ? authority.split('@').pop()
    : authority;
  return withoutAuth.split(':')[0].replace(/\.+$/, '');
}

function getHostname(rawUrl) {
  try {
    const withProtocol = /^https?:\/\//i.test(rawUrl)
      ? rawUrl
      : `https://${rawUrl}`;
    return new URL(withProtocol).hostname.toLowerCase().replace(/\.+$/, '');
  } catch {
    return getRawHostname(rawUrl).toLowerCase().replace(/\.+$/, '');
  }
}

function isValidHostCandidate(rawHostPart, allowMixedTld) {
  const hostPart = (rawHostPart || '').replace(/\.+$/, '');
  if (!hostPart || !hostPart.includes('.')) return false;
  if (IPV4_REGEX.test(hostPart)) {
    return hostPart
      .split('.')
      .every((octet) => Number(octet) >= 0 && Number(octet) <= 255);
  }

  const labels = hostPart.split('.');
  if (labels.length < 2) return false;
  if (labels.some((label) => !label || !VALID_HOST_LABEL_REGEX.test(label))) {
    return false;
  }

  const tld = labels[labels.length - 1];
  if (!VALID_TLD_REGEX.test(tld)) return false;

  const lowerTld = tld.toLowerCase();
  if (FILE_EXTENSIONS.has(lowerTld)) return false;

  if (!allowMixedTld) {
    const isAllLowerTld = tld === lowerTld;
    const isAllUpperTld = tld === tld.toUpperCase();
    const isCommonTld = COMMON_TLDS.has(lowerTld);
    if (!isAllLowerTld && !isAllUpperTld && !isCommonTld) {
      return false;
    }
  }

  return true;
}

function isLikelyBareDomain(token) {
  if (!token || !token.includes('.')) return false;

  const hasProtocol = /^https?:\/\//i.test(token);
  const hasWww = /^www\./i.test(token);
  if (hasProtocol || hasWww) return true;

  const authority = getRawAuthority(token);
  if (authority.includes('@')) {
    const atParts = authority.split('@');
    const userPart = atParts[0] || '';
    const hostPart = atParts[atParts.length - 1].split(':')[0];
    const hasPath = token.includes('/');
    if (!userPart.includes('.') && !hasPath) {
      return false;
    }
    return isValidHostCandidate(hostPart, true);
  }

  const hostPart = authority.split(':')[0];
  const hasPath = token.includes('/');
  return isValidHostCandidate(hostPart, hasPath);
}

function splitCandidateSegments(rawToken) {
  const stopChunks = rawToken.split(/['!|,]/);
  const segments = [];

  for (const chunk of stopChunks) {
    if (!chunk) continue;
    const protoIdx = chunk.search(/https?:\/\//i);
    if (protoIdx >= 0) {
      segments.push(chunk.slice(protoIdx));
      continue;
    }

    const parts = chunk.split(/[><=]/);
    for (const part of parts) {
      if (!part) continue;
      const colonIdx = part.indexOf(':');
      if (colonIdx > 0 && !/^\d/.test(part.slice(colonIdx + 1))) {
        segments.push(part.slice(colonIdx + 1));
      } else {
        segments.push(part);
      }
    }
  }

  return segments;
}

function extractUrls(text) {
  const normalizedDots = text.replace(/[\u3002\uFF0E\uFF61]/g, '.');
  const tokens = normalizedDots.split(/\s+/);
  const found = [];

  for (const rawToken of tokens) {
    const segments = splitCandidateSegments(rawToken);
    for (const segment of segments) {
      const cleaned = trimTokenEdges(segment);
      if (cleaned && isLikelyBareDomain(cleaned)) {
        found.push(cleaned);
      }
    }
  }

  return [...new Set(found)];
}

function isOfficialDomain(host, rawUrl, rawHost) {
  const cleanHost = (host || '').toLowerCase().replace(/\.+$/, '');
  const cleanRawHost = (rawHost || '').replace(/\.+$/, '');
  if (!cleanHost) return false;
  if (hasAtSignTrick(rawUrl)) return false;
  if (cleanHost.includes('xn--') || /[^\x00-\x7F]/.test(cleanRawHost)) {
    return false;
  }
  if (HOMOGLYPH_SCRIPT_REGEX.test(cleanRawHost)) return false;

  const inWhitelist = OFFICIAL_DOMAIN_WHITELIST.some(
    (official) =>
      cleanHost === official || cleanHost.endsWith(`.${official}`)
  );
  if (inWhitelist) return true;

  if (cleanHost.endsWith('.gov.tr') || cleanHost.endsWith('.edu.tr')) {
    return true;
  }

  return false;
}

function splitHostname(hostname) {
  const cleanHost = (hostname || '').toLowerCase().replace(/\.+$/, '');
  if (!cleanHost || IPV4_REGEX.test(cleanHost)) {
    return { subdomain: '', baseDomain: cleanHost };
  }

  const parts = cleanHost.split('.');
  if (parts.length <= 2) {
    return { subdomain: '', baseDomain: cleanHost };
  }

  const matchedMultiTld = MULTI_PART_TR_TLDS.find((tld) =>
    cleanHost.endsWith(tld)
  );
  const basePartCount = matchedMultiTld ? 3 : 2;

  if (parts.length <= basePartCount) {
    return { subdomain: '', baseDomain: cleanHost };
  }

  const baseDomain = parts.slice(-basePartCount).join('.');
  const subdomain = `${parts.slice(0, -basePartCount).join('.')}.`;
  return { subdomain, baseDomain };
}

function parseLinkDetails(rawUrl) {
  const rawHost = getRawHostname(rawUrl);
  try {
    const withProtocol = /^https?:\/\//i.test(rawUrl)
      ? rawUrl
      : `https://${rawUrl}`;
    const parsed = new URL(withProtocol);
    const host = parsed.hostname.toLowerCase().replace(/\.+$/, '');
    const { subdomain, baseDomain } = splitHostname(host);
    const rawPath = `${parsed.pathname}${parsed.search}${parsed.hash}`;
    const path = rawPath === '/' && !rawUrl.endsWith('/') ? '' : rawPath;
    return {
      raw: rawUrl,
      subdomain,
      baseDomain,
      path,
      isOfficial: isOfficialDomain(host, rawUrl, rawHost),
    };
  } catch {
    const host = getHostname(rawUrl);
    const { subdomain, baseDomain } = splitHostname(host);
    return {
      raw: rawUrl,
      subdomain,
      baseDomain: baseDomain || rawUrl,
      path: '',
      isOfficial: isOfficialDomain(host, rawUrl, rawHost),
    };
  }
}

function hasSpoofedKeywordInHost(host) {
  const cleanHost = (host || '').replace(/\.+$/, '');
  const ascii = toAsciiLower(cleanHost);
  const lookalike = ascii.replace(/1/g, 'i').replace(/0/g, 'o');
  return SPOOFED_URL_KEYWORDS.some(
    (kw) => ascii.includes(kw) || lookalike.includes(kw)
  );
}

function matchesKeywordBoundary(haystack, keyword, isPrefix) {
  const escaped = escapeRegExp(keyword);
  const pattern = isPrefix
    ? new RegExp(`(?<![a-z0-9çğıöşü])${escaped}`)
    : new RegExp(`(?<![a-z0-9çğıöşü])${escaped}(?![a-z0-9çğıöşü])`);
  return pattern.test(haystack);
}

function findMatchingKeywords(text, keywords) {
  const trLower = toTurkishLower(text);
  const asciiLower = toAsciiLower(text);

  return keywords.filter((kw) => {
    const kwTr = toTurkishLower(kw);
    const kwAscii = toAsciiLower(kw);
    const isPrefix =
      PREFIX_MATCH_KEYWORDS.has(kwTr) || PREFIX_MATCH_KEYWORDS.has(kwAscii);
    return (
      matchesKeywordBoundary(trLower, kwTr, isPrefix) ||
      matchesKeywordBoundary(asciiLower, kwAscii, isPrefix)
    );
  });
}

function detectTopics(text) {
  const topics = [];
  for (const [topic, keywords] of Object.entries(TOPIC_KEYWORDS)) {
    if (findMatchingKeywords(text, keywords).length > 0) {
      topics.push(topic);
    }
  }
  return topics;
}

function isHomoglyphToken(token) {
  if (!token || UNIT_REGEX.test(token)) return false;
  if (!HOMOGLYPH_SCRIPT_REGEX.test(token)) return false;
  if (!LATIN_CHAR_REGEX.test(token)) return false;
  if (/^\d/.test(token) && !token.includes('.')) return false;
  return true;
}

function getAdviceByLevel(level, hasFindings = false) {
  if (level === 'danger') {
    return [
      'Mesajdaki hiçbir bağlantıya tıklamayın ve kişisel/banka bilgilerinizi paylaşmayın.',
      'İlgili kurumun resmi web sitesine (ör. turkiye.gov.tr) veya mobil uygulamasına kendiniz girerek durumu kontrol edin.',
      'Göndericiyi engelleyin; maddi kayıp veya bilgi paylaşımı olduysa bankanızı arayıp 112 / Siber Suçlarla Mücadele birimine başvurun.',
    ];
  }
  if (level === 'warning') {
    return [
      'Bağlantıya tıklamadan önce alan adını dikkatlice inceleyin ve göndericiyi resmi kanallardan doğrulayın.',
      'SMS onay kodu, şifre, kart bilgisi veya IBAN üzerinden para transferi taleplerine kesinlikle yanıt vermeyin.',
      'Şüphe devam ediyorsa mesajı silin ve ilgili kurumun resmi müşteri hizmetlerini arayın.',
    ];
  }
  if (hasFindings) {
    return [
      'Düşük riskli bir işaret tespit edildi. Özellikle kısaltılmış bağlantılara tıklamadan önce dikkatli olun.',
      'Resmi işlem gerektiren durumlarda bağlantılar yerine doğrudan kurumun kendi uygulamasını kullanın.',
    ];
  }
  return [
    'Belirgin bir dolandırıcılık işareti tespit edilmedi; yine de tanımadığınız kişilerden gelen taleplere temkinli yaklaşın.',
    'Resmi işlem gerektiren durumlarda bağlantılar yerine doğrudan kurumun kendi uygulamasını kullanın.',
  ];
}

export function analyzeMessage(text) {
  const limitedRaw =
    typeof text === 'string' ? text.slice(0, MAX_INPUT_LENGTH) : '';
  const normalizedText = limitedRaw
    .normalize('NFKC')
    .slice(0, MAX_INPUT_LENGTH);
  const input = normalizedText.trim();

  if (!input) {
    return {
      score: 0,
      level: 'safe',
      urlsFound: [],
      links: [],
      findings: [],
      advice: getAdviceByLevel('safe'),
      originalText: normalizedText,
      detectedTopics: [],
    };
  }

  const cleanInput = stripInvisibleChars(input);
  const urlsFound = extractUrls(input);
  const links = urlsFound.map(parseLinkDetails);
  const detectedTopics = detectTopics(cleanInput);
  const findings = [];
  let rawScore = 0;

  const hostnames = urlsFound.map((url) => ({
    url,
    rawHost: getRawHostname(url),
    host: getHostname(url),
  }));

  const atTrickMatches = hostnames.filter(({ url }) => hasAtSignTrick(url));
  if (atTrickMatches.length > 0) {
    rawScore += 50;
    findings.push({
      title: 'Bağlantıda @ İşareti ile Adres Gizleme',
      reason: `"${atTrickMatches[0].url}" bağlantısı @ işareti kullanarak gerçek hedef olan "${atTrickMatches[0].host}" adresini gizlemeye çalışıyor.`,
      severity: 'high',
      points: 50,
      matches: atTrickMatches.map(({ url }) => url),
    });
  }

  const riskyTldMatches = hostnames.filter(({ host }) =>
    RISKY_TLDS.some((tld) => host.endsWith(tld))
  );
  if (riskyTldMatches.length > 0) {
    rawScore += 30;
    findings.push({
      title: 'Riskli Alan Adı Uzantısı (TLD)',
      reason: `"${riskyTldMatches[0].host}" adresi oltalama saldırılarında sıkça kullanılan riskli bir uzantı içeriyor.`,
      severity: 'high',
      points: 30,
      matches: riskyTldMatches.map(({ url }) => url),
    });
  }

  const shortenerMatches = hostnames.filter(({ host }) =>
    SHORTENERS.some((domain) => host === domain || host.endsWith(`.${domain}`))
  );
  if (shortenerMatches.length > 0) {
    rawScore += 25;
    findings.push({
      title: 'Kısaltılmış Bağlantı Kullanımı',
      reason: `"${shortenerMatches[0].url}" kısaltılmış bir linktir ve gerçek hedef adresi gizlemek için kullanılabilir.`,
      severity: 'medium',
      points: 25,
      matches: shortenerMatches.map(({ url }) => url),
    });
  }

  const ipUrlMatches = hostnames.filter(({ host }) => IPV4_REGEX.test(host));
  if (ipUrlMatches.length > 0) {
    rawScore += 40;
    findings.push({
      title: 'IP Adresi İçeren Bağlantı',
      reason: `"${ipUrlMatches[0].url}" alan adı yerine doğrudan IP adresi kullanıyor; bu durum sahte sitelerde yaygındır.`,
      severity: 'high',
      points: 40,
      matches: ipUrlMatches.map(({ url }) => url),
    });
  }

  const httpMatches = urlsFound.filter((url) => /^http:\/\//i.test(url));
  if (httpMatches.length > 0) {
    rawScore += 15;
    findings.push({
      title: 'Güvensiz Bağlantı Protokolü (HTTP)',
      reason: `"${httpMatches[0]}" şifrelenmemiş HTTP protokolü kullanıyor (HTTPS değil).`,
      severity: 'low',
      points: 15,
      matches: httpMatches,
    });
  }

  const caseTrickMatches = hostnames.filter(
    ({ url, host, rawHost }) =>
      !isOfficialDomain(host, url, rawHost) && CASE_TRICK_REGEX.test(rawHost)
  );
  if (caseTrickMatches.length > 0) {
    rawScore += 25;
    findings.push({
      title: 'Alan Adında Harf Hilesi',
      reason: `"${caseTrickMatches[0].rawHost}" adresinde göz yanılması oluşturabilecek büyük/küçük harf kullanımı var.`,
      severity: 'high',
      points: 25,
      matches: caseTrickMatches.map(({ url }) => url),
    });
  }

  const punycodeOrIdnMatches = hostnames.filter(
    ({ host, rawHost }) =>
      host.includes('xn--') || /[^\x00-\x7F]/.test(rawHost)
  );
  if (punycodeOrIdnMatches.length > 0) {
    rawScore += 45;
    findings.push({
      title: 'Sahte Karakter / Punycode Alan Adı',
      reason: `"${punycodeOrIdnMatches[0].rawHost}" adresi ASCII dışı veya kodlanmış (xn--) karakter içeriyor; bu yöntem sahte alan adı oluşturmak için kullanılır.`,
      severity: 'high',
      points: 45,
      matches: punycodeOrIdnMatches.map(({ url }) => url),
    });
  }

  const spoofedDomainMatches = hostnames.filter(
    ({ url, host, rawHost }) =>
      hasSpoofedKeywordInHost(host) && !isOfficialDomain(host, url, rawHost)
  );
  if (spoofedDomainMatches.length > 0) {
    rawScore += 45;
    findings.push({
      title: 'Sahte veya Taklit Resmi Alan Adı',
      reason: `"${spoofedDomainMatches[0].host}" adresi resmi kurum adı içeriyor ancak doğrulanmış resmi alan adlarından biri değil.`,
      severity: 'high',
      points: 45,
      matches: spoofedDomainMatches.map(({ url }) => url),
    });
  }

  let textWithoutUrlPaths = cleanInput;
  for (const url of urlsFound) {
    textWithoutUrlPaths = textWithoutUrlPaths
      .split(url)
      .join(getHostname(url));
  }

  const institutionMatches = findMatchingKeywords(
    textWithoutUrlPaths,
    INSTITUTION_KEYWORDS
  );
  const nonOfficialUrls = hostnames.filter(
    ({ url, host, rawHost }) => !isOfficialDomain(host, url, rawHost)
  );
  if (institutionMatches.length > 0 && nonOfficialUrls.length > 0) {
    rawScore += 45;
    findings.push({
      title: 'Resmi Kurum Taklidi Çelişkisi',
      reason: `Mesajda resmi kurum ifadeleri (${institutionMatches.slice(0, 3).join(', ')}) geçmesine rağmen bağlantı doğrulanmış resmi adreslerden biri değil.`,
      severity: 'high',
      points: 45,
      matches: [
        ...new Set([
          ...institutionMatches,
          ...nonOfficialUrls.map(({ url }) => url),
        ]),
      ],
    });
  }

  const urgencyMatches = findMatchingKeywords(cleanInput, URGENCY_KEYWORDS);
  if (urgencyMatches.length > 0) {
    rawScore += 20;
    findings.push({
      title: 'Aciliyet ve Korku Baskısı',
      reason: `Kullanıcıyı panikle hızlı hareket etmeye zorlayan ifadeler tespit edildi: ${urgencyMatches.slice(0, 4).join(', ')}.`,
      severity: 'medium',
      points: 20,
      matches: urgencyMatches,
    });
  }

  const dataMoneyMatches = findMatchingKeywords(cleanInput, DATA_MONEY_KEYWORDS);
  if (dataMoneyMatches.length > 0) {
    rawScore += 25;
    findings.push({
      title: 'Hassas Veri veya Para Talebi',
      reason: `Kişisel bilgi, doğrulama kodu veya para transferi çağrıştıran ifadeler bulundu: ${dataMoneyMatches.slice(0, 4).join(', ')}.`,
      severity: 'high',
      points: 25,
      matches: dataMoneyMatches,
    });
  }

  const familyMatches = findMatchingKeywords(cleanInput, FAMILY_SCAM_KEYWORDS);
  if (familyMatches.length > 0) {
    rawScore += 30;
    findings.push({
      title: 'WhatsApp / Aile Yakını Taklidi',
      reason: `Yakınınızmış gibi davranarak acil yardım/para isteyen kalıplar tespit edildi: ${familyMatches.join(', ')}.`,
      severity: 'high',
      points: 30,
      matches: familyMatches,
    });
  }

  if (hasSuspiciousZeroWidth(input)) {
    const zeroWidthMatches = [
      ...new Set(
        input
          .split(/\s+/)
          .map(trimTokenEdges)
          .filter((token) => hasSuspiciousZeroWidth(token))
      ),
    ];
    rawScore += 40;
    findings.push({
      title: 'Gizlenmiş / Görünmez Karakter Tespiti',
      reason:
        'Metinde veya bağlantıda filtreleri aşmak için kullanılan görünmez karakterler tespit edildi.',
      severity: 'high',
      points: 40,
      matches: zeroWidthMatches,
    });
  }

  const homoglyphUrlMatches = urlsFound.filter((url) =>
    HOMOGLYPH_SCRIPT_REGEX.test(url)
  );
  const homoglyphTokenMatches = input
    .split(/\s+/)
    .map(trimTokenEdges)
    .filter(isHomoglyphToken);
  const homoglyphMatches = [
    ...new Set([...homoglyphUrlMatches, ...homoglyphTokenMatches]),
  ];
  if (homoglyphMatches.length > 0) {
    rawScore += 45;
    findings.push({
      title: 'Sahte Karakter / Alfabesi Değiştirilmiş Adres',
      reason:
        'Latin harflerinin arasına benzer görünen Kiril veya Yunan alfabesi karakterleri karıştırılmış; bu yöntem sahte adres oluşturmak için kullanılır.',
      severity: 'high',
      points: 45,
      matches: homoglyphMatches,
    });
  }

  const score = Math.min(100, rawScore);
  const level = score >= 60 ? 'danger' : score >= 30 ? 'warning' : 'safe';

  return {
    score,
    level,
    urlsFound,
    links,
    findings,
    advice: getAdviceByLevel(level, findings.length > 0),
    originalText: normalizedText,
    detectedTopics,
  };
}
