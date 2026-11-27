import axios from 'axios';

// URL pública de un PDF de prueba: TEST_PDF_URL=<url> node test.js  (o: node test.js <url>)
const pdfUrl = process.argv[2] || process.env.TEST_PDF_URL;
if (!pdfUrl) {
  console.error('Falta la URL del PDF de prueba: node test.js <url> o TEST_PDF_URL=<url>');
  process.exit(1);
}
axios.post('http://localhost:3000/api/extract', {
  url: pdfUrl,
  mode: 'text'
}).then(res => console.log('Done length:', res.data.data ? res.data.data.length : res.data)).catch(console.error);
