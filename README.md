# Shiv Mahadev Universe

एक responsive, devotional **3D Cosmic Mahadev Typography** landing page. इसमें भगवान शिव की हिंदी शब्द-आधारित कॉस्मिक artwork स्थानीय PNG फ़ाइल से लोड होती है; वेबसाइट को चलाने के लिए किसी बाहरी image URL की आवश्यकता नहीं है।

## फ़ाइलें

- `index.html` — वेबसाइट का HTML
- `style.css` — responsive design, cosmic background और animations
- `script.js` — motion pause/resume control
- `shiva-mahadev-typography.png` — bundled Mahadev artwork

## स्थानीय रूप से चलाएँ

1. ZIP को extract करें।
2. `Shiv-Mahadev-Universe` फ़ोल्डर खोलें।
3. `index.html` को browser में खोलें।

बेहतर local testing के लिए इस फ़ोल्डर में terminal खोलकर चलाएँ:

```bash
python -m http.server 8000
```

फिर `http://localhost:8000` खोलें।

## GitHub Pages पर होस्ट करना

1. GitHub पर नया repository बनाएँ।
2. इस फ़ोल्डर की सभी पाँचों फ़ाइलें repository के root में upload करें।
3. **Settings → Pages** खोलें।
4. **Deploy from a branch** चुनें, branch `main` और folder `/ (root)` चुनें।
5. Save करें। GitHub Pages द्वारा publish किया गया URL कुछ समय बाद उपलब्ध होगा।

## नोट्स

- वेबसाइट mobile और desktop दोनों के लिए responsive है।
- artwork वेबसाइट के साथ bundled है और relative local path से लोड होती है।
- Google Fonts उपलब्ध न होने पर system fallback fonts उपयोग होंगे।
- कोई build step, framework या package installation आवश्यक नहीं है।
