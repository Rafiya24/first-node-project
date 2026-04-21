const express = require('express') //importing express package
const {open} = require('sqlite') //The SQLite open() method is used to connect database server and provides a connection object to operate on database and return a promise object
const sqlite3 = require('sqlite3')
const path = require('path')
const app = express()

const dbPath = path.join(__dirname, 'goodreads.db')

let db = null
const initializeDBAndServer = async () => {
  try {
    db = await open({
      filename: dbPath,
      driver: sqlite3.Database,
    })
    app.listen(3000, () => {
      console.log('Server is running at http://localhost:3000')
    }) //we can provide a call back function as the second argument which will be executed once the server started
  } catch (e) {
    console.log(`DB error: ${e.message}`)
    process.exit(1) //the process.exit(1) will force the node js process to exit
  }
}

initializeDBAndServer()

app.get('/books/', async (request, response) => {
  const getBooksQuery = `
    SELECT
      *
    FROM
      book
    ORDER BY
      book_id;`
  const booksArray = await db.all(getBooksQuery)
  response.send(booksArray)
})

//app.METHOD(PATH,HANDLER)
//SQLite package provides multiple methods to execute SQL quries on database -all() -get() -run() ...
//db.all(SQL_Query) -> all() method is used to get multiple rows of data and returns promise object
