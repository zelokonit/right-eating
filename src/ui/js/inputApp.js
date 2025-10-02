window.addEventListener('load', loadData);

async function loadData() {
  if (await Authentication.check()) {
    if (!await Authentication.checkUserData()) {
      return;
    }
    try {
      await Data.getDictionary('foods');
      await Data.getDictionary('dishes');
      await Data.getDictionary('foodProperties');
      await Data.getDictionary('foodNorms');
      await Data.getDictionary('standardCombinations');

      try {
        let userFoods = await fetch('../../getFoods');
        userFoods = await userFoods.json();
        userFoods.forEach((food) => {
          window.foods[food.id] = food;
        });
      }
      catch (error) {
        console.log('userFoods error:', error);
      }

      try {
        let userDishes = await fetch('../../getDishes');
        userDishes = await userDishes.json();
        window.dishes = window.dishes || {};
        userDishes.forEach((el) => {
          window.dishes[el.id] = el;
        });
      }
      catch (error) {
        console.log('userDishes error:', error);
      }
      console.log('allDataWasFetched');
      await inputApp();
    }
    catch (error) {
      console.log('allDataWasn`tFetched error', error);
    }
  }
  else {
    notAuthentication();
  }
}

function notAuthentication() {
  document.location.href = "./login.html";
}

async function changeOnInputDate() {
  if (!await Authentication.check()) {
    notAuthentication();
    return;
  }
  let day = Number(document.getElementsByClassName('input-date__day')[0].value);
  let month = Number(document.getElementsByClassName('input-date__month')[0].value);
  let year = Number(document.getElementsByClassName('input-date__year')[0].value);

  day = checkDate(day, month, year);

  let date = dateGenerator(day, month, year);

  fillDate(date);

  let data = await readFromDB(date);

  fillMealtimeContainer(data);

  await renderMessagesContainer(data);
}

function checkDate(day, month, year) {
  let months = [0, 31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];

  if (year % 4 == 0) {
    months[2] = 29;
  }

  if (months[month] < day) {
    day = months[month];
  }

  if (day < 1) {
    day = 1;
  }

  return day;
}

async function inputApp() {
//  fillUserSelect();

  let today = getToday();

  fillDate(today);

  let date = getDateFromDom() || today;

  let data = await readFromDB(date);

//  fillGenderSelect(data);

  fillMealtimeSearchContainer();

  fillMealtimeContainer(data);

  renderMessagesContainer(data);

  fillRecommendationContainer(data);

  subscribeEventListeners();
}

function subscribeEventListeners() {
  document.getElementsByClassName('mealtime-save__button')[0].addEventListener('click', saveButtonClick);
  document.getElementsByClassName('input-date__day')[0].addEventListener('change', changeOnInputDate);
  document.getElementsByClassName('input-date__month')[0].addEventListener('change', changeOnInputDate);
  document.getElementsByClassName('input-date__year')[0].addEventListener('change', changeOnInputDate);
  for (let i = 0; i < 4; i++) {
    document.getElementsByClassName('mealtime__search')[i].addEventListener('change', searchInputChange);
    document.getElementsByClassName('mealtime__search-close-image')[i].addEventListener('click', searchClear);
    document.getElementsByClassName('clear-list')[i].dataset.number = i.toString();
    document.getElementsByClassName('clear-list')[i].addEventListener('click', clearFirstList);
  }
  document.getElementById('clearAll').addEventListener('click', clearAllLists);
  document.getElementById('mealtime-var-ok').addEventListener('click', mealtimeVarOkClick);
  document.getElementById('mealtime-var-no').addEventListener('click', mealtimeVarNoClick);
}

function fillMealtimeSearchContainer() {
  let searchTemplate = window.inputAppTemplates.search;
  let searchContainerTags = document.getElementsByClassName('mealtime__search-container');
  for (let i = 0; i < searchContainerTags.length; i++) {
    searchContainerTags[i].innerHTML = searchTemplate.replace('{{SEARCH_NUMBER}}', i.toString());
  }
}

