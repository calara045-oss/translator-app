import { useState, useEffect, useRef, useCallback } from "react";
import { useDebounce } from "./hooks/useDebounce";
import { translateText } from "./services/translateService";
import logoSvg from "./assets/logo.svg";
import heroImg from "./assets/hero_img.jpg";
import heroImgSm from "./assets/hero_img-sm.jpg";
import "./App.css";

// ── Language data ─────────────────────────────────────────────────
const PINNED_INPUT  = ["auto", "en", "fr"];
const PINNED_OUTPUT = ["en", "fr"];

const ALL_LANGUAGES = [
  { code: "auto", label: "Detect Language", locale: null,    flag: "🔍" },
  { code: "en",   label: "English",         locale: "en-US", flag: "🇬🇧" },
  { code: "fr",   label: "French",          locale: "fr-FR", flag: "🇫🇷" },
  { code: "es",   label: "Spanish",         locale: "es-ES", flag: "🇪🇸" },
  { code: "de",   label: "German",          locale: "de-DE", flag: "🇩🇪" },
  { code: "it",   label: "Italian",         locale: "it-IT", flag: "🇮🇹" },
  { code: "pt",   label: "Portuguese",      locale: "pt-PT", flag: "🇵🇹" },
  { code: "ru",   label: "Russian",         locale: "ru-RU", flag: "🇷🇺" },
  { code: "zh",   label: "Chinese",         locale: "zh-CN", flag: "🇨🇳" },
  { code: "ja",   label: "Japanese",        locale: "ja-JP", flag: "🇯🇵" },
  { code: "ko",   label: "Korean",          locale: "ko-KR", flag: "🇰🇷" },
  { code: "ar",   label: "Arabic",          locale: "ar-SA", flag: "🇸🇦" },
  { code: "hi",   label: "Hindi",           locale: "hi-IN", flag: "🇮🇳" },
  { code: "tr",   label: "Turkish",         locale: "tr-TR", flag: "🇹🇷" },
  { code: "nl",   label: "Dutch",           locale: "nl-NL", flag: "🇳🇱" },
  { code: "pl",   label: "Polish",          locale: "pl-PL", flag: "🇵🇱" },
  { code: "sv",   label: "Swedish",         locale: "sv-SE", flag: "🇸🇪" },
  { code: "da",   label: "Danish",          locale: "da-DK", flag: "🇩🇰" },
  { code: "fi",   label: "Finnish",         locale: "fi-FI", flag: "🇫🇮" },
  { code: "no",   label: "Norwegian",       locale: "no-NO", flag: "🇳🇴" },
  { code: "cs",   label: "Czech",           locale: "cs-CZ", flag: "🇨🇿" },
  { code: "sk",   label: "Slovak",          locale: "sk-SK", flag: "🇸🇰" },
  { code: "hu",   label: "Hungarian",       locale: "hu-HU", flag: "🇭🇺" },
  { code: "ro",   label: "Romanian",        locale: "ro-RO", flag: "🇷🇴" },
  { code: "bg",   label: "Bulgarian",       locale: "bg-BG", flag: "🇧🇬" },
  { code: "hr",   label: "Croatian",        locale: "hr-HR", flag: "🇭🇷" },
  { code: "sr",   label: "Serbian",         locale: "sr-RS", flag: "🇷🇸" },
  { code: "uk",   label: "Ukrainian",       locale: "uk-UA", flag: "🇺🇦" },
  { code: "el",   label: "Greek",           locale: "el-GR", flag: "🇬🇷" },
  { code: "he",   label: "Hebrew",          locale: "he-IL", flag: "🇮🇱" },
  { code: "fa",   label: "Persian",         locale: "fa-IR", flag: "🇮🇷" },
  { code: "th",   label: "Thai",            locale: "th-TH", flag: "🇹🇭" },
  { code: "vi",   label: "Vietnamese",      locale: "vi-VN", flag: "🇻🇳" },
  { code: "id",   label: "Indonesian",      locale: "id-ID", flag: "🇮🇩" },
  { code: "ms",   label: "Malay",           locale: "ms-MY", flag: "🇲🇾" },
  { code: "tl",   label: "Filipino",        locale: "tl-PH", flag: "🇵🇭" },
  { code: "bn",   label: "Bengali",         locale: "bn-BD", flag: "🇧🇩" },
  { code: "ur",   label: "Urdu",            locale: "ur-PK", flag: "🇵🇰" },
  { code: "ta",   label: "Tamil",           locale: "ta-IN", flag: "🇮🇳" },
  { code: "te",   label: "Telugu",          locale: "te-IN", flag: "🇮🇳" },
  { code: "mr",   label: "Marathi",         locale: "mr-IN", flag: "🇮🇳" },
  { code: "sw",   label: "Swahili",         locale: "sw-KE", flag: "🇰🇪" },
  { code: "af",   label: "Afrikaans",       locale: "af-ZA", flag: "🇿🇦" },
  { code: "ca",   label: "Catalan",         locale: "ca-ES", flag: "🏴" },
  { code: "eu",   label: "Basque",          locale: "eu-ES", flag: "🏴" },
  { code: "gl",   label: "Galician",        locale: "gl-ES", flag: "🏴" },
  { code: "lt",   label: "Lithuanian",      locale: "lt-LT", flag: "🇱🇹" },
  { code: "lv",   label: "Latvian",         locale: "lv-LV", flag: "🇱🇻" },
  { code: "et",   label: "Estonian",        locale: "et-EE", flag: "🇪🇪" },
  { code: "sl",   label: "Slovenian",       locale: "sl-SI", flag: "🇸🇮" },
  { code: "sq",   label: "Albanian",        locale: "sq-AL", flag: "🇦🇱" },
  { code: "mk",   label: "Macedonian",      locale: "mk-MK", flag: "🇲🇰" },
  { code: "hy",   label: "Armenian",        locale: "hy-AM", flag: "🇦🇲" },
  { code: "ka",   label: "Georgian",        locale: "ka-GE", flag: "🇬🇪" },
  { code: "az",   label: "Azerbaijani",     locale: "az-AZ", flag: "🇦🇿" },
  { code: "kk",   label: "Kazakh",          locale: "kk-KZ", flag: "🇰🇿" },
  { code: "uz",   label: "Uzbek",           locale: "uz-UZ", flag: "🇺🇿" },
  { code: "is",   label: "Icelandic",       locale: "is-IS", flag: "🇮🇸" },
  { code: "ga",   label: "Irish",           locale: "ga-IE", flag: "🇮🇪" },
  { code: "cy",   label: "Welsh",           locale: "cy-GB", flag: "🏴" },
  { code: "mt",   label: "Maltese",         locale: "mt-MT", flag: "🇲🇹" },
  { code: "la",   label: "Latin",           locale: null,    flag: "🏛️" },
  { code: "eo",   label: "Esperanto",       locale: null,    flag: "🌍" },
];

