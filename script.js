//your JS code here. If required.
const form = document.querySelector("form");
const fontSizeInput = document.getElementById("fontsize");
const fontColorInput = document.getElementById("fontcolor");

function setCookie(name, value, days = 365) {
  const expires = new Date(Date.now() + days * 864e5).toUTCString();
  document.cookie = `${name}=${encodeURIComponent(value)}; expires=${expires}; path=/`;
}

function getCookie(name) {
  const prefix = `${name}=`;
  const parts = document.cookie.split("; ");
  for (const part of parts) {
    if (part.startsWith(prefix)) {
      return decodeURIComponent(part.slice(prefix.length));
    }
  }
  return null;
}

function applyPreferences(size, color) {
  if (size) {
    const normalizedSize = size.endsWith("px") ? size : `${size}px`;
    const numericSize = normalizedSize.replace("px", "");
    document.documentElement.style.setProperty("--fontsize", normalizedSize);
    fontSizeInput.value = numericSize;
  }
  if (color) {
    document.documentElement.style.setProperty("--fontcolor", color);
    fontColorInput.value = color;
  }
}

const savedFontSize = getCookie("fontsize");
const savedFontColor = getCookie("fontcolor");
applyPreferences(savedFontSize, savedFontColor);

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const size = fontSizeInput.value;
  const color = fontColorInput.value;

  setCookie("fontsize", `${size}px`);
  setCookie("fontcolor", color);
  applyPreferences(`${size}px`, color);
});