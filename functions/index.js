// The Cloud Functions for Firebase SDK to create Cloud Functions and setup triggers.
const functions = require('firebase-functions');

// The Firebase Admin SDK to access Firestore.
const admin = require('firebase-admin');
admin.initializeApp();

const db = admin.firestore();


console.log('Hello, world! I am server.');
const units = require('./data/units.js');
const foods = require('./data/foods.js');
const dishes = require('./data/dishes.js');
const standardCombinations = require('./data/standardCombinations.js');
const foodProperties = require('./data/foodProperties.js');
const foodNorms = require('./data/foodNorms.js');
const nodemailer = require('nodemailer');
const express = require('express');
const cors = require('cors');
const cookieParser = require('cookie-parser');
const server = express();
server.use(cors({ origin: true }));
server.use(express.json());
server.use(cookieParser('secret key'));
server.use('/static', express.static('../src/ui')) ;

server.get('/', (request, response) => {
  response.redirect('./static');
});
server.get('/dictionaries/units', (request, response) => {
  response.json(units);
});
server.get('/dictionaries/foodProperties', (request, response) => {
  response.json(foodProperties);
});
server.get('/dictionaries/foodNorms', (request, response) => {
  response.json(foodNorms);
});
server.get('/dictionaries/foods', (request, response) => {
  response.json(foods);
});
server.get('/dictionaries/dishes', (request, response) => {
  response.json(dishes);
});
server.get('/dictionaries/standardCombinations', (request, response) => {
  response.json(standardCombinations);
});
server.get('/data', async (request, response) => {
  const {login, id} = request.cookies;
  const {date} = request.query;
  let authDataRef = db.collection('auth-data').doc(login);
  let authData = await authDataRef.get();
  let eatingDataRef = db.collection('eating-data').doc(login).collection('eat').doc(date);
  let eatingData = await eatingDataRef.get();
  if (authData.exists) {
    authData = authData.data();
    eatingData = eatingData.exists ? eatingData.data() : {};
    let result = {flag: id === authData.id} || {flag: false};
    if (result.flag) {
      result.body = eatingData;
      response.cookie('id', id, {maxAge: 8 * 60 * 60 * 1000, path: '/'});
      response.cookie('login', login, {maxAge: 8 * 60 * 60 * 1000, path: '/'});
    }
    response.json(result);
  }
  else {
    response.sendStatus(403);
  }
});
server.get('/checkUserData', async (request, response) => {
  const {login} = request.cookies;
  let userDataRef = db.collection('user-data').doc(login);
  let userData = await userDataRef.get();
  userData = userData.data();
  let res = {flag: userData.gender === undefined};
  if (res.flag) {
    res.path = './setInfo.html';
  }
  response.json(res);
});
server.get('/userData', async (request, response) => {
  const {login, id} = request.cookies;
  let userDataRef = db.collection('user-data').doc(login);
  let userData = await userDataRef.get();
  userData = userData.data();
  let authDataRef = db.collection('auth-data').doc(login);
  let authData = await authDataRef.get();
  authData = authData.data();
  let result = {flag: id === authData.id};
  if (result.flag) {
    result.body = (userData || {}).gender || {};
    response.cookie('id', id, { maxAge: 8*60*60*1000, path: '/'});
    response.cookie('login', login, { maxAge: 8*60*60*1000, path: '/'});
  }
  response.json(result);
});
server.get('/checkAuth', async (request, response) => {
  const {login, id} = request.cookies;
  let authDataRef = db.collection('auth-data').doc(login);
  let authData = await authDataRef.get();
  if (!authData.exists) {
    response.json(false);
  }
  else {
    authData = authData.data();
    response.json(id === authData.id);
  }
});
server.get('/loginCheck', async (request, response) => {
  const {login, password} = request.query;
  console.log(login);
  let authDataRef = db.collection('auth-data').doc(login);
  let authData = await authDataRef.get();
  if (!authData.exists || (authData = authData.data()).passwordHash !== password) {
    response.json({flag: false})
  }
  else {
    let id = authData.id || createId();
    authData.id = id;
    await authDataRef.set(authData);
    response.cookie('id', id, { maxAge: 8*60*60*1000, path: '/'});
    response.cookie('login', login, { maxAge: 8*60*60*1000, path: '/'});
    response.json({flag: true, id: id})
  }
})
server.get('/setLogin', async (request, response) => {
  const {login, id} = request.cookies;
  const {newLogin} = request.query;
  let res = {message: ''};
  let authDataRef = db.collection('auth-data').doc(login);
  let authData = await authDataRef.get();
  authData = authData.data();
  if (authData.id === id) {
    let newAuthDataRef = db.collection('auth-data').doc(newLogin);
    let newLoginData = await newAuthDataRef.get();
    if (newLoginData.exists) {
      res.message = 'Этот логин занят';
    }
    else {
      let userDataRef = db.collection('user-data').doc(login);
      let newUserDataRef = db.collection('user-data').doc(newLogin);
      let eatDataRef = db.collection('eating-data').doc(login).collection('eat');
      let newEatDataRef = db.collection('eating-data').doc(newLogin).collection('eat');

      let userData = await userDataRef.get();
      let eatData = await eatDataRef.get();

      eatData.forEach((doc) => {
        newEatDataRef.doc(doc.id).set(doc.data());
        doc.ref.delete();
      });

      await newUserDataRef.set(userData.data());
      await newAuthDataRef.set(authData);

      await userDataRef.delete();
      await authDataRef.delete();
    }
    response.cookie('id', id, { maxAge: 8*60*60*1000, path: '/'});
    response.cookie('login', newLogin, { maxAge: 8*60*60*1000, path: '/'});
    response.json(res);
  }
})
server.get('/checkPassword', async (request, response) => {
  const {login, id} = request.cookies;
  const {password} = request.query;
  let authDataRef = db.collection('auth-data').doc(login);
  let authData = await authDataRef.get();
  if (authData.exists !== undefined && (authData = authData.data()).id === id) {
    response.cookie('id', id, { maxAge: 8*60*60*1000, path: '/'});
    response.cookie('login', login, { maxAge: 8*60*60*1000, path: '/'});
    response.json(password === authData.passwordHash);
  }
})
server.get('/loginFreeOrNot', async (request, response) => {
  let login = request.query.login;
  let authDataRef = db.collection('auth-data').doc(login);
  let authData = await authDataRef.get();
  response.json(!authData.exists);
})
server.get('/exitOnlyThere', (request, response) => {
  response.cookie('id', '', { expires: new Date(Date.now()), path: '/'});
  response.cookie('login', '', { expires: new Date(Date.now()), path: '/'});
  response.send();
})
server.get('/deleteFood', async (request, response) => {
  const {login, id} = request.cookies;
  const foodName = request.query.foodName;
  let authDataRef = db.collection('auth-data').doc(login);
  let authData = await authDataRef.get();
  if (authData.exists && (authData.data()).id === id) {
    let userFoodsRef = db.collection('user-foods').doc(login).collection('foods').doc(foodName);
    await userFoodsRef.delete();
    response.sendStatus(200);
  }
  else {
    response.sendStatus(403);
  }
})
server.get('/getFoods', async (request, response) => {
  const {login, id} = request.cookies;
  let authDataRef = db.collection('auth-data').doc(login);
  let authData = await authDataRef.get();
  if (authData.exists && (authData.data()).id === id) {
    let userFoodsRef = db.collection('user-foods').doc(login).collection('foods');
    let userFoods = await userFoodsRef.get();
    let ans = [];
    userFoods.forEach((el) => {ans.push(el.data())})
    response.json(ans);
  }
  else {
    response.sendStatus(403);
  }
})
server.get('/deleteDish', async (request, response) => {
  const {login, id} = request.cookies;
  const dishName = request.query.dishName;
  let authDataRef = db.collection('auth-data').doc(login);
  let authData = await authDataRef.get();
  if (authData.exists && (authData.data()).id === id) {
    let userDishesRef = db.collection('user-foods').doc(login).collection('dishes').doc(dishName);
    await userDishesRef.delete();
    response.sendStatus(200);
  }
  else {
    response.sendStatus(403);
  }
})
server.get('/getDishes', async (request, response) => {
  const {login, id} = request.cookies;
  let authDataRef = db.collection('auth-data').doc(login);
  let authData = await authDataRef.get();
  if (authData.exists && (authData.data()).id === id) {
    let userDishesRef = db.collection('user-foods').doc(login).collection('dishes');
    let userDishes = await userDishesRef.get();
    let ans = [];
    userDishes.forEach((el) => {ans.push(el.data())})
    response.json(ans);
  }
  else {
    response.sendStatus(403);
  }
})