async function fillRecommendationContainer(data) {
  let gender = await getGenderFromSelect();
  let mealtimeNumber = updateMealtimeTime();
  let conditions = await getConditions(data);
  let propertyNames = Object.keys(window.foodProperties);
  propConditions = [];
  for (let i = 0; i < propertyNames.length; i++) {
    let koef = 1;
    if (['energy', 'fat', 'carbohydrate', 'protein'].indexOf(propertyNames[i]) != -1) {
      koef = 2;
    }
    propConditions.push({});
    propConditions[i].name = propertyNames[i];
    propConditions[i].count = conditions.properties[propertyNames[i]] / (window.foodProperties[propertyNames[i]].norm[gender] / 100) * koef;
  }
  let standardCombsComposition = [];
  for (let i = 0; i < window.standardCombinations[mealtimeNumber].length; i++) {
    standardCombsComposition[i] = {};
    for (let j = 0; j < propertyNames.length; j++) {
      standardCombsComposition[i][propertyNames[j]] = 0;
      for (let k = 0; k < window.standardCombinations[mealtimeNumber][i].ids.length; k++) {
        let standardCombItem = window.standardCombinations[mealtimeNumber][i].ids[k];
        if (standardCombItem.type == 'food') {
          standardCombsComposition[i][propertyNames[j]] += window.foods[standardCombItem.name].properties[propertyNames[j]] * standardCombItem.minForRec / 100;
        }
        else if (/*standardCombItem.type == 'dish'*/false) {
          for (let l = 0; l < window.dishes[standardCombItem.name].foods.length; l++) {
            console.log(window.dishes[standardCombItem.name].foods[l].foodId);
            standardCombsComposition[i][propertyNames[j]] += window.foods[window.dishes[standardCombItem.name].foods[l].foodId].properties[propertyNames[j]] * window.dishes[standardCombItem.name].foods[l].amount * standardCombItem.minForRec / 10000;
          }
        }
      }
    }
  }
  console.log(standardCombsComposition);
  console.log(conditions);
  let standardCombsDeviations = [];
  for (let i = 0; i < standardCombsComposition.length; i++) {
    standardCombsDeviations[i] = {index: i};
    for (let j = 0; j < propertyNames.length; j++) {
      standardCombsDeviations[i][propertyNames[j]] = (conditions.properties[propertyNames[j]] - standardCombsComposition[i][propertyNames[j]]) / (window.foodProperties[propertyNames[j]].norm[gender]/100);
    }
  }
  propConditions.sort(sortByCountProperty);
  window.sBDParam = [];
  
  for (let i = 0; i < 4; i++) {
    window.sBDParam.push(propConditions[i]);
  }
  
  for (let i = 0; i < 4; i++) {
    window.sBDParam.push(propConditions[propConditions.length - i - 1]);
  }

  console.log(standardCombsDeviations);
  standardCombsDeviations.sort(sortByDeviations);
  console.log(standardCombsDeviations);
  console.log(sBDParam);
  // let mealtimeVarNumber = Math.floor(Math.random()*7);
  updateMealtimeVar(mealtimeNumber, standardCombsDeviations[0].index);
  document.getElementById('load-wrapper-on-mealtime-recommendation').style.display = 'none';
}

function sortByCountProperty(o1, o2) {
  let ans = 0;
  if (o1.count > o2.count) {
    ans = -1;
  }
  if (o1.count < o2.count) {
    ans = 1;
  }
  return ans;
}

function sortByDeviations(o1, o2) {
  let maxDev = window.sBDParam;
  let o1n = 0;
  let o2n = 0;
  
  for (let i = 0; i < maxDev.length; i++) {
    let koef = 1;
    if (maxDev[i].name in ['energy', 'fat', 'carbohydrate', 'protein']) {
      koef = 2;
    }
    o1n += o1[maxDev[i].name] * koef;
    o2n += o2[maxDev[i].name] * koef;
  }
  
  if (o1n < o2n) {
    return 1;
  }
  else if (o1n > o2n) {
    return -1;
  }
  else {
    return 0;
  }
}

function updateMealtimeVar(mealtimeNumber, mealtimeVarNumber) {
  let mealtimeVarTag = document.getElementById('mealtime-var-description');
  mealtimeVarTag.innerText = window.standardCombinations[mealtimeNumber][mealtimeVarNumber].description;
  let okButtonTag = document.getElementById('mealtime-var-ok');
  let noButtonTag = document.getElementById('mealtime-var-no');
  okButtonTag.dataset.mealtime = mealtimeNumber.toString();
  okButtonTag.dataset.mealtimeVar = mealtimeVarNumber.toString();
  noButtonTag.dataset.mealtime = mealtimeNumber.toString();
  noButtonTag.dataset.mealtimeVar = mealtimeVarNumber.toString();
}

function updateMealtimeTime() {
  let time = new Date();
  let hours = time.getHours();
  let mealtimeNumber = hours >= 20 ? 3 : hours >= 16 ? 2 : hours >= 12 ? 1 : 0;
  let mealtimeTimesTags = document.getElementsByClassName('mealtime-time');
  let mealtimes = ['первый завтрак', 'второй завтрак', 'обед', 'ужин'];
  for (let i = 0; i < mealtimeTimesTags.length; i++) {
    mealtimeTimesTags[i].innerText = mealtimes[mealtimeNumber];
  }
  return mealtimeNumber;
}

