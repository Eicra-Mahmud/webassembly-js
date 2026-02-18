// import init, { encrypt, decrypt } from "./wasm_encryptor/pkg/wasm_encryptor.js";
import init, { encrypt, decrypt } from "./pkg/wasm_encryptor.js";


function toBase64(uint8) {
  return btoa(String.fromCharCode(...uint8));
}

function fromBase64(base64) {
  return new Uint8Array(atob(base64).split("").map(c => c.charCodeAt(0)));
}

async function run() {
  await init();

  const encoder = new TextEncoder();
  const output = document.getElementById("output");

  document.getElementById("encryptBtn").onclick = () => {
    try {
      const text   = document.getElementById("plaintext").value;
      const keyStr = document.getElementById("key").value;
      const ivStr  = document.getElementById("iv").value;

      if (keyStr.length !== 32 || ivStr.length !== 16) {
        output.innerText = "❌ Key must be 32 chars, IV must be 16 chars";
        return;
      }

      const key = encoder.encode(keyStr);
      const iv = encoder.encode(ivStr);

      const encrypted = encrypt(text, key, iv);
      output.innerText = toBase64(encrypted);

    } catch (err) {
      output.innerText = "❌ Error: " + err;
    }
  };

  document.getElementById("decryptBtn").onclick = () => {
    try {
      const base64 = document.getElementById("plaintext").value;
      const keyStr = document.getElementById("key").value;
      const ivStr = document.getElementById("iv").value;

      if (keyStr.length !== 32 || ivStr.length !== 16) {
        output.innerText = "❌ Key must be 32 chars, IV must be 16 chars";
        return;
      }

      const key = encoder.encode(keyStr);
      const iv = encoder.encode(ivStr);

      const encryptedBytes = fromBase64(base64);
      const decrypted = decrypt(encryptedBytes, key, iv);

      output.innerText = decrypted;

    } catch (err) {
      output.innerText = "❌ Decryption failed";
    }
  };
}

const copyBtn = document.getElementById("copyBtn");
const outputDiv = document.getElementById("output");

copyBtn.onclick = () => {
  const text = outputDiv.innerText;
  if (!text) return; // nothing to copy
  navigator.clipboard.writeText(text)
    .then(() => {
      // optional: small tooltip effect instead of alert
      copyBtn.textContent = "Copy text ✅";
      setTimeout(() => copyBtn.textContent = "Copy text 📋", 1000);
    })
    .catch(() => alert("Failed to copy"));
};


run();
