// FOODORA AI Assistant - with Maths + Memory
let lastResult = null;
let lastItemPrice = null;

const menu = {
  "chicken biriyani": 279,
  "veg biriyani": 199,
  "chicken burger": 149,
  "paneer tikka": 199,
  "choco lava cake": 129,
  "chicken fried rice": 199,
  "veg fried rice": 149,
  "butter chicken": 249,
  "paneer butter masala": 219
};

function addMessage(text, sender) {
  const chatBody = document.getElementById('chatBody');
  const div = document.createElement('div');
  div.className = 'msg ' + sender;
  div.innerHTML = text;
  chatBody.appendChild(div);
  chatBody.scrollTop = chatBody.scrollHeight;
}

function toggleChat() {
  const chatWindow = document.getElementById('chatWindow');
  chatWindow.style.display = chatWindow.style.display === 'flex' ? 'none' : 'flex';
}

function sendQuick(text) {
  document.getElementById('chatInput').value = text;
  sendMessage();
}

function sendMessage() {
  const input = document.getElementById('chatInput');
  const text = input.value.trim();
  if (!text) return;
  addMessage(text, 'user');
  input.value = '';
  setTimeout(() => {
    const reply = getBotReply(text);
    addMessage(reply, 'bot');
  }, 500);
}

function getBotReply(msg) {
  const lower = msg.toLowerCase().trim();
  const clean = lower.replace(/[₹,]/g, '').replace(/rs\.?/g, '');

  // 1. MATHS - Direct like 30+20, 30 + 20, 50*2
  let mathMatch = clean.match(/(\d+)\s*([\+\-\*\/x])\s*(\d+)/);
  if (mathMatch) {
    let a = parseFloat(mathMatch[1]);
    let b = parseFloat(mathMatch[3]);
    let op = mathMatch[2];
    let result = 0;
    if (op === '+') result = a + b;
    if (op === '-') result = a - b;
    if (op === '*' || op === 'x') result = a * b;
    if (op === '/') result = a / b;
    lastResult = result;
    return `✅ ${a} ${op} ${b} = <b>${result}</b><br>Enna? Vera ethavathu add / subtract pannanuma?`;
  }

  // 2. MEMORY MATHS - "add 20", "plus 10", "add 20 to it", "20 add pannu"
  let addMatch = clean.match(/(?:add|plus|koodu|\+)\s*(\d+)/) || clean.match(/(\d+)\s*(?:add|plus|koodu)/);
  if (addMatch && lastResult !== null) {
    let val = parseFloat(addMatch[1]);
    let result = lastResult + val;
    let old = lastResult;
    lastResult = result;
    return `✅ ${old} + ${val} = <b>${result}</b><br>Nyabagam irukku la! Vera enna pannanum?`;
  }

  // 3. MEMORY - "subtract 10", "minus 5"
  let subMatch = clean.match(/(?:subtract|minus|kurai|reduce|-)\s*(\d+)/);
  if (subMatch && lastResult !== null) {
    let val = parseFloat(subMatch[1]);
    let result = lastResult - val;
    let old = lastResult;
    lastResult = result;
    return `✅ ${old} - ${val} = <b>${result}</b>`;
  }

  // 4. MEMORY - "multiply 2", "multiply by 3"
  let mulMatch = clean.match(/(?:multiply|perukku|\*|x)\s*(?:by\s*)?(\d+)/);
  if (mulMatch && lastResult !== null) {
    let val = parseFloat(mulMatch[1]);
    let result = lastResult * val;
    let old = lastResult;
    lastResult = result;
    return `✅ ${old} × ${val} = <b>${result}</b>`;
  }

  // 5. MEMORY - "divide by 2"
  let divMatch = clean.match(/(?:divide|vagu)\s*(?:by\s*)?(\d+)/);
  if (divMatch && lastResult !== null) {
    let val = parseFloat(divMatch[1]);
    let result = lastResult / val;
    let old = lastResult;
    lastResult = result;
    return `✅ ${old} ÷ ${val} = <b>${result}</b>`;
  }

  // 6. If user says "add 20" but no lastResult
  if (clean.includes('add') || clean.includes('plus')) {
    return `Ethukku add pannanum da? Muthalla oru kanakku sollu, example: <b>30+20</b> nu type pannu, approm <b>add 20</b> nu sollu, naan nyabagam vechu pannuren!`;
  }

  // 7. FOOD MENU - Old features
  if (lower.includes('best') || lower.includes('seller') || lower.includes('popular')) {
    return `🔥 <b>Best Sellers:</b><br>1. Chicken Biriyani - ₹279<br>2. Butter Chicken - ₹249<br>3. Choco Lava Cake - ₹129<br><br>Ethu venum? Vilaya kooti kaatava? Example: <b>2 Biriyani + Cake</b>`;
  }
  if (lower.includes('veg')) {
    return `🥦 <b>Veg Items:</b><br>• Veg Biriyani - ₹199<br>• Veg Fried Rice - ₹149<br>• Paneer Butter Masala - ₹219<br>• Paneer Tikka - ₹199`;
  }
  if (lower.includes('offer') || lower.includes('discount')) {
    return `🎉 <b>Offers:</b><br>• FLAT50 - 50% OFF<br>• BUY1GET1 on Burgers<br>• Free Delivery above ₹499`;
  }
  if (lower.includes('budget') || lower.includes('cheap') || lower.includes('low')) {
    return `💰 <b>Under ₹150:</b><br>• Choco Lava Cake - ₹129<br>• Chicken Burger - ₹149<br>• Veg Fried Rice - ₹149`;
  }
  if (lower.includes('hi') || lower.includes('hello') || lower.includes('hey')) {
    return `Hi da! 👋 Naan FOODORA Assistant! Enkitta food kekalam, kanakku kooda kekalam! <b>30+20</b> nu try pannu paakalam!`;
  }
  if (lower.includes('price') || lower.includes('rate') || lower.includes('cost') || lower.includes('vilai')) {
    for (let item in menu) {
      if (lower.includes(item)) {
        lastItemPrice = menu[item];
        return `🍽️ <b>${item}</b> - ₹${menu[item]}<br>Ethana venum? <b>2 + ${menu[item]}</b> nu kekalam!`;
      }
    }
    return `Enna item oda price venum da? Example: <b>Chicken Biriyani price</b>`;
  }

  return `Puriyala da 😅<br>Try pannu:<br>• <b>30+20</b> - Maths<br>• <b>Best Seller</b> - Food<br>• <b>Offers</b> - Discount`;
}

// Enter key
document.addEventListener('DOMContentLoaded', () => {
  const input = document.getElementById('chatInput');
  if (input) {
    input.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') sendMessage();
    });
  }
});