async function getConditions(data) {
  let weekData = await getWeekData();
  let foodNormNames = Object.keys(window.foodNorms);
  let availableTypes = {};
  for (let i = 0; i < foodNormNames.length; i++) {
    availableTypes[foodNormNames[i]] = window.foodNorms[foodNormNames[i]].norm - (weekData[foodNormNames[i]] || {amount: 0}).amount;
  }
  let availableProperties = {};
  let deviations;
  let columns = [{}];
  let propertyNames = Object.keys(window.foodProperties);
  createColumnData(propertyNames, getMealtimeLists(data, true), columns);
  createResultColumn(columns, propertyNames);
  await createNormColumn(columns, propertyNames);
  deviations = createDeviationColumn(columns, propertyNames, false);
  deviations.shift();
  for (let i = 0; i < deviations.length; i++) {
    availableProperties[propertyNames[i]] = deviations[i].value;
  }
  return {types: availableTypes, properties: availableProperties};
}

function mealtimeVarOkClick(e) {
  e = e || window.event;
  let buttonTag = e.currentTarget;
  let mealtimeNumber = Number(buttonTag.dataset.mealtime);
  let mealtimeVarNumber = Number(buttonTag.dataset.mealtimeVar);
  let searchText = '';
  let search = [];

  for (let i = 0; i < window.standardCombinations[mealtimeNumber][mealtimeVarNumber].ids.length; i++) {
    let item = window.standardCombinations[mealtimeNumber][mealtimeVarNumber].ids[i];
    switch (item.type) {
      case 'food':
        search.push((window.foods[item] || window.foods['?']).title);
        break;
      case 'dish':
        search.push(window.dishes[item.name].title)
        break;
      case 'category':
        let foodNames = Object.keys(window.foods);
        for (let j = 0; j < foodNames.length; j++) {
          if (window.foods[foodNames[j]].type == item.name) {
            if (search.indexOf(window.foods[foodNames[j]].title == -1)) {
              search.push(window.foods[foodNames[j]].title);
            }
          }
        }
        break
    }
  }

  search.forEach((el) => {
    searchText += '[{' + el + '}]';
  });

  document.location.hash = ['mealtime-first', 'mealtime-second', 'mealtime-third', 'mealtime-fourth'][mealtimeNumber];
  window.scrollBy(0, -70);
  let searchTag = document.getElementsByClassName('mealtime__search')[mealtimeNumber];
  searchTag.value = searchText;
  searchInputChange({currentTarget: searchTag});
}

async function mealtimeVarNoClick(e) {
  e = e || window.event;
  let buttonTag = e.currentTarget;
  let mealtimeNumber = updateMealtimeTime();
  let mealtimeVarNumber = Number(buttonTag.dataset.mealtimeVar);
  if (mealtimeNumber == Number(buttonTag.dataset.mealtime)) {
    let newMealtimeVarNumber = mealtimeVarNumber == window.standardCombinations[mealtimeNumber].length - 1 ? 0 : mealtimeVarNumber + 1;
    updateMealtimeVar(mealtimeNumber, newMealtimeVarNumber);
  }
  else {
    let date = getDateFromDom() || today;

    let data = await readFromDB(date);
    fillRecommendationContainer(data);
  }
}

function searchClear(e) {
  e = e || window.event;
  let el = e.currentTarget.parentElement.parentElement.getElementsByTagName('input')[0];
  el.value = '';
  searchInputChange({currentTarget: el});
}

function searchInputChange(e) {
  let searchNumber = Number(e.currentTarget.dataset.number);
  let searchText = e.currentTarget.value;
  const tags = document.getElementsByClassName('mealtime__food-list')[searchNumber].getElementsByClassName('mealtime__food-amount');

  searchText = searchText.split('[{');
  if (searchText.length > 1) {
    searchText.shift(0);
  }
  for (let i = 0; i < searchText.length; i++)  {
    searchText[i] = searchText[i].split('}]')[0];
  }

  window.amounts = window.amounts || [];
  window.amounts[searchNumber] = window.amounts[searchNumber] || {};

  for (let i = 0; i < tags.length; i++) {
    window.amounts[searchNumber][tags[i].dataset.foodId] = Number(tags[i].value);
  }

  let keepInMealtimeList = [];

  searchText.forEach((el) => {
    let forAdd = createKeepInMealtimeList(searchNumber, el);
    forForAdd: for (let i = 0; i < forAdd.length; i++) {
      for (let j = 0; j < keepInMealtimeList.length; j++) {
        if (forAdd[i].foodId == keepInMealtimeList[j].foodId) {
          continue forForAdd;
        }
      }
      keepInMealtimeList.push(forAdd[i])
    }
  })

  keepInMealtimeList.sort(mealtimeSearchComporator);

  if (keepInMealtimeList.length != 0) {
    renderToMealtimeContainer(keepInMealtimeList, true, searchNumber);
  }
  else {
    document.getElementsByClassName('mealtime__food-list')[searchNumber].innerHTML = '<div class="mealtime__food-undefined">К сожалению, по вашему запросу ничего не найдено</div>'
  }
}

