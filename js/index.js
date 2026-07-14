var inputImgs = document.getElementById("imgs");

var inputFullName = document.getElementById("fullname");

var inputPhoneNumber = document.getElementById("PhoneNumber");

var inputEmailAddress = document.getElementById("EmailAddress");

var inputAddress = document.getElementById("Address");

var inputGroup = document.getElementById("Group");

var inputNotes = document.getElementById("Notes");

var btnSave = document.querySelector(".save-btn");

var btnEdit =document.querySelector(".up");
var box =document.querySelector(".box");

var div = document.getElementById("div");

var total =document.getElementById("totel");

var star =document.getElementById("star");




var informtions;

if (localStorage.getItem("list") == null) {
  informtions = [];
} else {
  informtions = JSON.parse(localStorage.getItem("list"));
  display();
}

btnSave.addEventListener("click", addContent);


function addContent() {

if (inputFullName.classList.contains("is-valid")&&
inputPhoneNumber.classList.contains("is-valid")&&
inputEmailAddress.classList.contains("is-valid")&&
inputGroup.classList.contains("is-valid")&&
inputAddress.classList.contains("is-valid")
) {
      var file = inputImgs.files[0];
  if (!file && myIndex != -1) {

    informtions[myIndex].fullName = inputFullName.value;
    informtions[myIndex].phone = inputPhoneNumber.value;
    informtions[myIndex].email = inputEmailAddress.value;
    informtions[myIndex].address = inputAddress.value;
    informtions[myIndex].group = inputGroup.value;
    informtions[myIndex].notes = inputNotes.value;

    localStorage.setItem("list", JSON.stringify(informtions));

    myIndex = -1;

    btnSave.classList.remove("d-none");
    btnEdit.classList.add("d-none");


     Swal.fire({
  title: "Updata sucessfully",
  icon: "success",
  draggable: true
});

    return;
  }

  if (!file) {
    alert("Please select an image");
    return;
  }

  var reader = new FileReader();

  reader.onload = function (e) {

    var img = new Image();

    img.onload = function () {

      var canvas = document.createElement("canvas");
      var ctx = canvas.getContext("2d");

      canvas.width = 150;
      canvas.height = 150;

      ctx.drawImage(img, 0, 0, 150, 150);

      var compressedImage = canvas.toDataURL("image/jpeg", 0.7);

      var people = {
        img: compressedImage,
        fullName: inputFullName.value,
        phone: inputPhoneNumber.value,
        email: inputEmailAddress.value,
        address: inputAddress.value,
        group: inputGroup.value,
        notes: inputNotes.value,
        favorite: false
      };

      if (myIndex == -1) {
        informtions.push(people);
      } else {
        informtions[myIndex] = people;
      }

      localStorage.setItem("list", JSON.stringify(informtions));

      display();
   
      clear();

      myIndex = -1;

      btnSave.classList.remove("d-none");
      btnEdit.classList.add("d-none");

    };

    img.src = e.target.result;
  };

  reader.readAsDataURL(file);


  Swal.fire({
  title: "Data Saved successfully",
  icon: "success",
  draggable: true
});

}
else{
if (!validate(inputFullName)) {
    Swal.fire({
        icon: "error",
        title: "Invalid Name",
        text: "Please check your full name."
    });
    return;
}

if (!validate(inputPhoneNumber)) {
    Swal.fire({
        icon: "error",
        title: "Invalid Phone Number",
        text: "Please check your phone number."
    });
    return;
}

if (!validate(inputEmailAddress)) {
    Swal.fire({
        icon: "error",
        title: "Invalid Email",
        text: "Please check your email address."
    });
    return;
}
if (!validate(inputAddress)) {
    Swal.fire({
        icon: "error",
        title: "address is wrong",
        text: "Please check your  address."
    });
    return;
}



    
}

}






