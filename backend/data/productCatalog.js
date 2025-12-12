// Comprehensive Product Catalog for Grocery Comparison
// This catalog contains realistic products across all major grocery categories

const productCatalog = {
  // DAIRY & MILK PRODUCTS
  milk: [
    { name: "Amul Taaza Toned Fresh Milk", brand: "Amul", size: "500 ml", category: "Dairy" },
    { name: "Mother Dairy Full Cream Milk", brand: "Mother Dairy", size: "500 ml", category: "Dairy" },
    { name: "Nestle Everyday Dairy Whitener", brand: "Nestle", size: "400 g", category: "Dairy" },
    { name: "Amul Gold Full Cream Milk", brand: "Amul", size: "1 L", category: "Dairy" },
    { name: "Mother Dairy Toned Milk", brand: "Mother Dairy", size: "500 ml", category: "Dairy" },
    { name: "Britannia Milk Shakti Toned", brand: "Britannia", size: "500 ml", category: "Dairy" },
    { name: "Nandini Toned Milk", brand: "Nandini", size: "500 ml", category: "Dairy" },
    { name: "Amul Slim & Trim Milk", brand: "Amul", size: "1 L", category: "Dairy" },
    { name: "Heritage Full Cream Milk", brand: "Heritage", size: "500 ml", category: "Dairy" },
    { name: "Arokya Milk", brand: "Arokya", size: "500 ml", category: "Dairy" },
    { name: "Country Delight Full Cream", brand: "Country Delight", size: "500 ml", category: "Dairy" },
    { name: "Govind Milk", brand: "Govind", size: "500 ml", category: "Dairy" },
    { name: "Amul Cow Milk", brand: "Amul", size: "500 ml", category: "Dairy" },
    { name: "Mother Dairy Cow Milk", brand: "Mother Dairy", size: "1 L", category: "Dairy" },
  ],

  curd: [
    { name: "Amul Masti Curd", brand: "Amul", size: "400 g", category: "Dairy" },
    { name: "Mother Dairy Dahi", brand: "Mother Dairy", size: "400 g", category: "Dairy" },
    { name: "Nestle A+ Dahi", brand: "Nestle", size: "400 g", category: "Dairy" },
    { name: "Britannia Dahi", brand: "Britannia", size: "200 g", category: "Dairy" },
    { name: "Amul Masti Dahi", brand: "Amul", size: "200 g", category: "Dairy" },
    { name: "Nandini Curd", brand: "Nandini", size: "500 g", category: "Dairy" },
  ],

  paneer: [
    { name: "Amul Fresh Paneer", brand: "Amul", size: "200 g", category: "Dairy" },
    { name: "Mother Dairy Paneer", brand: "Mother Dairy", size: "200 g", category: "Dairy" },
    { name: "Britannia Paneer", brand: "Britannia", size: "200 g", category: "Dairy" },
    { name: "Nandini Fresh Paneer", brand: "Nandini", size: "200 g", category: "Dairy" },
    { name: "Amul Malai Paneer", brand: "Amul", size: "1 kg", category: "Dairy" },
  ],

  butter: [
    { name: "Amul Salted Butter", brand: "Amul", size: "100 g", category: "Dairy" },
    { name: "Amul Unsalted Butter", brand: "Amul", size: "100 g", category: "Dairy" },
    { name: "Mother Dairy Butter", brand: "Mother Dairy", size: "100 g", category: "Dairy" },
    { name: "Britannia Butter", brand: "Britannia", size: "100 g", category: "Dairy" },
    { name: "Nandini Table Butter", brand: "Nandini", size: "100 g", category: "Dairy" },
  ],

  cheese: [
    { name: "Amul Cheese Slices", brand: "Amul", size: "200 g", category: "Dairy" },
    { name: "Britannia Cheese Slices", brand: "Britannia", size: "200 g", category: "Dairy" },
    { name: "Amul Processed Cheese Block", brand: "Amul", size: "500 g", category: "Dairy" },
    { name: "Mother Dairy Cheese Spread", brand: "Mother Dairy", size: "200 g", category: "Dairy" },
    { name: "Britannia Cheese Cubes", brand: "Britannia", size: "200 g", category: "Dairy" },
  ],

  // BAKERY & BREAD
  bread: [
    { name: "Britannia Bread 100% Whole Wheat", brand: "Britannia", size: "400 g", category: "Bakery" },
    { name: "Modern Bread White", brand: "Modern", size: "400 g", category: "Bakery" },
    { name: "Harvest Gold Bread", brand: "Harvest Gold", size: "400 g", category: "Bakery" },
    { name: "Britannia Milk Bread", brand: "Britannia", size: "400 g", category: "Bakery" },
    { name: "English Oven Brown Bread", brand: "English Oven", size: "400 g", category: "Bakery" },
    { name: "Kitty Bread Whole Wheat", brand: "Kitty", size: "400 g", category: "Bakery" },
    { name: "Wonder Bread White", brand: "Wonder", size: "400 g", category: "Bakery" },
    { name: "Bakers Bread", brand: "Bakers", size: "400 g", category: "Bakery" },
    { name: "Sunfeast Bread", brand: "Sunfeast", size: "400 g", category: "Bakery" },
    { name: "Britannia Sandwich Bread", brand: "Britannia", size: "400 g", category: "Bakery" },
    { name: "Modern Premium Bread", brand: "Modern", size: "400 g", category: "Bakery" },
    { name: "Harvest Gold Multigrain", brand: "Harvest Gold", size: "400 g", category: "Bakery" },
  ],

  bun: [
    { name: "Britannia Burger Buns", brand: "Britannia", size: "200 g", category: "Bakery" },
    { name: "Modern Pav", brand: "Modern", size: "200 g", category: "Bakery" },
    { name: "Harvest Gold Burger Buns", brand: "Harvest Gold", size: "300 g", category: "Bakery" },
    { name: "English Oven Pav", brand: "English Oven", size: "200 g", category: "Bakery" },
  ],

  // EGGS
  egg: [
    { name: "Keggfarms Brown Eggs", brand: "Keggfarms", size: "6 pcs", category: "Eggs" },
    { name: "Keggfarms White Eggs", brand: "Keggfarms", size: "6 pcs", category: "Eggs" },
    { name: "Amrit Mahal Brown Eggs", brand: "Amrit Mahal", size: "6 pcs", category: "Eggs" },
    { name: "Desi Farm Eggs", brand: "Desi", size: "6 pcs", category: "Eggs" },
    { name: "Keggfarms Omega 3 Eggs", brand: "Keggfarms", size: "6 pcs", category: "Eggs" },
    { name: "Country Eggs", brand: "Local", size: "6 pcs", category: "Eggs" },
    { name: "Happy Hens Eggs", brand: "Happy Hens", size: "6 pcs", category: "Eggs" },
    { name: "Farm Fresh Eggs", brand: "Farm Fresh", size: "6 pcs", category: "Eggs" },
    { name: "Nandini Eggs", brand: "Nandini", size: "6 pcs", category: "Eggs" },
    { name: "Organic Eggs", brand: "Organic", size: "6 pcs", category: "Eggs" },
  ],

  // RICE & GRAINS
  rice: [
    { name: "India Gate Basmati Rice", brand: "India Gate", size: "1 kg", category: "Grains" },
    { name: "Daawat Basmati Rice", brand: "Daawat", size: "1 kg", category: "Grains" },
    { name: "Fortune Biryani Special Rice", brand: "Fortune", size: "1 kg", category: "Grains" },
    { name: "Kohinoor Super Basmati", brand: "Kohinoor", size: "1 kg", category: "Grains" },
    { name: "India Gate Everyday Rice", brand: "India Gate", size: "5 kg", category: "Grains" },
    { name: "Daawat Rozana Gold", brand: "Daawat", size: "5 kg", category: "Grains" },
    { name: "Tilda Basmati Rice", brand: "Tilda", size: "1 kg", category: "Grains" },
    { name: "Kohinoor Basmati Rice", brand: "Kohinoor", size: "5 kg", category: "Grains" },
    { name: "Fortune Basmati Rice", brand: "Fortune", size: "5 kg", category: "Grains" },
    { name: "India Gate Classic Basmati", brand: "India Gate", size: "5 kg", category: "Grains" },
    { name: "Daawat Super Basmati", brand: "Daawat", size: "5 kg", category: "Grains" },
    { name: "Royal Basmati Rice", brand: "Royal", size: "1 kg", category: "Grains" },
  ],

  // ATTA & FLOUR
  atta: [
    { name: "Aashirvaad Whole Wheat Atta", brand: "Aashirvaad", size: "5 kg", category: "Flour" },
    { name: "Pillsbury Chakki Fresh Atta", brand: "Pillsbury", size: "5 kg", category: "Flour" },
    { name: "Fortune Chakki Fresh Atta", brand: "Fortune", size: "5 kg", category: "Flour" },
    { name: "Aashirvaad Select Sharbati Atta", brand: "Aashirvaad", size: "5 kg", category: "Flour" },
    { name: "Nature Fresh Sampoorna Chakki Atta", brand: "Nature Fresh", size: "5 kg", category: "Flour" },
    { name: "Annapurna Whole Wheat Atta", brand: "Annapurna", size: "5 kg", category: "Flour" },
  ],

  maida: [
    { name: "Aashirvaad Maida", brand: "Aashirvaad", size: "1 kg", category: "Flour" },
    { name: "Pillsbury Maida", brand: "Pillsbury", size: "1 kg", category: "Flour" },
    { name: "Annapurna Maida", brand: "Annapurna", size: "1 kg", category: "Flour" },
  ],

  // COOKING OIL
  oil: [
    { name: "Fortune Sunflower Oil", brand: "Fortune", size: "1 L", category: "Oil" },
    { name: "Saffola Gold Oil", brand: "Saffola", size: "1 L", category: "Oil" },
    { name: "Sundrop Heart Lite Oil", brand: "Sundrop", size: "1 L", category: "Oil" },
    { name: "Fortune Rice Bran Oil", brand: "Fortune", size: "1 L", category: "Oil" },
    { name: "Dhara Refined Sunflower Oil", brand: "Dhara", size: "1 L", category: "Oil" },
    { name: "Gemini Refined Sunflower Oil", brand: "Gemini", size: "1 L", category: "Oil" },
    { name: "Saffola Active Oil", brand: "Saffola", size: "1 L", category: "Oil" },
    { name: "Fortune Mustard Oil", brand: "Fortune", size: "1 L", category: "Oil" },
    { name: "Oleev Refined Oil", brand: "Oleev", size: "1 L", category: "Oil" },
    { name: "Emami Healthy & Tasty", brand: "Emami", size: "1 L", category: "Oil" },
    { name: "Sundrop Refined Oil", brand: "Sundrop", size: "1 L", category: "Oil" },
    { name: "Fortune Soya Health Oil", brand: "Fortune", size: "1 L", category: "Oil" },
  ],

  // PULSES & DALS
  dal: [
    { name: "Tata Sampann Toor Dal", brand: "Tata Sampann", size: "1 kg", category: "Pulses" },
    { name: "Tata Sampann Moong Dal", brand: "Tata Sampann", size: "500 g", category: "Pulses" },
    { name: "Tata Sampann Chana Dal", brand: "Tata Sampann", size: "500 g", category: "Pulses" },
    { name: "Tata Sampann Masoor Dal", brand: "Tata Sampann", size: "500 g", category: "Pulses" },
    { name: "Tata Sampann Urad Dal", brand: "Tata Sampann", size: "500 g", category: "Pulses" },
  ],

  // SUGAR & SALT
  sugar: [
    { name: "Madhur Pure Sugar", brand: "Madhur", size: "1 kg", category: "Staples" },
    { name: "Parry's White Sugar", brand: "Parry's", size: "1 kg", category: "Staples" },
    { name: "Dhampure Speciality Green Sugar", brand: "Dhampure", size: "1 kg", category: "Staples" },
  ],

  salt: [
    { name: "Tata Salt", brand: "Tata", size: "1 kg", category: "Staples" },
    { name: "Tata Salt Lite", brand: "Tata", size: "1 kg", category: "Staples" },
    { name: "Aashirvaad Iodised Salt", brand: "Aashirvaad", size: "1 kg", category: "Staples" },
    { name: "Catch Salt", brand: "Catch", size: "1 kg", category: "Staples" },
  ],

  // FRUITS
  apple: [
    { name: "Apple Shimla", brand: "Fresh", size: "1 kg", category: "Fruits" },
    { name: "Apple Kashmiri", brand: "Fresh", size: "1 kg", category: "Fruits" },
    { name: "Apple Royal Gala", brand: "Fresh", size: "1 kg", category: "Fruits" },
    { name: "Apple Fuji", brand: "Fresh", size: "500 g", category: "Fruits" },
  ],

  banana: [
    { name: "Banana Robusta", brand: "Fresh", size: "6 pcs", category: "Fruits" },
    { name: "Banana Yelakki", brand: "Fresh", size: "6 pcs", category: "Fruits" },
    { name: "Banana Red", brand: "Fresh", size: "6 pcs", category: "Fruits" },
  ],

  orange: [
    { name: "Orange Nagpur", brand: "Fresh", size: "1 kg", category: "Fruits" },
    { name: "Orange Imported", brand: "Fresh", size: "1 kg", category: "Fruits" },
    { name: "Mosambi", brand: "Fresh", size: "1 kg", category: "Fruits" },
  ],

  mango: [
    { name: "Mango Alphonso", brand: "Fresh", size: "1 kg", category: "Fruits" },
    { name: "Mango Kesar", brand: "Fresh", size: "1 kg", category: "Fruits" },
    { name: "Mango Totapuri", brand: "Fresh", size: "1 kg", category: "Fruits" },
    { name: "Mango Dasheri", brand: "Fresh", size: "1 kg", category: "Fruits" },
  ],

  // VEGETABLES
  potato: [
    { name: "Potato", brand: "Fresh", size: "1 kg", category: "Vegetables" },
    { name: "Potato Organically Grown", brand: "Fresh", size: "1 kg", category: "Vegetables" },
  ],

  onion: [
    { name: "Onion", brand: "Fresh", size: "1 kg", category: "Vegetables" },
    { name: "Onion Red", brand: "Fresh", size: "1 kg", category: "Vegetables" },
    { name: "Onion Small", brand: "Fresh", size: "500 g", category: "Vegetables" },
  ],

  tomato: [
    { name: "Tomato Local", brand: "Fresh", size: "1 kg", category: "Vegetables" },
    { name: "Tomato Hybrid", brand: "Fresh", size: "1 kg", category: "Vegetables" },
    { name: "Cherry Tomato", brand: "Fresh", size: "200 g", category: "Vegetables" },
  ],

  carrot: [
    { name: "Carrot Orange", brand: "Fresh", size: "500 g", category: "Vegetables" },
    { name: "Carrot Red", brand: "Fresh", size: "500 g", category: "Vegetables" },
  ],

  // SNACKS & BISCUITS
  biscuit: [
    { name: "Parle-G Gold Biscuits", brand: "Parle", size: "1 kg", category: "Snacks" },
    { name: "Britannia Good Day Butter", brand: "Britannia", size: "600 g", category: "Snacks" },
    { name: "Britannia Marie Gold", brand: "Britannia", size: "1 kg", category: "Snacks" },
    { name: "Sunfeast Dark Fantasy", brand: "Sunfeast", size: "300 g", category: "Snacks" },
    { name: "Parle Monaco Biscuits", brand: "Parle", size: "400 g", category: "Snacks" },
    { name: "Britannia Bourbon", brand: "Britannia", size: "400 g", category: "Snacks" },
  ],

  chips: [
    { name: "Lays Classic Salted", brand: "Lays", size: "90 g", category: "Snacks" },
    { name: "Lays Magic Masala", brand: "Lays", size: "90 g", category: "Snacks" },
    { name: "Kurkure Masala Munch", brand: "Kurkure", size: "90 g", category: "Snacks" },
    { name: "Bingo Mad Angles", brand: "Bingo", size: "90 g", category: "Snacks" },
    { name: "Pringles Original", brand: "Pringles", size: "107 g", category: "Snacks" },
  ],

  chocolate: [
    { name: "Cadbury Dairy Milk", brand: "Cadbury", size: "165 g", category: "Snacks" },
    { name: "Nestle Kitkat", brand: "Nestle", size: "156 g", category: "Snacks" },
    { name: "Cadbury 5 Star", brand: "Cadbury", size: "40 g", category: "Snacks" },
    { name: "Ferrero Rocher", brand: "Ferrero", size: "200 g", category: "Snacks" },
    { name: "Cadbury Bournville", brand: "Cadbury", size: "80 g", category: "Snacks" },
    { name: "Amul Dark Chocolate", brand: "Amul", size: "150 g", category: "Snacks" },
    { name: "Nestle Munch", brand: "Nestle", size: "40 g", category: "Snacks" },
    { name: "Cadbury Silk", brand: "Cadbury", size: "150 g", category: "Snacks" },
    { name: "Snickers Peanut Bar", brand: "Snickers", size: "50 g", category: "Snacks" },
    { name: "Mars Chocolate Bar", brand: "Mars", size: "51 g", category: "Snacks" },
  ],

  // BEVERAGES
  tea: [
    { name: "Tata Tea Gold", brand: "Tata", size: "500 g", category: "Beverages" },
    { name: "Red Label Natural Care", brand: "Red Label", size: "500 g", category: "Beverages" },
    { name: "Taj Mahal Tea", brand: "Taj Mahal", size: "500 g", category: "Beverages" },
    { name: "Society Tea", brand: "Society", size: "500 g", category: "Beverages" },
    { name: "Lipton Green Tea", brand: "Lipton", size: "100 bags", category: "Beverages" },
  ],

  coffee: [
    { name: "Nescafe Classic Coffee", brand: "Nescafe", size: "200 g", category: "Beverages" },
    { name: "Bru Instant Coffee", brand: "Bru", size: "200 g", category: "Beverages" },
    { name: "Nescafe Gold", brand: "Nescafe", size: "100 g", category: "Beverages" },
    { name: "Bru Gold Instant Coffee", brand: "Bru", size: "100 g", category: "Beverages" },
    { name: "Tata Coffee Grand", brand: "Tata", size: "200 g", category: "Beverages" },
    { name: "Davidoff Coffee", brand: "Davidoff", size: "100 g", category: "Beverages" },
    { name: "Continental Coffee", brand: "Continental", size: "200 g", category: "Beverages" },
  ],

  juice: [
    { name: "Real Fruit Juice Orange", brand: "Real", size: "1 L", category: "Beverages" },
    { name: "Tropicana Orange Juice", brand: "Tropicana", size: "1 L", category: "Beverages" },
    { name: "Real Fruit Juice Apple", brand: "Real", size: "1 L", category: "Beverages" },
    { name: "Tropicana Apple Juice", brand: "Tropicana", size: "1 L", category: "Beverages" },
    { name: "Real Fruit Juice Mixed Fruit", brand: "Real", size: "1 L", category: "Beverages" },
    { name: "Tropicana Mixed Fruit", brand: "Tropicana", size: "1 L", category: "Beverages" },
    { name: "Real Fruit Juice Mango", brand: "Real", size: "1 L", category: "Beverages" },
    { name: "Frooti Mango Drink", brand: "Frooti", size: "1 L", category: "Beverages" },
  ],

  // PERSONAL CARE
  soap: [
    { name: "Lux Soft Touch Soap", brand: "Lux", size: "125 g", category: "Personal Care" },
    { name: "Dove Cream Beauty Bathing Bar", brand: "Dove", size: "125 g", category: "Personal Care" },
    { name: "Lifebuoy Total 10", brand: "Lifebuoy", size: "125 g", category: "Personal Care" },
    { name: "Dettol Skincare Soap", brand: "Dettol", size: "125 g", category: "Personal Care" },
    { name: "Pears Pure & Gentle", brand: "Pears", size: "125 g", category: "Personal Care" },
  ],

  shampoo: [
    { name: "Pantene Advanced Hairfall Solution", brand: "Pantene", size: "340 ml", category: "Personal Care" },
    { name: "Dove Hair Fall Rescue Shampoo", brand: "Dove", size: "340 ml", category: "Personal Care" },
    { name: "Head & Shoulders Anti Dandruff", brand: "Head & Shoulders", size: "340 ml", category: "Personal Care" },
    { name: "Clinic Plus Strong & Long", brand: "Clinic Plus", size: "340 ml", category: "Personal Care" },
    { name: "Sunsilk Thick & Long", brand: "Sunsilk", size: "340 ml", category: "Personal Care" },
  ],

  toothpaste: [
    { name: "Colgate Strong Teeth", brand: "Colgate", size: "200 g", category: "Personal Care" },
    { name: "Pepsodent Germicheck", brand: "Pepsodent", size: "200 g", category: "Personal Care" },
    { name: "Sensodyne Rapid Relief", brand: "Sensodyne", size: "80 g", category: "Personal Care" },
    { name: "Close Up Red Hot", brand: "Close Up", size: "150 g", category: "Personal Care" },
    { name: "Colgate MaxFresh", brand: "Colgate", size: "150 g", category: "Personal Care" },
  ],

  // HOUSEHOLD
  detergent: [
    { name: "Surf Excel Easy Wash", brand: "Surf Excel", size: "2 kg", category: "Household" },
    { name: "Ariel Matic Front Load", brand: "Ariel", size: "2 kg", category: "Household" },
    { name: "Tide Plus Detergent", brand: "Tide", size: "2 kg", category: "Household" },
    { name: "Rin Detergent Powder", brand: "Rin", size: "2 kg", category: "Household" },
  ],

  dishwash: [
    { name: "Vim Dishwash Gel", brand: "Vim", size: "750 ml", category: "Household" },
    { name: "Pril Dishwash Liquid", brand: "Pril", size: "750 ml", category: "Household" },
    { name: "Exo Dishwash Bar", brand: "Exo", size: "500 g", category: "Household" },
  ],

  // SPICES
  spice: [
    { name: "MDH Deggi Mirch", brand: "MDH", size: "100 g", category: "Spices" },
    { name: "Everest Turmeric Powder", brand: "Everest", size: "200 g", category: "Spices" },
    { name: "Catch Garam Masala", brand: "Catch", size: "100 g", category: "Spices" },
    { name: "Everest Chilli Powder", brand: "Everest", size: "200 g", category: "Spices" },
    { name: "MDH Chana Masala", brand: "MDH", size: "100 g", category: "Spices" },
    { name: "MDH Garam Masala", brand: "MDH", size: "100 g", category: "Spices" },
    { name: "Everest Pav Bhaji Masala", brand: "Everest", size: "100 g", category: "Spices" },
    { name: "Catch Turmeric Powder", brand: "Catch", size: "200 g", category: "Spices" },
    { name: "MDH Kitchen King", brand: "MDH", size: "100 g", category: "Spices" },
    { name: "Everest Meat Masala", brand: "Everest", size: "100 g", category: "Spices" },
    { name: "Catch Red Chilli Powder", brand: "Catch", size: "200 g", category: "Spices" },
    { name: "MDH Rajma Masala", brand: "MDH", size: "100 g", category: "Spices" },
  ],

  // NOODLES & PASTA
  noodle: [
    { name: "Maggi 2-Minute Masala Noodles", brand: "Maggi", size: "560 g", category: "Instant Food" },
    { name: "Yippee Magic Masala", brand: "Yippee", size: "480 g", category: "Instant Food" },
    { name: "Top Ramen Curry", brand: "Top Ramen", size: "420 g", category: "Instant Food" },
    { name: "Sunfeast Yippee Tricolor Pasta", brand: "Sunfeast", size: "400 g", category: "Instant Food" },
  ],

  // SAUCES & CONDIMENTS
  sauce: [
    { name: "Kissan Fresh Tomato Ketchup", brand: "Kissan", size: "950 g", category: "Condiments" },
    { name: "Maggi Hot & Sweet Tomato Chilli Sauce", brand: "Maggi", size: "1 kg", category: "Condiments" },
    { name: "Ching's Secret Schezwan Chutney", brand: "Ching's", size: "250 g", category: "Condiments" },
    { name: "Veeba Mayonnaise", brand: "Veeba", size: "250 g", category: "Condiments" },
    { name: "Heinz Tomato Ketchup", brand: "Heinz", size: "500 g", category: "Condiments" },
    { name: "Kissan Tomato Ketchup", brand: "Kissan", size: "500 g", category: "Condiments" },
    { name: "Maggi Tomato Ketchup", brand: "Maggi", size: "500 g", category: "Condiments" },
  ],

  // ADDITIONAL CATEGORIES
  ghee: [
    { name: "Amul Pure Ghee", brand: "Amul", size: "500 g", category: "Dairy" },
    { name: "Mother Dairy Ghee", brand: "Mother Dairy", size: "500 g", category: "Dairy" },
    { name: "Nandini Ghee", brand: "Nandini", size: "500 g", category: "Dairy" },
    { name: "Aashirvaad Ghee", brand: "Aashirvaad", size: "500 g", category: "Dairy" },
    { name: "Country Delight Ghee", brand: "Country Delight", size: "500 g", category: "Dairy" },
    { name: "Amul Cow Ghee", brand: "Amul", size: "1 kg", category: "Dairy" },
  ],

  honey: [
    { name: "Dabur Honey", brand: "Dabur", size: "500 g", category: "Staples" },
    { name: "Himalaya Honey", brand: "Himalaya", size: "500 g", category: "Staples" },
    { name: "Zandu Pure Honey", brand: "Zandu", size: "500 g", category: "Staples" },
    { name: "Organic Honey", brand: "Organic", size: "500 g", category: "Staples" },
    { name: "Dabur Honey", brand: "Dabur", size: "1 kg", category: "Staples" },
  ],

  coconut: [
    { name: "Fresh Coconut", brand: "Fresh", size: "1 pc", category: "Fruits" },
    { name: "Coconut Water", brand: "Fresh", size: "500 ml", category: "Beverages" },
    { name: "Coconut Oil", brand: "Parachute", size: "1 L", category: "Oil" },
    { name: "Coconut Oil", brand: "Marico", size: "1 L", category: "Oil" },
    { name: "Coconut Oil", brand: "Cocoraj", size: "1 L", category: "Oil" },
  ],

  'lady finger': [
    { name: "Lady Finger", brand: "Fresh", size: "500 g", category: "Vegetables" },
    { name: "Organic Lady Finger", brand: "Fresh", size: "500 g", category: "Vegetables" },
    { name: "Local Lady Finger", brand: "Fresh", size: "1 kg", category: "Vegetables" },
  ],

  snacks: [
    { name: "Haldiram Namkeen", brand: "Haldiram", size: "200 g", category: "Snacks" },
    { name: "Kurkure Chaat Masala", brand: "Kurkure", size: "90 g", category: "Snacks" },
    { name: "Lays India's Magic Masala", brand: "Lays", size: "90 g", category: "Snacks" },
    { name: "Bingo Mad Angles", brand: "Bingo", size: "90 g", category: "Snacks" },
    { name: "Uncle Chips", brand: "Uncle Chips", size: "90 g", category: "Snacks" },
    { name: "Haldiram Bhujia", brand: "Haldiram", size: "200 g", category: "Snacks" },
  ],
};

module.exports = productCatalog;