const LANG_MAP = Object.fromEntries(ALL_LANGUAGES.map((l) => [l.code, l]));
const getLang  = (code) => LANG_MAP[code] || LANG_MAP["en"];

// ── SVG Icons ─────────────────────────────────────────────────────
const IconCopy = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 20 20" fill="none">
    <path d="M11.6668 5.83337V5.83337C11.6668 5.36872 11.6668 5.13639 11.6284 4.94319C11.4706 4.14981 10.8504 3.52962 10.057 3.3718C9.86381 3.33337 9.63148 3.33337 9.16683 3.33337H7.3335C5.44788 3.33337 4.50507 3.33337 3.91928 3.91916C3.3335 4.50495 3.3335 5.44776 3.3335 7.33338V9.16671C3.3335 9.63136 3.3335 9.86369 3.37193 10.0569C3.52974 10.8503 4.14993 11.4705 4.94332 11.6283C5.13651 11.6667 5.36884 11.6667 5.8335 11.6667V11.6667" stroke="currentColor" strokeWidth="2"/>
    <rect x="8.3335" y="8.33337" width="8.33333" height="8.33333" rx="2" stroke="currentColor" strokeWidth="2"/>
  </svg>
);
const IconSound = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 20 20" fill="none">
    <path d="M3.46532 11.6089C2.87114 10.6186 2.87114 9.38143 3.46532 8.39114C3.64663 8.08895 3.94701 7.87726 4.29258 7.80815L5.70344 7.52598C5.78749 7.50917 5.86326 7.46409 5.91814 7.39824L7.17085 5.89498C8.3534 4.47592 8.94468 3.76638 9.47234 3.95742C10 4.14846 10 5.07207 10 6.91928L10 13.0807C10 14.9279 10 15.8515 9.47234 16.0426C8.94468 16.2336 8.3534 15.5241 7.17085 14.105L5.91814 12.6018C5.86326 12.5359 5.78749 12.4908 5.70344 12.474L4.29258 12.1918C3.94701 12.1227 3.64663 11.9111 3.46532 11.6089Z" fill="currentColor"/>
    <path d="M12.1129 7.05376C12.8903 7.83114 13.329 8.88425 13.3333 9.98363C13.3376 11.083 12.9073 12.1395 12.1361 12.923" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
    <path d="M15.5472 5.28599C16.791 6.5298 17.4929 8.21478 17.4998 9.97378C17.5067 11.7328 16.8182 13.4232 15.5842 14.6768" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
  </svg>
);
const IconSwap = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 20 20" fill="none">
    <path d="M1.6665 6.66671L0.959397 5.9596L0.25229 6.66671L0.959397 7.37381L1.6665 6.66671ZM17.4998 7.66671C18.0521 7.66671 18.4998 7.21899 18.4998 6.66671C18.4998 6.11442 18.0521 5.66671 17.4998 5.66671V7.66671ZM4.29273 2.62627L0.959397 5.9596L2.37361 7.37381L5.70694 4.04048L4.29273 2.62627ZM0.959397 7.37381L4.29273 10.7071L5.70694 9.29293L2.37361 5.9596L0.959397 7.37381ZM1.6665 7.66671H17.4998V5.66671H1.6665V7.66671Z" fill="currentColor"/>
    <path d="M18.3335 13.3333L19.0406 12.6262L19.7477 13.3333L19.0406 14.0404L18.3335 13.3333ZM10.8335 14.3333C10.2812 14.3333 9.8335 13.8856 9.8335 13.3333C9.8335 12.781 10.2812 12.3333 10.8335 12.3333L10.8335 14.3333ZM15.7073 9.29289L19.0406 12.6262L17.6264 14.0404L14.2931 10.7071L15.7073 9.29289ZM19.0406 14.0404L15.7073 17.3738L14.2931 15.9596L17.6264 12.6262L19.0406 14.0404ZM18.3335 14.3333L10.8335 14.3333L10.8335 12.3333L18.3335 12.3333L18.3335 14.3333Z" fill="currentColor"/>
  </svg>
);
const IconTranslate = ({ size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path d="M6 20H18" stroke="currentColor" strokeWidth="2"/>
    <path d="M9 12H15" stroke="currentColor" strokeWidth="2"/>
    <path d="M7 17L10.1165 8.27376C10.9024 6.0734 11.2953 4.97321 12 4.97321C12.7047 4.97321 13.0976 6.07339 13.8835 8.27375L17 17" stroke="currentColor" strokeWidth="2"/>
  </svg>
);
const IconChevronDown = ({ size = 12, open }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" fill="none"
    style={{ transition: "transform 0.2s ease", transform: open ? "rotate(180deg)" : "rotate(0deg)", flexShrink: 0 }}>
    <path d="M12 6L8 10L4 6" stroke="currentColor" strokeWidth="2"/>
  </svg>
);
const IconCheck = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 20 20" fill="none">
    <path d="M4 10L8 14L16 6" stroke="#4ade80" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);