function display() {
  var cat = "";

  for (var i = 0; i < informtions.length; i++) {
    cat += `

    <div class="contact-card bg-white d-flex flex-column rounded-4 shadow-sm overflow-hidden">

        <!-- Card Body -->
        <div class="p-4">

            <div class="d-flex">

                <!-- Avatar -->
                <div class="avatar me-3">
                   <img src="${informtions[i].img}" alt="" class="img-fluid">
                </div>

                <!-- Info -->
                <div class="flex-grow-1">

                    <h4 class="fw-bold mb-3">${informtions[i].fullName}</h4>

                    <div class="info-item mb-2">
                        <span class="icon-box bg-primary-subtle text-primary">
                            <i class="fa-solid fa-phone"></i>
                        </span>

                        <span class="ms-2 text-secondary">
                           ${informtions[i].phone}
                        </span>
                    </div>

                    <div class="info-item mb-2">
                        <span class="icon-box bg-purple">
                            <i class="fa-solid fa-envelope"></i>
                        </span>

                        <span class="ms-2 text-secondary">
                            
                        ${informtions[i].email}
                        </span>
                    </div>

                    <div class="info-item mb-3">
                        <span class="icon-box bg-success-subtle text-success">
                            <i class="fa-solid fa-location-dot"></i>
                        </span>

                        <span class="ms-2 text-secondary">
                         ${informtions[i].address}
                        </span>
                    </div>

                    <span class="badge rounded-pill text-primary bg-primary-subtle px-3 py-2">
                          ${informtions[i].group}
                    </span>

                </div>

            </div>

        </div>

        <!-- Footer -->
        <div class="border-top px-4 py-3 d-flex justify-content-between align-items-center">

            <div>

                <a class="btn btn-success-subtle me-2"  href="tel:${informtions[i].phone}">
                    <i class="fa-solid fa-phone text-success"></i>
                </a>

                <a  class="btn btn-purple"  href="mailto:${informtions[i].email}">
                    <i class="fa-solid fa-envelope text-white"></i>
                </a>

            </div>

            <div>

                <button class="btn btn-link text-secondary">
                    <i class="fa-regular fa-star"></i>
                </button>

                <button class="btn btn-link text-secondary">
                       <i class="fa-regular fa-heart"></i>
                </button>

                <button class="btn btn-link text-secondary" onclick="updateData(${i})">
                    <i class="fa-solid fa-pen"></i>
                </button>

                <button class="btn btn-link text-secondary " onclick="deleteList(${i})">
                    <i class="fa-solid fa-trash"></i>
                </button>

            </div>

        </div>

    </div>
`;
  }
  div.innerHTML = cat;
 updateTotalContacts()
}

function deleteList(i) {
  informtions.splice(i, 1);
  localStorage.setItem("list", JSON.stringify(informtions));
  display();
     updateTotalContacts() ;
}

var searchList = document.querySelector(".search");

