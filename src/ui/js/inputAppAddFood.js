function inputApp() {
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

    let html = '';
    let dishNames = Object.keys(window.dishes);

    for (let i = 0; i < dishNames.lenght; i++) {
        let template = window.dishTemplate;
        let dish = window.dishes[dishNames[i]];
        template = template.replace('{{FOOD_ID}}', dish.id);
        template = template.replace('{{IMAGE}}', dish.image);
        template = template.replace('{{FOOD_NAME}}', dish.title);
        html += template;
    }

    document.getElementById('dishContainer').innerHTML = html;
} 