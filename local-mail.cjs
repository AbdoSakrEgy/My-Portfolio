const express = require('express');
const app = express();
app.use(express.json({ limit: '40kb' }));
app.all('/api/contact', require('./api/contact'));
app.use(express.static('dist/my-portfolio/browser', { etag: false }));
const port = Number(process.env.PORT || 4300);
app.listen(port, '127.0.0.1', () => console.log('http://127.0.0.1:' + port));
