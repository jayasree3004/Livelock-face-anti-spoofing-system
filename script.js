const enrolledUsers = [];
const maxUsers = 5;

// Start camera
navigator.mediaDevices.getUserMedia({ video: true })
  .then(stream => {
    document.getElementById('camera').srcObject = stream;
  })
  .catch(err => {
    alert('Camera access denied: ' + err);
  });

// Enroll a new user
document.getElementById('enrollBtn').addEventListener('click', () => {
  const name = document.getElementById('userName').value.trim();
  const photoInput = document.getElementById('userPhoto');

  if (!name || photoInput.files.length === 0) {
    alert("Please enter name and select a photo.");
    return;
  }
  if (enrolledUsers.length >= maxUsers) {
    alert("Max 5 users reached!");
    return;
  }

  const reader = new FileReader();
  reader.onload = () => {
    enrolledUsers.push({ name, photo: reader.result });
    updateUserList();
    document.getElementById('userName').value = "";
    photoInput.value = "";
  };
  reader.readAsDataURL(photoInput.files[0]);
});

function updateUserList() {
  const list = document.getElementById('userList');
  list.innerHTML = "";
  enrolledUsers.forEach(u => {
    const li = document.createElement('li');
    li.textContent = u.name;
    list.appendChild(li);
  });
}

// Simulate face scan + anti-spoofing
document.getElementById('scanBtn').addEventListener('click', () => {
  const result = document.getElementById('result');

  if (enrolledUsers.length === 0) {
    result.textContent = "No authorized users enrolled!";
    result.style.color = "red";
    return;
  }

  result.textContent = "Scanning...";
  result.style.color = "black";

  setTimeout(() => {
    // Simulate a random person trying to access
    const random = Math.random();
    const isAuthorized = random < 0.5; // 50% chance for demo
    const spoofDetected = random > 0.8; // 20% chance of spoof attempt

    if (spoofDetected) {
      result.textContent = "⚠️ Spoof attack detected! Vehicle locked. Alert sent!";
      result.style.color = "red";
      sendAlert();
    } else if (isAuthorized) {
      const user = enrolledUsers[Math.floor(Math.random() * enrolledUsers.length)];
      result.textContent = `✅ Access Granted to ${user.name}. You can insert the key.`;
      result.style.color = "green";
    } else {
      result.textContent = "❌ Unauthorized person detected. Vehicle locked. Alert sent!";
      result.style.color = "red";
      sendAlert();
    }
  }, 2000);
});

function sendAlert() {
  console.log("🔔 Notification: Unauthorized access attempt detected!");
  alert("Notification sent to all authorized users!");
}
