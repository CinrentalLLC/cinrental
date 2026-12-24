import { formatPrice } from "@/lib/catalog";

export const WHATSAPP_PHONE = "18189188981";
export const WHATSAPP_GREETING = "Hi Cin Rental, I'd like to inquire about a rental:";

const MAX_URL_LENGTH = 1800;
const TRUNCATION_MARK = "\n…";

function trimValue(value) {
  return String(value ?? "").trim();
}

export function formatQuoteGearList(items) {
  if (!Array.isArray(items) || items.length === 0) return "";
  return items
    .map((item) => `- ${item.name} × ${item.qty} · ${formatPrice(item)}`)
    .join("\n");
}

export function autoQuoteMessage(items) {
  const list = formatQuoteGearList(items);
  return list ? `Quote list:\n${list}` : "";
}

function extraCustomerMessage(message, items) {
  const custom = trimValue(message);
  if (!custom) return "";
  const auto = autoQuoteMessage(items);
  if (!auto) return custom;
  if (custom === auto) return "";
  if (custom.startsWith(auto)) return custom.slice(auto.length).trim();
  return custom;
}

export function buildWhatsAppMessage({
  name,
  phone,
  email,
  projectType,
  dates,
  items = [],
  message = "",
} = {}) {
  const lines = [WHATSAPP_GREETING];
  const fields = [
    ["Name", name],
    ["Phone", phone],
    ["Email", email],
    ["Project type", projectType],
    ["Shoot dates", dates],
  ];

  for (const [label, value] of fields) {
    const trimmed = trimValue(value);
    if (trimmed) lines.push(`${label}: ${trimmed}`);
  }

  const gearList = formatQuoteGearList(items);
  if (gearList) {
    lines.push("", "Quote list:", gearList);
  }

  const custom = extraCustomerMessage(message, items);
  if (custom) {
    lines.push("", custom);
  }

  return lines.join("\n");
}

function whatsappUrlFor(text) {
  return `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(text)}`;
}

function clampWhatsAppText(text) {
  if (whatsappUrlFor(text).length <= MAX_URL_LENGTH) return text;

  let low = 0;
  let high = text.length;
  while (low < high) {
    const mid = Math.ceil((low + high) / 2);
    const candidate = `${text.slice(0, mid).trimEnd()}${TRUNCATION_MARK}`;
    if (whatsappUrlFor(candidate).length <= MAX_URL_LENGTH) low = mid;
    else high = mid - 1;
  }

  return `${text.slice(0, low).trimEnd()}${TRUNCATION_MARK}`;
}

export function buildWhatsAppUrl(details) {
  return whatsappUrlFor(clampWhatsAppText(buildWhatsAppMessage(details)));
}
