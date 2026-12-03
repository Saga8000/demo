/* Catalogue. Edit products, prices, currency and delivery here.

   Photos live in img/. Each one has a large file and a small "-s" file:
     products with `colors`  ->  img/<id>-<colour>.webp   and  img/<id>-<colour>-s.webp
     products with `photos`  ->  img/<id>-1.webp, -2, -3  and  img/<id>-1-s.webp ...
   `zoom` lists close-up views as [left %, top %] on the main photo.            */

const CURRENCY = { locale: "en-IN", code: "INR" };
const FREE_DELIVERY = 2999;
const DELIVERY = 99;
const GIFT_WRAP = 149;

/* Check out opens a WhatsApp chat with this number, with the order already typed in.
   Country code first, digits only. */
const WHATSAPP = "918157978448";

/* Daily offers: one product from each category, changing at midnight in the shopper's own time.
   Discounts take turns through the list. The pop-up opens by itself once a day.
   Set `on` to false to switch off every offer, badge and pop-up.                */
const SALE = { on: true, categories: ["Play", "Clothing", "Feeding", "Sleep", "Bath"], discounts: [30, 20, 25], popupAfterSeconds: 4 };

const SIZES = [
  { cm: 50, age: "Newborn", weight: "2.5 to 3.5 kg" },
  { cm: 56, age: "0 to 2 months", weight: "3.5 to 4.5 kg" },
  { cm: 62, age: "2 to 4 months", weight: "4.5 to 6 kg" },
  { cm: 68, age: "4 to 6 months", weight: "6 to 7.5 kg" },
  { cm: 74, age: "6 to 9 months", weight: "7.5 to 9 kg" },
  { cm: 80, age: "9 to 12 months", weight: "9 to 10.5 kg" },
  { cm: 86, age: "12 to 18 months", weight: "10.5 to 12 kg" },
  { cm: 92, age: "18 to 24 months", weight: "12 to 14 kg" },
];

const COLORS = {
  rosy:   { name: "Rosy",   hex: "#F08C84" },
  butter: { name: "Butter", hex: "#FDCB40" },
  pear:   { name: "Pear",   hex: "#9CBB55" },
  sky:    { name: "Sky",    hex: "#7DB4DC" },
  plum:   { name: "Plum",   hex: "#7B3B78" },
  fern:   { name: "Fern",   hex: "#1F5140" },
};

const STAGES = [
  { label: "Birth to 6 months", toys: ["bear", "dino", "pebble", "cub"], title: "Looking and holding", text: "Faces, strong shapes and soft things to grip. Ten minutes on a blanket is a full day’s work.", note: "Keep soft toys out of the cot until their first birthday." },
  { label: "6 to 12 months", toys: ["rings", "cups", "dino", "cub"], title: "Sitting, banging, chewing", text: "Both hands are free now. They want things that stack, nest, fall over and can be put in a mouth." },
  { label: "12 to 18 months", toys: ["elephant", "sorter", "xylophone", "cars", "fox", "blocks"], title: "Walking and pulling along", text: "Cause and effect is the best joke in the world. Give them something to drag, post, hit or drive." },
  { label: "18 months to 3 years", toys: ["beadmaze", "puzzle", "blocks", "rainbow", "doll", "cars"], title: "Working things out", text: "Small hands get precise. Puzzles, beads and building reward the patience they’re just discovering." },
  { label: "3 years and up", toys: ["kitchen", "train", "dollhouse", "playfood"], title: "Pretending", text: "They run a kitchen, a railway and a household before lunch. These sets have small pieces, so they’re for over-threes only." },
];

const FIVE = ["rosy", "butter", "pear", "sky", "plum"];
const start = (...first) => [...first, ...FIVE.filter(c => !first.includes(c))];
const ALL = SIZES.map(s => s.cm);

