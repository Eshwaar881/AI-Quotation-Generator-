/* =========================================
   AI Quotation Generator — app.js
   =========================================
   NOTE: Replace ANTHROPIC_API_KEY below with
   your actual key, or wire this up to a backend
   proxy so the key is never exposed client-side.
   ========================================= */

const ANTHROPIC_API_KEY = "YOUR_API_KEY_HERE"; // ← replace or use a backend proxy

let instType   = "School / College";
let channel    = "WhatsApp";
let tone       = "professional";

/* ---- Toggle button groups ---- */
function initToggle(containerId, onSelect) {
  const container = document.getElementById(containerId);
  container.querySelectorAll("[data-val]").forEach(btn => {
    btn.addEventListener("click", () => {
      container.querySelectorAll("[data-val]").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      onSelect(btn.dataset.val);
    });
  });
}

initToggle("inst-btns",    v => { instType = v; });
initToggle("channel-btns", v => { channel  = v; });
initToggle("tone-btns",    v => { tone     = v; });

/* ---- Product rows ---- */
function addRow() {
  const list = document.getElementById("product-list");
  const row  = document.createElement("div");
  row.className = "product-row";
  row.innerHTML = `
    <input type="text"   placeholder="Product name" />
    <input type="number" placeholder="Qty" min="1" />
    <button class="remove-btn" onclick="removeRow(this)" title="Remove row">
      <i class="ti ti-x"></i>
    </button>`;
  list.appendChild(row);
  row.querySelector("input[type=text]").focus();
}

function removeRow(btn) {
  const rows = document.querySelectorAll(".product-row");
  if (rows.length > 1) {
    btn.closest(".product-row").remove();
  }
}

function getProducts() {
  const rows  = document.querySelectorAll(".product-row");
  const items = [];
  rows.forEach(r => {
    const name = r.querySelector("input[type=text]").value.trim();
    const qty  = r.querySelector("input[type=number]").value.trim();
    if (name) items.push({ name, qty: qty || "unspecified quantity" });
  });
  return items;
}

/* ---- Generate ---- */
async function generate() {
  const products = getProducts();
  if (!products.length) {
    alert("Please enter at least one product.");
    return;
  }

  const bizName     = document.getElementById("biz-name").value.trim() || "our company";
  const btn         = document.getElementById("gen-btn");
  const outputArea  = document.getElementById("output-area");
  const outputText  = document.getElementById("output-text");

  btn.disabled      = true;
  btn.innerHTML     = '<span class="spinner"></span> Generating…';
  outputArea.style.display = "none";

  const productList = products.map(p => `- ${p.name} × ${p.qty}`).join("\n");

  const systemPrompt = `You are a professional sales assistant for a supplier business. 
Generate quotation messages that are clear, polite, and business-appropriate. 
Always include all requested products and quantities. 
Never invent prices unless explicitly asked. 
Output only the message itself — no labels, no preamble, no markdown formatting.`;

  const userPrompt = `Generate a ${tone} quotation reply message for ${channel} from "${bizName}" 
to a customer from a ${instType}.

The customer has enquired about the following items:
${productList}

The message should:
- Open with a warm, brief greeting appropriate for a ${instType}
- List each product and quantity clearly
- Mention that pricing will be shared upon confirmation or a formal quote will follow
- Invite them to share their delivery address or any additional requirements
- Close professionally with the business name
- Be formatted appropriately for ${channel}:
  ${channel === "WhatsApp" ? "Use line breaks and light emoji where natural" : ""}
  ${channel === "SMS"      ? "Be very short, under 160 characters if possible" : ""}
  ${channel === "Email"    ? "Use proper email paragraph format and include a subject line at the top" : ""}`;

  try {
    const response = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": ANTHROPIC_API_KEY,
        "anthropic-version": "2023-06-01",
        "anthropic-dangerous-direct-browser-access": "true"
      },
      body: JSON.stringify({
        model: "claude-sonnet-4-20250514",
        max_tokens: 1000,
        system: systemPrompt,
        messages: [{ role: "user", content: userPrompt }]
      })
    });

    if (!response.ok) {
      const err = await response.json();
      throw new Error(err.error?.message || `HTTP ${response.status}`);
    }

    const data  = await response.json();
    const text  = data.content?.map(b => b.text || "").join("") || "No response received.";

    outputText.textContent          = text;
    outputArea.style.display        = "block";
    outputArea.scrollIntoView({ behavior: "smooth", block: "nearest" });

  } catch (err) {
    console.error("API error:", err);
    outputText.textContent   = `Error: ${err.message}\n\nPlease check your API key or try again.`;
    outputArea.style.display = "block";
  }

  btn.disabled  = false;
  btn.innerHTML = '<i class="ti ti-sparkles"></i> Generate quotation';
}

/* ---- Copy ---- */
function copyText() {
  const text    = document.getElementById("output-text").textContent;
  const copyBtn = document.querySelector(".copy-btn");

  navigator.clipboard.writeText(text).then(() => {
    copyBtn.innerHTML = '<i class="ti ti-check"></i> Copied!';
    setTimeout(() => {
      copyBtn.innerHTML = '<i class="ti ti-copy"></i> Copy';
    }, 2000);
  }).catch(() => {
    alert("Copy failed — please select the text manually.");
  });
}
