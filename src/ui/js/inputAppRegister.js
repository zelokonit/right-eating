window.addEventListener('load', inputApp);

async function inputApp() {
  if (await Authentication.check()) {
    document.location.href = './index.html';
  }
  else {
    subscribeEventListners();
  }
}

function subscribeEventListners() {
  document.getElementsByClassName('login-submit')[0].addEventListener('click', passwordCheck);
}

async function passwordCheck() {
  if (await Authentication.check()) {
    document.location.href = './index.html';
  }
	let login = document.getElementsByClassName('login-input')[0].value;
	let password = document.getElementsByClassName('password-input')[0].value;
	let passwordTry = document.getElementsByClassName('password-input')[1].value;
	
	if (isEmpty(login) || isEmpty(password) || isEmpty(passwordTry)) {
		alert('Поля должны быть заполнены');
		return;
	}
	
	if (password.length < 8) {
		alert('Пароль должен содержать не менее 8 символов');
		return;
	}
	
	if (password != passwordTry) {
		alert('Введённые пароли не совпадают');
		return;
	}
	await registration(login, window.sha512(password));
}

function isEmpty(variable) {
	return variable == '';
}

async function registration(login, password) {
  let result = await fetch(`../../loginFreeOrNot?login=${login}`);
  result = await result.json();
  if (result) {
    try {
      await fetch('../../createNewUser', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json;charset=utf-8'
        },
        body: JSON.stringify({
          login: login,
          password: password
        })
      })
      let flagAndId = await fetch(`../../loginCheck?login=${login}&password=${password}`);
      flagAndId = await flagAndId.json();
      if (flagAndId.flag) {
        localStorage.setItem('id', flagAndId.id);
        localStorage.setItem('login', login);
        document.location.href = "./setInfo.html";
      }
      else {
        alert('Что-то пошло не так');
      }
    } catch (error) {
      console.log(error);
      alert('Что-то пошло не такс');
    }
  }
  else {
    alert('Этот логин занят');
  }
}
