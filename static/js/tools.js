// Tool Implementations

document.addEventListener('DOMContentLoaded', () => {
    const path = window.location.pathname;

    if (path.includes('json-formatter')) initJsonFormatter();
    if (path.includes('base64')) initBase64();
    if (path.includes('timestamp')) initTimestamp();
    if (path.includes('uuid')) initUuid();
    if (path.includes('hash')) initHash();
    if (path.includes('url-encoder')) initUrlEncoder();
    if (path.includes('regex')) initRegex();
    if (path.includes('color')) initColor();
    if (path.includes('qrcode')) initQrCode();
    if (path.includes('diff')) initDiff();
});

// 1. JSON Formatter
function initJsonFormatter() {
    const input = document.getElementById('json-input');
    const output = document.getElementById('json-output');
    const formatBtn = document.getElementById('btn-format');
    const minifyBtn = document.getElementById('btn-minify');

    if (!input) return;

    formatBtn.addEventListener('click', () => {
        try {
            const obj = JSON.parse(input.value);
            output.value = JSON.stringify(obj, null, 4);
            output.classList.remove('error');
            showToast('JSON 已格式化', 'success');
        } catch (e) {
            output.value = e.message;
            output.classList.add('error');
            showToast('无效的 JSON', 'error');
        }
    });

    minifyBtn.addEventListener('click', () => {
        try {
            const obj = JSON.parse(input.value);
            output.value = JSON.stringify(obj);
            output.classList.remove('error');
            showToast('JSON 已压缩', 'success');
        } catch (e) {
            output.value = e.message;
            output.classList.add('error');
            showToast('无效的 JSON', 'error');
        }
    });
}

// 2. Base64
function initBase64() {
    const input = document.getElementById('b64-input');
    const output = document.getElementById('b64-output');
    const encodeBtn = document.getElementById('btn-encode');
    const decodeBtn = document.getElementById('btn-decode');

    if (!input) return;

    encodeBtn.addEventListener('click', () => {
        try {
            output.value = btoa(input.value);
            showToast('编码成功', 'success');
        } catch (e) {
            showToast('编码失败', 'error');
        }
    });

    decodeBtn.addEventListener('click', () => {
        try {
            output.value = atob(input.value);
            showToast('解码成功', 'success');
        } catch (e) {
            showToast('无效的 Base64', 'error');
        }
    });
}

// 3. Timestamp
function initTimestamp() {
    const tsInput = document.getElementById('ts-input');
    const dateInput = document.getElementById('date-input');
    const nowBtn = document.getElementById('btn-now');
    const convertBtn = document.getElementById('btn-convert');
    const result = document.getElementById('ts-result');

    if (!tsInput) return;

    // Update current time every second
    setInterval(() => {
        document.getElementById('current-ts').textContent = Math.floor(Date.now() / 1000);
    }, 1000);

    nowBtn.addEventListener('click', () => {
        tsInput.value = Math.floor(Date.now() / 1000);
        convertTsToDate(tsInput.value);
    });

    convertBtn.addEventListener('click', () => {
        if (tsInput.value) convertTsToDate(tsInput.value);
        else if (dateInput.value) convertDateToTs(dateInput.value);
    });

    function convertTsToDate(ts) {
        const date = new Date(ts * 1000);
        result.textContent = date.toLocaleString();
        dateInput.value = date.toISOString().slice(0, 16);
    }

    function convertDateToTs(dateStr) {
        const ts = Math.floor(new Date(dateStr).getTime() / 1000);
        tsInput.value = ts;
        result.textContent = ts;
    }
}

// 4. UUID
function initUuid() {
    const output = document.getElementById('uuid-output');
    const v4Btn = document.getElementById('btn-v4');

    if (!v4Btn) return;

    v4Btn.addEventListener('click', () => {
        output.value = crypto.randomUUID();
        showToast('UUID 已生成', 'success');
    });

    // Generate one on load
    output.value = crypto.randomUUID();
}

// 5. Hash
function initHash() {
    const input = document.getElementById('hash-input');
    const outputMd5 = document.getElementById('hash-md5'); // Note: MD5 not supported by Web Crypto API natively, might need fallback or just SHA
    const outputSha1 = document.getElementById('hash-sha1');
    const outputSha256 = document.getElementById('hash-sha256');

    if (!input) return;

    input.addEventListener('input', async () => {
        const text = input.value;
        if (!text) return;

        // SHA-1
        const buf1 = await crypto.subtle.digest('SHA-1', new TextEncoder().encode(text));
        outputSha1.value = hex(buf1);

        // SHA-256
        const buf256 = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
        outputSha256.value = hex(buf256);

        // MD5 is not secure and not in WebCrypto. 
        // For this demo, we might skip MD5 or use a tiny JS function if strictly required.
        // Let's mark MD5 as "Client-side unsupported" or use a simple implementation if needed.
        outputMd5.value = "MD5 需要后端或外部库支持";
    });

    function hex(buffer) {
        return Array.from(new Uint8Array(buffer))
            .map(b => b.toString(16).padStart(2, '0'))
            .join('');
    }
}

