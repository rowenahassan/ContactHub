let contactModal = document.getElementById("contactModal");

let contactImgDiv = document.getElementById("image");
let contactImgInput = document.getElementById("imgInput");
let contactNameInput = document.getElementById("contactName");
let contactPhoneInput = document.getElementById("contactPhone");
let contactEmailInput = document.getElementById("contactEmail");
let contactAddressInput = document.getElementById("contactAddress");
let contactGroupInput = document.getElementById("contactGroup");
let contactNotesInput = document.getElementById("contactNotes");
let contactFavoriteInput = document.getElementById("contactFavorite");
let contactEmergencyInput = document.getElementById("contactEmergency");

let noContactArea = document.getElementById("noContact");

let searchInput = document.getElementById("searchInput");

let updateIndex = null;

function openForm() {
  contactModal.classList.remove("d-none");
  contactModal.classList.add("d-block");
}
function closeForm() {
  contactModal.classList.remove("d-block");
  contactModal.classList.add("d-none");
  clearForm();
}

function showImg(img) {
  const file = img.files[0];
  if (file) {
    contactImgDiv.innerHTML = "";
    let image = document.createElement("img");
    image.src = `./images/${file.name}`;
    image.alt = "Avatar";
    image.classList.add("w-100", "h-100", "object-fit-cover", "rounded-circle");
    contactImgDiv.appendChild(image);
  }
}

let contactList = [];

if (localStorage.getItem("contactList") !== null) {
  contactList = JSON.parse(localStorage.getItem("contactList"));
  noContactArea.classList.add("d-none");
  displayData();
}

if (contactList.length === 0) {
  noContactArea.classList.remove("d-none");
}

function saveContact() {
  // sweetalert Name
  if (contactNameInput.value == "") {
    Swal.fire({
      icon: "error",
      title: "Missing Name",
      text: "Please enter a name for the contact!",
    });
    return;
  }
  if (validationName() === false) {
    Swal.fire({
      icon: "error",
      title: "Invalid Name",
      text: "Name should contain only letters and spaces (2-50 characters)",
    });
    return;
  }
  // sweetalert phone
  if (contactPhoneInput.value == "") {
    Swal.fire({
      icon: "error",
      title: "Missing Phone",
      text: "Please enter a phone number!",
    });
    return;
  }
  if (validationPhone() === false) {
    Swal.fire({
      icon: "error",
      title: "Invalid Phone",
      text: "Please enter a valid Egyptian phone number (e.g., 01012345678 or +201012345678)",
    });
    return;
  }
  let duplicate = duplicatePhone(contactPhoneInput.value);
  if (duplicate) {
    Swal.fire({
      icon: "error",
      title: "Duplicate Phone Number",
      text:
        "A contact with this phone number already exists: " + duplicate.name,
    });
    return;
  }

  // sweetalert email
  if (validationEmail() === false) {
    Swal.fire({
      icon: "error",
      title: "Invalid Email",
      text: "Please enter a valid email address",
    });
    return;
  }

  if (validationName() && validationPhone() && validationEmail()) {
    let contactName = contactNameInput.value;
    let tirmName = contactName.trim();
    let split = tirmName.split(" ");
    let imgName =
      split[0][0].toUpperCase() +
      (split.length > 1 ? split[split.length - 1][0].toUpperCase() : "");

    if (updateIndex !== null && !contactImgInput.files[0]) {
      finalImg = contactList[updateIndex].image;
    } else {
      finalImg = contactImgInput.files[0]
        ? `<img src="./images/${contactImgInput.files[0].name}" alt="${contactNameInput.value}" class="w-100 h-100 object-fit-cover text-black fs-6">`
        : imgName;
    }

    let contact = {
      image: finalImg,
      name: contactNameInput.value,
      phone: contactPhoneInput.value,
      email: contactEmailInput.value,
      address: contactAddressInput.value,
      group: contactGroupInput.value,
      notes: contactNotesInput.value,
      favorite: contactFavoriteInput.checked,
      emergency: contactEmergencyInput.checked,
    };

    // Add Contact
    if (updateIndex == null) {
      contactList.push(contact);
      Swal.fire({
        title: "Added!",
        text: "Contact has been added successfully.",
        icon: "success",
        showConfirmButton: false,
        timer: 1500,
      });
    }
    // Update Contact
    else {
      contactList.splice(updateIndex, 1, contact);
      updateIndex = null;
      Swal.fire({
        title: "Updated!",
        text: "Contact has been updated successfully.",
        icon: "success",
        showConfirmButton: false,
        timer: 1500,
      });
    }

    localStorage.setItem("contactList", JSON.stringify(contactList));

    noContactArea.classList.add("d-none");
    displayData();
    updateStats();
    clearForm();
    closeForm();
  }
}