const IconSearch = ({ size = 14 }) => (
  <svg width={size} height={size} viewBox="0 0 20 20" fill="none">
    <circle cx="9" cy="9" r="6" stroke="currentColor" strokeWidth="2"/>
    <path d="M13.5 13.5L17 17" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
  </svg>
);
const IconX = ({ size = 11 }) => (
  <svg width={size} height={size} viewBox="0 0 20 20" fill="none">
    <path d="M5 5L15 15M15 5L5 15" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"/>
  </svg>
);

// ── Language Dropdown Component ───────────────────────────────────
function LanguageDropdown({ selected, onChange, isOutput, otherSelected }) {
  const [open, setOpen]     = useState(false);
  const [search, setSearch] = useState("");
  const wrapRef             = useRef(null);
  const searchRef           = useRef(null);

  const pinnedCodes = isOutput ? PINNED_OUTPUT : PINNED_INPUT;
  const pinnedLangs = pinnedCodes.map((c) => LANG_MAP[c]);
  const isExtraActive = !pinnedCodes.includes(selected);

  // Close on outside click
  useEffect(() => {
    const handler = (e) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) {
        setOpen(false);
        setSearch("");
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  // Focus search input when dropdown opens
  useEffect(() => {
    if (open) {
      setTimeout(() => searchRef.current?.focus(), 50);
    }
  }, [open]);

  const handleSelect = (code) => {
    onChange(code);
    setOpen(false);
    setSearch("");
  };

  const toggleOpen = () => {
    setOpen((v) => !v);
    if (open) setSearch("");
  };

  // Dropdown shows all non-pinned languages (excluding auto for output)
  const extraLangs = ALL_LANGUAGES.filter(
    (l) => !pinnedCodes.includes(l.code) && l.code !== "auto"
  );

  const filtered = search.trim()
    ? extraLangs.filter(
        (l) =>
          l.label.toLowerCase().includes(search.toLowerCase()) ||
          l.code.toLowerCase().includes(search.toLowerCase())
      )
    : extraLangs;

  const dropdownTriggerLabel = isExtraActive ? getLang(selected).label : "More";

  return (
    <div className="lang-dropdown-wrap" ref={wrapRef}>
      {/* Pinned quick-access tabs */}
      {pinnedLangs.map((l) => (
        <button
          key={l.code}
          className={`lang-tab ${selected === l.code ? "active" : ""}`}
          onClick={() => handleSelect(l.code)}
        >
          {l.label}
        </button>
      ))}

      {/* "More" trigger button — shows selected extra language name if one is active */}
      <button
        className={`lang-tab lang-tab-more ${isExtraActive ? "active" : ""} ${open ? "dropdown-open" : ""}`}
        onClick={toggleOpen}
        aria-haspopup="listbox"
        aria-expanded={open}
      >
        <span className="more-label">{dropdownTriggerLabel}</span>

        {/* ✕ clear button when an extra lang is active */}
        {isExtraActive && (
          <span
            className="more-clear"
            title="Clear selection"
            onClick={(e) => {
              e.stopPropagation();
              handleSelect(isOutput ? "fr" : "en");
            }}
          >
            <IconX size={10} />
          </span>
        )}
        <IconChevronDown size={12} open={open} />
      </button>

      {/* Dropdown panel */}
      {open && (
        <div className="dropdown-panel" role="listbox" aria-label="Select language">
          {/* Search bar */}
          <div className="dropdown-search-wrap">
            <span className="search-icon"><IconSearch size={13} /></span>
            <input
              ref={searchRef}
              className="dropdown-search"
              placeholder="Search language…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Escape") { setOpen(false); setSearch(""); }
                if (e.key === "Enter" && filtered.length > 0) handleSelect(filtered[0].code);
              }}
            />
            {search && (
              <button className="search-clear-btn" onClick={() => setSearch("")}>
                <IconX size={10} />
              </button>
            )}
          </div>

          {/* Language list */}
          <div className="dropdown-list">
            {filtered.length === 0 ? (
              <div className="dropdown-empty">No languages found for "{search}"</div>
            ) : (
              filtered.map((l) => {
                const isSelected = selected === l.code;
                const isInUse    = l.code === otherSelected;
                return (
                  <button
                    key={l.code}
                    className={`dropdown-item ${isSelected ? "selected" : ""} ${isInUse ? "in-use" : ""}`}
                    onClick={() => !isInUse && handleSelect(l.code)}
                    role="option"
                    aria-selected={isSelected}
                    disabled={isInUse}
                  >
                    <span className="dropdown-flag">{l.flag}</span>
                    <span className="dropdown-item-label">{l.label}</span>
                    <span className="dropdown-item-code">{l.code}</span>
                    {isSelected && <span className="dropdown-check"><IconCheck size={14} /></span>}
                    {isInUse && !isSelected && <span className="in-use-badge">in use</span>}
                  </button>
                );
              })
            )}
          </div>
        </div>
      )}
    </div>
  );
}