function createKeepInMealtimeList(searchNumber, searchText) {
  let keepInMealtimeList = [];
  let foodNames = Object.keys(window.foods).concat(Object.keys(window.dishes));
  for (let i = 0; i < foodNames.length; i++) {
    let key = foodNames[i];
    let food = window.foods[key] || window.dishes[key];
    let amount = window.amounts[searchNumber][key];
    let index = food.title.toLowerCase().indexOf(searchText.toLowerCase());
    if (index != -1) {
      if (food.whenEating[searchNumber] == true) {
        let foodData = {
          foodId: key,
          title: food.title,
          unit: food.unit,
          image: food.image,
          index: index
        };
        if (amount != undefined) {
          foodData.amount = amount;
        }
        keepInMealtimeList.push(foodData);
      }
    }
  }
  return keepInMealtimeList;
}

function mealtimeSearchComporator(o1, o2) {
  let amount1 = 2;
  let amount2 = 2;

  if (o1.amount != undefined && o1.amount != 0) {
    amount1 = 1;
  }

  if (o2.amount != undefined && o2.amount != 0) {
    amount2 = 1;
  }

  if (amount1 == amount2) {
    let index1 = o1.index;
    let index2 = o2.index;

    if (index1 < index2) {
      return -1;
    } else if (index1 > index2) {
      return 1;
    } else if (index1 == index2) {
      let title1 = o1.title.toLowerCase();
      let title2 = o2.title.toLowerCase();

      if (title1 < title2) {
        return -1;
      } else if (title1 > title2) {
        return 1;
      } else {
        return 0;
      }
    }
  } else {
    return amount1-amount2;
  }
}

async function clearFirstList(e) {
  e = e || window.event;
  await clearList(true, e.currentTarget.dataset.number);
}

async function clearAllLists() {
  await clearList(false);
}

async function clearList(flag, numberOfList) {
  if (!await Authentication.check()) {
    notAuthentication();
    return;
  }

  let clearFlag = confirm('Вы уверены, что хотите очистить введённые данные?');

  if (!clearFlag) {
    return;
  }

  if (flag) {
    document.getElementsByClassName('mealtime__search')[numberOfList].value = '';
  } else {
    let searchTags = document.getElementsByClassName('mealtime__search');
    for (let i = 0; i < searchTags.length; i++) {
      searchTags[i].value = '';
    }
  }

  let foodNames = Object.keys(window.foods).concat(Object.keys(window.dishes));
  let mealtimeLists = [];

  window.amounts = window.amounts || [];

  let mealtimeNames = ['breakfastHome', 'breakfastSchool', 'lunch', 'dinner'];
  for (let i = 0; i < mealtimeNames.length; i++) {
    if (flag) {
      if (i != numberOfList) {
        continue;
      }
    }
    else {
      mealtimeLists[i] = [];
    }
    let listTag = document.getElementsByClassName('mealtime__food-list')[i].getElementsByClassName('mealtime__food-amount');

    for (let j = 0; j < listTag.length; j++) {
      let foodTag = listTag[j];
      window.amounts[i] = window.amounts[i] || {};
      window.amounts[i][foodTag.dataset.foodId] = foodTag.value;
    }

    for (let j = 0; j < foodNames.length; j++) {
      let key = foodNames[j];
      let food = window.foods[key] || window.dishes[key];
      if (food.whenEating[i]) {
        let foodData = {
          foodId: key,
          title: food.title,
          unit: food.unit,
          image: food.image
        };
        if (flag) {
          mealtimeLists.push(foodData);
        }
        else {
          mealtimeLists[i].push(foodData);
        }
      }
    }
  }

  if (flag) {
    mealtimeLists.sort(mealtimeComparator);
  }
  else {
    for (let i = 0; i < mealtimeLists.length; i++) {
      mealtimeLists[i].sort(mealtimeComparator);
    }
  }

  renderToMealtimeContainer(mealtimeLists, flag, numberOfList)

  subscribeEventListeners();
}

function getToday() {
  let today = new Date();

  return dateGenerator(today.getDate(), today.getMonth() + 1, today.getFullYear());
}

function dateGenerator(day, month, year) {
  return {
    day: Number(day),
    month: Number(month),
    year: Number(year),
    toString: function () {
      return this.year + '-' + this.month + '-' + this.day;
    }
  };
}

function fillDate(today) {
  const dayTag = document.getElementsByClassName('input-date__day')[0];
  dayTag.value = today.day;
  const monthTag = document.getElementsByClassName('input-date__month')[0];
  monthTag.value = today.month;
  const yearTag = document.getElementsByClassName('input-date__year')[0];
  yearTag.value = today.year;
}

