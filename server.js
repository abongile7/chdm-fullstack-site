
const express = require('express');
const path = require('path');
const session = require('express-session');
const multer = require('multer');

const { siteMeta, leadership, news, jobs, documents, tenders, wards, localMunicipalities } = require('./data/content');
const { readCollection, appendCollection, makeReference, toCSV } = require('./lib_store');

const app = express();
const PORT = process.env.PORT || 3000;
const SESSION_SECRET = process.env.SESSION_SECRET || 'change-me-before-production';
const ADMIN_USER = process.env.ADMIN_USER || 'admin';
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'ChangeMe2026!';

const upload = multer({
  dest: path.join(process.cwd(), 'uploads'),
  limits: {
    fileSize: 8 * 1024 * 1024
  }
});

app.set('view engine', 'ejs');
app.set('views', path.join(process.cwd(), 'views'));

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(session({
  secret: SESSION_SECRET,
  resave: false,
  saveUninitialized: false,
  cookie: {
    sameSite: 'lax',
    httpOnly: true,
    secure: false
  }
}));

app.use('/assets', express.static(path.join(process.cwd(), 'public')));
app.use('/uploads', express.static(path.join(process.cwd(), 'uploads')));

app.use((req, res, next) => {
  res.locals.siteMeta = siteMeta;
  res.locals.currentPath = req.path;
  res.locals.admin = req.session.admin || null;
  next();
});

function render(res, page, title, extras = {}) {
  return res.render(`pages/${page}`, {
    pageTitle: title,
    leadership,
    news,
    jobs,
    documents,
    tenders,
    wards,
    localMunicipalities,
    ...extras
  });
}

function requireAdmin(req, res, next) {
  if (!req.session.admin) {
    return res.redirect('/admin/login');
  }
  next();
}

app.get('/', (req, res) => render(res, 'index', 'Home'));
app.get('/leadership', (req, res) => render(res, 'leadership', 'Leadership & Governance'));
app.get('/wards', (req, res) => render(res, 'wards', 'Wards & Communities'));
app.get('/news', (req, res) => render(res, 'news', 'News & Notices'));
app.get('/services', (req, res) => render(res, 'services', 'Resident Services'));
app.get('/documents', (req, res) => render(res, 'documents', 'Documents'));
app.get('/tenders', (req, res) => render(res, 'tenders', 'Tenders & Quotations'));
app.get('/jobs', (req, res) => render(res, 'jobs', 'Jobs Portal'));
app.get('/contact', (req, res) => render(res, 'contact', 'Contact'));

app.get('/admin/login', (req, res) => {
  if (req.session.admin) {
    return res.redirect('/admin');
  }
  render(res, 'admin-login', 'Admin Login', { errorMessage: null });
});

app.post('/admin/login', (req, res) => {
  const { username, password } = req.body;
  if (username === ADMIN_USER && password === ADMIN_PASSWORD) {
    req.session.admin = { username };
    return res.redirect('/admin');
  }
  render(res, 'admin-login', 'Admin Login', { errorMessage: 'Invalid username or password.' });
});

app.post('/admin/logout', (req, res) => {
  req.session.destroy(() => res.redirect('/admin/login'));
});

app.get('/admin', requireAdmin, (req, res) => {
  const applications = readCollection('job-applications.json', []);
  const complaints = readCollection('service-requests.json', []);
  const contacts = readCollection('contact-messages.json', []);
  const newsletter = readCollection('newsletter-signups.json', []);

  render(res, 'admin-dashboard', 'Admin Dashboard', {
    applications,
    complaints,
    contacts,
    newsletter,
    stats: {
      applications: applications.length,
      complaints: complaints.length,
      contacts: contacts.length,
      newsletter: newsletter.length
    }
  });
});

app.get('/admin/export/:type.csv', requireAdmin, (req, res) => {
  const map = {
    jobs: 'job-applications.json',
    complaints: 'service-requests.json',
    contacts: 'contact-messages.json',
    newsletter: 'newsletter-signups.json'
  };
  const file = map[req.params.type];
  if (!file) {
    return res.status(404).send('Not found');
  }
  const rows = readCollection(file, []);
  res.setHeader('Content-Type', 'text/csv');
  res.setHeader('Content-Disposition', `attachment; filename="${req.params.type}.csv"`);
  return res.send(toCSV(rows));
});

app.post('/api/jobs/apply', upload.single('cvFile'), (req, res) => {
  const { fullName, email, phone, jobId, municipality, coverNote, idNumber } = req.body;
  if (!fullName || !email || !phone || !jobId) {
    return res.status(400).json({ ok: false, message: 'Please complete all required job-application fields.' });
  }
  const reference = makeReference('CHDM-JOB');
  appendCollection('job-applications.json', {
    reference,
    fullName,
    email,
    phone,
    idNumber,
    municipality,
    jobId,
    coverNote,
    cvFile: req.file ? req.file.filename : null,
    originalFileName: req.file ? req.file.originalname : null,
    status: 'Received',
    submittedAt: new Date().toISOString()
  });
  return res.json({ ok: true, message: 'Application received successfully.', reference });
});

app.post('/api/services/report', (req, res) => {
  const { fullName, email, phone, municipality, category, location, details } = req.body;
  if (!fullName || !phone || !municipality || !category || !details) {
    return res.status(400).json({ ok: false, message: 'Please complete the required complaint fields.' });
  }
  const reference = makeReference('CHDM-SR');
  appendCollection('service-requests.json', {
    reference,
    fullName,
    email,
    phone,
    municipality,
    category,
    location,
    details,
    status: 'Open',
    submittedAt: new Date().toISOString()
  });
  return res.json({ ok: true, message: 'Service request logged.', reference });
});

app.post('/api/contact', (req, res) => {
  const { fullName, email, subject, message } = req.body;
  if (!fullName || !email || !message) {
    return res.status(400).json({ ok: false, message: 'Please complete the required contact fields.' });
  }
  const reference = makeReference('CHDM-MSG');
  appendCollection('contact-messages.json', {
    reference,
    fullName,
    email,
    subject,
    message,
    status: 'New',
    submittedAt: new Date().toISOString()
  });
  return res.json({ ok: true, message: 'Message received.', reference });
});

app.post('/api/newsletter', (req, res) => {
  const { email } = req.body;
  if (!email) {
    return res.status(400).json({ ok: false, message: 'Email is required.' });
  }
  appendCollection('newsletter-signups.json', {
    email,
    submittedAt: new Date().toISOString()
  });
  return res.json({ ok: true, message: 'Subscription received.' });
});

app.get('/api/lookup/ward', (req, res) => {
  const q = String(req.query.q || '').trim().toLowerCase();
  if (!q) {
    return res.json({ ok: true, results: wards });
  }
  const results = wards.filter((ward) =>
    `${ward.municipality} ${ward.area} ${ward.ward} ${ward.notes}`.toLowerCase().includes(q)
  );
  return res.json({ ok: true, results });
});

app.use((req, res) => {
  res.status(404);
  render(res, 'not-found', 'Page not found');
});

app.listen(PORT, () => {
  console.log(`CHDM full-stack site running on http://localhost:${PORT}`);
});
