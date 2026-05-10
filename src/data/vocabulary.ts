export interface Word {
  id: string;
  word: string;
  translation: string;
  definition: string;
  example: string;
  image?: string;
}

export interface Category {
  id: string;
  title: string;
  description: string;
  icon: string;
  words: Word[];
}

export const VOCABULARY_DATA: Category[] = [
  {
    id: "fast-food",
    title: "Fast Food Favorites",
    description: "Common quick bites and street food snacks.",
    icon: "UtensilsCrossed",
    words: [
      { id: "ff1", word: "Burger", translation: "Bánh mì kẹp thịt", definition: "A round patty of ground beef, fried or grilled and typically served on a bun.", example: "I'd like a cheeseburger with extra pickles." },
      { id: "ff2", word: "Fries", translation: "Khoai tây chiên", definition: "Strips of potato that have been deep-fried.", example: "Would you like fries with that?" },
      { id: "ff3", word: "Pizza", translation: "Bánh Pizza", definition: "A dish of Italian origin consisting of a flat, round base of dough baked with toppings.", example: "We ordered a pepperoni pizza for dinner." },
      { id: "ff4", word: "Fried Chicken", translation: "Gà rán", definition: "Chicken pieces that have been coated with seasoned flour or batter and pan-fried, deep-fried, or pressure-fried.", example: "Crispy fried chicken is a popular soul food." },
      { id: "ff5", word: "Tacos", translation: "Bánh Tacos", definition: "A traditional Mexican dish consisting of a small hand-sized corn or wheat tortilla topped with a filling.", example: "Taco Tuesday is our favorite house tradition." },
      { id: "ff6", word: "Hot Dog", translation: "Bánh mì xúc xích", definition: "A grilled or steamed sausage sandwich where the sausage is served in the slit of a partially sliced bun.", example: "He added mustard and relish to his hot dog." },
      { id: "ff7", word: "Sandwich", translation: "Bánh mì kẹp", definition: "Food typically consisting of vegetables, sliced cheese or meat, placed on or between slices of bread.", example: "I made a ham and cheese sandwich for lunch." },
      { id: "ff8", word: "Pickles", translation: "Dưa muối", definition: "Vegetables (usually cucumbers) that have been preserved in a brine, vinegar, or other solution.", example: "I love crunchy pickles in my burger." }
    ]
  },
  {
    id: "salty-foods",
    title: "Salty Snacks",
    description: "Savory treats that satisfy your salt cravings.",
    icon: "Waves",
    words: [
      { id: "sf1", word: "Pretzel", translation: "Bánh quy vòng", definition: "A crisp biscuit baked in the shape of a knot or stick and flavored with salt.", example: "The soft pretzel was covered in coarse salt." },
      { id: "sf2", word: "Potato Chips", translation: "Khoai tây lát mỏng", definition: "Thin slices of potato that have been either deep fried or baked until crunchy.", example: "A bag of potato chips is a classic snack." },
      { id: "sf3", word: "Popcorn", translation: "Bắp rang bơ", definition: "Corn of a variety with hard kernels that swell up and burst open when heated.", example: "We always get popcorn at the movie theater." },
      { id: "sf4", word: "Salted Nuts", translation: "Hạt rang muối", definition: "Edible seeds or fruits consisting of a shell and a kernel, often roasted with salt.", example: "Salted nuts are a great source of protein and healthy fats." },
      { id: "sf5", word: "Olives", translation: "Quả trám / ô liu", definition: "Small oval fruits with a hard stone and bitter flesh, preserved in brine.", example: "Green olives add a salty kick to salads." },
      { id: "sf6", word: "Soy Sauce", translation: "Nước tương", definition: "A salty liquid condiment made from fermented soybeans.", example: "Sushi is usually served with soy sauce and wasabi." },
      { id: "sf7", word: "Salami", translation: "Xúc xích Ý", definition: "A type of highly seasoned sausage, traditionally Italian, often served in thin slices.", example: "This pizza has spicy salami and mushrooms." },
      { id: "sf8", word: "Bacon", translation: "Thịt xông khói", definition: "Cured meat from the sides and belly of a pig, having distinct strips of fat and typically served in thin slices.", example: "I love the smell of frying bacon in the morning." }
    ]
  },
  {
    id: "sweets",
    title: "Sweet Delights",
    description: "Desserts and sugary treats for every sweet tooth.",
    icon: "Candy",
    words: [
      { id: "sw1", word: "Chocolate", translation: "Sô-cô-la", definition: "A food preparation in the form of a paste or solid block made from roasted and ground cacao seeds.", example: "Dark chocolate is known for its health benefits." },
      { id: "sw2", word: "Ice Cream", translation: "Kem", definition: "A soft frozen food made with sweetened and flavored milk fat.", example: "I'll have two scoops of vanilla ice cream." },
      { id: "sw3", word: "Donut", translation: "Bánh vòng / Donut", definition: "A small fried cake of sweetened dough, typically ring-shaped.", example: "glazed donuts are my favorite breakfast treat." },
      { id: "sw4", word: "Brownie", translation: "Bánh Brownie", definition: "A small square of rich chocolate cake, typically with a gooey texture.", example: "These brownies are extra fudgy and delicious." },
      { id: "sw5", word: "Cupcake", translation: "Bánh Cupcake", definition: "A small cake designed to serve one person, often baked in a paper container.", example: "The red velvet cupcakes were topped with cream cheese frosting." },
      { id: "sw6", word: "Marshmallow", translation: "Kẹo xốp", definition: "A spongy confection made from sugar, egg whites, and gelatin.", example: "We roasted marshmallows over the campfire." },
      { id: "sw7", word: "Jelly", translation: "Thạch", definition: "A fruit-flavored dessert made by warming fruit juice with sugar and gelatin.", example: "Kids love colorful fruit jelly for dessert." },
      { id: "sw8", word: "Waffle", translation: "Bánh tổ ong", definition: "A small crisp cake with a pattern of deep squares on both sides, made by cooking batter in a waffle iron.", example: "Waffles go perfectly with maple syrup and berries." }
    ]
  },
  {
    id: "spices",
    title: "Aromatic Spices",
    description: "Herbs and seasonings that bring food to life.",
    icon: "Sprout",
    words: [
      { id: "sp1", word: "Ginger", translation: "Gừng", definition: "A hot, fragrant spice made from the rhizome of a plant.", example: "Ginger tea is great for soothing a sore throat." },
      { id: "sp2", word: "Garlic", translation: "Tỏi", definition: "A strong-smelling pungent bulb, used as a flavoring in cooking and in herbal medicine.", example: "Roasting garlic makes it sweet and mellow." },
      { id: "sp3", word: "Vinegar", translation: "Giấm", definition: "A sour liquid consisting of dilute and impure acetic acid, obtained by acetous fermentation.", example: "Balsamic vinegar is delicious in salad dressings." },
      { id: "sp4", word: "Saffron", translation: "Nhụy hoa nghệ tây", definition: "An orange-yellow flavoring, food coloring, and dye made from the dried stigmas of a crocus.", example: "Saffron is one of the most expensive spices in the world." },
      { id: "sp5", word: "Basil", translation: "Húng quế", definition: "An aromatic annual herb of the mint family, used in cooking.", example: "Fresh basil is a key ingredient in pesto sauce." },
      { id: "sp6", word: "Red Chilli", translation: "Ớt đỏ", definition: "The dried or fresh fruit of a pepper plant, used to add heat to food.", example: "Be careful with those red chillies, they are very spicy!" },
      { id: "sp7", word: "Black Pepper", translation: "Tiêu đen", definition: "The dried berries of a climbing plant, used as a pungent spice.", example: "Freshly cracked black pepper improves almost any dish." },
      { id: "sp8", word: "Peppermint", translation: "Bạc hà", definition: "The aromatic leaves of a plant of the mint family, or an essential oil from them.", example: "Peppermint tea is refreshing after a heavy meal." }
    ]
  },
  {
    id: "vegetables",
    title: "Fresh Vegetables",
    description: "Essential greens and root vegetables for a healthy diet.",
    icon: "Salad",
    words: [
      { id: "vg1", word: "Spinach", translation: "Cải bó xôi", definition: "An edible flowering plant in the family Amaranthaceae native to central and western Asia.", example: "Spinach is rich in iron and vitamins." },
      { id: "vg2", word: "Cabbage", translation: "Bắp cải", definition: "A leafy green, red, or white biennial plant grown as an annual vegetable crop for its dense-leaved heads.", example: "Coleslaw is made from shredded cabbage." },
      { id: "vg3", word: "Lettuce", translation: "Xà lách", definition: "A cultivated plant of the daisy family, with edible leaves that are a eaten in salads.", example: "Crisp romaine lettuce is perfect for Caesar salad." },
      { id: "vg4", word: "Carrot", translation: "Cà rốt", definition: "A tapering orange root, typically eaten as a vegetable.", example: "Carrots are good for your eyesight." },
      { id: "vg5", word: "Radish", translation: "Củ cải", definition: "An edible root vegetable with a pungent flavor, usually eaten raw in salads.", example: "Sliced radishes add a nice crunch to tacos." },
      { id: "vg6", word: "Beetroot", translation: "Củ dền", definition: "The edible dark-red root of a beet, typically eaten as a vegetable.", example: "Beetroot juice is known for increasing stamina." },
      { id: "vg7", word: "Broccoli", translation: "Bông cải xanh", definition: "An edible green plant in the cabbage family whose large flowering head is eaten as a vegetable.", example: "Steamed broccoli is a healthy side dish." },
      { id: "vg8", word: "Cauliflower", translation: "Súp lơ trắng", definition: "A cabbage of a variety which bears a large immature flower head of small creamy-white flower buds.", example: "Cauliflower rice is a popular low-carb alternative." }
    ]
  },
  {
    id: "bitter-veg",
    title: "Bitter Vegetables",
    description: "Healthy greens with a sharp, sophisticated flavor profile.",
    icon: "Skull",
    words: [
      { id: "bv1", word: "Kale", translation: "Cải xoăn", definition: "A hardy cabbage with coarse curly leaves that do not form a head.", example: "Kale chips are a healthy alternative to potato chips." },
      { id: "bv2", word: "Bitter Melon", translation: "Khổ qua / Mướp đắng", definition: "A tropical vine with edible fruit which is among the most bitter of all vegetables.", example: "Bitter melon soup is a classic home-cooked dish." },
      { id: "bv3", word: "Brussels Sprouts", translation: "Bắp cải tí hon", definition: "Small green cabbages that grow in rows on a single stem.", example: "Roasted Brussels sprouts with honey and balsamic are delicious." },
      { id: "bv4", word: "Watercress", translation: "Xà lách xoong", definition: "A rapidly growing, aquatic or semi-aquatic, perennial plant native to Europe and Asia.", example: "Watercress adds a peppery bite to sandwiches." },
      { id: "bv5", word: "Endive", translation: "Xà lách xoăn / rau đắng", definition: "A leaf vegetable belonging to the genus Cichorium, typically with curly or broad leaves.", example: "Endive leaves are great for serving appetizer dips." },
      { id: "bv6", word: "Rocket", translation: "Rau cải nhúng / Arugula", definition: "An edible annual plant in the family Brassicaceae used as a leaf vegetable for its fresh, tart, bitter, and peppery flavor.", example: "Rocket salad with parmesan and lemon is very refreshing." }
    ]
  },
  {
    id: "sour-fruits",
    title: "Sour Fruits",
    description: "Zesty and tangy fruits that brighten your palate.",
    icon: "Citrus",
    words: [
      { id: "sr1", word: "Lemon", translation: "Chanh vàng", definition: "A pale yellow oval citrus fruit with thick skin and fragrant, acidic juice.", example: "Add some lemon juice to your water for a fresh start." },
      { id: "sr2", word: "Lime", translation: "Chanh xanh", definition: "A rounded green citrus fruit similar to a lemon but smaller and with a different flavor.", example: "Squeeze some lime over your tacos for extra zing." },
      { id: "sr3", word: "Grapefruit", translation: "Bưởi chùm", definition: "A large, round, yellow-skinned citrus fruit with an acidic, juicy pulp.", example: "Half a grapefruit is a popular breakfast choice." },
      { id: "sr4", word: "Passion Fruit", translation: "Chanh dây", definition: "The edible fruit of a passion flower, typically with a purple or yellow tough peel and crunchy, tart seeds.", example: "Passion fruit juice is tropical and fragrant." },
      { id: "sr5", word: "Kiwi", translation: "Kiwi", definition: "A fruit with a thin, hair-like brown skin and green or yellow flesh with rows of tiny black seeds.", example: "Kiwi is packed with more Vitamin C than an orange." },
      { id: "sr6", word: "Pomelo", translation: "Bưởi", definition: "The largest citrus fruit, with a very thick rind and sweet-tart flesh.", example: "Peeling a pomelo takes time but the reward is worth it." },
      { id: "sr7", word: "Tamarind", translation: "Me", definition: "A leguminous tree bearing edible fruit that is used as a souring agent in various cuisines.", example: "Tamarind paste gives pad thai its signature sour taste." },
      { id: "sr8", word: "Cranberry", translation: "Nam việt quất", definition: "A small, tart, red berry often used in juices and sauces.", example: "Cranberry sauce is a staple of Thanksgiving dinner." }
    ]
  },
  {
    id: "bland-diet",
    title: "Bland & Gentle",
    description: "Soothing foods that are easy on the stomach.",
    icon: "Wind",
    words: [
      { id: "bd1", word: "Plain Rice", translation: "Cơm trắng", definition: "Boiled or steamed rice with no added seasonings or spices.", example: "Plain rice is the best base for many Asian meals." },
      { id: "bd2", word: "Boiled Potatoes", translation: "Khoai tây luộc", definition: "Potatoes cooked in boiling water until soft.", example: "Boiled potatoes are a simple and filling side dish." },
      { id: "bd3", word: "Low-Fat Dairy", translation: "Sữa ít béo", definition: "Milk or milk products where most of the fat has been removed.", example: "Low-fat dairy is often recommended for heart health." },
      { id: "bd4", word: "Cooked Veggies", translation: "Rau nấu chín", definition: "Vegetables that have been heated, usually by steaming or boiling.", example: "Cooked veggies are easier to digest than raw ones." }
    ]
  }
];