async function readFromDB(date) {
  // TODO: Добавить обработку исключений
	date = date.toString();
	let objectAsString = {};
	try {
    let data = await fetch(`../../data?date=${date}`);
    objectAsString = await data.json();
	} catch(error) {
	  console.log('data error:', error);
	}

  if (objectAsString.flag) {
    return objectAsString.body;
  }
  return notAuthentication();
}

async function writeToDB(data) {
  const objectAsString = JSON.stringify(data);
	let date = getDateFromDom();
  if (await Authentication.check()) {
    let response = await fetch('../../writeDB', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json;charset=utf-8'
      },
      body: JSON.stringify({
        date: date.toString(),
        data: objectAsString
      })
    });
    if (response.status == 200) {
      alert('Ваши данные успешно сохранены');
    }
  }
  else {
    return notAuthentication();
  }
}

function fillMealtimeContainer(data) {
  const mealtimeLists = getMealtimeLists(data, false);
  for (let i = 0; i < mealtimeLists.length; i++) {
    mealtimeLists[i].sort(mealtimeComparator);
  }

  renderToMealtimeContainer(mealtimeLists, false);

  fillDayResultsTable(mealtimeLists);
}

function getMealtimeLists(data, withoutDishes) {
  const mealtimeLists = createMealtimeLists(withoutDishes);
  fillAmountInLists(mealtimeLists, data);
  return mealtimeLists;
}

function createMealtimeLists(withoutDishes) {
  const mealtimes = [ [], [], [], [] ];
  let foodNames;
  let theFoods;
  if (withoutDishes) {
    theFoods = window.foods;
  }
  else {
    theFoods = Object.assign({}, window.foods, window.dishes);
  }

  foodNames = Object.keys(theFoods);

  for (let i = 0; i < foodNames.length; i++) {
    const key = foodNames[i];
    const food = theFoods[key];

    for (let j = 0; j < food.whenEating.length; j++) {
      if (food.whenEating[j] == true) {
        mealtimes[j].push({
          foodId: key,
          title: food.title,
          unit: food.unit,
          image: food.image
        });
      }
    }
  }

  return mealtimes;
}

function fillAmountInLists(mealtimeLists, data){
	data.breakfastHome = data.breakfastHome || [];
	data.breakfastSchool = data.breakfastSchool || [];
	data.lunch = data.lunch || [];
	data.dinner = data.dinner || [];
  fillAmountInOneList(mealtimeLists[0], data.breakfastHome);
  fillAmountInOneList(mealtimeLists[1], data.breakfastSchool);
  fillAmountInOneList(mealtimeLists[2], data.lunch);
  fillAmountInOneList(mealtimeLists[3], data.dinner);
}

function fillAmountInOneList(fullList, savedList) {
  for (let i = 0; i < savedList.length; i++) {
    const foodElement = savedList[i];
    const foodObject = findObjectById(fullList, foodElement.foodId);

    if (foodObject == null) {
      continue;
    }

    foodObject.amount = foodElement.amount;
  }
}

function findObjectById(list, foodId) {
  for (let i = 0; i < list.length; i++) {
    if (list[i].foodId == foodId) {
      return list[i];
    }
  }

  return null;
}

function mealtimeComparator(o1, o2) {
  let amount1 = 2;
  let amount2 = 2;

  if (o1.amount != undefined) {
    amount1 = 1;
  }

  if (o2.amount != undefined) {
    amount2 = 1;
  }

  if (amount1 == amount2) {
    let title1 = o1.title.toLowerCase();
    let title2 = o2.title.toLowerCase();

    if (title1 < title2) {
      return -1;
    } else if (title1 > title2) {
      return 1;
    } else {
      return 0;
    }
  } else {
    return amount1-amount2;
  }
}

function renderToMealtimeContainer(mealtimeLists, oneList, listNumber) {
  const foodListTags = document.getElementsByClassName('mealtime__food-list');

  for (let i = 0; i < foodListTags.length; i++) {
    let html = '';

    if (oneList) {
      if (listNumber != i) {
        continue;
      }
    }

    let mealtimeList = oneList ? mealtimeLists : mealtimeLists[i];

    for (let j = 0; j < mealtimeList.length; j++) {
      const food = mealtimeList[j];
      food.isDish = dishes[food.foodId] != undefined;
      let foodHtml = window.inputAppTemplates.mealtimeFood;
      foodHtml = foodHtml.replace('{{FOOD_IMAGE}}', '../images/' + food.image);
      foodHtml = foodHtml.replace('{{FOOD_NAME}}', food.title);
      foodHtml = foodHtml.replace('{{FOOD_AMOUNT}}', food.amount || '');
      foodHtml = foodHtml.replace('{{FOOD_AMOUNT_UNIT}}', food.unit);
      foodHtml = foodHtml.replace('{{FOOD_ID}}', food.foodId);
      foodHtml = foodHtml.replace('{{IS_DISH}}', food.isDish);
      foodHtml = foodHtml.replace('{{ID}}', food.foodId);
      html += foodHtml;
    }

    foodListTags[i].innerHTML = html;
  }
}

