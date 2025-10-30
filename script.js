document.getElementById("address-form").addEventListener("submit", function(e) {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const street = document.getElementById("street").value.trim();
  const city = document.getElementById("city").value.trim();
  const state = document.getElementById("state").value.trim();
  const pincode = document.getElementById("pincode").value.trim();
  const confirmation = document.getElementById("confirmation");

  if (!name || !phone || !street || !city || !state || !pincode) {
    alert("All fields are required.");
    return;
  }

  if (!/^\d{10}$/.test(phone)) {
    alert("Phone number must be exactly 10 digits.");
    return;
  }

  if (!/^\d{6}$/.test(pincode)) {
    alert("Pincode must be exactly 6 digits.");
    return;
  }

  const address = {
    name,
    phone,
    street,
    city,
    state,
    pincode
  };

  localStorage.setItem("shippingAddress", JSON.stringify(address));
  confirmation.textContent = "✅ Address saved successfully!";
});
