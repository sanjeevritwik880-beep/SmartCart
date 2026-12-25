const raw=`Apples,Fruit,180,🍎;Bananas,Fruit,60,🍌;Tomatoes,Fruit,40,🍅;Potatoes,Fruit,35,🥔;Onions,Fruit,45,🧅;Mangoes,Fruit,160,🥭;Grapes,Fruit,90,🍇;Carrots,Fruit,50,🥕;Lemons,Fruit,30,🍋;Cucumber,Fruit,25,🥒
Milk,Dairy,68,🥛;Bread,Dairy,45,🍞;Eggs,Dairy,48,🥚;Butter,Dairy,58,🧈;Curd,Dairy,35,🥣;Paneer,Dairy,95,🧀;Cheese,Dairy,130,🧀;Buns,Dairy,40,🥯;Cream,Dairy,70,🍶;Cake,Dairy,150,🍰
Potato Chips,Snacks,20,🍟;Biscuits,Snacks,30,🍪;Orange Juice,Snacks,110,🧃;Mineral Water,Snacks,20,💧;Cola,Snacks,40,🥤;Chocolate,Snacks,50,🍫;Namkeen,Snacks,55,🥨;Popcorn,Snacks,45,🍿;Tea,Snacks,140,🍵;Coffee,Snacks,210,☕
Rice,Staples,75,🍚;Atta,Staples,55,🌾;Sugar,Staples,48,🍬;Cooking Oil,Staples,145,🛢️;Salt,Staples,25,🧂;Toor Dal,Staples,160,🫘;Poha,Staples,50,🥣;Ghee,Staples,320,🍯;Noodles,Staples,60,🍜;Honey,Staples,190,🍯
Soap,Care,40,🧼;Shampoo,Care,180,🧴;Toothpaste,Care,95,🪥;Detergent,Care,120,🧺;Dishwash,Care,85,🧽;Tissues,Care,60,🧻;Sanitiser,Care,75,🧴;Razor,Care,99,🪒;Floor Cleaner,Care,110,🧹;Garbage Bags,Care,90,🗑️`;
const aisle:Record<string,number>={Fruit:1,Dairy:2,Snacks:3,Staples:4,Care:5};
export const products=raw.split(/[;\n]/).map((r,i)=>{const [name,cat,price,icon]=r.split(',');return{
 id:i,name,cat,icon,price:+price,code:String(8901000000000+i),aisle:aisle[cat],shelf:(i%4)+1,
 stock:i%17===8?0:10+(i%9),off:i%6===0?10:0,expiryDays:cat==='Care'?365:cat==='Dairy'?3+(i%5):30+i,
 weight:cat==='Fruit'||cat==='Staples'?'1 kg':'1 pack'}});
export type Product=typeof products[number];
// service layer: swap these for API calls later
export const findByCode=(c:string)=>products.find(p=>p.code===c.trim());
