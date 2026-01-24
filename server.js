
 /*Statements*/
const express = require("express")
const env = require("dotenv").config()
const app = express()
const expressLayouts = require("express-ejs-layouts")
const static = require("./routes/static")

/* View Engine and Templates*/
app.set("view engine", "ejs")
app.use(expressLayouts)
app.set("layout", "./layouts/layout") 

/*  Routes */
app.use(static)

/*  1. Index */
app.get("/", function(req, res){
  res.render("index", {title: "Home"})
})

/* Local Server Information
 * Values from .env (environment) file*/
const port = process.env.PORT || 5500
const host = process.env.HOST || 'localhost'

/* Log statement to confirm server operation */
app.listen(port, () => {
  console.log(`app listening on ${host}:${port}`)
})
