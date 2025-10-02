window.addEventListener('load', inputApp);

async function inputApp() {
  if (!await Authentication.check()) {
    notAuthentication();
    return;
  }
  if (!await Authentication.checkUserData()) {
    return;
  }
  let flag = await fetch(`../../checkAuth`);
  flag = await flag.json();
  if (flag) {
    const imageIndex = Math.floor(Math.random() * 7);
    selectImage(imageIndex);
    let gender = await getData();
    fillGenderSelect(gender);
    fillLogin(Cookie.get('login'));
    subscribeEventListeners();
	}
	else {
	  notAuthentication();
	}
}

function notAuthentication() {
  document.location.href = "./login.html";
  return;
}

function selectImage(imageIndex) {
  let imageTag = document.getElementsByClassName('image-wrapper')[0];
  if (imageIndex == 0) {
    imageIndex = '';
  }
  imageTag.innerHTML = '          <img src="../images/eats' + imageIndex + '.jpg" class="login-background">'
}

async function getData() {
  let data = await fetch(`../../userData`);
  data = await data.json();
  if (data.flag) {
    return data.body;
  }
	return notAuthentication();
}

function fillGenderSelect(gender) {
	const genderSelectTag = document.getElementsByClassName('profile__gender-select')[0];
  genderSelectTag.value = gender;
}

function fillLogin(login) {
	const loginTag = document.getElementsByClassName('profile__last-login')[0];
  loginTag.innerHTML = 'Логин: ' + login;
}

function subscribeEventListeners() {
	document.getElementsByClassName('profile__login-change-button')[0].addEventListener('click', loginChangeButtonClick);
	document.getElementsByClassName('profile__login-change-cancel-button')[0].addEventListener('click', loginCancelButtonClick);
	document.getElementsByClassName('profile__new-login-change-button-save')[0].addEventListener('click', loginSaveButtonClick);
	document.getElementsByClassName('profile__gender-select')[0].addEventListener('change', changeOnGenderSelect);
	document.getElementsByClassName('profile__password-button-save')[0].addEventListener('click', passwordSaveButtonClick);
  document.getElementsByClassName('exit')[0].addEventListener('change', Authentication.exit);
  document.getElementsByClassName('exit')[1].addEventListener('change', Authentication.exit);
}

async function passwordSaveButtonClick() {
  let flag = await fetch(`../../checkAuth`);
  flag = await flag.json();
  if (flag) {
    let lastPassword = document.getElementsByClassName('profile__password-last')[0].value;
    let newPassword = document.getElementById('firstPassword').value;
    let secondPassword = document.getElementById('secondPassword').value;
    if (isEmpty(lastPassword) || isEmpty(newPassword) || isEmpty(secondPassword)) {
      alert('Поля должны быть заполнены');
      return;
    }
    if (newPassword.length<8) {
      alert('Пароль должен быть не короче 8 символов')
      return;
    }
    if (newPassword != secondPassword) {
      alert('Пароли не совпадают');
      return;
    }
    lastPassword = sha512(lastPassword);
    newPassword = sha512(newPassword);
    let flag = await fetch(`../../checkPassword?password=${lastPassword}`)
    flag = await flag.json();
    if (flag) {
      await fetch('../../setPassword', {
        method: 'POST',
        headers: {
         'Content-Type': 'application/json;charset=utf-8'
        },
        body: JSON.stringify({
         password: lastPassword,
         newPassword: newPassword
        })
      })
      document.getElementsByClassName('profile__password-last')[0].value = '';
      document.getElementById('firstPassword').value = '';
      document.getElementById('secondPassword').value = '';
      alert('Успешно')
    }
    else {
        alert('Вы ввели неправильный пароль');
    }
  }
  else {
    notAuthentication();
  }
}

function isEmpty(variable) {
	return variable == '';
}

async function changeOnGenderSelect() {
  const genderSelectTag = document.getElementsByClassName('profile__gender-select')[0];
  let gender = genderSelectTag.value;
  await fetch('../../setGender', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json;charset=utf-8'
    },
    body: JSON.stringify({
      gender: gender
    })
  })
}

function loginChangeButtonClick() {
	const loginContainerTag = document.getElementsByClassName('profile__login')[0];
  loginContainerTag.classList.add('profile__login_changing');
  const loginInputTag = document.getElementsByClassName('profile__new-login')[0];
  loginInputTag.value = '';
}

function loginCancelButtonClick() {
	const loginContainerTag = document.getElementsByClassName('profile__login')[0];
  loginContainerTag.classList.remove('profile__login_changing');
}

async function loginSaveButtonClick() {
	const loginInputTag = document.getElementsByClassName('profile__new-login')[0];
  let login = loginInputTag.value;
	loginCancelButtonClick();
	if (login != Cookie.get('login')) {
    let result = await fetch(`../../setLogin?newLogin=${login}`);
    result = await result.json();
    result = result.message;
    if (result == '') {
      fillLogin(login);
    }
    else {
      alert(result);
    }
  }
}
