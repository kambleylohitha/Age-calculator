function calculateAge() {
  const birthDateInput = document.getElementById("birthDate").value;
  const result = document.getElementById("result");

  if (!birthDateInput) {
    result.innerHTML = "⚠️ Please select your birth date!";
    return;
  }

  const birthDate = new Date(birthDateInput);
  const today = new Date();

  let years = today.getFullYear() - birthDate.getFullYear();
  let months = today.getMonth() - birthDate.getMonth();
  let days = today.getDate() - birthDate.getDate();

  if (days < 0) {
    months--;
    days += new Date(today.getFullYear(), today.getMonth(), 0).getDate();
  }
  if (months < 0) {
    years--;
    months += 12;
  }

  result.innerHTML = `🎉 You are <b>${years}</b> years, <b>${months}</b> months, and <b>${days}</b> days old.`;
}
