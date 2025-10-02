window.addEventListener('load', inputApp);

async function inputApp() {
	let flag = await Authentication.check();
	if (flag) {
		document.location.href = './index.html';
	}
	else {
		subscribeEventListeners();
	}
}

function subscribeEventListeners() {
	document.getElementsByClassName('login-submit')[0].addEventListener('click', login);
}

function passwordCheck(login, password) {
	if (isEmpty(login) || isEmpty(password)) {
		alert('Поля должны быть заполнены');
		return false;
	}
	if (password.length < 8) {
		return false;
	}
	return true;
}

function isEmpty(variable) {
	return variable == '';
}

async function login() {
  let password = document.getElementsByClassName('password-input')[0].value;
  let login = document.getElementsByClassName('login-input')[0].value;
	let flagAndId = false;
	if (passwordCheck(login, password)) {
		flagAndId = await checkLogin(login, sha512(password));
	}
	if (flagAndId.flag) {
		document.location.href = './index.html';
	}
	else {
		let redirect = confirm('Вы ввели неправильный логин или пароль. Вы хотите зарегистрироваться?');
		if (redirect) {
			document.location.href = './register.html';
		}
	}
}

async function checkLogin(login, password) {
	let flagAndId = await fetch(`../../loginCheck?login=${login}&password=${password}`);
	flagAndId = flagAndId.json();
	return flagAndId;
}
