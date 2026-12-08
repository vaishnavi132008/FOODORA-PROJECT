// FOODORA AI Assistant - Only talks about FOODORA
const FD_MENU=[
["Margherita Pizza",249,"veg","Pizza","Pizza Paradise","⭐4.0"],["Pepperoni Feast",329,"non-veg","Pizza","Pizza Paradise","⭐4.0"],
["Classic Cheese Burger",179,"non-veg","Burgers","Burger Boulevard","⭐4.1"],["Veggie Crunch Burger",149,"veg","Burgers","Burger Boulevard","⭐4.2"],
["Masala Dosa",99,"veg","South Indian","Dosa Express","⭐4.3"],["Idli Sambar",79,"veg","South Indian","Dosa Express","⭐4.4"],
["Butter Chicken",299,"non-veg","North Indian","Spice Kingdom","⭐4.5"],["Paneer Tikka Masala",249,"veg","North Indian","Spice Kingdom","⭐4.5"],
["Hakka Noodles",189,"veg","Chinese","Wok & Roll","⭐4.6"],["Chilli Chicken",229,"non-veg","Chinese","Wok & Roll","⭐4.7"],
["Chicken Biriyani",279,"non-veg","Biriyani","Royal Biriyani House","⭐4.8"],["Veg Biriyani",219,"veg","Biriyani","Royal Biriyani House","⭐4.8"],
["Choco Lava Cake",129,"veg","Desserts","Sweet Heaven","⭐4.9"],["Gulab Jamun",89,"veg","Desserts","Sweet Heaven","⭐4.9"],
["Mango Scoop",99,"veg","Ice Cream","Sweet Heaven","⭐4.0"],["Choco Sundae",149,"veg","Ice Cream","Sweet Heaven","⭐4.1"],
["Oreo Shake",139,"veg","Milkshakes","Sweet Heaven","⭐4.1"],["Strawberry Shake",129,"veg","Milkshakes","Sweet Heaven","⭐4.2"],
["Orange Juice",89,"veg","Fresh Juices","Juice Junction","⭐4.3"],["Watermelon Juice",79,"veg","Fresh Juices","Juice Junction","⭐4.4"],
["Peri Peri Fries",99,"veg","Snacks","Burger Boulevard","⭐4.4"],["Samosa Chaat",89,"veg","Snacks","Spice Kingdom","⭐4.5"],
["Quinoa Bowl",199,"veg","Healthy Food","Juice Junction","⭐4.6"],["Greek Salad",169,"veg","Healthy Food","Juice Junction","⭐4.7"]];
const FD_REST=[["Pizza Paradise","Pizza · Italian",4.6,"30 min"],["Burger Boulevard","Burgers · Fast Food",4.4,"25 min"],["Dosa Express","South Indian",4.7,"20 min"],["Spice Kingdom","North Indian",4.5,"35 min"],["Wok & Roll","Chinese",4.3,"30 min"],["Juice Junction","Juices · Healthy",4.5,"15 min"],["Sweet Heaven","Desserts · Ice Cream",4.8,"25 min"],["Royal Biriyani House","Biriyani",4.6,"40 min"]];

