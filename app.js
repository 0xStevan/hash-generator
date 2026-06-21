const textInput = document.getElementById('text-input');
const hashBtn = document.getElementById('hash-btn');
const hashResult = document.getElementById('hash-result');
const copyBtn = document.getElementById('copy-btn');

hashBtn.addEventListener('click', async function (){
    const text = textInput.value.trim();
    if (text === '') return;

    const encoder = new TextEncoder();
    const data = encoder.encode(text);
    const hashBuffer = await crypto.subtle.digest('SHA-256', data);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    const hashHex = hashArray.map(b => b.toString(16).padStart(2, '0')).join('');

    hashResult.textContent = hashHex;
}); 

copyBtn.addEventListener('click', function() {
    navigator.clipboard.writeText(hashResult.textContent);
    copyBtn.textContent = 'Copied!';
    setTimeout(function() {
        copyBtn.textContent = 'Copy';
    }, 2000);
});