async function saveButtonClick() {
  if (!await Authentication.check()) {
    notAuthentication();
    return;
  }
  const listTags = document.getElementsByClassName('mealtime__food-list');
  const mealtimeLists = [[], [], [], []];
  window.amounts = window.amounts || [];
  window.dishNames = window.dishNames || [];

  for (let i = 0; i < listTags.length; i++) {
    const tags = listTags[i].getElementsByClassName('mealtime__food-amount');
    window.amounts[i] = window.amounts[i] || {};

    for (let j = 0; j < tags.length; j++) {
      let amount = Number(tags[j].value);

      let mealtimes = ['Первый завтрак', 'Второй завтрак', 'Обед', 'Ужин']

      if (amount < 0) {
        alert("Введите для '" + window.foods[tags[j].dataset.foodId].title + "' на '" + mealtimes[i] + "' неотрицательное число");
        tags[j].classList.add('error');
      }

      window.amounts[i][tags[j].dataset.foodId] = amount;

      window.dishNames[tags[j].dataset.foodId] = tags[j].dataset.isDish == 'true';
    }
  }

  for (let i = 0; i < window.amounts.length; i++) {
    let foodIds = Object.keys(window.amounts[i]);
    for (let j = 0; j < foodIds.length; j++) {
      if (Boolean(window.amounts[i][foodIds[j]])) {
        mealtimeLists[i].push({
          foodId: foodIds[j],
          isDish: window.dishNames[foodIds[j]],
          amount: window.amounts[i][foodIds[j]]
        });
      }
    }
  }

  await saveToLocalStorage(mealtimeLists);

  renderMessagesContainer();

  fillDayResultsTable(mealtimeLists);

  subscribeErrorEventListeners();
}

function subscribeErrorEventListeners() {
  let tags = document.getElementsByClassName('error');
  for (let i = 0; i < tags.length; i++) {
    tags[i].addEventListener('change', deleteErrorClass)
  }
}

function deleteErrorClass() {
  document.getElementsByClassName('error')[0].classList.remove('error');
}

function getTypeNames() {
  return Object.keys(window.foodNorms);
}

async function getWeekData() {
  let day = Number(document.getElementsByClassName('input-date__day')[0].value);
  let month = Number(document.getElementsByClassName('input-date__month')[0].value);
  let year = Number(document.getElementsByClassName('input-date__year')[0].value);
  day = checkDate(day, month, year);
  let now = new Date(year, month - 1, day, 0, 0, 0);
  let weekDay = (now.getDay() + 7 - 1) % 7;
  let mondayDay = day - weekDay;
  let weekData = {};

  for (let i = 0; i < 7; i++) {
    let currentDate = new Date(year, month - 1, mondayDay + i);
    day = currentDate.getDate();
    let currentMonth = currentDate.getMonth() + 1;
    let currentYear = currentDate.getFullYear();

    let date = dateGenerator(day, currentMonth, currentYear);
    let data = await readFromDB(date);
    const mealtimes = ['breakfastHome', 'breakfastSchool', 'lunch', 'dinner'];

    for (let j = 0; j < mealtimes.length; j++) {
      let mealtime = mealtimes[j];
      let mealtimeList = data[mealtime] || [];
      mealtimeList.forEach((food) => {
        if (food.isDish) {
          let coef = food.amount / 100;

          window.dishes[food.foodId].foods.forEach((foodInDish) => {
            window.localFlag = true;
            mealtimeList.forEach((localFood) => {
              if (localFood.foodId == foodInDish.foodId) {
                localFood.amount = localFood.amount || 0;
                localFood.amount += foodInDish.amount * coef;
                window.localFlag = false;
              }
            })

            if (window.localFlag) {
              mealtimeList.push({
                foodId: foodInDish.foodId,
                amount: foodInDish.amount * coef,
                isDish: false
              })
            }
          })
        }
      })

      for (let k = 0; k < mealtimeList.length; k++) {
        let food = mealtimeList[k];

        if (food.isDish) {
          continue
        }

        let typeName = window.foods[food.foodId].type;
        weekData[typeName] = weekData[typeName] || {};
        weekData[typeName].amount = weekData[typeName].amount || 0;
        weekData[typeName].amount += food.amount;
      }
    }
  }

  return weekData;
}

async function saveToLocalStorage(mealtimeLists) {
  let date = getDateFromDom() || getToday();
  let data = await readFromDB(date);

  data = data || {};
  data.breakfastHome = mealtimeLists[0];
  data.breakfastSchool = mealtimeLists[1];
  data.lunch = mealtimeLists[2];
  data.dinner = mealtimeLists[3];

  await writeToDB(data);
}