function duplicatePhone(phone) {
  for (let i = 0; i < contactList.length; i++) {
    if (contactList[i].phone === phone && i !== updateIndex) {
      return contactList[i];
    }
  }
  return null;
}

function clearForm() {
  contactImgInput.value = null;
  contactNameInput.value = null;
  contactPhoneInput.value = null;
  contactEmailInput.value = null;
  contactAddressInput.value = null;
  contactGroupInput.value = "";
  contactNotesInput.value = null;
  contactFavoriteInput.checked = false;
  contactEmergencyInput.checked = false;
  contactImgDiv.innerHTML = `<i class="fa-solid fa-user"></i>`;
}

function returnBox(i) {
  let colorIconImg = !contactList[i].image.includes("<img");
  return `<div class="col px-0 rounded-4 overflow-hidden">
                  <div class="bg-white h-100 d-flex flex-column align-self-stretch">
                  <div class="contact-content p-3">
                    <div class="contact-top d-flex align-items-start">
                      <div class="position-relative flex-shrink-0">
                        <div
                          class="icon-img text-lg radius-12 d-flex align-items-center justify-content-center text-white fw-semibold overflow-hidden"
                          style = "${
                            colorIconImg
                              ? "background-image: linear-gradient(to bottom right in oklab, #615fff, #7f22fe);  box-shadow: 0 1px 3px 0 #0000001a, 0 1px 2px -1px #0000001a;"
                              : ""
                          }"
                        >
                            ${contactList[i].image}
                        </div>
                        <div
                          class="${
                            contactList[i].favorite ? "" : "d-none"
                          } top right position-absolute rounded-circle d-flex align-items-center justify-content-center"
                        >
                          <i class="fa-solid fa-star text-white"></i>
                        </div>
                        <div
                          class="${
                            contactList[i].emergency ? "" : "d-none"
                          } bottom right position-absolute rounded-circle d-flex align-items-center justify-content-center"
                        >
                          <i class="fa-solid fa-heart-pulse text-white"></i>
                        </div>
                      </div>
                      <div class="contact-info pt-1">
                        <h3
                          class="fw-semibold text-base overflow-hidden mb-0"
                        >${contactList[i].name}</h3>
                        <div class="d-flex align-items-center gap-2 mt-1">
                          <div
                            class="icon d-flex align-items-center justify-content-center flex-shrink-0"
                          >
                            <i class="fa-solid fa-phone"></i>
                          </div>
                          <span
                            class="text-sm overflow-hidden"
                          >${contactList[i].phone}</span>
                        </div>
                      </div>
                    </div>
                    <div class="contact-details ${
                      contactList[i].email || contactList[i].address
                        ? ""
                        : "mt-0"
                    }">
                      <div class="${
                        contactList[i].email && contactList[i].address
                          ? "mb-2"
                          : "mb-0"
                      } d-flex align-items-center">
                        <div
                          class="${
                            contactList[i].email ? " " : "d-none"
                          } icon rounded-3 d-flex align-items-center justify-content-center flex-shrink-0"
                        >
                          <i
                            class="fa-solid fa-envelope"
                            style="color: #7f22fe"
                          ></i>
                        </div>
                        <span
                          class="text-sm overflow-hidden"
                        >${contactList[i].email}</span>
                      </div>
                      <div class="d-flex align-items-center">
                        <div
                          class="${
                            contactList[i].address ? " " : "d-none"
                          } icon rounded-3 d-flex align-items-center justify-content-center flex-shrink-0"
                        >
                          <i
                            class="fa-solid fa-location-dot"
                            style="color: #009966"
                          ></i>
                        </div>
                        <span
                          class="text-sm overflow-hidden"
                        >${contactList[i].address}</span>
                      </div>
                    </div>
                    <div class="group d-flex flex-wrap">
                      <span
                        class="${contactList[i].group.toLowerCase()}   ${
    contactList[i].group ? "" : "d-none"
  } d-inline-flex align-items-center px-2 py-1 fw-medium text-capitalize"
                      >${contactList[i].group}</span>
                      <span
                        class="emergency-group ${
                          contactList[i].emergency ? "" : "d-none"
                        } d-inline-flex align-items-center gap-1 px-2 py-1 fw-medium"
                      >
                        <i
                          class="fa-solid fa-heart-pulse"
                          style="font-size: 10px"
                        ></i
                        >Emergency
                      </span>
                    </div>
                  </div>
                  <div
                    class="contact-footer px-3 d-flex align-items-center justify-content-between mt-auto"
                  >
                    <div class="left-side d-flex align-items-center">
                      <a
                        href="tel:${contactList[i].phone}"
                        class="phone-btn rounded-3 d-flex align-items-center justify-content-center"
                        title="Call"
                      >
                        <i class="fa-solid fa-phone text-sm"></i>
                      </a>
                      <a
                        href="mailto:${contactList[i].email}"
                        class="email-btn ${
                          contactList[i].email ? "" : "d-none"
                        } rounded-3 border-0 d-flex align-items-center justify-content-center"
                        title="Email"
                      >
                        <i class="fa-solid fa-envelope text-sm"></i>
                      </a>
                    </div>
                    <div class="right-side d-flex align-items-center">
                      <button
                      onclick=(toggleFav(${i}))
                        class="${
                          contactList[i].favorite ? "fav-hover" : ""
                        } rounded-3 border-0 d-flex align-items-center justify-content-center"
                        title="Favorite"
                        style="${
                          contactList[i].favorite
                            ? "background-color: #fffbeb; color: #ffb900;"
                            : ""
                        }"
                      >
                        <i class="${
                          contactList[i].favorite ? "fa-solid" : "fa-regular"
                        }  fa-star"></i>
                      </button>
                      <button
                      onclick=(toggleEmerg(${i}))
                        class="${
                          contactList[i].emergency ? "emerg-hover" : ""
                        } rounded-3 border-0 d-flex align-items-center justify-content-center"
                        title="Emergency"
                        style="${
                          contactList[i].emergency
                            ? "background-color: #fff1f2; color: #ff2056;"
                            : ""
                        }"
                      >
                        <i class="${
                          contactList[i].emergency
                            ? "fa-solid fa-heart-pulse"
                            : "fa-regular fa-heart"
                        } "></i>
                      </button>
                      <button
                      onclick="updateContact(${i})"
                        class="edit rounded-3 border-0 d-flex align-items-center justify-content-center"
                        title="Edit"
                      >
                        <i class="fa-solid fa-pen text-sm"></i>
                      </button>
                      <button
                      onclick="deleteContact(${i})"
                        class="delete rounded-3 border-0 d-flex align-items-center justify-content-center"
                        title="Delete"
                      >
                        <i class="fa-solid fa-trash text-sm"></i>
                      </button>
                    </div>
                  </div>
                  </div>
                </div>`;
}