// ── Copy Button ───────────────────────────────────────────────────
function CopyBtn({ text }) {
  const [copied, setCopied] = useState(false);
  const handle = async () => {
    if (!text) return;
    try { await navigator.clipboard.writeText(text); setCopied(true); setTimeout(() => setCopied(false), 1800); }
    catch {}
  };
  return (
    <button className={`icon-btn ${copied ? "copied" : ""}`} onClick={handle} title="Copy">
      {copied ? <IconCheck /> : <IconCopy />}
    </button>
  );
}

// ── Speak Button ──────────────────────────────────────────────────
function SpeakBtn({ text, locale }) {
  const speak = () => {
    if (!text || !window.speechSynthesis) return;
    window.speechSynthesis.cancel();
    const utt = new SpeechSynthesisUtterance(text);
    if (locale) utt.lang = locale;
    window.speechSynthesis.speak(utt);
  };
  return <button className="icon-btn" onClick={speak} title="Listen"><IconSound /></button>;
}

// ── Skeleton ──────────────────────────────────────────────────────
function Skeleton() {
  return (
    <div className="skeleton-wrap">
      <div className="skeleton" style={{ width: "68%" }} />
      <div className="skeleton" style={{ width: "48%" }} />
    </div>
  );
}

// ── Input Card ────────────────────────────────────────────────────
function InputCard({ inputText, setInputText, fromLang, setFromLang, toLang, setToLang, loading, onTranslate }) {
  const charCount = inputText.length;
  const handleFromChange = (code) => {
    setFromLang(code);
    if (code !== "auto" && code === toLang) setToLang(code === "fr" ? "en" : "fr");
  };

  return (
    <div className="card input-card">
      <LanguageDropdown selected={fromLang} onChange={handleFromChange} isOutput={false} otherSelected={toLang} />
      <div className="divider" />
      <div className="textarea-wrap">
        <textarea
          className="input-textarea"
          value={inputText}
          maxLength={500}
          placeholder="Type something to translate…"
          onChange={(e) => setInputText(e.target.value)}
          rows={5}
        />
        <span className={`char-counter ${charCount > 450 ? "warn" : ""}`}>{charCount}/500</span>
      </div>
      <div className="divider" />
      <div className="controls-row">
        <div className="controls-left">
          <SpeakBtn text={inputText} locale={getLang(fromLang).locale} />
          <CopyBtn text={inputText} />
        </div>
        <button className="translate-btn" disabled={loading || !inputText.trim()} onClick={onTranslate}>
          <IconTranslate size={18} />
          {loading ? "Translating…" : "Translate"}
        </button>
      </div>
    </div>
  );
}