async function renderMessagesContainer() {
  const deviation = await fillDeviation();
  let messages = {};
  createMessages(deviation, messages);
  let html = '';
  let messageList = document.getElementsByClassName('messages-container')[0];
  const typeNames = getTypeNames();

  for (let i = 0; i < typeNames.length; i++) {
    let typeName = typeNames[i];
    if (messages[typeName] == undefined) {
      continue
    }
    let message = window.inputAppTemplates.message;
    message = message.replace('{{MESSAGE}}', messages[typeName] + '. Норма превышена на ' + deviation[typeName] + ' г');
    html += message;
  }

  const method = html ? 'add' : 'remove';
  document.getElementsByClassName('messages-container')[0].classList[method]('messages-container_visible');

  messageList.innerHTML = html;
}

function createMessages(deviation, messageList) {
  const deviationNames = Object.keys(deviation);
  let typeNames = Object.keys(deviation);

  for (let i = 0; i < deviationNames.length; i++) {
    let typeName = typeNames[i];
    let pronoun;
    switch (window.foodNorms[typeName].type) {
      case 'мн':
        pronoun = 'их';
        break;
      case 'м':
        pronoun = 'его';
        break;
      case 'ж':
        pronoun = 'её';
        break;
    }
    messageList[typeName] = 'Вы выпили достаточно ' + window.foodNorms[typeName].text + ' за неделю за неделю. Советуем вам больше ' + pronoun + ' не пить';
  }
}

async function fillDeviation() {
  let deviation = {};
  const typeNames = getTypeNames();
  const weekData = await getWeekData();

  for (let i = 0; i < typeNames.length; i++) {
    const typeName = typeNames[i];
    weekData[typeName] = weekData[typeName] || {};
    weekData[typeName].amount = weekData[typeName].amount || 0;

    if (window.foodNorms[typeName].norm < weekData[typeName].amount) {
      deviation[typeName] = weekData[typeName].amount - window.foodNorms[typeName].norm;
    }
  }

  return deviation;
}

async function getGenderFromSelect() {
	let gender = await fetch(`../../userData`);
	gender = await gender.json();
	if (gender.flag) {
	  return gender.body;
	}
	return notAuthentication();
}

function getDateFromDom() {
  const day = document.getElementsByClassName('input-date__day')[0].value;
  const month = document.getElementsByClassName('input-date__month')[0].value;
  const year = document.getElementsByClassName('input-date__year')[0].value;
  return dateGenerator(day, month, year);
}

async function fillDayResultsTable(mealtimeLists) {
  for (let i = 0; i < mealtimeLists.length; i++) {
    mealtimeLists[i].forEach((food) => {
      if (food.isDish) {
        let coef = food.amount / 100;

        window.dishes[food.foodId].foods.forEach((foodInDish) => {
          window.localFlag = true;
          mealtimeLists[i].forEach((localFood) => {
            if (localFood.foodId == foodInDish.foodId) {
              localFood.amount = localFood.amount || 0;
              localFood.amount += foodInDish.amount * coef;
              window.localFlag = false;
            }
          })

          if (window.localFlag) {
            mealtimeLists[i].push({
              foodId: foodInDish.foodId,
              amount: foodInDish.amount * coef,
              isDish: false
            })
          }
        })
      }
    })
  }
  const propertyNames = [
    'protein', 'fat', 'carbohydrate',
    'Na', 'K', 'Ca', 'Mg', 'P', 'Fe',
    'A', 'beta', 'B1', 'B2', 'PP', 'C',
    'energy'
  ];
  const columnObjects = [];

  columnObjects.push(createHeaderColumn(propertyNames));
  console.log('mealtimeLists = ', mealtimeLists);
  createColumnData(propertyNames, mealtimeLists, columnObjects);

  createResultColumn(columnObjects, propertyNames);

  await createNormColumn(columnObjects, propertyNames);

  let result = createDeviationColumn(columnObjects, propertyNames, true);

  renderDayResultsTable(columnObjects, propertyNames);

  renderDayResult(result);
}

function createHeaderColumn(propertyNames) {
  const column = [{
    value: 'Приём пищи',
    style: 'table__column-header',
  }];

  for (let i = 0; i < propertyNames.length; i++) {
    const name = propertyNames[i];
    const foodProperty = window.foodProperties[name];
    column.push({
      value: foodProperty.title + ', ' + foodProperty.unit,
      style: 'table__row-header'
    });
  }

  return column;
}

function createColumnData(propertyNames, mealtimeLists, columnObjects) {
  const titles = [{
    value: 'Первый завтрак',
    style: 'table__column-header'
  },
  {
    value: 'Второй завтрак',
    style: 'table__column-header'
  },
  {
    value: 'Обед',
    style: 'table__column-header'
  },
  {
    value: 'Ужин',
    style: 'table__column-header'
  }];

  for (let i = 0; i < mealtimeLists.length; i++) {
    let column = [titles[i]];
    let propertyAmounts = calcProperties(propertyNames, mealtimeLists[i]);
    propertyNames.forEach( (propertyName) => {
      column.push({
        value: propertyAmounts[propertyName],
        style: ''
      });
    });


    columnObjects.push(column)
  }
}

