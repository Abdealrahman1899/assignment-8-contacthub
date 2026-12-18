var imageInput = document.getElementById("photoInput")
var nameInput = document.getElementById("fullName")
var phoneInput = document.getElementById("phoneNumber")
var emailInput = document.getElementById("emailAddress")
var addressInput = document.getElementById("address")
var groupInput = document.getElementById("group")
var notesInput = document.getElementById("notes")
var FavoriteInput = document.getElementById("isFavorite")
var EmergencyInput = document.getElementById("isEmergency")

var contactList = []

rowData = document.getElementById("rowData")

var getDataFromStorage = localStorage.getItem("contactData")

function AddContact() {
    if (namevalidation() && phonevalidation() && mailvalidation()) {
        var contactData = {
            image: imageInput.files[0] ? "./images/" + imageInput.files[0].name :"./images/Screenshot 2026-12-18 203800.png",
            name: nameInput.value,
            phone: phoneInput.value,
            email: emailInput.value,
            address: addressInput.value,
            group: groupInput.value || "other",
            notes: notesInput.value,
            Fav: FavoriteInput.checked,
            EMg: EmergencyInput.checked
        }
        contactList.push(contactData)
        localStorage.setItem("contactData", JSON.stringify(contactList))
        displayContacts()
        displayFavorites()
        displayEmergency()
        clear();
    }
}

var AddButton = document.getElementById("saveContactBtn")

AddButton.addEventListener("click", AddContact)

function displayContacts() {
    var box = ""
    for (var i = 0; i < contactList.length; i++) {
        box += `
                          <div class="col-md-6">

              <div class="contact-card">
                <div class="contact-header">
                  <div class="contact-avatar">
                    <img src="${contactList[i].image}" alt="" >
                  </div>
                  <div class="contact-info">
                    <h4>${contactList[i].name}</h4>
                  </div>
                </div>
                <div class="contact-details">
                  <div class="contact-detail phone">
                    <i class="fas fa-phone"></i>
                    <span>${contactList[i].phone}</span>
                  </div>
                  <div class="contact-detail email">
                    <i class="fas fa-envelope"></i>
                    <span>${contactList[i].email}</span>
                  </div>
                  <div class="contact-detail address">
                    <i class="fas fa-map-marker-alt"></i>
                    <span>${contactList[i].address}</span>
                  </div>
                </div>
                <div class="contact-tags">
                  <span class="tag other">${contactList[i].group}</span>
                </div>
                <div class="contact-actions">
                  <button class="contact-action call" title="Call">
                    <i class="fas fa-phone"></i>
                  </button>
                  <button class="contact-action email" title="Email">
                    <i class="fas fa-envelope"></i>
                  </button>
                  <button class="contact-action favorite" title="Favorite" onclick = " toggleFav(${i})">
                    <i class="far fa-star"></i>
                  </button>
                  <button class="contact-action emergency" title="Emergency"   onclick = " toggleEmergency(${i})">
                    <i class="far fa-heart"></i>
                  </button>
                  <button class="contact-action" title="Edit"  data-bs-toggle="modal"
        data-bs-target="#addContactModal" onclick= "readyToUpdate(${i})">
                    <i class="fas fa-edit"></i>
                  </button>
                  <button class="contact-action delete" title="Delete" onclick = "deleteContact(${i})">
                    <i class="fas fa-trash"></i>
                  </button>
                </div>
              </div>


                  </div>
        `


    }
    rowData.innerHTML = box

    var contactsCount = document.getElementById("contactsCount")
    contactsCount.innerHTML = contactList.length
    var totalContacts = document.getElementById("totalContacts")
    totalContacts.innerHTML = contactList.length
}
function deleteContact(index) {
    contactList.splice(index, 1)
    displayContacts()
    displayFavorites()
    displayEmergency()
    localStorage.setItem("contactData", JSON.stringify(contactList))
}

var updateIndex = 0

var updateContactBtn = document.getElementById("updateContactBtn")

function readyToUpdate(index) {
    updateIndex = index
    nameInput.value = contactList[index].name
    phoneInput.value = contactList[index].phone
    emailInput.value = contactList[index].email
    addressInput.value = contactList[index].address
    groupInput.value = contactList[index].group
    notesInput.value = contactList[index].notes
    FavoriteInput.checked = contactList[index].Fav
    EmergencyInput.checked = contactList[index].EMg

    updateContactBtn.classList.remove("d-none")
    AddButton.classList.add("d-none")

}

function updateContact() {
    var contactData = {
        image: imageInput.files[0],
        name: nameInput.value,
        phone: phoneInput.value,
        email: emailInput.value,
        address: addressInput.value,
        group: groupInput.value,
        notes: notesInput.value,
        Fav: FavoriteInput.checked,
        EMg: EmergencyInput.checked
    }

    contactList.splice(updateIndex, 1, contactData)
    displayContacts()
    displayFavorites()
    displayEmergency()
    clear()
    localStorage.setItem("contactData", JSON.stringify(contactList))

    updateContactBtn.classList.add("d-none")
    AddButton.classList.remove("d-none")

}

updateContactBtn.addEventListener("click", updateContact)

function clear() {
    imageInput.value = ""
    nameInput.value = ""
    phoneInput.value = ""
    emailInput.value = ""
    addressInput.value = ""
    groupInput.value = ""
    notesInput.value = ""
    FavoriteInput.checked = false
    EmergencyInput.checked = false
}

var searchInput = document.getElementById("searchInput")

