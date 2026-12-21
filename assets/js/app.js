const cl = console.log;
const artistForm = document.getElementById("artistForm");
const fnameControl = document.getElementById("fname");
const lnameControl = document.getElementById("lname");
const emailControl = document.getElementById("email");
const contactControl = document.getElementById("contact");
const artTypeControl = document.getElementById("artType");
const experienceControl = document.getElementById("experience");
const artistList = document.getElementById("artistList");

const submitBtn = document.getElementById("submitBtn");
const updateBtn = document.getElementById("updateBtn");


// Database

let artistArr = [];

if (localStorage.getItem("artistArr")) {
    artistArr = JSON.parse(localStorage.getItem("artistArr"));
}


// Save data

function saveTolocalstorage() {
    localStorage.setItem("artistArr", JSON.stringify(artistArr));
}


// Read functionality

function createList(arr) {

    let result = "";

    arr.forEach(ele => {

        result += `
        <li class="list-group-item mb-3" id="${ele.artistID}">

            <div class="d-flex justify-content-between">

                <div>

                    <h5>${ele.fname} ${ele.lname}</h5>

                    <p class="mb-1">
                        <strong>Email:</strong> ${ele.email}
                    </p>

                    <p class="mb-1">
                        <strong>Contact:</strong> ${ele.contact}
                    </p>

                    <p class="mb-1">
                        <strong>Art Type:</strong> ${ele.artType}
                    </p>

                    <p class="mb-1">
                        <strong>Experience:</strong> ${ele.experience}
                    </p>

                </div>

                <div>

                    <button type="button" class="btn btn-info"
                    data-id="${ele.artistID}" onclick="onEdit(this)">Edit</button>

                    <button type="button" class="btn btn-danger"
                    data-id="${ele.artistID}" onclick="onRemove(this)">Remove</button>

                </div>

            </div>

        </li>`;

    });

    artistList.innerHTML = result;
}

createList(artistArr);


// Add functionality

function onartistArr(eve) {

    eve.preventDefault();

    let artistObj = {

        fname: fnameControl.value,
        lname: lnameControl.value,
        email: emailControl.value,
        contact: contactControl.value,
        artType: artTypeControl.value,
        experience: experienceControl.value,

        artistID: crypto.randomUUID()

    };

    artistArr.push(artistObj);

    localStorage.setItem("artistArr", JSON.stringify(artistArr));
    //  saveTolocalstorage()
    
    createList(artistArr);

    artistForm.reset();

    Swal.fire({
        title: "Artist added successfully!",
        icon: "success",
        timer: 3000
    });

}

artistForm.addEventListener("submit", onartistArr);


// Edit functionality

function onEdit(ele) {

    let EDIT_ID = ele.dataset.id;

    let EDIT_OBJ = artistArr.find(artist => {
        return artist.artistID === EDIT_ID;
    });

    fnameControl.value = EDIT_OBJ.fname;
    lnameControl.value = EDIT_OBJ.lname;
    emailControl.value = EDIT_OBJ.email;
    contactControl.value = EDIT_OBJ.contact;
    artTypeControl.value = EDIT_OBJ.artType;
    experienceControl.value = EDIT_OBJ.experience;

    submitBtn.classList.add("d-none");
    updateBtn.classList.remove("d-none");

    fnameControl.setAttribute("data-edit-id", EDIT_ID);

}


// Update functionality

function onArtistUpdate() {

    let UPDATE_ID = fnameControl.getAttribute("data-edit-id");

    let UPDATED_OBJ = artistArr.find(artist => {
        return artist.artistID === UPDATE_ID;
    });

    UPDATED_OBJ.fname = fnameControl.value;
    UPDATED_OBJ.lname = lnameControl.value;
    UPDATED_OBJ.email = emailControl.value;
    UPDATED_OBJ.contact = contactControl.value;
    UPDATED_OBJ.artType = artTypeControl.value;
    UPDATED_OBJ.experience = experienceControl.value;

    localStorage.setItem("artistArr", JSON.stringify(artistArr));

    artistForm.reset();

    updateBtn.classList.add("d-none");
    submitBtn.classList.remove("d-none");

    fnameControl.removeAttribute("data-edit-id");

    createList(artistArr);

    Swal.fire({
        title: "Artist updated successfully!",
        icon: "success",
        timer: 3000
    });

}

updateBtn.addEventListener("click", onArtistUpdate);


// Remove functionality

function onRemove(ele) {

    let getconfirm = confirm("Are you sure?");

    if (getconfirm) {

        let REMOVE_ID = ele.dataset.id;

        let removeIndex = artistArr.findIndex(artist => {
            return artist.artistID === REMOVE_ID;
        });

        if (removeIndex !== -1) {
            artistArr.splice(removeIndex, 1);
        }

        localStorage.setItem("artistArr", JSON.stringify(artistArr));

        createList(artistArr);

        Swal.fire({
            title: "Artist removed successfully!",
            icon: "success",
            timer: 3000
        });

    }

}