// 6. URL Encoder
function initUrlEncoder() {
    const input = document.getElementById('url-input');
    const output = document.getElementById('url-output');
    const encodeBtn = document.getElementById('btn-encode');
    const decodeBtn = document.getElementById('btn-decode');

    if (!input) return;

    encodeBtn.addEventListener('click', () => {
        output.value = encodeURIComponent(input.value);
    });

    decodeBtn.addEventListener('click', () => {
        output.value = decodeURIComponent(input.value);
    });
}

// 7. Regex
function initRegex() {
    const patternInput = document.getElementById('regex-pattern');
    const flagsInput = document.getElementById('regex-flags');
    const textInput = document.getElementById('regex-text');
    const output = document.getElementById('regex-output');

    if (!patternInput) return;

    function testRegex() {
        try {
            const regex = new RegExp(patternInput.value, flagsInput.value);
            const text = textInput.value;

            // Simple highlight logic
            let html = text.replace(regex, (match) => `<span style="background: rgba(255, 213, 0, 0.5); border-radius: 2px;">${match}</span>`);
            output.innerHTML = html;
        } catch (e) {
            output.innerHTML = `<span style="color: var(--danger)">无效的正则表达式: ${e.message}</span>`;
        }
    }

    [patternInput, flagsInput, textInput].forEach(el => el.addEventListener('input', testRegex));
}

// 8. Color
function initColor() {
    const picker = document.getElementById('color-picker');
    const hexInput = document.getElementById('color-hex');
    const rgbInput = document.getElementById('color-rgb');
    const hslInput = document.getElementById('color-hsl');

    if (!picker) return;

    picker.addEventListener('input', (e) => {
        const hex = e.target.value;
        updateColors(hex);
    });

    hexInput.addEventListener('input', (e) => {
        if (e.target.value.match(/^#[0-9A-Fa-f]{6}$/)) {
            picker.value = e.target.value;
            updateColors(e.target.value);
        }
    });

    function updateColors(hex) {
        hexInput.value = hex;

        // Hex to RGB
        const r = parseInt(hex.slice(1, 3), 16);
        const g = parseInt(hex.slice(3, 5), 16);
        const b = parseInt(hex.slice(5, 7), 16);
        rgbInput.value = `rgb(${r}, ${g}, ${b})`;

        // RGB to HSL
        const r1 = r / 255, g1 = g / 255, b1 = b / 255;
        const max = Math.max(r1, g1, b1), min = Math.min(r1, g1, b1);
        let h, s, l = (max + min) / 2;

        if (max === min) {
            h = s = 0;
        } else {
            const d = max - min;
            s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
            switch (max) {
                case r1: h = (g1 - b1) / d + (g1 < b1 ? 6 : 0); break;
                case g1: h = (b1 - r1) / d + 2; break;
                case b1: h = (r1 - g1) / d + 4; break;
            }
            h /= 6;
        }
        hslInput.value = `hsl(${Math.round(h * 360)}, ${Math.round(s * 100)}%, ${Math.round(l * 100)}%)`;
    }
}

// 9. QR Code
function initQrCode() {
    const input = document.getElementById('qr-input');
    const btn = document.getElementById('btn-generate');
    const img = document.getElementById('qr-image');

    if (!btn) return;

    btn.addEventListener('click', async () => {
        const text = input.value;
        if (!text) return;

        btn.disabled = true;
        btn.textContent = '生成中...';

        try {
            const res = await fetch('/api/qrcode', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ text })
            });
            const data = await res.json();
            if (data.image) {
                img.src = data.image;
                img.style.display = 'block';
            }
        } catch (e) {
            showToast('二维码生成失败', 'error');
        } finally {
            btn.disabled = false;
            btn.textContent = '生成二维码';
        }
    });
}

// 10. Text Diff
function initDiff() {
    const text1 = document.getElementById('diff-text1');
    const text2 = document.getElementById('diff-text2');
    const btn = document.getElementById('btn-diff');
    const output = document.getElementById('diff-output');

    if (!btn) return;

    btn.addEventListener('click', () => {
        // Simple line-by-line diff
        const lines1 = text1.value.split('\n');
        const lines2 = text2.value.split('\n');

        let html = '';
        const max = Math.max(lines1.length, lines2.length);

        for (let i = 0; i < max; i++) {
            const l1 = lines1[i] || '';
            const l2 = lines2[i] || '';

            if (l1 === l2) {
                html += `<div class="diff-line">${escapeHtml(l1)}</div>`;
            } else {
                if (l1) html += `<div class="diff-line diff-del">- ${escapeHtml(l1)}</div>`;
                if (l2) html += `<div class="diff-line diff-add">+ ${escapeHtml(l2)}</div>`;
            }
        }

        output.innerHTML = html;
    });

    function escapeHtml(text) {
        return text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
    }
}