// ── Input Card Modified ────────────────────────────────────────────────────
function InputCardModified({ inputText, setInputText, fromLang, setFromLang, toLang, setToLang, loading, onTranslate }) {
  const charCount = inputText.length;
  const handleFromChange = (code) => {
    setFromLang(code);
    if (code !== "auto" && code === toLang) setToLang(code === "fr" ? "en" : "fr");
  };

  return (
    <div className="card input-card">
      <LanguageDropdown selected={fromLang} onChange={handleFromChange} isOutput={false} otherSelected={toLang} />
      <div className="divider" />
      <div className="textarea-wrap">
        <textarea
          className="input-textarea"
          value={inputText}
          maxLength={500}
          placeholder="Type something to translate…"
          onChange={(e) => setInputText(e.target.value)}
          rows={5}
        />
        <span className={`char-counter ${charCount > 450 ? "warn" : ""}`}>{charCount}/500</span>
      </div>
      <div className="divider" />
      <div className="controls-row">
        <div className="controls-left">
          <SpeakBtn text={inputText} locale={getLang(fromLang).locale} />
          <CopyBtn text={inputText} />
        </div>
        <button className="translate-btn" disabled={loading || !inputText.trim()} onClick={onTranslate}>
          <IconTranslate size={18} />
          {loading ? "Translating…" : "Translate"}
        </button>
      </div>
    </div>
  );
}

