import express from 'express';
import path from 'path';
import cors from 'cors';
const app = express();
const port = 3003;

import Database from 'better-sqlite3';

const db = new Database('stats.db');
db.pragma('journal_mode = WAL');

const __dirname = import.meta.dirname;

async function update(url) {
    const _update = db.prepare(`select * from websites where url = ?`);
    const _up = _update.get(url);
    console.log(_up)

    const statsExist = result.length > 0;

    if (!statsExist) {
        console.log(`creating stats for ${url} and setting it to one`);
        
        await addNewWebsite(url);
    } else {
        console.log(`stats exist for ${url}, incrementing count`);
        
        await updateCount(url);
    }
}

async function addNewWebsite(url) {
    const _add = db.prepare(`
    insert into websites (url, count)
    values (?, 1);
    `);

    _add.run(url);
}

async function updateCount(url) {
    db.prepare(`
    UPDATE websites
    SET count = count + 1
    WHERE url = '${url}';
    `);
}

app.use(express.json()); 
app.use(cors());

 
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
})

app.post('/update', async (req, res) => {
    let website = req.body.url;
    console.log(req.body);

    await update(website);
})

app.get('/script', async (req, res) => {
    res.sendFile(path.join(__dirname, 'update.js'));
})

app.get('/stats', async (req, res) => {
    const _stats = db.prepare(`
    select url, count
    from websites;
    `);
    
    console.log(_stats.get());
    // res.send(_stats.run());
})

app.listen(port, () => {
    console.log(`started stats.nikee.dev [at port ${port}] (http://localhost:${port})`);
})