function calcProperties(propertyNames, mealtimeList) {
  let propertyAmounts = {};

  propertyNames.forEach((propertyName) => {
    propertyAmounts[propertyName] = 0;
  });

  for (let j = 0; j < mealtimeList.length; j++) {
    if (mealtimeList[j].isDish) {
      continue;
    }
    const foodAmount = mealtimeList[j].amount;

    if (!foodAmount) {
      continue;
    }

    const foodName = mealtimeList[j].foodId;
    const food = window.foods[foodName];

    for (let k = 0; k < propertyNames.length; k++) {
      let propertyName = propertyNames[k];
      const foodProperty = food.properties[propertyName];
      propertyAmounts[propertyName] += foodAmount / 100 * foodProperty;
      propertyAmounts[propertyName] = propertyAmounts[propertyName].toFixed(2) * 1.0;
    }
  }

  return propertyAmounts;
}

function createResultColumn(columnObjects, propertyNames) {
  let column = [{
    value: 'Всего за день',
    style: 'table__column-header'
  }];

  for (let rowIndex = 1; rowIndex < propertyNames.length + 1; rowIndex++) {
    let foodProperty = {
      value: 0,
      style: ''
    };

    for (let columnIndex = 1; columnIndex < columnObjects.length; columnIndex++) {
      let cellValue = Number(columnObjects[columnIndex][rowIndex].value);
      foodProperty.value += cellValue;
    }

    foodProperty.value = foodProperty.value.toFixed(2) * 1.0;
    column.push(foodProperty);
  }

  columnObjects.push(column);
}

async function createNormColumn(columnObjects, propertyNames) {
  let gender = await getGenderFromSelect();
  let column = [{
    value: 'Дневная норма',
    style: 'table__column-header'
  }];

  for (let rowIndex = 0; rowIndex < propertyNames.length; rowIndex++) {
    const foodPropertyName = propertyNames[rowIndex];
    let foodProperty = {
      value: window.foodProperties[foodPropertyName].norm[gender],
      style: ''
    };
    column.push(foodProperty);
  }

  columnObjects.push(column);
}

function createDeviationColumn(columnObjects, propertyNames, columnBoolean) {
  let result = true;
  let column = [{
    value: 'Отклонения от нормы',
    style: 'table__column-header'
  }];
  let resultColumn = columnObjects[columnObjects.length - 2];
  let normColumn = columnObjects[columnObjects.length - 1];

  for (let rowIndex = 0; rowIndex < propertyNames.length; rowIndex++) {
    let deviationValue = resultColumn[rowIndex + 1].value - normColumn[rowIndex + 1].value;
    let style = 'result';
    let epsilon = normColumn[rowIndex + 1].value / 100 * 15;

    if (deviationValue < -1 * epsilon || deviationValue > epsilon) {
      style = 'result_with-deviation';
      result = false;
    }

    deviationValue = deviationValue.toFixed(2);

    if (!columnBoolean) {
      deviationValue = -Number(deviationValue);
    }

    let deviation = {
      value: deviationValue,
      style: style
    };

    column.push(deviation);
  }

  if (columnBoolean) {
    columnObjects.push(column);
    return result;
  }
  return column;
}

function renderDayResultsTable(columnObjects, propertyNames) {
  let tableHtml = '';
  const rowNumbers = propertyNames.length + 1;

  for (let rowIndex = 0; rowIndex < rowNumbers; rowIndex++) {
    let rowHtml = '';

    for (let columnIndex = 0; columnIndex < columnObjects.length; columnIndex++) {
      const cell = columnObjects[columnIndex][rowIndex];
      let tagName = 'td';

      if (columnIndex == 0 || rowIndex == 0) {
        tagName = 'th';
      }
      rowHtml += '            <' + tagName + ' class="table__cell ' + cell.style + '">' + cell.value + '</' + tagName + '>\n';
    }

    tableHtml += '          <tr>' + rowHtml + '</tr>\n';
  }

  let tableTag = document.getElementsByClassName('js-day-results-table')[0];
  tableTag.innerHTML = '<table class="table">' + tableHtml + '</table>';
}

function renderDayResult(result) {
  let resultTag = document.getElementsByClassName('result-container')[0];
  let html;
  let style = 'result';
  if (result) {
    html = 'Все нормы соблюдены';
  } else {
    style = "result_with-deviations";
    html = 'Не все нормы соблюдены. Обратите внимание на таблицу.';
  }
  html = '<div class="' + style + '">' + html + '</div>';
  resultTag.innerHTML = html;
}
