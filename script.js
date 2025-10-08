document.addEventListener('DOMContentLoaded', function() {
    // Encryption Logic
    const encryptBtn = document.getElementById('encryptBtn');
    const plaintextInput = document.getElementById('plaintext');
    const algorithmEncryptSelect = document.getElementById('algorithmEncrypt');
    const ciphertextOutput = document.getElementById('ciphertext');
    const errorEncryptDiv = document.getElementById('errorEncrypt');

    encryptBtn.addEventListener('click', function() {
        const plaintext = plaintextInput.value.trim();
        const algorithm = algorithmEncryptSelect.value;

        // Basic Validation
        if (!plaintext) {
            showError(errorEncryptDiv, 'Please enter some plain text.');
            return;
        }
        if (!algorithm) {
            showError(errorEncryptDiv, 'Please select an encryption algorithm.');
            return;
        }
        hideError(errorEncryptDiv);

        let ciphertext = '';

        // Encryption Logic
        switch (algorithm) {
            case 'caesar':
                ciphertext = caesarEncrypt(plaintext, 3); // Shift by 3
                break;
            case 'aes':
                const passphraseEncrypt = prompt('Enter a passphrase for AES encryption:');
                if (!passphraseEncrypt) {
                    showError(errorEncryptDiv, 'Passphrase required for AES.');
                    return;
                }
                const keyEncrypt = CryptoJS.enc.Utf8.parse(passphraseEncrypt.padEnd(32, '0'));
                ciphertext = CryptoJS.AES.encrypt(plaintext, keyEncrypt).toString();
                break;
            case 'base64':
                ciphertext = btoa(plaintext); // Base64 encode
                break;
            default:
                showError(errorEncryptDiv, 'Invalid algorithm selected.');
                return;
        }

        ciphertextOutput.value = ciphertext;
    });

    // Decryption Logic
    const decryptBtn = document.getElementById('decryptBtn');
    const ciphertextDecryptInput = document.getElementById('ciphertextDecrypt');
    const algorithmDecryptSelect = document.getElementById('algorithmDecrypt');
    const plaintextDecryptOutput = document.getElementById('plaintextDecrypt');
    const errorDecryptDiv = document.getElementById('errorDecrypt');

    decryptBtn.addEventListener('click', function() {
        const ciphertext = ciphertextDecryptInput.value.trim();
        const algorithm = algorithmDecryptSelect.value;

        // Basic Validation
        if (!ciphertext) {
            showError(errorDecryptDiv, 'Please enter some cipher text.');
            return;
        }
        if (!algorithm) {
            showError(errorDecryptDiv, 'Please select a decryption algorithm.');
            return;
        }
        hideError(errorDecryptDiv);

        let plaintext = '';

        // Decryption Logic
        switch (algorithm) {
            case 'caesar':
                plaintext = caesarDecrypt(ciphertext, 3); // Shift back by 3
                break;
            case 'aes':
                const passphraseDecrypt = prompt('Enter the same passphrase for AES decryption:');
                if (!passphraseDecrypt) {
                    showError(errorDecryptDiv, 'Passphrase required for AES.');
                    return;
                }
                const keyDecrypt = CryptoJS.enc.Utf8.parse(passphraseDecrypt.padEnd(32, '0'));
                try {
                    const decrypted = CryptoJS.AES.decrypt(ciphertext, keyDecrypt);
                    plaintext = decrypted.toString(CryptoJS.enc.Utf8);
                    if (!plaintext) {
                        showError(errorDecryptDiv, 'Invalid passphrase or ciphertext. Try again.');
                        return;
                    }
                } catch (e) {
                    showError(errorDecryptDiv, 'Decryption failed. Check passphrase and ciphertext.');
                    return;
                }
                break;
            case 'base64':
                try {
                    plaintext = atob(ciphertext); // Base64 decode
                } catch (e) {
                    showError(errorDecryptDiv, 'Invalid Base64 ciphertext.');
                    return;
                }
                break;
            default:
                showError(errorDecryptDiv, 'Invalid algorithm selected.');
                return;
        }

        plaintextDecryptOutput.value = plaintext;
    });

    // Caesar Cipher Functions
    function caesarEncrypt(text, shift) {
        return text.replace(/[a-zA-Z]/g, function(char) {
            const start = char <= 'Z' ? 65 : 97;
            return String.fromCharCode(((char.charCodeAt(0) - start + shift) % 26) + start);
        });
    }

    function caesarDecrypt(text, shift) {
        return text.replace(/[a-zA-Z]/g, function(char) {
            const start = char <= 'Z' ? 65 : 97;
            return String.fromCharCode(((char.charCodeAt(0) - start - shift + 26) % 26) + start);
        });
    }

    // Helper Functions
    function showError(errorDiv, message) {
        errorDiv.textContent = message;
        errorDiv.style.display = 'block';
        // Clear outputs
        if (errorDiv.id === 'errorEncrypt') {
            document.getElementById('ciphertext').value = '';
        } else {
            document.getElementById('plaintextDecrypt').value = '';
        }
    }

    function hideError(errorDiv) {
        errorDiv.style.display = 'none';
    }
});
