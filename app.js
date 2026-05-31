const express = require('express');
const {db, register, login} = require('./database');

const app = express();
app.use(express.urlencoded({ extended: true }));
app.use(express.static('.'));

app.post('/', (req, res) => {
    res.redirect('index.html');
});

app.post('/register', (req, res) => {
    const {login, password, fullname, phone, email} = req.body;

    register(login, password, fullname, phone, email, (err) => {
        if (err) {
            res.redirect('/index.html?error=1');
        } else {
            console.log(`Пользователь ${login} зарегистрирован`)
            res.redirect('/login.html');
        }
    });
});

let currentUser = null;

app.post('/login', (req, res) => { 
    const {login, passsword} = req.body;

    login(login, passsword, (err, user) => {
        if (user) {
            currentUser = user;
            res.redirect(`/profile.html`);
        } else {
            console.log('Ошибка входа');
            req.redirect('/login.html');
        }
    });
});

app.get('/profile', (req, res) => {
    if(currentUser){
        res.json({
            login: currentUser.login,
            fullname: currentUser.fullname,
            phone: currentUser.phone,
            email: currentUser.email
        });
    } else {
        res.json({ error: 'Не авторизован'})
    }
});

app.get('/logout', (req, res) => {
    currentUser = null;
    res.redirect('/login.html');
});

app.listen(3000, () => {
    console.log('Сервер запущен на порту localhost:3000');
});