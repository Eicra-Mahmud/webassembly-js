use wasm_bindgen::prelude::*;
use aes::Aes256;
use cbc::{Encryptor, Decryptor};
use cipher::{KeyIvInit, BlockEncryptMut, BlockDecryptMut};
use cipher::block_padding::Pkcs7;

type Aes256CbcEnc = Encryptor<Aes256>;
type Aes256CbcDec = Decryptor<Aes256>;

#[wasm_bindgen]
pub fn encrypt(text: &str, key: &[u8], iv: &[u8]) -> Vec<u8> {
    let cipher = Aes256CbcEnc::new(key.into(), iv.into());

    let mut buffer = text.as_bytes().to_vec();
    let msg_len = buffer.len();

    // reserve space for padding
    buffer.resize(msg_len + 16, 0);

    let encrypted = cipher
        .encrypt_padded_mut::<Pkcs7>(&mut buffer, msg_len)
        .unwrap();

    encrypted.to_vec()
}

#[wasm_bindgen]
pub fn decrypt(data: &[u8], key: &[u8], iv: &[u8]) -> Result<String, JsValue> {
    let cipher = Aes256CbcDec::new(key.into(), iv.into());

    let mut buffer = data.to_vec();

    let decrypted = cipher
        .decrypt_padded_mut::<Pkcs7>(&mut buffer)
        .map_err(|_| JsValue::from_str("Decrypt failed"))?;

    String::from_utf8(decrypted.to_vec())
        .map_err(|_| JsValue::from_str("Invalid UTF-8"))
}
