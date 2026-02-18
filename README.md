# 🔐 Rust WASM Encryptor (Browser Version)

A lightweight Rust ➞ WebAssembly encryption module with a **browser-based UI tester**.

This project demonstrates:

* Compiling Rust to WebAssembly
* Using AES-256-CBC encryption in the browser
* Base64-friendly output
* Interactive UI for testing

---

## 📦 Requirements

* Rust (latest stable)
* wasm-pack
* Any static file server for browser testing:

  * Node.js: `npx serve`
  * Python: `python -m http.server`

Install `wasm-pack` if needed:

```bash
cargo install wasm-pack
```

---

## 🛠 Build WASM

From your Rust project folder, run:

```bash
wasm-pack build --target web
```

This generates the `pkg/` folder containing:

* `wasm_encryptor.js`
* `wasm_encryptor_bg.wasm`

---

## ▶️ Run Browser UI

Browsers block WASM over `file://`, so serve with a local server:

### Option A — Node

```bash
npx serve .
```

### Option B — Python

```bash
python -m http.server
```

Then open in your browser:

```
http://localhost:3000
```

---

## 🗂 Project Directory Structure

```
project/
│
├── index.html       # Browser UI page
├── app.js           # JavaScript integration
└── wasm_encryptor/
    └── pkg/         # WASM output folder
        ├── wasm_encryptor.js
        └── wasm_encryptor_bg.wasm
```

---

## 🧪 Usage (Browser UI)

1. Enter plaintext in the textarea
2. Provide:

   * **32-character key** (AES-256)
   * **16-character IV**
3. Click **Encrypt** → Base64 output
4. Click **Decrypt** → original text

---

## 🌐 JavaScript Example

```js
import init, { encrypt, decrypt } from "./wasm_encryptor/pkg/wasm_encryptor.js";

await init(); // Initialize WASM

const encoder = new TextEncoder();
const key = encoder.encode("12345678901234567890123456789012"); // 32 bytes
const iv  = encoder.encode("1234567890123456");                 // 16 bytes

// Encrypt
const encrypted = encrypt("Hello WASM", key, iv);

// Decrypt
const decrypted = decrypt(encrypted, key, iv);

console.log("Encrypted (Uint8Array):", encrypted);
console.log("Decrypted:", decrypted);
```

**Optional Base64 conversion for UI display:**

```js
function toBase64(uint8) {
  return btoa(String.fromCharCode(...uint8));
}

function fromBase64(base64) {
  return new Uint8Array(atob(base64).split("").map(c => c.charCodeAt(0)));
}
```

---

## 🔐 Crypto Details

* Algorithm: AES-256-CBC
* Padding: PKCS7
* Key: 32 bytes
* IV: 16 bytes

⚠️ Note: AES-CBC **does not provide authentication**. For production, AES-GCM is recommended.

---

## 🎨 UI Features

* Modern card-style UI
* Textarea for input
* Key & IV inputs
* Encrypt / Decrypt buttons
* Base64 output
* Responsive design

---

## 🚀 Possible Upgrades

* Switch to AES-GCM (authenticated encryption)
* Password-based key derivation (PBKDF2 / Argon2)
* Node + Express integration
* Smaller WASM bundle for faster load

---

## 📜 License

MIT
