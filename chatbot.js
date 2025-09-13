function coffeeBot(userInput) {
  userInput = userInput.toLowerCase();

  // Greetings
  if (/(hi|hello|hey|chào|xin chào)/.test(userInput)) {
    return "Hello! Chào mừng bạn đến với BrewTime Coffee ☕. Tôi có thể giúp gì?";
  }

  // Working hours
  if (/hour|open|close|time|giờ/.test(userInput)) {
    return "We’re open Mon–Fri: 7AM–7PM, Sat–Sun: 8AM–5PM.";
  }

  // Menu prices
  if (/espresso/.test(userInput)) return "An Espresso costs $2.50.";
  if (/latte/.test(userInput)) return "A Latte costs $3.50.";
  if (/cappuccino/.test(userInput)) return "A Cappuccino costs $3.75.";
  if (/americano/.test(userInput)) return "An Americano costs $2.75.";
  if (/croissant/.test(userInput)) return "A Croissant costs $2.00.";
  if (/muffin/.test(userInput)) return "A Muffin costs $2.25.";
  if (/bagel/.test(userInput)) return "A Bagel costs $1.75.";

  // Full menu
  if (/menu/.test(userInput)) {
    return `Đây là danh sách trong Menu:
    Đồ uống: Espresso $2.50, Latte $3.50, Cappuccino $3.75, Americano $2.75
    Thức ăn nhẹ: Croissant $2.00, Muffin $2.25, Bagel $1.75`;
  }

  // Goodbye
  if (/(bye|goodbye|see you|tạm biệt)/.test(userInput)) {
    return "Goodbye! Cảm ơn quý khách ☕";
  }

  // Fallback
  return "Xin lỗi, Tôi chỉ có thể hổ trợ bạn với Menu hoặc giờ làm việc. Hãy hỏi: 'Giờ làm việc?' or 'Giá của latte?'";
}

function sendMessage() {
  let inputField = document.getElementById("user-input");
  let userText = inputField.value.trim();
  if (userText === "") return;

  appendMessage("user", userText);
  let botResponse = coffeeBot(userText);
  appendMessage("bot", botResponse);

  inputField.value = "";
}

function appendMessage(sender, text) {
  let chatBody = document.getElementById("chat-body");
  let message = document.createElement("div");
  message.classList.add("message", sender);
  message.innerText = text;
  chatBody.appendChild(message);
  chatBody.scrollTop = chatBody.scrollHeight;
}
