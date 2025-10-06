document.addEventListener('DOMContentLoaded', function() {
    const encryptBtn = document.getElementById('encryptBtn');
    const plaintextInput = document.getElementById('plaintext');
    const algorithmSelect = document.getElementById('algorithm');
    const ciphertextOutput = document.getElementById('ciphertext');
    const errorDiv = document.getElementById('error');

    encryptBtn.addEventListener('click', function() {
        const plaintext = plaintextInput.value.trim();
        const algorithm = algorithmSelect.value;

        // Basic Validation
        if (!plaintext) {
            showError('Please enter some plain text.');
            return;
        }
        if (!algorithm) {
            showError('Please select an encryption algorithm.');
            return;
        }
        hideError();

        let ciphertext = '';

        // Encryption Logic
        switch (algorithm) {
            case 'caesar':
                ciphertext = caesarEncrypt(plaintext, 3); // Shift by 3
                break;
            case 'aes':
                const passphrase = prompt('Enter a passphrase for AES encryption:');
                if (!passphrase) {
                    showError('Passphrase required for AES.');
                    return;
                }
                const key = CryptoJS.enc.Utf8.parse(passphrase.padEnd(32, '0')); // Simplified key (32 bytes for AES-256)
                ciphertext = CryptoJS.AES.encrypt(plaintext, key).toString();
                break;
            case 'base64':
                ciphertext = btoa(plaintext); // Base64 encode
                break;
            default:
                showError('Invalid algorithm selected.');
                return;
        }

        ciphertextOutput.value = ciphertext;
    });

    // Caesar Cipher Implementation
    function caesarEncrypt(text, shift) {
        return text.replace(/[a-zA-Z]/g, function(char) {
            const start = char <= 'Z' ? 65 : 97;
            return String.fromCharCode(((char.charCodeAt(0) - start + shift) % 26) + start);
        });
    }

    // Helper Functions
    function showError(message) {
        errorDiv.textContent = message;
        errorDiv.style.display = 'block';
        ciphertextOutput.value = '';
    }

    function hideError() {
        errorDiv.style.display = 'none';
    }
});
