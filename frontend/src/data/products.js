// Complete product catalog for Kwality Sweets
// Data extracted from shop price lists (Telugu → English)

export const CATEGORIES = {
  SWEETS: 'sweets',
  HOTS: 'hots',
  BAKERY: 'bakery',
  HOME_FOODS: 'home_foods',
};

export const CATEGORY_INFO = {
  [CATEGORIES.SWEETS]: {
    name: 'Sweets',
    nameTE: 'మిఠాయి',
    icon: '🍬',
    color: '#f59e0b',
  },
  [CATEGORIES.HOTS]: {
    name: 'Hots',
    nameTE: 'హాట్స్',
    icon: '🌶️',
    color: '#ef4444',
  },
  [CATEGORIES.BAKERY]: {
    name: 'Bakery',
    nameTE: 'బేకరి',
    icon: '🧁',
    color: '#8b5cf6',
  },
  [CATEGORIES.HOME_FOODS]: {
    name: 'Home Foods',
    nameTE: 'హోం ఫుడ్స్',
    icon: '🏠',
    color: '#10b981',
  },
};

let idCounter = 1;
const item = (name, nameTE, price, unit = 'kg') => ({
  id: idCounter++,
  name,
  nameTE,
  price,
  unit, // 'kg' or 'pc' or 'packet' or '100gm' or '1/4'
});