server.post('/setGender', async (request, response) => {
  const {login, id} = request.cookies;
  let gender = request.body.gender;
  let authDataRef = db.collection('auth-data').doc(login);
  let authData = await authDataRef.get();
  if (authData.exists && (authData.data()).id === id) {
    let userDataRef = db.collection('user-data').doc(login);
    await userDataRef.set({gender: gender}, {merge: true});
    response.cookie('id', id, { maxAge: 8*60*60*1000, path: '/'});
    response.cookie('login', login, { maxAge: 8*60*60*1000, path: '/'});
    response.sendStatus(200);
  }
  else {
    response.sendStatus(403);
  }
})
server.post('/setPassword', async (request, response) => {
  const {login} = request.cookies;
  const {password, newPassword} = request.body;
  let authDataRef = db.collection('auth-data').doc(login);
  let authData = await authDataRef.get();
  if (authData.exists && password === (authData = authData.data()).passwordHash) {
    response.cookie('login', login, { maxAge: 8*60*60*1000, path: '/'});
    authData.passwordHash = newPassword;
    await authDataRef.set(authData)
  }
  response.sendStatus(200);
})
server.post('/createNewUser', async (request, response) => {
  const {login, password} = request.body;
  let authDataRef = db.collection('auth-data').doc(login);
  let authData = await authDataRef.get();
  if (!authData.exists) {
    authData = {passwordHash: password};
    await authDataRef.set(authData);
  }
  response.sendStatus(200);
})
server.post('/writeDB', async (request, response) => {
  const {login, id} = request.cookies;
  let date = request.body.date;
  let authDataRef = db.collection('auth-data').doc(login);
  let authData = await authDataRef.get();
  if (authData.exists && (authData.data()).id === id) {
    let eatingDataRef = db.collection('eating-data').doc(login).collection('eat').doc(date);
    await eatingDataRef.set(JSON.parse(request.body.data));
    response.cookie('id', id, { maxAge: 8*60*60*1000, path: '/'});
    response.cookie('login', login, { maxAge: 8*60*60*1000, path: '/'});
    response.sendStatus(200);
  }
  else {
    response.sendStatus(403);
  }
})
server.post('/addFood', async (request, response) => {
  const {login, id} = request.cookies;
  const data = JSON.parse(request.body);
  let authDataRef = db.collection('auth-data').doc(login);
  let authData = await authDataRef.get();
  if (authData.exists && (authData.data()).id === id) {
    let userFoodsRef = db.collection('user-foods').doc(login).collection('foods').doc(data.id);
    await userFoodsRef.set(data);
    response.sendStatus(200);
  }
  else {
    response.sendStatus(403);
  }
})
server.post('/addDish', async (request, response) => {
  const {login, id} = request.cookies;
  const data = JSON.parse(request.body);
  let authDataRef = db.collection('auth-data').doc(login);
  let authData = await authDataRef.get();
  if (authData.exists && (authData.data()).id === id) {
    let userDishesRef = db.collection('user-foods').doc(login).collection('dishes').doc(data.id);
    await userDishesRef.set(data);
    response.sendStatus(200);
  }
  else {
    response.sendStatus(403);
  }
})
server.post('/sendLetter', async (request, response) => {
  const {name, mail, subject, text} = request.body;
  response.send(await sendLetter(mail, name, subject, text) ? 'Успешно' : '<a href="mailto:robotixcom@yandex.ru?subject=' + name + ' - ' + subject + '&body=' + text + '\n\n--------------------\n' + mail + '">Что-то пошло не так, отправьте письмо со своей почты</a>>');
})
server.post('/exit', async (request, response) => {
  const {login} = request.cookies;
  let authDataRef = db.collection('auth-data').doc(login);
  let authData = await authDataRef.get();
  if (authData.exists) {
    authData = authData.data();
    delete authData.id;
    await authDataRef.set(authData);
    response.cookie('id', '', { maxAge: 0, path: '/'});
    response.cookie('login', '', { maxAge: 0, path: '/'});
  }
  response.sendStatus(200);
})

async function sendLetter(mail, name, subject, text) {
  try {
    let transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: 'feedback.kurlacom@gmail.com',
        pass: 'zekrasnit'
      }
    });
    await transporter.sendMail({
      from: '"Александр Курлаев" <feedback.kurlacom@gmail.com>',
      to: "robotixcom@yandex.ru",
      subject: subject + ' - ' + name,
      text: text + '\n\n--------------------\n' + mail,
      html: text + '<br><br>--------------------<br>' + mail
    });
    return true
  }
  catch (e) {
    return false
  }
}

function createId() {
  let id = '';
  for (let i = 0; i < 64; i++) {
    let symbol = Math.floor(Math.random() * 36);
    id += symbol.toString(36);
  }
  return id;
}

exports.RE = functions.https.onRequest(server);