searchList.addEventListener("input", search);
function search() {
  var word = searchList.value;

  var cat = "";
  for (var i = 0; i < informtions.length; i++) {
    if (
      informtions[i].fullName.toLowerCase().includes(word.toLowerCase()) ||
      informtions[i].phone.includes(word) ||
      informtions[i].email.toLowerCase().includes(word.toLowerCase())
    ) {
      cat += `

    <div class="contact-card bg-white d-flex flex-column rounded-4 shadow-sm overflow-hidden">

        <!-- Card Body -->
        <div class="p-4">

            <div class="d-flex">

                <!-- Avatar -->
                <div class="avatar me-3">
                   <img src="${informtions[i].img}" alt="" class="img-fluid">
                </div>

                <!-- Info -->
                <div class="flex-grow-1">

                    <h4 class="fw-bold mb-3">${informtions[i].fullName}</h4>

                    <div class="info-item mb-2">
                        <span class="icon-box bg-primary-subtle text-primary">
                            <i class="fa-solid fa-phone"></i>
                        </span>

                        <span class="ms-2 text-secondary">
                           ${informtions[i].phone}
                        </span>
                    </div>

                    <div class="info-item mb-2">
                        <span class="icon-box bg-purple">
                            <i class="fa-solid fa-envelope"></i>
                        </span>

                        <span class="ms-2 text-secondary">
                            
                        ${informtions[i].email}
                        </span>
                    </div>

                    <div class="info-item mb-3">
                        <span class="icon-box bg-success-subtle text-success">
                            <i class="fa-solid fa-location-dot"></i>
                        </span>

                        <span class="ms-2 text-secondary">
                         ${informtions[i].address}
                        </span>
                    </div>

                    <span class="badge rounded-pill text-primary bg-primary-subtle px-3 py-2">
                          ${informtions[i].group}
                    </span>

                </div>

            </div>

        </div>

        <!-- Footer -->
        <div class="border-top px-4 py-3 d-flex justify-content-between align-items-center">

            <div>

                <button class="btn btn-success-subtle me-2">
                    <i class="fa-solid fa-phone text-success"></i>
                </button>

                <button class="btn btn-purple">
                    <i class="fa-solid fa-envelope text-white"></i>
                </button>

            </div>

            <div>

                <button class="btn btn-link text-secondary">
                    <i class="fa-regular fa-star"></i>
                </button>

                <button class="btn btn-link text-secondary">
                    <i class="fa-regular fa-heart"></i>
                </button>

                <button class="btn btn-link text-secondary" onclick="updateData(${i})">
                    <i class="fa-solid fa-pen"></i>
                </button>

                <button class="btn btn-link text-secondary " onclick="deleteList(${i})">
                    <i class="fa-solid fa-trash"></i>
                </button>

            </div>

        </div>

    </div>
`;
    }
  }
  if (cat === "") {
    box.classList.add("d-none")
    div.innerHTML = box.innerHTML ;

  } else { 
    box.classList.add("d-none");

    div.innerHTML = cat;
   

  }
}
var myIndex;


function updateData(index) {

    myIndex=index; 
  inputFullName.value = informtions[index].fullName;
  inputPhoneNumber.value = informtions[index].phone;
  inputEmailAddress.value = informtions[index].email;
  inputAddress.value = informtions[index].address;
  inputGroup.value = informtions[index].group;
  inputNotes.value = informtions[index].notes;

 

  var modal = new bootstrap.Modal(document.getElementById("addContactModal"));

  modal.show();

     btnSave.classList.add("d-none");
   btnEdit.classList.remove("d-none");





}

btnEdit.addEventListener("click", addContent);

function validate(ele) {
    var ragex={
        fullname:/^[A-Za-z ]{1,50}$/i,
        PhoneNumber:/^(\+20|0)?1[0125][0-9]{8}$/,
        EmailAddress: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
        Group:/^(Work|Family|Friends)$/,
        Address:/^[A-Za-z0-9 ]{3,100}$/,
        Notes: /^.{0,200}$/
    };

    
    
    if (ragex[ele.id].test(ele.value) ==true ) {
ele.classList.add("is-valid");
ele.classList.remove("is-invalid");
ele.nextElementSibling.classList.add("d-none");
return true;

}
else{
ele.classList.add("is-invalid");
ele.classList.remove("is-valid");
ele.nextElementSibling.classList.remove("d-none");
return false; 
}


}
 function updateTotalContacts() {
 
     totel.innerHTML = informtions.length;
 }




function clear() {
  inputImgs.value = null;
  inputFullName.value = null;
  inputPhoneNumber.value = null;
  inputEmailAddress.value = null;
  inputAddress.value = null;
  inputGroup.value = null;
  inputNotes.value = null;


  inputFullName.classList.remove("is-valid", "is-invalid");
  inputPhoneNumber.classList.remove("is-valid", "is-invalid");
  inputEmailAddress.classList.remove("is-valid", "is-invalid");
  inputAddress.classList.remove("is-valid", "is-invalid");
  inputGroup.classList.remove("is-valid", "is-invalid");
}