export const PRODUCTS = {
  [CATEGORIES.SWEETS]: [
    // Kalakand varieties
    item('Piece Kalakand', 'పీస్ కలాకంద', 520),
    item('Ajmer Kalakand', 'అజ్మీర్ కలాకంద', 550),
    item('Kaju Kalakand', 'కాజు కలాకంద', 550),
    item('Laju Kalakand', 'లాజు కలాకంద', 500),
    item('Mango Kalakand', 'మాం కలాకంద', 530),
    item('Carrot Kalakand', 'కేరట్ కలాకంద', 530),
    item('Kharjuram Kalakand', 'ఖర్జూరం కలాకంద', 600),
    // Barfi varieties
    item('Kaju Barfi', 'కాజు బర్ఫీ', 1200),
    item('Pista Barfi', 'పిస్తా బర్ఫీ', 1300),
    item('Butterscotch Barfi', 'బన్స్ క్రీమ్ బర్ఫీ', 1500),
    item('White Barfi', 'వైట్ బర్ఫీ', 1200),
    item('Diamond Barfi', 'డ్రైమండ్ బర్ఫీ', 1300),
    item('Ghaman Barfi', 'ఘమన్ బర్ఫీ', 1300),
    // Mysore Pak
    item('Milk Mysore Pak', 'మిల్క్ మైసూర్ పాక్', 460),
    item('CoCo Mysore Pak', 'కోకో మైసూర్ పాక్', 460),
    // Halwa
    item('Dryfruit Halwa', 'డ్రైఫ్రూట్ హల్వా', 550),
    item('Halwa', 'హల్వా', 250),
    // Junnu & Laddu
    item('Junnu', 'జున్ను', 400),
    item('DF Laddu', 'DF లాడు', 400),
    item('Laddu', 'లాడు', 220),
    item('Pasar Laddu', 'పేసర్ లాడు', 230),
    item('Motihaar Laddu', 'మోతీహార్ లాడు', 230),
    item('Boondi', 'బూందీ', 220),
    // Bengali sweets
    item('Cream Kismis', 'క్రీం కిస్మిస్', 460),
    item('Rathi Chancham', 'రత్తి చంచం', 280),
    item('Kova Jillalu', 'కోవా జిల్లలు', 500),
    item('Rasgulla', 'రసగుల్లా', 260),
    item('Chancham', 'చంచం', 260),
    item('Malli Chancham', 'మల్లి చంచం', 600),
    item('Rasmalai', 'రసమల్లి', 40, 'pc'),
    item('Gulab Jamun', 'గులాబ్ జాం', 250),
    item('Badam Roll', 'బాదం రోల్', 250),
    item('Pantua', 'పంతువా', 250),
    item('Kalts', 'కల్ట్', 260),
    item('Fruit Kalts', 'ఫ్రూట్ కల్ట్', 260),
    item('Kamalajogi', 'కమలాజొగి', 270),
    item('Apple Sweet', 'ఏపిల్', 270),
    item('Hemamalini', 'హేమమాలిని', 260),
    item('Tarooj', 'తరూజ్', 260),
    item('Soan Piece', 'సాన్ పీస్', 260),
    item('Chenakaja', 'చేనాకాజా', 260),
    item('Kalajam', 'కాలాజాం', 260),
    item('Kaja', 'కాజా', 200),
    item('Cutting Kaja', 'కటింగ్ కాజా', 220),
    // Laddu & others
    item('Jangiri', 'జాంగిరి', 220),
    item('Pakam Kajjikaya', 'పాకం కజ్జికాయ', 250),
    item('Gori Mithai', 'గోరీ మిఠాయి', 250),
    item('Kovel Badusha', 'కోవెల్ బాదుషా', 300),
    item('Pala Balusha', 'పాల బాలుషా', 300),
    item('Peddam Ammu', 'పెద్దం అమ్ము', 300),
    item('Jivitapamu', 'జీవిత్వపము', 900),
    item('Pikkal Amma', 'పిక్కల అమ్మ', 500),
    item('Jalebi', 'జిలేబి', 250),
    item('Teepi Barand', 'తీపి బారాండ', 300),
    // Special Papidi
    item('Special Papidi', 'స్పెషల్ పాపిడి', 280),
    item('Maida Papidi', 'మైదా పాపిడి', 250),
  ],

  [CATEGORIES.HOTS]: [
    item('M. Pakodi', 'ఎం.పకోడి', 280),
    item('D. Pakodi', 'డి.పకోడి', 280),
    item('B. Pakodi', 'బి.పకోడి', 280),
    item('J. Pakodi', 'జె.పకోడి', 600),
    item('Vaam Pakodi', 'వాం పకోడి', 280),
    item('Karappusa', 'కారప్పూస', 280),
    item('Bellam Mix', 'బెల్లం', 280),
    item('Special Mixture', 'స్పెషల్ మిక్సర్', 400),
    item('Agg', 'ఆగ్', 400),
    item('Battala Agg', 'బత్తల ఆగ్', 400),
    item('Dal Vada', 'దాల్ వడ', 280),
    item('Sonthi', 'శొంఠి', 280),
    item('Murki', 'ముర్కి', 280),
    item('Magikoli', 'మాగికోళి', 600),
    item('Vamasev', 'వామసేవు', 280),
    item('Chips', 'చిప్స్', 280),
    item('Budiya', 'బుడియా', 280),
    item('Mutaki', 'ముటకి', 280),
    item('Karappeeli', 'కారప్పీళి', 400),
    item('Appadalu', 'అప్పడాలు', 280),
    item('Chikkalu', 'చిక్కలు', 280),
    item('Samosa', 'సమోస', 10, 'pc'),
    item('Sweet Samosa', 'తీపి సమోస', 400),
    item('Teepi Patti', 'తీపి పట్టి', 280),
    item('Pat Mali', 'పాత్ మాళి', 280),
  ],

  [CATEGORIES.BAKERY]: [
    item('Plain Cake', 'ప్లేన్ కేకు', 80, '1/4'),
    item('Plum Cake', 'ప్లం కేకు', 50, '100gm'),
    item('Apple Cakes', 'ఆప్ల కేకులు', 10, 'packet'),
    item('Kaju Biscuit', 'కాజు బిస్కెట్', 280),
    item('Kaju Coco Biscuit', 'కాజు కోకో బిస్కెట్లు', 250),
    item('Kobbari Coco Biscuit', 'కొబ్బరి కోకో బిస్కెట్లు', 260),
    item('Naan Biscuit', 'నాన్ బిస్కెట్లు', 200),
    item('Vaam Kada', 'వాం కడ', 280),
    item('B. Rusk', 'బి.రస్కులు', 250),
    item('S. Rusk', 'ఎస్.రస్కులు', 260),
    item('Kobbari Rottelu', 'కొబ్బరి రొట్టలు', 30, 'pc'),
    item('Cream Bun', 'క్రీమ్ బన్', 15, 'pc'),
    item('Flower Bun', 'ఫ్లవర్ బన్', 20, 'pc'),
    item('Bread', 'బ్రెడ్', 80, 'pc'),
    item('Bread Banna', 'బ్రెడ్ బన్నా', 40, 'pc'),
    item('Haricake', 'హారీకేకు', 50, 'pc'),
    item('Butter Pasand', 'బటర్ పసంద్', 70, 'pc'),
    item('Cakes', 'కేకులు', 50, 'pc'),
    item('Roll', 'రోల్', 25, 'pc'),
    item('Hot Bun', 'హాట్ బన్', 20, 'pc'),
    item('Chocolate Cake', 'చాక్లెట్ కేక్స్', 30, 'pc'),
    item('Castard', 'కాస్టరస్', 30, 'pc'),
    item('Orange Cream Biscuit', 'అరేంజ్ క్రీం బిస్కట్', 10, 'packet'),
    item('Nanas Cake', 'నానాస్ కేక్', 40, 'pc'),
  ],

  [CATEGORIES.HOME_FOODS]: [
    item('Bobbatlu', 'బొబ్బట్లు', 320),
    item('Kakinada Kaja', 'కాకినాడ కాజా', 350),
    item('Kobbari Kajjikaya', 'కొబ్బరి కజ్జికాయ', 380),
    item('Tapeshwaram Kaja', 'తాపేశ్వరం కాజా', 380),
    item('Gulabalu (Sweet)', 'గులాబాలు (స్వీట్)', 300),
    item('Janthikalu', 'జాంతికలు', 300),
    item('Ariselu', 'అరిసెలు', 250),
    item('Gulabalu (Hots)', 'గులాబాలు (హాట్స్)', 300),
    item('Pootharekulu', 'పూతరేకులు', 40, 'pc'),
    item('Sunnunda', 'సున్నుండా', 350),
    item('Ravvaladu', 'రవ్వలాడు', 300),
    item('Balateeradu', 'బలతీరాడు', 350),
    item('Pedda Chegodi', 'పెద్ద చేగోడి', 280),
    item('Pakundalu', 'పాకుండలు', 250),
    item('Bundi', 'బుంది', 300),
    item('Vellam Gavvalu', 'వెల్లం గవ్వలు', 320),
    item('Nalibidi', 'నలిబిడి', 320),
    item('Chekkalu', 'చెక్కలు', 280),
    item('S. Chikkalu', 'శ. చిక్కలు', 280),
  ],
};

// Flatten all products into single array for search
export const ALL_PRODUCTS = Object.entries(PRODUCTS).flatMap(([category, items]) =>
  items.map(p => ({ ...p, category }))
);

// Payment methods
export const PAYMENT_METHODS = {
  CASH: 'cash',
  PHONEPE: 'phonepe',
  GPAY: 'gpay',
  PAYTM: 'paytm',
};

export const PAYMENT_INFO = {
  [PAYMENT_METHODS.CASH]: { name: 'Cash', icon: '💵', color: '#22c55e' },
  [PAYMENT_METHODS.PHONEPE]: { name: 'PhonePe', icon: '📱', color: '#5f259f' },
  [PAYMENT_METHODS.GPAY]: { name: 'GPay', icon: '📱', color: '#4285f4' },
  [PAYMENT_METHODS.PAYTM]: { name: 'Paytm', icon: '📱', color: '#00baf2' },
};