function search() {
    var box = ""
    for (var i = 0; i < contactList.length; i++) {
        if (contactList[i].name.toLowerCase().includes(searchInput.value.toLowerCase())) {
            box += `
                          <div class="col-md-6">

              <div class="contact-card">
                <div class="contact-header">
                  <div class="contact-avatar">
                    AL
                  </div>
                  <div class="contact-info">
                    <h4>${contactList[i].name}</h4>
                  </div>
                </div>
                <div class="contact-details">
                  <div class="contact-detail phone">
                    <i class="fas fa-phone"></i>
                    <span>${contactList[i].phone}</span>
                  </div>
                  <div class="contact-detail email">
                    <i class="fas fa-envelope"></i>
                    <span>${contactList[i].email}</span>
                  </div>
                  <div class="contact-detail address">
                    <i class="fas fa-map-marker-alt"></i>
                    <span>${contactList[i].address}</span>
                  </div>
                </div>
                <div class="contact-tags">
                  <span class="tag other">${contactList[i].group}</span>
                </div>
                <div class="contact-actions">
                  <button class="contact-action call" title="Call">
                    <i class="fas fa-phone"></i>
                  </button>
                  <button class="contact-action email" title="Email">
                    <i class="fas fa-envelope"></i>
                  </button>
                  <button class="contact-action favorite" title="Favorite">
                    <i class="far fa-star"></i>
                  </button>
                  <button class="contact-action emergency" title="Emergency">
                    <i class="far fa-heart"></i>
                  </button>
                  <button class="contact-action" title="Edit"  data-bs-toggle="modal"
        data-bs-target="#addContactModal" onclick= "readyToUpdate(${i})">
                    <i class="fas fa-edit"></i>
                  </button>
                  <button class="contact-action delete" title="Delete" onclick = "deleteContact(${i})">
                    <i class="fas fa-trash"></i>
                  </button>
                </div>
              </div>


                  </div>
        `
        }

    }
    rowData.innerHTML = box
}
searchInput.addEventListener("input", search)

var favoritesList = document.getElementById("favoritesList")

function toggleFav(index) {
    contactList[index].Fav = !contactList[index].Fav
    localStorage.setItem("contactData", JSON.stringify(contactList))
    displayContacts()
    displayFavorites()
}
var favoritesCount = document.getElementById("favoritesCount")
function displayFavorites() {
    var favCount = 0
    var box = ""
    for (var i = 0; i < contactList.length; i++) {
        if (contactList[i].Fav) {
            favCount++
            box += `
            <div class="sidebar-contact-card">
              <div class="sidebar-contact-avatar">
                <img src="${contactList[i].image}" alt="" >
              </div>
              <div class="sidebar-contact-info">
                <h5>${contactList[i].name}</h5>
                <p>${contactList[i].phone}</p>
              </div>
            </div>`
        }

    }
    favoritesList.innerHTML = box
    favoritesCount.innerHTML = favCount
}

var emergencyList = document.getElementById("emergencyList")

function toggleEmergency(index) {
    contactList[index].EMg = !contactList[index].EMg
    localStorage.setItem("contactData", JSON.stringify(contactList))
    displayContacts()
    displayEmergency()
}
var emergencyCount = document.getElementById("emergencyCount")
function displayEmergency() {
    var emgCount = 0
    var box = ""
    for (var i = 0; i < contactList.length; i++) {
        if (contactList[i].EMg) {
            emgCount++
            box += `
            <div class="sidebar-contact-card">
              <div class="sidebar-contact-avatar">
                <img src="${contactList[i].image}" alt="" >
              </div>
              <div class="sidebar-contact-info">
                <h5>${contactList[i].name}</h5>
                <p>${contactList[i].phone}</p>
              </div>
            </div>`
        }

    }
    emergencyList.innerHTML = box
    emergencyCount.innerHTML = emgCount
}

function namevalidation() {
    var nameregex = /^[A-Z][a-z ]{1,49}$/
    var nameError = document.getElementById("nameError")
    if (nameregex.test(nameInput.value)) {
        nameInput.classList.add("is-valid")
        nameInput.classList.remove("is-invalid")
        nameError.classList.add("d-none")
        return true
    }
    else {
        nameInput.classList.add("is-invalid")
        nameInput.classList.remove("is-valid")
        nameError.classList.remove("d-none")
        return false
    }

}
nameInput.addEventListener("input", namevalidation)


function phonevalidation() {
    var phoneregex = /^(?:\+20|0020|0)?1[0125][0-9]{8}$/

    var phoneError = document.getElementById("phoneError")
    if (phoneregex.test(phoneInput.value)) {
        phoneInput.classList.add("is-valid")
        phoneInput.classList.remove("is-invalid")
        phoneError.classList.add("d-none")
        return true
    }
    else {
        phoneInput.classList.add("is-invalid")
        phoneInput.classList.remove("is-valid")
        phoneError.classList.remove("d-none")
        return false
    }
}

phoneInput.addEventListener("input", phonevalidation)


function mailvalidation() {
    var emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9-]+(\.[a-zA-Z0-9-]+)*\.[a-zA-Z]{2,}$/
    var mailError = document.getElementById("mailError")
    if (emailRegex.test(emailInput.value)) {
        emailInput.classList.add("is-valid")
        emailInput.classList.remove("is-invalid")
        mailError.classList.add("d-none")
        return true
    }
    else {
        emailInput.classList.add("is-invalid")
        emailInput.classList.remove("is-valid")
        mailError.classList.remove("d-none")
        return false
    }
}
emailInput.addEventListener("input",mailvalidation)

if (getDataFromStorage) {
    contactList = JSON.parse(getDataFromStorage)
    displayContacts()
    displayFavorites()
    displayEmergency()
}