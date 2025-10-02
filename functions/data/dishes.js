// Перед этим модулем должен быть подключен модуль units.js
const {units} = require('./units.js')

exports.dishes = initFoods();

function initFoods() {
    const {g, ml} = units;
	
    return {
        kissel: {
          id: "kissel",
          title: "Кисель",
          unit: "г",
          image: "Naidi.Fotku",
          whenEating: [true, true, true, true],
          foods: [
            {
              foodId: "potato_starch",
              amount: 11.711711711711713
            },
            {
              foodId: "cherry",
              amount: 58.55855855855856
            },
            {
              foodId: "sugar",
              amount: 29.72972972972973
            }
          ]
        },
        sweet_pie: {
          id: "sweet_pie",
          title: "Сладкий пирог",
          unit: "г",
          image: "Naidi.Fotku",
          whenEating: [true, true, true, true],
          foods: [
            {
              foodId: "butter",
              amount: 6.097560975609755
            },
            {
              foodId: "flour",
              amount: 36.58536585365854
            },
            {
              foodId: "sugar",
              amount: 14.634146341463413
            },
            {
              foodId: "egg_hen",
              amount: 10.97560975609756
            },
            {
              foodId: "jam",
              amount: 30.487804878048784
            },
            {
              foodId: "Baking_powder",
              amount: 1.2195121951219514
            }
          ]
        },
        vegetables_borsch: {
          id: "vegetables_borsch",
          title: "Борщ вегетарианский",
          unit: "г",
          image: "Naidi.Fotku",
          whenEating: [true, true, true, true],
          foods: [
            {
              foodId: "cabbage",
              amount: 15.686274509803921
            },
            {
              foodId: "potato",
              amount: 10.457516339869281
            },
            {
              foodId: "onion",
              amount: 5.228758169934641
            },
            {
              foodId: "carrot",
              amount: 13.071895424836601
            },
            {
              foodId: "beetroot",
              amount: 2.6143790849673203
            },
            {
              foodId: "salt",
              amount: 0.6535947712418301
            }/*,
            {
              foodId: "water",
              amount: 52.287581699346404
            }*/
          ]
        },
        kidney_bean_soap: {
          id: "kidney_bean_soap",
          title: "Суп из фасоли",
          unit: "г",
          image: "Naidi.Fotku",
          whenEating: [true, true, true, true],
          foods: [
            {
              foodId: "kidney_bean",
              amount: 3.6630036630036633
            },
            {
              foodId: "potato",
              amount: 10.989010989010989
            },
            {
              foodId: "carrot",
              amount: 2.9304029304029307
            },
            {
              foodId: "parsley",
              amount: 2.9304029304029307
            },
            {
              foodId: "onion",
              amount: 2.197802197802198
            },
            {
              foodId: "oil",
              amount: 1.4652014652014653
            },
            {
              foodId: "pepper",
              amount: 0.7326007326007327
            },
            {
              foodId: "dill",
              amount: 1.4652014652014653
            },
            {
              foodId: "salt",
              amount: 0.36630036630036633
            }/*,
            {
              foodId: "water",
              amount: 73.26007326007327
            }*/
          ]
        },
        zrazy: {
          id: "zrazy",
          title: "Зразы",
          unit: "г",
          image: "zrazy.png",
          whenEating: [true, true, true, true],
          foods: [
            {
              foodId: "beef",
              amount: 18.867924528301888
            },
            {
              foodId: "potato",
              amount: 18.867924528301888
            },
            {
              foodId: "onion",
              amount: 18.867924528301888
            },
            {
              foodId: "egg_hen",
              amount: 16.9811320754717
            },
            {
              foodId: "flour",
              amount: 22.641509433962263
            },
            {
              foodId: "salt",
              amount: 1.8867924528301887
            },
            {
              foodId: "pepper",
              amount: 1.8867924528301887
            }
          ]
        },
        compote: {
          id: "compote",
          title: "Компот",
          unit: "г",
          image: "Naidi.Fotku",
          whenEating: [true, true, true, true],
          foods: [
            {
              foodId: "apple",
              amount: 22.727272727272727
            },
            /*{
              foodId: "water",
              amount: 68.18181818181819
            },*/
            {
              foodId: "sugar",
              amount: 9.090909090909092
            }
          ]
        },
        onion_salad: {
          id: "onion_salad",
          title: "Салат из зелёного лука",
          unit: "г",
          image: "onion_salad.png",
          whenEating: [true, true, true, true],
          foods: [
            {
              foodId: "green_onion",
              amount: 54.34782608695652
            },
            {
              foodId: "radish",
              amount: 26.811594202898554
            },
            {
              foodId: "sour_cream",
              amount: 6.521739130434783
            },
            {
              foodId: "salt",
              amount: 5.072463768115943
            },
            {
              foodId: "oil",
              amount: 7.246376811594204
            }
          ]
        },
        potato_salad: {
          id: "potato_salad",
          title: "Салат из картофеля",
          unit: "г",
          image: "Naidi.Fotku",
          whenEating: [true, true, true, true],
          foods: [
            {
              foodId: "potato",
              amount: 27.932960893854748
            },
            {
              foodId: "onion",
              amount: 25.698324022346366
            },
            {
              foodId: "peas",
              amount: 18.994413407821224
            },
            {
              foodId: "carrot",
              amount: 16.75977653631285
            },
            {
              foodId: "dill",
              amount: 1.1173184357541899
            },
            {
              foodId: "mayonnaise",
              amount: 8.938547486033519
            },
            {
              foodId: "salt",
              amount: 0.5586592178770949    }
          ]
        },
        carrot_salad: {
          id: "carrot_salad",
          title: "Салат из моркови",
          unit: "г",
          image: "Naidi.Fotku",
          whenEating: [true, true, true, true],
          foods: [
            {
              foodId: "carrot",
              amount: 49.29577464788733
            },
            {
              foodId: "cheese",
              amount: 28.169014084507044
            },
            {
              foodId: "garlic",
              amount: 0.9859154929577465
            },
            {
              foodId: "mayonnaise",
              amount: 21.126760563380284
            },
            {
              foodId: "salt",
              amount: 0.4225352112676056
            }
          ]
        },
        pickle: {
          id: "pickle",
          title: "Рассольник",
          unit: "г",
          image: "Naidi.Fotku",
          whenEating: [true, true, true, true],
          foods: [
            {
              foodId: "perlovka",
              amount: 2.8708133971291865
            },
            {
              foodId: "potato",
              amount: 23.923444976076556
            },
            {
              foodId: "carrot",
              amount: 28.708133971291865
            },
            {
              foodId: "onion",
              amount: 9.569377990430622
            },
            {
              foodId: "cucumber",
              amount: 24.880382775119617
            },
            {
              foodId: "oil",
              amount: 5.741626794258373
            },
            {
              foodId: "flour",
              amount: 0.4784688995215311
            },
            {
              foodId: "pepper",
              amount: 0.4784688995215311
            },
            {
              foodId: "salt",
              amount: 0.4784688995215311
            },
            {
              foodId: "ketchup",
              amount: 1.4354066985645932
            },
            {
              foodId: "sour_cream",
              amount: 1.4354066985645932
            }
          ]
        },
        vegetables_soap: {
          id: "vegetables_soap",
          title: "Суп из овощей",
          unit: "г",
          image: "Naidi.Fotku",
          whenEating: [true, true, true, true],
          foods: [
            {
              foodId: "potato",
              amount: 26.881720430107528
            },
            {
              foodId: "zucchini",
              amount: 11.947431302270013
            },
            {
              foodId: "peas",
              amount: 5.973715651135007
            },
            {
              foodId: "tomato",
              amount: 23.894862604540027
            },
            {
              foodId: "white_cabbage",
              amount: 14.934289127837518
            },
            {
              foodId: "onion",
              amount: 5.973715651135007
            },
            {
              foodId: "carrot",
              amount: 5.973715651135007
            },
            {
              foodId: "butter",
              amount: 2.9868578255675033
            },
            {
              foodId: "parsley",
              amount: 1.1947431302270013
            },
            {
              foodId: "salt",
              amount: 0.11947431302270013
            },
            {
              foodId: "pepper",
              amount: 0.11947431302270013
            }
          ]
        },
        mousse: {
          id: "mousse",
          title: "Мусс",
          unit: "г",
          image: "Naidi.Fotku",
          whenEating: [true, true, true, true],
          foods: [
            {
              foodId: "gelatin",
              amount: 6.25
            },
            {
              foodId: "milk",
              amount: 18.75
            },
            /*{
              foodId: "water",
              amount: 6.25
            },*/
            {
              foodId: "chocolate",
              amount: 12.5
            },
            {
              foodId: "cream",
              amount: 43.75
            },
            {
              foodId: "sugar",
              amount: 12.5
            }
          ]
        },
        meat_cabbage_soap: {
          id: "meat_cabbage_soap",
          title: "Щи с мясом",
          unit: "г",
          image: "Naidi.Fotku",
          whenEating: [true, true, true, true],
          foods: [
            {
              foodId: "beef",
              amount: 10.31636863823934
            },
            {
              foodId: "white_cabbage",
              amount: 5.960568546538284
            },
            {
              foodId: "tomato",
              amount: 5.502063273727647
            },
            {
              foodId: "potato",
              amount: 11.462631820265933
            },
            {
              foodId: "carrot",
              amount: 3.43878954607978
            },
            {
              foodId: "onion",
              amount: 4.126547455295736
            },
            {
              foodId: "parsley",
              amount: 0.6877579092159559
            },
            {
              foodId: "dill",
              amount: 0.4585052728106373
            },
            {
              foodId: "salt",
              amount: 0.04585052728106373
            },
            {
              foodId: "oil",
              amount: 0.6877579092159559
            },
            /*{
              foodId: "water",
              amount: 57.31315910132966
            }*/
          ]
        },
        milk_pasta_soap: {
          id: "milk_pasta_soap",
          title: "Молочный суп с лапшой",
          unit: "г",
          image: "Naidi.Fotku",
          whenEating: [true, true, true, true],
          foods: [
            {
              foodId: "milk",
              amount: 84.67400508044032
            },
            {
              foodId: "pasta",
              amount: 12.701100762066048
            },
            {
              foodId: "butter",
              amount: 2.5402201524132098
            },
            {
              foodId: "salt",
              amount: 0.08467400508044032
            }
          ]
        },
        fritter: {
          id: "fritter",
          title: "Оладьи",
          unit: "г",
          image: "Naidi.Fotku",
          whenEating: [true, true, true, true],
          foods: [
            {
              foodId: "kefir",
              amount: 41.666666666666664
            },
            {
              foodId: "egg_hen",
              amount: 8.522727272727273
            },
            {
              foodId: "sugar",
              amount: 11.363636363636363
            },
            {
              foodId: "soda",
              amount: 0.5681818181818181
            },
            {
              foodId: "flour",
              amount: 37.878787878787875
            }
          ]
        },
        goulash: {
          id: "goulash",
          title: "Гуляш",
          unit: "г",
          image: "Naidi.Fotku",
          whenEating: [true, true, true, true],
          foods: [
            {
              foodId: "pork",
              amount: 48.2315112540193
            },
            {
              foodId: "onion",
              amount: 13.665594855305466
            },
            {
              foodId: "tomato",
              amount: 4.019292604501608
            },
            {
              foodId: "flour",
              amount: 1.6077170418006432
            },
            /*{
              foodId: "water",
              amount: 32.154340836012864
            },*/
            {
              foodId: "oil",
              amount: 0.3215434083601286
            }
          ]
        },
        vinaigrette: {
          id: "vinaigrette",
          title: "Винегрет",
          unit: "г",
          image: "vinaigrette.png",
          whenEating: [true, true, true, true],
          foods: [
            {
              foodId: "beetroot",
              amount: 34.48275862068966
            },
            {
              foodId: "carrot",
              amount: 17.24137931034483
            },
            {
              foodId: "potato",
              amount: 17.24137931034483
            },
            {
              foodId: "peas",
              amount: 17.24137931034483
            },
            {
              foodId: "green_onion",
              amount: 11.494252873563218
            },
            {
              foodId: "salt",
              amount: 0.5747126436781609
            },
            {
              foodId: "oil",
              amount: 1.7241379310344829    }
          ]
        },
        hen_rise_bouillon: {
          id: "hen_rise_bouillon",
          title: "Бульон из курицы и риса",
          unit: "г",
          image: "Naidi.Fotku",
          whenEating: [true, true, true, true],
          foods: [
            /*{
              foodId: "water",
              amount: 65.359477124183
            },*/
            {
              foodId: "hen",
              amount: 9.803921568627452
            },
            {
              foodId: "carrot",
              amount: 5.228758169934641
            },
            {
              foodId: "onion",
              amount: 4.901960784313726
            },
            {
              foodId: "potato",
              amount: 11.437908496732026
            },
            {
              foodId: "rice",
              amount: 1.9607843137254901
            },
            {
              foodId: "oil",
              amount: 1.1111111111111112
            },
            {
              foodId: "salt",
              amount: 0.19607843137254904
            }
          ]
        },
        cheesecakes: {
          id: "cheesecakes",
          title: "Сырники",
          unit: "г",
          image: "Naidi.Fotku",
          whenEating: [true, true, true, true],
          foods: [
            {
              foodId: "cottage_cheese",
              amount: 74.07407407407408
            },
            {
              foodId: "flour",
              amount: 9.62962962962963
            },
            {
              foodId: "egg_hen",
              amount: 6.666666666666667
            },
            {
              foodId: "sugar",
              amount: 5.62962962962963
            },
            {
              foodId: "butter",
              amount: 3.7037037037037037
            },
            {
              foodId: "salt",
              amount: 0.2962962962962963
            }
          ]
        },
        vegetable_stew: {
          id: "vegetable_stew",
          title: "Рагу из овощей",
          unit: "г",
          image: "Naidi.Fotku",
          whenEating: [true, true, true, true],
          foods: [
            {
              foodId: "zucchini",
              amount: 32.39740820734341
            },
            {
              foodId: "eggplant",
              amount: 21.59827213822894
            },
            {
              foodId: "onion",
              amount: 4.58963282937365
            },
            {
              foodId: "garlic",
              amount: 0.26997840172786175
            },
            {
              foodId: "carrot",
              amount: 7.019438444924405
            },
            {
              foodId: "sweet_pepper",
              amount: 10.79913606911447
            },
            {
              foodId: "tomato",
              amount: 21.59827213822894
            },
            {
              foodId: "dill",
              amount: 0.8099352051835853
            },
            {
              foodId: "parsley",
              amount: 0.8099352051835853
            },
            {
              foodId: "salt",
              amount: 0.1079913606911447
            }
          ]
        },
        cabbage_pudding: {
          id: "cabbage_pudding",
          title: "Пуддинг из капусты",
          unit: "г",
          image: "Naidi.Fotku",
          whenEating: [true, true, true, true],
          foods: [
            {
              foodId: "cabbage",
              amount: 55.35055350553505
            },
            {
              foodId: "oil",
              amount: 1.5682656826568266
            },
            {
              foodId: "egg_hen",
              amount: 16.605166051660518
            },
            {
              foodId: "cream",
              amount: 19.37269372693727
            },
            {
              foodId: "flour",
              amount: 2.3062730627306274
            },
            {
              foodId: "cheese",
              amount: 4.612546125461255
            },
            {
              foodId: "salt",
              amount: 0.18450184501845018
            }
          ]
        },
        omelet: {
          id: "omelet",
          title: "Омлет",
          unit: "г",
          image: "Naidi.Fotku",
          whenEating: [true, true, true, true],
          foods: [
            {
              foodId: "egg_hen",
              amount: 69.23076923076923
            },
            {
              foodId: "milk",
              amount: 30.76923076923077
            }
        ]
      }
    };
}