function toggleFav(index) {
  contactList[index].favorite = !contactList[index].favorite;
  localStorage.setItem("contactList", JSON.stringify(contactList));
  displayData();
}
function toggleEmerg(index) {
  contactList[index].emergency = !contactList[index].emergency;
  localStorage.setItem("contactList", JSON.stringify(contactList));
  displayData();
}

function displayData() {
  let box = "";

  for (let i = 0; i < contactList.length; i++) {
    box += returnBox(i);
  }

  document.getElementById("rowData").innerHTML = box;

  desktopFavContacts();
  desktopEmergContacts();
  mobileFavContacts();
  mobileEmergContacts();
  updateStats();
}

function deleteContact(index) {
  Swal.fire({
    title: "Delete Contact?",
    text: `Are you sure you want to delete ${contactList[index].name}? This action cannot be undone.`,
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#dc2626",
    cancelButtonColor: "#6b7280",
    confirmButtonText: "Yes, delete it!",
  }).then((result) => {
    if (result.isConfirmed) {
      ///////////////
      contactList.splice(index, 1);

      displayData();
      updateStats();

      localStorage.setItem("contactList", JSON.stringify(contactList));

      if (contactList.length === 0) {
        noContactArea.classList.remove("d-none");
      }
      ///////////////
      Swal.fire({
        title: "Deleted!",
        text: "Contact has been deleted.",
        icon: "success",
        showConfirmButton: false,
        timer: 1500,
      });
    }
  });
}

