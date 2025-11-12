// src/d.js
const d = document;

function c(tag, content = null, cssClass = null) {
  const element = d.createElement(tag);
  if (content != null) element.innerText = content;
  if (cssClass != null) element.classList.add(cssClass);
  return element;
}

const root = d.getElementById("root");
