window.header = [
  [
    {
      href: './profile.html',
      text: 'Мой профиль',
      activeNumber: 0
    },
    {
      href: './index.html',
      text: 'Главная',
      activeNumber: 1
    }
  ],
  [
    {
      href: './login.html',
      text: 'Войти',
      activeNumber: 2
    },
    {
      href: './food-composition.html',
      text: 'Химический состав продуктов',
      activeNumber: 3
    },
    {
      href: './about.html',
      text: 'О программе',
      activeNumber: 4
    }
  ],
  `<div class="{{CLASS}}"><select class="exit"><option disabled selected value="">Выйти</option><option id="exit-one" value="1">Выйти только в этом браузере на этом устройстве</option><option id="exit-all" value="2">Выйти везде</option></select></div>`,
  [
    {
      text: 'Мой профиль',
      width: 816
    },
    {
      text: 'Система учёта питания',
      width: 980
    },
    {
      text: 'Вход',
      width: 497
    },
    {
      text: 'Химический состав продуктов',
      width: 619,
      authWidth: 886
    },
    {
      text: 'О программе',
      width: 547,
      authWidth: 900
    }
  ]
]