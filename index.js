// users.js
import sql from './db.js'

async function getWebsites() {
    return sql`
    insert into Websites (name, count)
    values ('https://nikee.dev/playlib', 1);
    `
}

console.log(await getWebsites())

