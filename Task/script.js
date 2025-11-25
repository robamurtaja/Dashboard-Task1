const modalBg = document.getElementById("modalBg");
const addUserBtn = document.getElementById("addUserBtn");
const closeModal = document.getElementById("closeModal");
const saveUser = document.getElementById("saveUser");
const usernameInput = document.getElementById("usernameInput");
const userTable = document.getElementById("userTable");

addUserBtn.onclick = () => {
  modalBg.style.display = "flex";
};

closeModal.onclick = () => {
  modalBg.style.display = "none";
  usernameInput.value = "";
};

modalBg.onclick = (e) => {
  if (e.target === modalBg) {
    modalBg.style.display = "none";
    usernameInput.value = "";
  }
};

saveUser.onclick = () => {
  const name = usernameInput.value.trim();

  if (name !== "") {
    const rowCount = userTable.rows.length;
    const row = userTable.insertRow();
    row.insertCell(0).innerText = rowCount;
    row.insertCell(1).innerText = name;

    usernameInput.value = "";
    modalBg.style.display = "none";
  }
};