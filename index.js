const express = require('express');
const path = require('path');

const app = express();
app.set('view engine', 'ejs');

app.set('views', path.join(__dirname, 'views'));
console.log(__dirname);
console.log(path.join(__dirname, "views"));
const products = [
  { title: 'Apple', price: 10.99 }, 
    { title: 'Hat', price: 12.99 },
    { title: 'Oil', price: 15.99 }
];

app.get('/', (req, res) => {
  res.render('home', {title:'home',products: products });
});

app.get('/about', (req, res) => {
  res.render('about', {title:'about'});
}); 

const port = 3000;  
app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
module.exports = app;