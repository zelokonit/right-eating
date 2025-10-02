exports.foodNorms = initFoodNorms();

function initFoodNorms() {
  return {
    milk:{
      name: 'Молоко',
      text: 'молока',
      type: 'м',
      minForRec: 80,
      norm: 3500
    },
    cottageCheese: {
      name: 'Творог',
      text: 'творога',
      type: 'м',
      minForRec: 28,
      norm: 315
    },
    sourCream: {
      name: 'Сметана' ,
      text: 'сметаны',
      type: 'ж',
      minForRec: 28,
      norm: 105
    },
    cheese: {
      name: 'Сыр',
      text: 'сыра',
      type: 'м',
      minForRec: 21,
      norm: 70
    },
    meat: {
      name: 'Мясо',
      text: 'мяса',
      type: 'м',
      minForRec: 60,
      norm: 1225
    },
    fish: {
      name: 'Рыба',
      text: 'рыбы',
      type: 'ж',
      minForRec: 60,
      norm: 420
    },
    egg: {
      name: 'Яйца',
      text: 'яиц',
      type: 'мн',
      minForRec: 50,
      norm: 350
    },
    ryeBread: {
      name: 'Хлеб ржаной',
      text: 'хлеба ржаного',
      type: 'м',
      minForRec: 20,
      norm: 700
    },
    wheatBread: {
      name: 'Хлеб пшеничный',
      text: 'хлеба пшеничного',
      type: 'м',
      minForRec: 20,
      norm: 1400
    },
    pasta: {
      name: 'Макаронные изделия',
      text: 'макаронных изделий',
      type: 'мн',
      minForRec: 70,
      norm: 210
    },
    cereals: {
      name: 'Крупы',
      text: 'круп',
      type: 'мн',
      minForRec: 70,
      norm: 525
    },
    legumes: {
      name:'Бобовые' ,
      text: 'бобовых',
      type: 'мн',
      minForRec: 70,
      norm: 140
    },
    confectionerySugar: {
      name: 'Кондитерские изделия и сахар',
      text: 'кондитерских изделий и сахара',
      type: 'мн',
      minForRec: 20,
      norm: 525
    },
    animalFats: {
      name: 'Жиры животные',
      text: 'животных жиров',
      type: 'мн',
      minForRec: 5,
      norm: 175
    },
    potatoes: {
      name: 'Картофель',
      text: 'картофеля',
      type: 'м',
      minForRec: 70,
      norm:	1750
    },
    vegetables: {	
      name: 'Овощи',
      text: 'овощей',
      type: 'мн',
      minForRec: 70,
      norm: 2100
    },
    fruits: {
      name: 'Фрукты',
      text: 'фруктов',
      type: 'мн',
      minForRec: 40,
      norm: 1050//-3500
    },
    berries: {
      name: 'Ягоды',
      text: 'ягод',
      type: 'мн',
      minForRec: 10,
      norm: 350//-700
    },
    tea: {
      name: 'Чай',
      text: 'чая',
      type: 'м',
      minForRec: 100,
      norm: 7000
    },
    coffee: {
      name: 'Кофе',
      text: 'кофе',
      type: 'м',
      minForRec: 100,
      norm: 530
    },
    mushrooms: {
      name: 'Грибы',
      text: 'грибов',
      type: 'мн',
      minForRec: 50,
      norm: 240
    },
    juice: {
      name: 'Соки',
      text: 'соков',
      type: 'мн',
      minForRec: 100,
      norm: 14000
    },
    sausage: {
      name: 'Колбасные изделия',
      text: 'колбасных изделий',
      type: 'мн',
      minForRec: 60,
      norm: 490
    },
    liver: {
      name: 'Печень',
      text: 'печени',
      type: 'мн',
      minForRec: 30,
      norm: 210
    }
  }
}
