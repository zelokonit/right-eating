window.Authentication = {
  check: async function () {
    let flag = Cookie.get('login') != '' && Cookie.get('id') != '';
    if (flag) {
      flag = await fetch(`../../checkAuth`);
      flag = await flag.json()
    }
    return flag;
  },
  checkUserData: async function () {
    let flagAndPath = await fetch('../../checkUserData');
    flagAndPath = await flagAndPath.json();
    if (flagAndPath.flag) {
      document.location.href = flagAndPath.path;
      return false;
    }
    return true;
  },
  exit: async function () {
    // let exitSelectTag = document.getElementsByClassName('exit');
    // let exitSelectValue = exitSelectTag[0].value != '' ? exitSelectTag[0].value : exitSelectTag[1].value;
    // if (exitSelectValue == 2) {
    await fetch('../../exit', {
      method: 'POST'
    })
    // }
    // else if (exitSelectValue == 1) {
    //   await fetch('../../exitOnlyThere')
    // }
    document.location.href = './login.html';
  }
};