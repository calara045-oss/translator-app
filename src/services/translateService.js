export async function translateText(text, from, to, signal) {
  const langpair = `${from}|${to}`;
  const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=${langpair}`;
  const res = await fetch(url, { signal });
  if (!res.ok) throw new Error("Network error");
  const data = await res.json();
  if (data.responseStatus !== 200) throw new Error(data.responseDetails || "Translation failed");
  return data.responseData.translatedText;
}