// ── Output Card ───────────────────────────────────────────────────
function OutputCard({ outputText, toLang, setToLang, fromLang, setFromLang, inputText, setInputText, loading, error }) {
  const handleToChange = (code) => {
    setToLang(code);
    if (code === fromLang) setFromLang(code === "en" ? "fr" : "en");
  };
  const handleSwap = () => {
    if (fromLang === "auto") return;
    const tmp = fromLang;
    setFromLang(toLang);
    setToLang(tmp);
    setInputText(outputText || inputText);
  };

  return (
    <div className="card output-card">
      <div className="output-header">
        <LanguageDropdown selected={toLang} onChange={handleToChange} isOutput={true} otherSelected={fromLang} />
        <button className="icon-btn swap-btn" onClick={handleSwap} title="Swap languages"><IconSwap /></button>
      </div>
      <div className="divider" />
      <div className="output-body">
        {loading ? <Skeleton />
          : error ? <p className="error-text">{error}</p>
          : <div key={outputText} className={`output-text ${!outputText ? "muted" : ""}`}>
              {outputText || "Translation will appear here…"}
            </div>
        }
      </div>
      <div className="divider" />
      <div className="controls-row">
        <div className="controls-left">
          <SpeakBtn text={outputText} locale={getLang(toLang).locale} />
          <CopyBtn text={outputText} />
        </div>
      </div>
    </div>
  );
}

// ── Main App ──────────────────────────────────────────────────────
export default function App() {
  const [inputText, setInputText]   = useState("Hello, how are you?");
  const [outputText, setOutputText] = useState("");
  const [fromLang, setFromLang]     = useState("en");
  const [toLang, setToLang]         = useState("fr");
  const [loading, setLoading]       = useState(false);
  const [error, setError]           = useState("");

  const debouncedInput = useDebounce(inputText, 400);
  const abortRef = useRef(null);

  const doTranslate = useCallback(async (text, from, to) => {
    if (!text.trim()) { setOutputText(""); return; }
    const effectiveFrom = from === "auto" ? "en" : from;
    if (effectiveFrom === to) { setOutputText(text); return; }
    if (abortRef.current) abortRef.current.abort();
    abortRef.current = new AbortController();
    setLoading(true); setError("");
    try {
      const result = await translateText(text, effectiveFrom, to, abortRef.current.signal);
      setOutputText(result);
    } catch (e) {
      if (e.name !== "AbortError") setError("Translation failed. Please try again.");
    } finally { setLoading(false); }
  }, []);

  useEffect(() => { doTranslate(debouncedInput, fromLang, toLang); }, [debouncedInput, fromLang, toLang, doTranslate]);
  useEffect(() => { doTranslate("Hello, how are you?", "en", "fr"); }, []); // eslint-disable-line

  const sharedProps = { inputText, setInputText, outputText, fromLang, setFromLang, toLang, setToLang, loading, error };

  return (
    <div className="app">
      <div className="hero-bg">
        <picture>
          <source media="(min-width: 1024px)" srcSet={heroImg} />
          <img src={heroImgSm} alt="" className="hero-img" />
        </picture>
        <div className="hero-overlay" />
      </div>
      <header className="header">
        <img src={logoSvg} alt="translated.io" className="logo" />
      </header>
      <main className="main">
        <InputCard {...sharedProps} onTranslate={() => doTranslate(inputText, fromLang, toLang)} />
        <OutputCard {...sharedProps} />
      </main>
    </div>
  );
}