function fdAnswer(q){
  q=q.toLowerCase();
  if(q.includes("hi")||q.includes("hello")||q.includes("hey")||q.includes("vanakkam")) return "Vanakkam! 🙏 Naan FOODORA Assistant. Unakku enna saapidanum? Veg ah? Spicy ah? Budget enna? Sollu da!";
  if(q.includes("offer")||q.includes("coupon")||q.includes("discount")) return "🎁 FOODORA Offers:\n• FOODORA20 - 20% OFF (any order)\n• MANGO50 - ₹50 OFF above ₹200\n• Free Delivery above ₹500\nCart la poi coupon code ah type pannu da!";
  if(q.includes("delivery")||q.includes("time")||q.includes("evlo neram")) return "🚀 Delivery 15-40 mins la varum da!\n• Juice Junction - 15 mins (fastest)\n• Dosa Express - 20 mins\n• Sweet Heaven - 25 mins\n• Royal Biriyani - 40 mins\n₹500 mela order na delivery FREE!";
  if(q.includes("veg")&&!q.includes("non")) return "🌱 Veg Best Items:\n"+FD_MENU.filter(m=>m[2]=="veg").slice(0,6).map(m=>`• ${m[0]} - ₹${m[1]} (${m[4]})`).join("\n")+"\nVeg only venum na Explore la Veg only tick pannu da!";
  if(q.includes("non")||q.includes("non-veg")||q.includes("chicken")) return "🍗 Non-Veg Items:\n• Chicken Biriyani - ₹279 (Royal Biriyani House)\n• Butter Chicken - ₹299 (Spice Kingdom)\n• Chilli Chicken - ₹229 (Wok & Roll)\n• Pepperoni Feast - ₹329\n• Classic Cheese Burger - ₹179";
  if(q.includes("spicy")||q.includes("kaaram")||q.includes("hot")) return "🌶️ Spicy ah venum na:\n• Chilli Chicken - ₹229\n• Chicken Biriyani - ₹279 (Hot spice level choose pannalam)\n• Peri Peri Fries - ₹99\nFood page la poi Spice Level la HOT nu select pannu da!";
  if(q.includes("cheap")||q.includes("low")||q.includes("100")||q.includes("budget")||q.includes("500")||q.includes("200")) return "💸 Budget Friendly (₹100 kulla):\n• Idli Sambar - ₹79\n• Watermelon Juice - ₹79\n• Gulab Jamun - ₹89\n• Orange Juice - ₹89\n• Samosa Chaat - ₹89\n• Masala Dosa - ₹99";
  if(q.includes("best")||q.includes("popular")||q.includes("famous")||q.includes("top")) return "🏆 Best Sellers:\n• Chicken Biriyani - ₹279 ⭐4.8\n• Choco Lava Cake - ₹129 ⭐4.9\n• Gulab Jamun - ₹89 ⭐4.9\n• Masala Dosa - ₹99 ⭐4.3 (Dosa Express 4.7 rating!)";
  if(q.includes("sweet")||q.includes("dessert")||q.includes("ice cream")||q.includes("cake")) return "🍰 Sweets & Desserts:\n• Choco Lava Cake - ₹129\n• Gulab Jamun - ₹89\n• Mango Scoop - ₹99\n• Choco Sundae - ₹149\nEllam Sweet Heaven la irukku da!";
  if(q.includes("juice")||q.includes("shake")||q.includes("drink")) return "🥤 Drinks:\n• Oreo Shake - ₹139\n• Strawberry Shake - ₹129\n• Orange Juice - ₹89\n• Watermelon Juice - ₹79\nJuice Junction la 15 mins la delivery!";
  if(q.includes("restaurant")||q.includes("hotel")||q.includes("kadai")) return "🍴 FOODORA la 8 Restaurants:\n"+FD_REST.map(r=>`• ${r[0]} - ${r[1]} ⭐${r[2]} - ${r[3]}`).join("\n");
  if(q.includes("biriyani")||q.includes("biryani")) return "🍚 Biriyani Special - Royal Biriyani House:\n• Chicken Biriyani - ₹279 ⭐4.8\n• Veg Biriyani - ₹219\n40 mins delivery. Food of the Week kooda Chicken Biriyani thaan da!";
  if(q.includes("pizza")) return "🍕 Pizza Paradise:\n• Margherita Pizza - ₹249\n• Pepperoni Feast - ₹329\nExtra cheese +₹30, Olives/Jalapenos +₹20 add pannalam da!";
  if(q.includes("burger")) return "🍔 Burger Boulevard:\n• Classic Cheese Burger - ₹179\n• Veggie Crunch Burger - ₹149\n• Peri Peri Fries - ₹99";
  if(q.includes("dosa")||q.includes("idli")||q.includes("south")) return "🥞 Dosa Express (⭐4.7 - Best Rating!):\n• Masala Dosa - ₹99\n• Idli Sambar - ₹79\n20 mins la delivery da!";
  if(q.includes("track")||q.includes("order")||q.includes("status")) return "📦 Order Track panna: Mela Cart icon click panni Checkout pannu, aprom Track page la live status paakalam - Order Placed → Preparing → Out for Delivery → Delivered!";
  if(q.includes("cart")||q.includes("add")) return "🛒 Add panna: Dish mela Add button ah click pannu. Cart la poi FOODORA20 coupon apply pannu, 20% off kedaikum!";
  if(q.includes("login")||q.includes("signup")||q.includes("account")) return "👤 Login/Sign Up: Mela Login button ah click pannu. Email + 6+ character password pothum da!";
  if(q.includes("location")||q.includes("chennai")||q.includes("bangalore")||q.includes("mumbai")||q.includes("delhi")) return "📍 FOODORA ippo Chennai, Bengaluru, Mumbai, Delhi la irukku. Mela location dropdown la maathikalam da!";
  if(q.includes("contact")||q.includes("phone")||q.includes("help")) return "📞 Contact: 1800-FOODORA · ✉ hello@foodora.demo\nContact page la message kooda anuppalam da!";
  // Search by dish name
  let found=FD_MENU.filter(m=>q.split(" ").some(w=>w.length>2&&m[0].toLowerCase().includes(w)));
  if(found.length) return "😋 Kedaichiruchu da!\n"+found.slice(0,3).map(m=>`• ${m[0]} - ₹${m[1]} (${m[2]}) - ${m[4]} ${m[5]}`).join("\n")+"\nExplore la poi Add pannikalam!";
  // Outside FOODORA
  if(q.includes("weather")||q.includes("cricket")||q.includes("movie")||q.includes("study")||q.includes("exam")||q.includes("politics")||q.includes("love")) return "😅 Sorry da, naan FOODORA Assistant mattum thaan. FOODORA food, restaurants, offers pathi mattum thaan pesuven. Enna saapida pora nu sollu!";
  return "Hmm puriyala da 😅 Naan FOODORA pathi mattum pesuven.\nTry pannu: 'veg items sollu', 'best seller enna?', 'offer enna?', 'biriyani price enna?'";
}
function fdInit(){
  if(document.getElementById("fd-chat-btn")) return;
  document.body.insertAdjacentHTML("beforeend",`<button id="fd-chat-btn" onclick="document.getElementById('fd-chat-box').classList.toggle('open')">💬</button>
  <div id="fd-chat-box"><div class="fd-head"><div><b>🍴 FOODORA Assistant</b><small>● Online - FOODORA pathi mattum pesuven</small></div><button onclick="document.getElementById('fd-chat-box').classList.remove('open')">✕</button></div>
  <div id="fd-msgs"><div class="fd-msg bot">Vanakkam! 🙏 Naan FOODORA Assistant.\nEnna saapidanum? Veg ah? Budget enna? Ketru da! 😋</div></div>
  <div class="fd-chips"><button onclick="fdAsk('Best seller enna?')">🏆 Best Seller</button><button onclick="fdAsk('Veg items sollu')">🌱 Veg</button><button onclick="fdAsk('Offer enna?')">🎁 Offers</button><button onclick="fdAsk('100 ku kulla enna irukku?')">💸 Budget</button></div>
  <div class="fd-input"><input id="fd-in" placeholder="FOODORA pathi kelu..." onkeydown="if(event.key=='Enter')fdSend()"><button onclick="fdSend()">Send</button></div></div>`);
}
function fdAsk(t){document.getElementById("fd-in").value=t;fdSend();}
function fdSend(){
  let inp=document.getElementById("fd-in"),v=inp.value.trim();if(!v)return;
  let box=document.getElementById("fd-msgs");
  box.insertAdjacentHTML("beforeend",`<div class="fd-msg me">${v}</div>`);
  inp.value="";
  setTimeout(()=>{box.insertAdjacentHTML("beforeend",`<div class="fd-msg bot">${fdAnswer(v)}</div>`);box.scrollTop=box.scrollHeight;},400);
  box.scrollTop=box.scrollHeight;
}
fdInit();
