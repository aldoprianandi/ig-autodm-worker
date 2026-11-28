export function isOpeningRetryComment(text: string): boolean {
  const normalized = text
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f\u064b-\u065f\u0670\u0640]/g, "")
    .replace(/ٱ/g, "ا")
    .replace(/ة/g, "ه")
    .replace(/ى/g, "ي")
    .normalize("NFC")
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .trim();

  if (!normalized) return false;

  return [
    "belum ada",
    "blm ada",
    "belom ada",
    "ga ada",
    "gak ada",
    "nggak ada",
    "ngga ada",
    "gk ada",
    "kagak ada",
    "dm belum",
    "dm blm",
    "dm belom",
    "dm ga",
    "dm gak",
    "dm gk",
    "dm tidak",
    "dm kaga",
    "dm kagak",
    "belum masuk",
    "blm masuk",
    "ga masuk",
    "gak masuk",
    "nggak masuk",
    "tidak masuk",
    "dm mana",
    "dmnya mana",
    "no dm",
    "no message",
    "not received",
    "didnt get",
    "didn t get",
    "did not get",
    "nothing received",
    "cant see",
    "can t see",
    "لم تصل",
    "ما وصل",
    "ما وصلني",
    "لم يصلني",
    "مفيش رساله",
    "ما جاني"
  ].some((phrase) => normalized.includes(phrase));
}
