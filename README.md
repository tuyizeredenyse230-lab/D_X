# DocuFlow

A privacy-conscious PDF tools website built with React, Vite, Tailwind CSS, pdf-lib, PDF.js, DOCX, and jsPDF.

## Run locally

```powershell
cd "C:\Users\hp\Desktop\D&X"
npm install
npm run dev
```

Open `http://localhost:5173`.

## Languages

The interface is available in English, Bahasa Indonesia, German, Spanish, French, Italian, Portuguese, Vietnamese, Russian, Arabic, Simplified Chinese, Japanese, Kinyarwanda, and Kiswahili. The navbar selector saves the chosen language in local storage; Arabic uses right-to-left layout.

English translation keys are maintained in `src/locales/en/translation.json`, with one JSON resource per language under `src/locales`. Add reviewed interface translations to each locale and run `npm test` to check key and interpolation parity.

## Navigation menus

The navbar menus are configured in `src/config/megaMenus.js`. Existing tools link to their current routes; planned tools open an explicit coming-soon page instead of pretending to work. Menu labels and descriptions are translated in all supported locale resources.

## Translate PDF service

Translate PDF uses Google Cloud Translation API v2. Create an API key with the Cloud Translation API enabled and billing configured, then set `GOOGLE_TRANSLATE_API_KEY` in the server environment. Start the API server in a second terminal with `npm run server` (it listens on port 3001); Vite proxies `/api` requests to it while developing. Do not put this key in a `VITE_` variable or the frontend.

In production, run `server/index.js` as a private backend service, configure `GOOGLE_TRANSLATE_API_KEY`, and reverse-proxy the frontend's `/api` path to it. The PDF stays in the browser; extracted text is sent to Google Cloud Translation. The API server enforces request-size and per-IP rate limits.

## Production build

```powershell
npm run build
npm run preview
```

## Implemented tools

- PDF to Word
- Translate PDF
- JPG to PDF
- Compress PDF
- Merge PDF
- Word to PDF
- Split PDF
- Rotate PDF Pages
- Delete PDF Pages
- Extract PDF Pages
- Reorder PDF Pages
- Annotate PDF
- Fill PDF Form
- Sign PDF
- Protect PDF
- Unlock PDF

PDF page editing is performed locally with PDF.js previews and pdf-lib page operations. Multi-document split and extraction results can be downloaded as ZIP archives.

Most document processing is performed in the browser, and those tools do not upload files. Translate PDF sends extracted document text to Google Cloud Translation through the configured backend; the PDF itself stays in the browser.

The annotation, form, and signing tools preserve existing page content and add their changes locally. Password protection uses AES-256 encryption; unlocking requires the correct password and supports encryption formats understood by the browser library. Permission restrictions are advisory for PDF viewers that honor them. Electronic signatures are not certificate-based digital signatures.

## Known limitations

- PDF to Word extracts text and basic structure. It does not include OCR, so scanned PDFs may produce no text.
- Translate PDF translates selectable text through Google Cloud Translation. It does not include OCR; scanned pages are flagged and represented as untranslated placeholders. Translated PDFs are recreated as Unicode-rendered page images, so text is not selectable and complex layout, tables, and typography may differ.
- Complex PDF layouts, tables, and embedded images may not be reproduced exactly.
- Word to PDF is rendered through Mammoth and html2canvas. Advanced Word formatting or unsupported elements may differ.
- Compression may increase file size for PDFs that are already optimized. The app reports this honestly.
- XFA forms and some nonstandard PDF form fields may not be editable.
- Unsupported PDF encryption formats cannot be unlocked in the browser.
