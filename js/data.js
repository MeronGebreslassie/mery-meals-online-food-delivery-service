window.MM_DATA = {
  // Put your real photos/videos in these folders. Photo file name = dish id (e.g. tibs.jpg).
  media:{heroVideo:'assets/video/hero.mp4',storyVideo:'assets/video/story.mp4'},
  // EXACT photo for each dish (files live in /images). One photo per dish: never share a file between two dishes.
  // A dish with no entry shows a tasteful "Photo coming soon" tile. All dishes now have a photo.
  photos:{
    tibs:'images/tibs.jpg',
    doro:'images/doro-wot.jpg',
    kitfo:'images/kitfo.jpg',
    beyaynetu:'images/beyaynetu.jpg',
    shiro:'images/shiro.jpg',
    misir:'images/misir-wot.jpg',
    gomen:'images/gomen.jpg',
    firfir:'images/tibs-firfir.jpg',
    buna:'images/buna.jpg',
    shai:'images/shai-tea.jpg',
    spris:'images/spris-juice.jpg',
    platter:'images/family-platter.jpg'
  },
  // Where each photo is cropped when it has to fit a box (x% y%). Keeps the food, not the table, in frame.
  focus:{tibs:'50% 45%',doro:'50% 55%',kitfo:'50% 60%',beyaynetu:'50% 50%',shiro:'50% 50%',misir:'50% 50%',gomen:'50% 50%',firfir:'50% 62%',buna:'50% 40%',shai:'50% 55%',spris:'50% 55%',platter:'50% 90%'},
  // Large, high-resolution version used only by the homepage hero (falls back to photos.tibs if missing).
  heroPhoto:'images/tibs-hero.jpg',
  hero:'tibs',                 // dish photo shown in the hero
  plates:['tibs','doro'], // the two plates in the specials band
  menu: [
    {id:'tibs',name:'Special Tibs',am:'ልዩ ጥብስ',cat:'signature',img:'tibs',desc:'Tender lamb pieces sautéed with onions, rosemary, and green chili.',price:480,ing:'lamb onion rosemary green chili',art:'tibs'},
    {id:'doro',name:'Doro Wot',am:'ዶሮ ወጥ',cat:'signature',img:'doro',desc:'Slow-simmered spiced chicken stew with berbere, caramelized onions, and boiled egg served with fresh injera.',price:520,ing:'chicken berbere onion egg injera',art:'doro'},
    {id:'kitfo',name:'Special Kitfo',am:'ልዩ ክትፎ',cat:'signature',img:'kitfo',desc:'Finely minced prime beef seasoned with mitmita and niter kibbeh, served with ayib and gomen.',price:550,ing:'beef mitmita niter kibbeh ayib gomen',art:'kitfo'},
    {id:'beyaynetu',name:'Beyaynetu',am:'በያይነቱ',cat:'veg',img:'beyaynetu',veg:true,desc:'Colorful assortment of red lentils, yellow split peas, shiro, and greens on injera.',price:320,ing:'lentils split peas shiro greens injera',art:'beyaynetu'},
    {id:'shiro',name:'Shiro Wot',am:'ሽሮ ወጥ',cat:'veg',img:'shiro',veg:true,desc:'Smooth, richly seasoned chickpea flour stew simmered with garlic, ginger, and berbere.',price:260,ing:'chickpea garlic ginger berbere',art:'shiro'},
    {id:'misir',name:'Misir Wot',am:'ምስር ወጥ',cat:'veg',img:'misir',veg:true,desc:'Red split lentils slow-cooked in aromatic berbere sauce and spiced oil.',price:280,ing:'red lentils berbere oil',art:'misir'},
    // NOTE: Gomen's 220 ETB price is a suggested placeholder - confirm before publishing.
    {id:'gomen',name:'Gomen',am:'ጎመን',cat:'trad',img:'gomen',desc:'Tender collard greens slow-cooked Ethiopian-style, a classic companion to any meal.',price:220,ing:'collard greens gomen',art:'gomen'},
    {id:'firfir',name:'Tibs Firfir',am:'ጥብስ ፍርፍር',cat:'trad',img:'firfir',desc:'Pieces of injera tossed with flavorful beef tibs, onions, and Ethiopian spices for a hearty traditional meal.',price:420,ing:'injera beef onion spices',art:'firfir'},
    {id:'platter',name:'Mery Family Sharing Platter',am:'የቤተሰብ ሰሃን',cat:'signature',img:'platter',desc:'Generous combination platter of Special Tibs, Doro Wot, Shiro, and Misir Wot on fresh injera for 3–4 people.',price:1450,ing:'tibs doro wat shiro misir injera',art:'platter'},
    {id:'buna',name:'Ethiopian Buna',am:'ቡና',cat:'drink',img:'buna',drink:true,desc:'Traditional Ethiopian coffee prepared for a rich, aromatic taste.',price:140,ing:'coffee buna',art:'buna'},
    {id:'shai',name:'Spiced Ethiopian Tea (Shai)',am:'ሻይ',cat:'drink',img:'shai',drink:true,desc:'Black tea infused with cinnamon, cloves, and cardamom.',price:90,ing:'tea cinnamon cloves cardamom',art:'shai'},
    {id:'spris',name:'Fresh Mango & Avocado Juice (Spris)',am:'ስፕሪስ',cat:'drink',img:'spris',drink:true,desc:'Layered fresh seasonal fruit juice.',price:150,ing:'mango avocado juice',art:'spris'}
  ],
  showcase:['tibs','kitfo','beyaynetu','buna'],
  showcaseCat:{tibs:'TRADITIONAL',kitfo:'SPECIALS',beyaynetu:'FASTING',buna:'COFFEE'},
  promos:[
    {code:'MERY10',title:'First-Order Welcome Perk',text:'10% off your first online delivery order.',badge:'10% OFF'},
    {code:'BUNACOMBO',title:'Main Meal + Ethiopian Buna Combo',text:'Save 40 ETB when you order any main dish with Ethiopian Buna.',badge:'−40 ETB'},
    {code:'SHAREFREE',title:'Family & Office Sharing Bundle',text:'Free standard delivery when food subtotal reaches 1,500 ETB.',badge:'FREE DELIVERY'}
  ],
  zones:[{id:'bole',name:'Bole Nearby',fee:80},{id:'central',name:'Central Addis',fee:130},{id:'outer',name:'Outer Addis',fee:180}],
  branch:{
    phone:'', address:'', hours:'',
    phoneDefault:'0965492564',
    addressDefault:'Bole, Adnamol Street, Addis Ababa, Ethiopia',
    hoursDefault:'To be updated by restaurant owner',
    email:'Mounmeron@gmail.com',
    telegram:'http://t.me/Meron_tech',
    instagram:'https://www.instagram.com/mo.un13?dmpr=ajE5aDQwZ29zdXBs'
  }
};