function updateContact(index) {
  updateIndex = index;

  openForm();

  contactImgDiv.innerHTML = contactList[index].image;
  contactNameInput.value = contactList[index].name;
  contactPhoneInput.value = contactList[index].phone;
  contactEmailInput.value = contactList[index].email;
  contactAddressInput.value = contactList[index].address;
  contactGroupInput.value = contactList[index].group;
  contactNotesInput.value = contactList[index].notes;
  contactFavoriteInput.checked = contactList[index].favorite;
  contactEmergencyInput.checked = contactList[index].emergency;
}

function desktopFavContacts() {
  let box = "";
  let hasFav = false;
  for (i = 0; i < contactList.length; i++) {
    if (contactList[i].favorite) {
      hasFav = true;
      let colorIconImg = !contactList[i].image.includes("<img");
      box += `
      <div
                  class="contacts-info d-flex align-items-center gap-12 radius-12"
                >
                  <div class="flex-shrink-0">
                    <div
                      class="favorites-icon-img text-sm rounded-3 d-flex align-items-center justify-content-center text-white fw-semibold overflow-hidden"
                      style = "${
                        colorIconImg
                          ? "background-image: linear-gradient(to bottom right in oklab, #615fff, #7f22fe);  box-shadow: 0 1px 3px 0 #0000001a, 0 1px 2px -1px #0000001a;"
                          : ""
                      }"
                    >${contactList[i].image}</div>
                  </div>
                  <div class="contact-info">
                    <h4 class="fw-medium text-sm overflow-hidden mb-0">
                      ${contactList[i].name}
                    </h4>
                    <p class="mb-0 text-xs overflow-hidden">${
                      contactList[i].phone
                    }</p>
                  </div>
                  <a
                    href="tel:${contactList[i].phone}"
                    class="flex-shrink-0 rounded-3 d-flex align-items-center justify-content-center"
                  >
                    <i class="fa-solid fa-phone text-xs"></i>
                  </a>
                </div>
      `;
    }
  }
  document.querySelector(".desktop-fav-contacts").innerHTML = box;

  if (hasFav) {
    document.querySelector("aside .no-fav").classList.add("d-none");
  } else {
    document.querySelector("aside .no-fav").classList.remove("d-none");
  }
}

