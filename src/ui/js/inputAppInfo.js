window.addEventListener('load', inputApp);

async function inputApp() {
  if (!Authentication.check()) {
    notAuthentication();
    return;
  }
  flag = await fetch(`../../checkAuth`);
  flag = await flag.json();
  if (flag) {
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

function subscribeEventListeners() {
//  document.getElementById('gender-select').addEventListener('change', changeOnGenderSelect);
  document.getElementById('next').addEventListener('click', nextButtonClick)
}

async function nextButtonClick() {
  const genderSelectTag = document.getElementById('gender-select');
  let gender = genderSelectTag.value;
  if (gender != '') {
    await fetch('../../setGender', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json;charset=utf-8'
      },
      body: JSON.stringify({
        gender: gender
      })
    })
    document.location.href = './index.html';
  }
  else {
    alert('Заполните информацию о себе');
  }
}