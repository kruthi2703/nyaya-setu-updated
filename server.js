const express = require('express');
const cors = require('cors');
const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
// Serve static files from the current directory
const crypto = require('crypto');
const hashPw = p => { const s = crypto.randomBytes(8).toString('hex'); return s + ':' + crypto.scryptSync(String(p), s, 32).toString('hex'); };
const checkPw = (p, h) => { const [s, k] = String(h).split(':'); return !!k && crypto.timingSafeEqual(Buffer.from(k, 'hex'), crypto.scryptSync(String(p), s, 32)); };
// Serve only the website files (NOT database.sqlite or server.js)
['index.html','style.css','app.js','data.js','extras.js'].forEach(f => app.get(f === 'index.html' ? ['/', '/index.html'] : '/' + f, (req, res) => res.sendFile(path.join(__dirname, f))));
app.use('/assets', express.static(path.join(__dirname, 'assets')));

// Initialize SQLite database
const db = new sqlite3.Database('./database.sqlite', (err) => {
    if (err) {
        console.error('Error opening database', err.message);
    } else {
        console.log('Connected to the SQLite database.');
        
        // Create Users Table
        db.run(`CREATE TABLE IF NOT EXISTS users (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            user_id TEXT UNIQUE,
            role TEXT,
            name TEXT,
            username TEXT,
            email TEXT,
            phone TEXT,
            password TEXT,
            specialization TEXT,
            experience INTEGER,
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP
        )`);

        // Create Cases Table
        db.run(`CREATE TABLE IF NOT EXISTS cases (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            case_id TEXT UNIQUE,
            citizen_id TEXT,
            lawyer_id TEXT,
            description TEXT,
            status TEXT DEFAULT 'Pending',
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP
        )`);
    }
});

// ==========================================
// API ROUTES
// ==========================================

// Register Route
app.post('/api/auth/register', (req, res) => {
    const { role, name, username, email, phone, password, specialization, experience } = req.body;
    
    // Generate a unique User ID based on role
    const prefix = role === 'citizen' ? 'NS' : 'LW';
    const randId = Math.floor(1000 + Math.random() * 9000);
    const userId = `${prefix}-${randId}`;

    const sql = `INSERT INTO users (user_id, role, name, username, email, phone, password, specialization, experience) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`;
    
    db.run(sql, [userId, role, name, username, email, phone, hashPw(password), specialization, experience], function(err) {
        if (err) {
            console.error(err);
            return res.status(500).json({ error: "Failed to register user. Username might already exist." });
        }
        res.status(201).json({ message: "Registration successful", user_id: userId, name: name, role: role });
    });
});

// Login Route
app.post('/api/auth/login', (req, res) => {
    const { user_id, password, role } = req.body;
    
    const sql = `SELECT * FROM users WHERE user_id = ? AND role = ?`;
    db.get(sql, [user_id, role], (err, row) => {
        if (err) {
            return res.status(500).json({ error: "Database error" });
        }
        if (!row || !checkPw(password, row.password)) {
            return res.status(401).json({ error: "Invalid credentials or role mismatch" });
        }
        
        res.status(200).json({ 
            message: "Login successful", 
            user: {
                id: row.user_id,
                name: row.name,
                role: row.role,
                specialization: row.specialization
            }
        });
    });
});

// File a new case (Citizen)
app.post('/api/cases', (req, res) => {
    const { citizen_id, description } = req.body;
    
    const caseId = `REQ-${Math.floor(1000 + Math.random() * 9000)}`;
    
    const sql = `INSERT INTO cases (case_id, citizen_id, description) VALUES (?, ?, ?)`;
    db.run(sql, [caseId, citizen_id, description], function(err) {
        if (err) {
            return res.status(500).json({ error: "Failed to file case" });
        }
        res.status(201).json({ message: "Case filed successfully", case_id: caseId });
    });
});

// Get cases
app.get('/api/cases', (req, res) => {
    const { user_id, role } = req.query;
    
    let sql = `SELECT * FROM cases`;
    let params = [];
    
    if (role === 'citizen') {
        sql += ` WHERE citizen_id = ?`;
        params.push(user_id);
    } else if (role === 'lawyer') {
        sql += ` WHERE status = 'Pending'`; // Lawyer sees all pending requests
        // Or if assigned: sql += ` WHERE lawyer_id = ?`
    }
    
    sql += ` ORDER BY created_at DESC`;
    
    db.all(sql, params, (err, rows) => {
        if (err) {
            return res.status(500).json({ error: "Failed to retrieve cases" });
        }
        res.status(200).json(rows);
    });
});

// Chat between citizen and lawyer (thread = citizenId__lawyerId)
db.run(`CREATE TABLE IF NOT EXISTS messages (id INTEGER PRIMARY KEY AUTOINCREMENT, thread TEXT, sender TEXT, text TEXT, created_at DATETIME DEFAULT CURRENT_TIMESTAMP)`);
app.post('/api/messages', (req, res) => {
    const { thread, sender, text } = req.body;
    if (!thread || !text) return res.status(400).json({ error: 'Missing fields' });
    db.run('INSERT INTO messages (thread, sender, text) VALUES (?, ?, ?)', [thread, sender, String(text).slice(0, 2000)],
        e => e ? res.status(500).json({ error: 'Failed' }) : res.status(201).json({ ok: true }));
});
app.get('/api/messages', (req, res) => db.all('SELECT sender, text FROM messages WHERE thread = ? ORDER BY id', [req.query.thread],
    (e, r) => e ? res.status(500).json({ error: 'Failed' }) : res.json(r)));
app.get('/api/threads', (req, res) => db.all('SELECT DISTINCT thread FROM messages', [],
    (e, r) => e ? res.status(500).json({ error: 'Failed' }) : res.json(r.map(x => x.thread).filter(t => t.split('__').includes(req.query.user_id)))));

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