function desktopEmergContacts() {
  let box = "";
  let hasEmerg = false;
  for (i = 0; i < contactList.length; i++) {
    if (contactList[i].emergency) {
      hasEmerg = true;
      let colorIconImg = !contactList[i].image.includes("<img");
      box += `
      <div
                  class="contacts-info d-flex align-items-center gap-12 radius-12"
                >
                  <div class="flex-shrink-0">
                    <div
                      class="emergency-icon-img text-sm rounded-3 d-flex align-items-center justify-content-center text-white fw-semibold overflow-hidden"
                      style = "${
                        colorIconImg
                          ? "background-image: linear-gradient(to bottom right in oklab, #615fff, #7f22fe);  box-shadow: 0 1px 3px 0 #0000001a, 0 1px 2px -1px #0000001a;"
                          : ""
                      }"
                    >
                    ${contactList[i].image}
                    </div>
                  </div>
                  <div class="contact-info">
                    <h4 class="fw-medium text-sm overflow-hidden mb-0">
                      ${contactList[i].name}
                    </h4>
                    <p class="mb-0 text-xs overflow-hidden">${
                      contactList[i].phone
                    }</p>
                  </div>
                  <a
                    href="tel:${contactList[i].phone}"
                    class="flex-shrink-0 rounded-3 d-flex align-items-center justify-content-center"
                  >
                    <i class="fa-solid fa-phone text-xs"></i>
                  </a>
                </div>
      `;
    }
  }
  document.querySelector(".desktop-emerg-contacts").innerHTML = box;

  if (hasEmerg) {
    document.querySelector("aside .no-emerg").classList.add("d-none");
  } else {
    document.querySelector("aside .no-emerg").classList.remove("d-none");
  }
}

function mobileFavContacts() {
  let box = "";
  let hasFav = false;
  for (i = 0; i < contactList.length; i++) {
    if (contactList[i].favorite) {
      hasFav = true;
      let colorIconImg = !contactList[i].image.includes("<img");
      box += `
      <a
                href="tel:${contactList[i].phone}"
                class="col d-flex align-items-center gap-2 p-2 bg-white radius-12"
              >
                <div
                  class="favorites-icon-img flex-shrink-0 text-sm rounded-3 d-flex align-items-center justify-content-center text-white fw-semibold overflow-hidden"
                  style = "${
                    colorIconImg
                      ? "background-image: linear-gradient(to bottom right in oklab, #615fff, #7f22fe);  box-shadow: 0 1px 3px 0 #0000001a, 0 1px 2px -1px #0000001a;"
                      : ""
                  }"
                >${contactList[i].image}</div>
                <div class="contact-info">
                  <h4 class="fw-medium overflow-hidden mb-0">
                    ${contactList[i].name}
                  </h4>
                  <p class="overflow-hidden mb-0">${contactList[i].phone}</p>
                </div>
                <div
                  class="icon-phone rounded-2 d-flex align-items-center justify-content-center flex-shrink-0"
                >
                  <i class="fa-solid fa-phone" style="font-size: 8px"></i>
                </div>
              </a>
      `;
    }
  }
  document.querySelector(".mobile-fav-contacts").innerHTML = box;

  if (hasFav) {
    document.querySelector(".m-fav-emerg .no-fav").classList.add("d-none");
  } else {
    document.querySelector(".m-fav-emerg .no-fav").classList.remove("d-none");
  }
}

