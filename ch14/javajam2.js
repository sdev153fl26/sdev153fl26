let cupAmt;
let textbox = document.getElementById("amountBox");
document.getElementById("mySubmit2").onclick = function() {
  cupAmt = document.getElementById("myCupAmt").value;
  document.getElementById("myPrice").textContent = `Endless Cup Price $ ${cupAmt}`;
  // Create the non-editable <label>
      const newLabel = document.createElement("label");
      newLabel.textContent = myPrice;
      // Append the label and a line break to the area below
      outputArea.appendChild(newLabel);
   //   outputArea.appendChild(document.createElement("br"));
}

function validateForm() {
    const phoneNumber = document.forms[0].myPhone.value
     const regex = /^\d{3}-\d{3}-\d{4}$/;
        if (regex.test(phoneNumber)) {
          return true;
        } else {
          alert(
            "Invalid phone number: include a dash after the area code and a dash after the first 3 digits of the phone number."
          );
          return false;
        }
      }