const PRODUCTS = [
  { id: "bear", name: "Bramble the bear", cat: "Play", age: "From birth", price: 1299, colors: start("rosy"), zoom: [[48, 33], [48, 72]], pairs: ["dino", "muslin", "sleepsuit"],
    about: "A floppy velour bear, 30 cm tall when sitting up straight, which isn’t often. The face is stitched, so there are no loose parts.", made: "Cotton velour, wool filling. Wash at 30°C." },
  { id: "sleepsuit", name: "Two-way zip sleepsuit", cat: "Clothing", price: 1149, colors: start("sky"), sizes: ALL.slice(0, 6), zoom: [[48, 14], [66, 88]], pairs: ["bonnet", "sleepbag", "muslin"],
    about: "Zips from the top or the bottom, so a 3 a.m. change only uncovers the half you need.", made: "Organic cotton jersey. Wash at 40°C." },
  { id: "rings", name: "Stacking rings", cat: "Play", age: "From 6 months", price: 1099, colors: ["fern", "plum"], zoom: [[50, 35], [50, 78]], pairs: ["cups", "elephant", "blocks"],
    about: "Five chunky rings to chew first and stack later. The post is short and rounded.", made: "Beech wood, water-based paint. Wipe clean." },
  { id: "dungarees", name: "Crawler dungarees", cat: "Clothing", price: 1499, colors: start("butter"), sizes: ALL.slice(3), zoom: [[50, 15], [50, 42]], pairs: ["bodysuit", "cardigan", "socks"],
    about: "Double-layer knees for crawling, and two buttonholes on each strap for growing.", made: "Washed cotton canvas. Wash at 40°C." },
  { id: "elephant", name: "Pull-along elephant", cat: "Play", age: "From 12 months", price: 1349, colors: ["fern", "plum"], zoom: [[78, 30], [30, 78]], pairs: ["cars", "rings", "sorter"],
    about: "Follows a new walker around the house without complaint. The cord is 20 cm, short enough to be safe.", made: "Beech wood, water-based paint. Wipe clean." },
  { id: "bowl", name: "Stay-put bowl", cat: "Feeding", price: 649, colors: start("sky"), zoom: [[50, 45], [85, 42]], pairs: ["cup", "bib", "plate"],
    about: "A grippy base and a curved lip that helps food on to the spoon instead of the floor.", made: "Food-grade silicone. Dishwasher safe." },
  { id: "cardigan", name: "Everyday cardigan", cat: "Clothing", price: 1699, colors: start("plum"), sizes: ALL.slice(1), zoom: [[50, 28], [15, 80]], pairs: ["dress", "leggings", "bonnet"],
    about: "A proper cardigan in a small size, with long cuffs to fold back until they grow into them.", made: "Merino wool. Wash at 30°C, dry flat." },
  { id: "fox", name: "Juniper the fox", cat: "Play", age: "From 12 months", price: 1449, photos: 3, pairs: ["bear", "blanket", "dino"],
    about: "Knitted stripes, a woolly chest and a tail made for being carried by. A good listener at story time.", made: "Cotton knit, recycled filling. Wash at 30°C." },
  { id: "muslin", name: "Extra-large muslin", cat: "Sleep", price: 699, colors: start("sky"), zoom: [[62, 52], [40, 45]], pairs: ["sleepbag", "towel", "bear"],
    about: "A 120 cm square for swaddling, shading, mopping and everything in between.", made: "Organic cotton muslin. Wash at 60°C." },
  { id: "kitchen", name: "Little lunch kitchen", cat: "Play", age: "From 3 years", price: 5149, colors: start("pear"), zoom: [[50, 28], [45, 62]], pairs: ["playfood", "dollhouse", "train"],
    about: "Two rings, an oven door that shuts softly and a steel sink that lifts out. The worktop is 50 cm high.", made: "Birch plywood, water-based paint. Wipe clean." },
  { id: "raincoat", name: "Puddle raincoat", cat: "Clothing", price: 1899, colors: start("butter"), sizes: ALL.slice(4), zoom: [[50, 25], [68, 70]], pairs: ["dungarees", "socks", "leggings"],
    about: "Fully taped seams, a generous hood and poppers that mittens can manage.", made: "Recycled polyester, PFC-free coating. Wash at 30°C." },
  { id: "cars", name: "Two cars and a tray", cat: "Play", age: "From 12 months", price: 1199, colors: start("sky"), zoom: [[33, 72], [72, 62]], pairs: ["train", "elephant", "blocks"],
    about: "Palm-sized cars with windows to hook a finger through, and a tray that becomes a ramp, a garage or a bridge.", made: "Beech wood, water-based paint. Wipe clean." },
  { id: "towel", name: "Hooded towel", cat: "Bath", price: 1299, colors: start("butter"), zoom: [[35, 25], [65, 70]], pairs: ["bathtub", "muslin", "bear"],
    about: "One corner is a hood, so you can lift, wrap and cuddle in a single move. 90 cm square.", made: "Cotton terry. Wash at 60°C." },

  { id: "bodysuit", name: "Easy-neck bodysuit", cat: "Clothing", price: 699, colors: start("rosy"), sizes: ALL, zoom: [[42, 20], [50, 85]], pairs: ["leggings", "dungarees", "cardigan"],
    about: "Envelope shoulders slip over the head without a fight, or down over the legs when things get messy.", made: "Organic cotton jersey. Wash at 40°C." },
  { id: "romper", name: "Summer romper", cat: "Clothing", price: 1049, colors: start("pear"), sizes: ALL.slice(1), zoom: [[50, 15], [50, 85]], pairs: ["bonnet", "socks", "cardigan"],
    about: "One piece, three poppers, out of the door. Cut loose for hot days.", made: "Organic cotton jersey. Wash at 40°C." },
  { id: "dress", name: "Twirl dress", cat: "Clothing", price: 1349, colors: start("plum"), sizes: ALL.slice(3), zoom: [[50, 14], [50, 55]], pairs: ["cardigan", "leggings", "socks"],
    about: "A gathered skirt with plenty of spin, and pockets, because everyone needs pockets.", made: "Organic cotton. Wash at 40°C." },
  { id: "leggings", name: "Soft-waist leggings", cat: "Clothing", price: 749, colors: start("sky"), sizes: ALL, zoom: [[50, 12], [30, 92]], pairs: ["bodysuit", "dress", "cardigan"],
    about: "A wide, gentle waistband that stays up over a nappy without leaving a mark.", made: "Organic cotton with a little elastane. Wash at 40°C." },
  { id: "socks", name: "Stay-on socks", cat: "Clothing", price: 349, colors: start("rosy"), sizes: ALL.slice(0, 6), zoom: [[28, 22], [28, 78]], pairs: ["romper", "dungarees", "mittens"],
    about: "The ribbed ankle is extra long. That’s the whole trick, and it works.", made: "Cotton with a little elastane. Wash at 40°C." },
  { id: "bonnet", name: "Button bonnet", cat: "Clothing", price: 649, colors: start("butter"), sizes: ALL.slice(0, 4), zoom: [[50, 72], [50, 25]], pairs: ["sleepsuit", "mittens", "cardigan"],
    about: "Covers the ears, fastens with one popper and stays put in the wind.", made: "Organic cotton jersey. Wash at 40°C." },
  { id: "mittens", name: "No-scratch mittens", cat: "Clothing", price: 299, colors: start("pear"), sizes: ALL.slice(0, 2), zoom: [[28, 35], [72, 65]], pairs: ["sleepsuit", "bonnet", "socks"],
    about: "For the first weeks, when fingernails are sharp and aim is poor.", made: "Organic cotton jersey. Wash at 40°C." },
  { id: "sleepbag", name: "Baby sleeping bag, 2.5 tog", cat: "Sleep", price: 2249, photos: 1, sizes: [62, 68, 74, 80, 86, 92], zoom: [[65, 28], [45, 82]], pairs: ["sleepsuit", "lamp", "muslin"],
    about: "For bedrooms between 16 and 20°C. The zip opens from the bottom for night changes.", made: "Cotton outer, cotton filling. Wash at 40°C." },
  { id: "lamp", name: "Glow night light", cat: "Sleep", price: 1549, photos: 1, zoom: [[45, 75]], pairs: ["sleepbag", "blanket", "pebble"],
    about: "A dim, warm glow for night feeds. One button, and it switches itself off after an hour.", made: "Silicone, rechargeable by USB-C." },
  { id: "blanket", name: "Sleepy cloud blanket", cat: "Sleep", price: 1949, photos: 3, pairs: ["fox", "lamp", "muslin"],
    about: "A big, heavy-feeling knit for the pram, the sofa and one more chapter.", made: "Cotton knit. Wash at 30°C, dry flat." },
  { id: "bathtub", name: "Folding bath", cat: "Bath", price: 1799, photos: 1, zoom: [[50, 45], [80, 70]], pairs: ["towel", "muslin", "cups"],
    about: "Sits steady on the floor or in the big bath, then folds to 10 cm flat. The plug changes colour when the water’s too hot.", made: "BPA-free plastic and silicone. Up to 15 kg." },
  { id: "washcloths", name: "Four soft washcloths", cat: "Bath", price: 549, photos: 1, zoom: [[60, 30], [25, 55]], pairs: ["towel", "bathtub", "muslin"],
    about: "Thick, soft and small enough to get behind ears. A loop on each one for hanging up.", made: "Cotton terry. Wash at 60°C." },
  { id: "cup", name: "Two-handed cup", cat: "Feeding", price: 549, colors: start("plum"), zoom: [[50, 25], [78, 48]], pairs: ["bowl", "snackcup", "bib"],
    about: "Easy handles and a soft spout for the move from bottle to cup. From 6 months.", made: "BPA-free plastic, silicone spout. Dishwasher safe." },
  { id: "plate", name: "Scoop plate", cat: "Feeding", price: 549, colors: start("pear"), zoom: [[25, 50]], pairs: ["cutlery", "bowl", "cup"],
    about: "A raised edge to push peas against.", made: "Food-grade silicone. Dishwasher safe." },
  { id: "snackcup", name: "Spill-less snack cup", cat: "Feeding", price: 599, colors: start("butter"), zoom: [[50, 38], [82, 48]], pairs: ["cup", "bowl", "bib"],
    about: "Little hands get in, crackers mostly stay put.", made: "Food-grade silicone. Dishwasher safe." },
  { id: "cutlery", name: "First cutlery and case", cat: "Feeding", price: 899, colors: start("sky"), zoom: [[45, 68]], pairs: ["plate", "bowl", "highchair"],
    about: "A real fork and spoon with short, fat handles, in a case that clicks shut for days out.", made: "Stainless steel, BPA-free case. Dishwasher safe." },
  { id: "bib", name: "Everyday bib", cat: "Feeding", price: 399, colors: start("rosy"), zoom: [[70, 25], [40, 60]], pairs: ["bowl", "snackcup", "highchair"],
    about: "Soft cotton on the front, towelling behind, and a popper at the side of the neck where you can reach it.", made: "Organic cotton. Wash at 60°C." },
  { id: "highchair", name: "Table-along high chair", cat: "Feeding", price: 5549, photos: 1, zoom: [[50, 35], [50, 72]], pairs: ["bowl", "bib", "cutlery"],
    about: "The tray lifts off with one hand, the footrest moves as they grow, and it folds to fit behind a door.", made: "Steel and BPA-free plastic. From 6 months, up to 15 kg." },
  { id: "dino", name: "Fennel the dinosaur", cat: "Play", age: "From birth", price: 1349, colors: start("pear"), zoom: [[18, 30], [62, 50]], pairs: ["bear", "cub", "blanket"],
    about: "A long neck that’s just right for a small fist, and soft spikes to fiddle with.", made: "Cotton velour, recycled filling. Wash at 30°C." },
  { id: "pebble", name: "Pebble", cat: "Play", age: "From birth", price: 949, photos: 2, pairs: ["cub", "rainbow", "bear"],
    about: "Nobody knows what Pebble is, including Pebble. Heavy at the bottom, so it sits up by itself.", made: "Organic cotton, wool filling. Wash at 30°C." },
  { id: "cub", name: "Patch the cub", cat: "Play", age: "From birth", price: 1149, photos: 2, pairs: ["pebble", "dino", "fox"],
    about: "High-contrast patches for new eyes, and four paws in four colours.", made: "Cotton velour, recycled filling. Wash at 30°C." },
  { id: "cups", name: "Nesting cups", cat: "Play", age: "From 6 months", price: 949, colors: start("butter"), zoom: [[18, 60], [82, 65]], pairs: ["rings", "sorter", "blocks"],
    about: "Five cups that stack up, pack down and hide things surprisingly well.", made: "Beech wood, water-based paint. Wipe clean." },
  { id: "sorter", name: "Shape sorter", cat: "Play", age: "From 12 months", price: 1449, colors: start("rosy"), zoom: [[35, 25], [55, 82]], pairs: ["puzzle", "cups", "blocks"],
    about: "Four shapes, one box and a sliding side for getting everything back out again.", made: "Beech wood, water-based paint. Wipe clean." },
  { id: "xylophone", name: "Eight-note xylophone", cat: "Play", age: "From 12 months", price: 1499, photos: 2, pairs: ["blocks", "elephant", "rainbow"],
    about: "Properly tuned, so the racket is at least in key. Comes with two beaters.", made: "Pine frame, painted metal bars." },
  { id: "blocks", name: "Harbour building blocks", cat: "Play", age: "From 12 months", price: 1849, photos: 3, pairs: ["cars", "rainbow", "train"],
    about: "Twenty big blocks in sea colours, with arches to drive through and roofs to finish the job.", made: "Beech wood, water-based paint. Wipe clean." },
  { id: "beadmaze", name: "Bead maze", cat: "Play", age: "From 18 months", price: 1699, colors: start("sky"), zoom: [[50, 25], [80, 60]], pairs: ["puzzle", "sorter", "xylophone"],
    about: "Beads to push up, over and round. Nothing comes off, so nothing gets lost.", made: "Beech wood and coated steel. Wipe clean." },
  { id: "rainbow", name: "Stacking rainbow", cat: "Play", age: "From 18 months", price: 1299, photos: 1, zoom: [[50, 55], [80, 72]], pairs: ["blocks", "pebble", "cups"],
    about: "Four arches that become tunnels, cradles, fences and, now and then, a rainbow.", made: "Lime wood, water-based stain. Wipe clean." },
  { id: "puzzle", name: "Farmyard peg puzzle", cat: "Play", age: "From 18 months", price: 899, photos: 1, zoom: [[32, 38], [72, 68]], pairs: ["beadmaze", "sorter", "doll"],
    about: "Cow, sheep, pig and hen, each with a fat peg. Noises not included, but you’ll supply them.", made: "Birch plywood, water-based ink. Wipe clean." },
  { id: "doll", name: "Posy the doll", cat: "Play", age: "From 18 months", price: 1549, photos: 1, zoom: [[50, 35], [45, 75]], pairs: ["dollhouse", "bear", "puzzle"],
    about: "Soft all over, with hair to tie and trousers that come off and, eventually, go back on.", made: "Cotton, wool filling. Wash at 30°C." },
  { id: "train", name: "Round-the-rug railway", cat: "Play", age: "From 3 years", price: 2299, colors: start("plum"), zoom: [[58, 12], [15, 50]], pairs: ["cars", "blocks", "dollhouse"],
    about: "An engine, two wagons, four stations and a loop of track. Fits other wooden railways.", made: "Beech wood, water-based paint." },
  { id: "dollhouse", name: "Open-front doll’s house", cat: "Play", age: "From 3 years", price: 3899, photos: 1, zoom: [[45, 50], [50, 88]], pairs: ["doll", "kitchen", "playfood"],
    about: "Two floors, ten pieces of furniture and no front wall, so two children can play without a queue.", made: "Birch plywood, water-based paint." },
  { id: "playfood", name: "Market crate", cat: "Play", age: "From 3 years", price: 1349, photos: 1, zoom: [[30, 78], [55, 25]], pairs: ["kitchen", "dollhouse", "puzzle"],
    about: "Six wooden groceries, three coins and a crate to carry it all home in.", made: "Beech wood, water-based paint." },
];

const BOX = { id: "first-week-box", name: "The first week box", items: [["sleepsuit", "rosy"], ["bonnet", "butter"], ["muslin", "sky"], ["bear", "rosy"]], price: 3149 };
