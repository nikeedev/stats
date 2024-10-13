import sql from './db.js'
import express from 'express'
import path from 'path'
import cors from 'cors'
const app = express()
const port = 3003

const __dirname = import.meta.dirname

async function update(url) {
    const result = await sql`select * from websites where url = ${url}`;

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
    await sql`
    insert into websites (url, count)
    values (${url}, 1);
    `;
}

async function updateCount(url) {
    await sql`
    UPDATE websites
    SET count = count + 1
    WHERE url = ${url};
    `;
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
    const result = await sql`
    select url, count
    from websites;
    `;

    res.send(result);
})

app.listen(port, () => {
    console.log(`started stats.nikee.dev at port [${port}] (http://localhost:${port})`)
})