function mobileEmergContacts() {
  let box = "";
  let hasEmerg = false;
  for (i = 0; i < contactList.length; i++) {
    if (contactList[i].emergency) {
      hasEmerg = true;
      let colorIconImg = !contactList[i].image.includes("<img");
      box += `
      <a
                href="tel:${contactList[i].phone}"
                class="col d-flex align-items-center gap-2 p-2 bg-white radius-12"
              >
                <div
                  class="emergency-icon-img flex-shrink-0 text-sm rounded-3 d-flex align-items-center justify-content-center text-white fw-semibold overflow-hidden"
                  style = "${
                    colorIconImg
                      ? "background-image: linear-gradient(to bottom right in oklab, #615fff, #7f22fe);  box-shadow: 0 1px 3px 0 #0000001a, 0 1px 2px -1px #0000001a;"
                      : ""
                  }"
                >${contactList[i].image}</div>
                <div class="contact-info">
                  <h4 class="fw-medium overflow-hidden mb-0">
                    ${contactList[i].name}
                  </h4>
                  <p class="overflow-hidden mb-0">${contactList[i].phone}</p>
                </div>
                <div
                  class="icon-phone rounded-2 d-flex align-items-center justify-content-center flex-shrink-0"
                >
                  <i class="fa-solid fa-phone" style="font-size: 8px"></i>
                </div>
              </a>
      `;
    }
  }
  document.querySelector(".mobile-emerg-contacts").innerHTML = box;

  if (hasEmerg) {
    document.querySelector(".m-fav-emerg .no-emerg").classList.add("d-none");
  } else {
    document.querySelector(".m-fav-emerg .no-emerg").classList.remove("d-none");
  }
}

function searchData() {
  let term = searchInput.value;

  let box = "";
  let found = false;
  for (let i = 0; i < contactList.length; i++) {
    if (
      contactList[i].name.toLowerCase().includes(term.toLowerCase()) ||
      contactList[i].email.toLowerCase().includes(term.toLowerCase()) ||
      contactList[i].phone.includes(term)
    ) {
      found = true;
      box += returnBox(i);
    }
  }
  document.getElementById("rowData").innerHTML = box;

  if (found) {
    noContactArea.classList.add("d-none");
  } else {
    noContactArea.classList.remove("d-none");
  }
}

function updateStats() {
  document.getElementById("total").innerText = contactList.length;
  document.getElementById("contactTotal").innerText = contactList.length;

  let favCount = 0;
  let emergCount = 0;

  for (let i = 0; i < contactList.length; i++) {
    if (contactList[i].favorite == true) {
      favCount++;
    }
    if (contactList[i].emergency == true) {
      emergCount++;
    }
  }

  document.getElementById("favorites").innerText = favCount;
  document.getElementById("emergency").innerText = emergCount;
}

function validationName() {
  let msgNameError = document.getElementById("ContactNameError");
  let regex = /^[a-zA-Z\u0600-\u06FF]{1}[a-zA-Z\u0600-\u06FF\s]{1,49}$/;
  let term = contactNameInput.value;

  if (term === "") {
    msgNameError.classList.add("d-none");
    return false;
  }

  if (regex.test(term)) {
    msgNameError.classList.add("d-none");
    contactNameInput.style.borderColor = "#d1d5dc";
    return true;
  } else {
    msgNameError.classList.remove("d-none");
    contactNameInput.style.borderColor = "#fb2c36";
    return false;
  }
}

function validationPhone() {
  let msgPhoneError = document.getElementById("contactPhoneError");
  let regex = /^(\+2)?(010|011|012|015)[0-9]{8}$/;
  let term = contactPhoneInput.value;

  if (term === "") {
    msgPhoneError.classList.add("d-none");
    return false;
  }

  if (regex.test(term)) {
    msgPhoneError.classList.add("d-none");
    contactPhoneInput.style.borderColor = "#d1d5dc";
    return true;
  } else {
    msgPhoneError.classList.remove("d-none");
    contactPhoneInput.style.borderColor = "#fb2c36";
    return false;
  }
}

function validationEmail() {
  let msgEmailError = document.getElementById("contactEmailError");
  let regex = /^[a-zA-Z\d\-_\.\%\+]+@[a-zA-Z\d\-]+(\.[a-zA-Z]{2,})+$/;
  let term = contactEmailInput.value;

  if (term === "") {
    msgEmailError.classList.add("d-none");
    return true;
  }

  if (regex.test(term)) {
    msgEmailError.classList.add("d-none");
    contactEmailInput.style.borderColor = "#d1d5dc";
    return true;
  } else {
    msgEmailError.classList.remove("d-none");
    contactEmailInput.style.borderColor = "#fb2c36";
    return false;
  }
}
