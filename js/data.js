const products = [
  // ELECTRONICS
  { id: 1, name: "Laptop", price: 800, category: "Electronics", image: "images/electronics/laptop.jpg", description: "High-performance laptop with 16GB RAM and 512GB SSD storage. Perfect for work and gaming.", specs: ["16GB RAM", "512GB SSD", "Intel i7", "RTX Graphics"] },
  { id: 2, name: "IPhone 17 Pro max", price: 1270, category: "Electronics", image: "images/electronics/image.png", description: "Latest iPhone with 5G, advanced camera system, and A-series processor.", specs: ["6.7 inch Display", "5G Network", "Pro Camera", "256GB Storage"] },
  { id: 3, name: "Headphones", price: 100, category: "Electronics", image: "images/electronics/electro (1).jpg", description: "Premium wireless headphones with noise cancellation and 30-hour battery life.", specs: ["Noise Cancelling", "30hrs Battery", "Bluetooth 5.0", "Premium Sound"] },
  { id: 17, name: "Smartwatch", price: 150, category: "Electronics", image: "images/electronics/electro (2).jpg", description: "Smart fitness tracker with heart rate monitor and sleep tracking.", specs: ["Fitness Tracking", "Heart Rate Monitor", "7-Day Battery", "Water Resistant"] },
  { id: 18, name: "Tablet", price: 300, category: "Electronics", image: "images/electronics/image.png", description: "10.5 inch tablet with stylus support and high-resolution display.", specs: ["10.5 inch Display", "Stylus Support", "128GB Storage", "Long Battery"] },
  { id: 26, name: "Monitor", price: 250, category: "Electronics", image: "images/electronics/image.png", description: "27 inch 4K monitor with HDR support and USB-C connectivity.", specs: ["27 inch 4K", "HDR Support", "USB-C", "144Hz Refresh"] },
  { id: 27, name: "Keyboard", price: 80, category: "Electronics", image: "images/electronics/image.png", description: "Mechanical gaming keyboard with RGB lighting and 10-million keystroke lifespan.", specs: ["Mechanical Switches", "RGB Lighting", "Wireless", "Programmable Keys"] },
  { id: 28, name: "Mouse", price: 40, category: "Electronics", image: "images/electronics/image.png", description: "Ergonomic gaming mouse with precision tracking and customizable buttons.", specs: ["16K DPI", "Wireless", "8 Buttons", "Lightweight"] },
  { id: 29, name: "Webcam", price: 60, category: "Electronics", image: "images/electronics/image.png", description: "1080p HD webcam with auto-focus and built-in microphone.", specs: ["1080p HD", "Auto Focus", "Built-in Mic", "USB Plug-and-Play"] },
  
  // FASHION
  { id: 4, name: "T-Shirt", price: 25, category: "Fashion", image: "images/fashion/fashion (2).jpg", description: "100% cotton comfortable t-shirt available in multiple colors.", specs: ["100% Cotton", "Multiple Colors", "All Sizes", "Machine Washable"] },
  { id: 5, name: "Jeans", price: 40, category: "Fashion", image: "images/fashion/image.png", description: "Classic denim jeans with comfortable fit and durable material.", specs: ["Premium Denim", "Multiple Sizes", "Fade Resistant", "Comfortable Fit"] },
  { id: 6, name: "Sneakers", price: 60, category: "Fashion", image: "images/fashion/fashion (1).webp", description: "Stylish athletic sneakers with cushioned sole for all-day comfort.", specs: ["Cushioned Sole", "Lightweight", "Durable", "Stylish Design"] },
  { id: 19, name: "Jacket", price: 80, category: "Fashion", image: "images/fashion/fashion (3).jpg", description: "Waterproof winter jacket with insulation and multiple pockets.", specs: ["Waterproof", "Insulated", "Multiple Pockets", "Warm & Stylish"] },
  { id: 30, name: "Dress", price: 50, category: "Fashion", image: "images/fashion/image.png", description: "Elegant dress perfect for any occasion with comfortable fabric.", specs: ["Multiple Sizes", "Elegant Design", "Breathable Fabric", "Easy Care"] },
  { id: 31, name: "Scarf", price: 20, category: "Fashion", image: "images/fashion/image.png", description: "Soft wool scarf ideal for cold weather with vibrant colors.", specs: ["Soft Wool", "Vibrant Colors", "Lightweight", "Versatile"] },
  { id: 32, name: "Belt", price: 30, category: "Fashion", image: "images/fashion/image.png", description: "Leather belt with adjustable sizing and classic buckle.", specs: ["Genuine Leather", "Adjustable", "Classic Design", "Durable"] },
  { id: 33, name: "Hat", price: 25, category: "Fashion", image: "images/fashion/image.png", description: "Stylish baseball cap with UV protection.", specs: ["UV Protection", "Adjustable Size", "Breathable", "Casual Look"] },

  // FOOD
  { id: 7, name: "Burger", price: 5, category: "Food", image: "images/food & drink/fook & drink (1).jpg", description: "Delicious beef burger with fresh vegetables and special sauce.", specs: ["Beef Patty", "Fresh Veggies", "Special Sauce", "Premium Bun"] },
  { id: 8, name: "Pizza", price: 8, category: "Food", image: "images/food & drink/fook & drink (2).webp", description: "Classic margherita pizza with fresh mozzarella and basil.", specs: ["Fresh Mozzarella", "Organic Basil", "Crispy Crust", "Perfect Size"] },
  { id: 9, name: "Coffee", price: 3, category: "Food", image: "images/food & drink/fook & drink (2).webp", description: "Premium arabica coffee with rich and smooth flavor.", specs: ["Arabica Beans", "Rich Flavor", "Hot & Fresh", "Perfect Blend"] },
  { id: 20, name: "Salad", price: 6, category: "Food", image: "images/food & drink/food & drink (3).jpg", description: "Fresh garden salad with organic vegetables and light dressing.", specs: ["Organic Veggies", "Light Dressing", "Fresh", "Healthy"] },
  { id: 34, name: "Pasta", price: 7, category: "Food", image: "images/food & drink/food & drink (3).jpg", description: "Italian pasta with creamy alfredo sauce and parmesan.", specs: ["Al Dente", "Creamy Sauce", "Parmesan", "Authentic"] },
  { id: 35, name: "Sandwich", price: 5.50, category: "Food", image: "images/food & drink/food & drink (3).jpg", description: "Fresh sandwich with choice of fillings and crispy bread.", specs: ["Fresh Bread", "Multiple Fillings", "Custom Options", "Quick Service"] },
  { id: 36, name: "Donut", price: 2.50, category: "Food", image: "images/food & drink/food & drink (3).jpg", description: "Fluffy donut with delicious glazing and various toppings.", specs: ["Fluffy Texture", "Multiple Flavors", "Fresh Daily", "Sweet Treat"] },
  { id: 37, name: "Ice Cream", price: 4, category: "Food", image: "images/food & drink/food & drink (3).jpg", description: "Creamy ice cream available in multiple flavors and scoops.", specs: ["Multiple Flavors", "Creamy Texture", "Fresh", "Perfect Dessert"] },

  // HOME
  { id: 10, name: "Sofa", price: 300, category: "Home", image: "images/home & living/home & living (2).jpg", description: "Comfortable sectional sofa with premium upholstery.", specs: ["Sectional Design", "Premium Fabric", "Deep Seating", "Modern Style"] },
  { id: 11, name: "Lamp", price: 40, category: "Home", image: "images/home & living/home & living (1).jpg", description: "Elegant desk lamp with LED bulb and adjustable brightness.", specs: ["LED Bulb", "Adjustable", "Energy Efficient", "Modern Design"] },
  { id: 21, name: "Dining Table", price: 250, category: "Home", image: "images/home & living/home & living (1).webp", description: "Spacious dining table perfect for family gatherings.", specs: ["Seats 6-8", "Solid Wood", "Easy Maintenance", "Elegant Design"] },
  { id: 22, name: "Chair", price: 80, category: "Home", image: "images/home & living/home & living (2).webp", description: "Comfortable dining chair with cushioned seat and backrest.", specs: ["Cushioned Seat", "Sturdy Frame", "Easy Clean", "Stylish"] },
  { id: 38, name: "Bed Frame", price: 400, category: "Home", image: "images/home & living/home & living (1).webp", description: "Queen size bed frame with storage and sturdy construction.", specs: ["Queen Size", "Storage Drawer", "Solid Wood", "Durable"] },
  { id: 39, name: "Pillow", price: 30, category: "Home", image: "images/home & living/home & living (1).webp", description: "Memory foam pillow for superior comfort and support.", specs: ["Memory Foam", "Hypoallergenic", "Comfortable", "Washable Cover"] },
  { id: 40, name: "Rug", price: 60, category: "Home", image: "images/home & living/home & living (2).webp", description: "Soft area rug with beautiful pattern and durable material.", specs: ["Soft Texture", "Stain Resistant", "Non-Slip", "Beautiful Design"] },
  { id: 41, name: "Curtains", price: 50, category: "Home", image: "images/home & living/home & living (2).webp", description: "Blackout curtains with heat insulation and elegant look.", specs: ["Blackout", "Heat Insulation", "Easy Hang", "Multiple Colors"] },

  // BOOKS
  { id: 12, name: "Programming Book", price: 20, category: "Books", image: "images/book/book (4).jpg", description: "Complete guide to programming with practical examples.", specs: ["500+ Pages", "Code Examples", "Expert Author", "Beginner Friendly"] },
  { id: 14, name: "Novel", price: 15, category: "Books", image: "images/book/book (2).jpg", description: "Captivating fiction novel with engaging storyline.", specs: ["Best Seller", "300+ Pages", "Great Reviews", "Page Turner"] },
  { id: 15, name: "Science Book", price: 25, category: "Books", image: "images/book/book (3).jpg", description: "Fascinating exploration of science topics and discoveries.", specs: ["Illustrated", "Educational", "Expert Written", "Inspiring"] },
  { id: 16, name: "History Book", price: 18, category: "Books", image: "images/book/book (1).jpg", description: "Comprehensive history of world events and civilizations.", specs: ["Well Researched", "400+ Pages", "Maps & Photos", "Informative"] },
  { id: 42, name: "Self-Help", price: 16, category: "Books", image: "images/book/book (1).jpg", description: "Personal development guide for success and happiness.", specs: ["Practical Tips", "Easy Read", "Life Changing", "Best Seller"] },
  { id: 43, name: "Fantasy Novel", price: 19, category: "Books", image: "images/book/book (2).jpg", description: "Epic fantasy adventure with magical worlds and heroes.", specs: ["Epic Story", "500+ Pages", "Great World", "Adventure"] },
  { id: 44, name: "Biography", price: 22, category: "Books", image: "images/book/book (3).jpg", description: "Inspiring biography of influential historical figures.", specs: ["True Story", "Well Written", "Inspiring", "Detailed"] },
  { id: 45, name: "Art Book", price: 35, category: "Books", image: "images/book/book (4).jpg", description: "Beautiful art book with stunning visual gallery and insights.", specs: ["Illustrated", "High Quality", "Inspiring", "Coffee Table"] },

  // BEAUTY
  { id: 13, name: "Perfume", price: 50, category: "Beauty", image: "images/beauty/beauty (1).avif", description: "Luxury perfume with sophisticated fragrance and long-lasting scent.", specs: ["100ml", "Long Lasting", "Luxury Brand", "Elegant Scent"] },
  { id: 23, name: "Lipstick", price: 20, category: "Beauty", image: "images/beauty/beauty (2).jpg", description: "Professional lipstick with rich color and smooth application.", specs: ["Multiple Colors", "Long Wear", "Moisturizing", "Vibrant Shades"] },
  { id: 24, name: "Moisturizer", price: 30, category: "Beauty", image: "images/beauty/beauty (3).jpg", description: "Nourishing face moisturizer for hydrated and glowing skin.", specs: ["Hydrating", "Natural Ingredients", "Non-Greasy", "All Skin Types"] },
  { id: 25, name: "Foundation", price: 40, category: "Beauty", image: "images/beauty/beauty (1).jpg", description: "Premium foundation with flawless coverage and long-lasting formula.", specs: ["Full Coverage", "Multiple Shades", "Waterproof", "Smooth Finish"] },
  { id: 46, name: "Eye Shadow", price: 15, category: "Beauty", image: "images/beauty/beauty (1).jpg", description: "Vibrant eyeshadow with blendable pigments and smooth texture.", specs: ["Rich Colors", "Blendable", "Long Wearing", "Multiple Palettes"] },
  { id: 47, name: "Mascara", price: 18, category: "Beauty", image: "images/beauty/beauty (2).jpg", description: "Volumizing mascara for dramatic lashes and bold eyes.", specs: ["Volumizing", "Lengthening", "Waterproof", "Bold Look"] },
  { id: 48, name: "Face Mask", price: 25, category: "Beauty", image: "images/beauty/beauty (3).jpg", description: "Hydrating face mask with natural extracts for glowing skin.", specs: ["Hydrating", "Natural", "Sheet Mask", "Quick Results"] },
  { id: 49, name: "Hair Conditioner", price: 22, category: "Beauty", image: "images/beauty/beauty (1).avif", description: "Nourishing hair conditioner for soft and shiny hair.", specs: ["Moisturizing", "Shiny Finish", "200ml", "All Hair Types"] },
  
  
];
