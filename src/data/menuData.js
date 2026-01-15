export const menuData = {
  categories: [
    {
      id: 'appetizers',
      name: 'Appetizers',
      icon: '🥗'
    },
    {
      id: 'mains',
      name: 'Main Course',
      icon: '🍽️'
    },
    {
      id: 'desserts',
      name: 'Desserts',
      icon: '🍰'
    },
    {
      id: 'beverages',
      name: 'Beverages',
      icon: '🥤'
    }
  ],
  items: [
    // Appetizers
    {
      id: 1,
      name: 'Crispy Spring Rolls',
      description: 'Golden fried rolls filled with fresh vegetables and served with sweet chili sauce',
      price: 8.99,
      category: 'appetizers',
      image: '/images/spring-rolls.jpg',
      popular: true
    },
    {
      id: 2,
      name: 'Bruschetta Trio',
      description: 'Three varieties of Italian bruschetta with tomato, olive tapenade, and mushroom',
      price: 12.99,
      category: 'appetizers',
      image: '/images/bruschetta.jpg',
      popular: false
    },
    {
      id: 3,
      name: 'Buffalo Wings',
      description: 'Spicy chicken wings with blue cheese dip and celery sticks',
      price: 11.99,
      category: 'appetizers',
      image: '/images/wings.jpg',
      popular: true
    },
    {
      id: 4,
      name: 'Mozzarella Sticks',
      description: 'Crispy breaded mozzarella with marinara sauce',
      price: 9.99,
      category: 'appetizers',
      image: '/images/mozzarella.jpg',
      popular: false
    },
    
    // Main Course
    {
      id: 5,
      name: 'Grilled Salmon',
      description: 'Fresh Atlantic salmon with lemon butter sauce, asparagus, and roasted potatoes',
      price: 24.99,
      category: 'mains',
      image: '/images/salmon.jpg',
      popular: true
    },
    {
      id: 6,
      name: 'Chicken Alfredo Pasta',
      description: 'Creamy fettuccine with grilled chicken, parmesan, and garlic bread',
      price: 18.99,
      category: 'mains',
      image: '/images/pasta.jpg',
      popular: true
    },
    {
      id: 7,
      name: 'Wagyu Beef Burger',
      description: 'Premium wagyu patty with aged cheddar, caramelized onions, and truffle fries',
      price: 22.99,
      category: 'mains',
      image: '/images/burger.jpg',
      popular: true
    },
    {
      id: 8,
      name: 'Vegetable Stir Fry',
      description: 'Fresh seasonal vegetables in teriyaki sauce with jasmine rice',
      price: 15.99,
      category: 'mains',
      image: '/images/stirfry.jpg',
      popular: false
    },
    {
      id: 9,
      name: 'BBQ Ribs Platter',
      description: 'Slow-cooked pork ribs with house BBQ sauce, coleslaw, and cornbread',
      price: 26.99,
      category: 'mains',
      image: '/images/ribs.jpg',
      popular: true
    },
    {
      id: 10,
      name: 'Margherita Pizza',
      description: 'Wood-fired pizza with fresh mozzarella, basil, and San Marzano tomatoes',
      price: 16.99,
      category: 'mains',
      image: '/images/pizza.jpg',
      popular: false
    },
    
    // Desserts
    {
      id: 11,
      name: 'Classic Tiramisu',
      description: 'Layers of espresso-soaked ladyfingers with mascarpone cream',
      price: 8.99,
      category: 'desserts',
      image: '/images/tiramisu.jpg',
      popular: true
    },
    {
      id: 12,
      name: 'New York Cheesecake',
      description: 'Rich and creamy cheesecake with berry compote',
      price: 9.99,
      category: 'desserts',
      image: '/images/cheesecake.jpg',
      popular: true
    },
    {
      id: 13,
      name: 'Chocolate Lava Cake',
      description: 'Warm chocolate cake with molten center, served with vanilla ice cream',
      price: 10.99,
      category: 'desserts',
      image: '/images/lava-cake.jpg',
      popular: true
    },
    {
      id: 14,
      name: 'Crème Brûlée',
      description: 'Classic French custard with caramelized sugar crust',
      price: 8.99,
      category: 'desserts',
      image: '/images/creme-brulee.jpg',
      popular: false
    },
    
    // Beverages
    {
      id: 15,
      name: 'Fresh Mango Smoothie',
      description: 'Tropical mango blended with yogurt and honey',
      price: 6.99,
      category: 'beverages',
      image: '/images/mango-smoothie.jpg',
      popular: true
    },
    {
      id: 16,
      name: 'Iced Caramel Latte',
      description: 'Espresso with milk and caramel syrup over ice',
      price: 5.99,
      category: 'beverages',
      image: '/images/latte.jpg',
      popular: true
    },
    {
      id: 17,
      name: 'Fresh Orange Juice',
      description: 'Freshly squeezed orange juice',
      price: 4.99,
      category: 'beverages',
      image: '/images/orange-juice.jpg',
      popular: false
    },
    {
      id: 18,
      name: 'Mint Mojito',
      description: 'Refreshing non-alcoholic mojito with fresh mint and lime',
      price: 5.99,
      category: 'beverages',
      image: '/images/mojito.jpg',
      popular: true
    }
  ]
};

export const getItemsByCategory = (categoryId) => {
  return menuData.items.filter(item => item.category === categoryId);
};

export const getItemById = (itemId) => {
  return menuData.items.find(item => item.id === itemId);
};
