const form = document.getElementById("vehicleForm");
const tableBody = document.getElementById("tableBody");
document.addEventListener("DOMContentLoaded", loadRecords);
let isEditMode = false;
let currentEditId = null;

form.addEventListener("submit", (e) => {
    e.preventDefault();

    const vehicleType = document.getElementById("vehicleType").value;
    const vehicleNumber = document.getElementById("vehicleNumber").value.trim();
    const ownerName = document.getElementById("ownerName").value.trim();
    const serviceType = document.getElementById("serviceType").value;
    const serviceDate = document.getElementById("serviceDate").value;
    const remark = document.getElementById("remark").value.trim();

    if (!vehicleType || !vehicleNumber || !ownerName || !serviceType || !serviceDate || !remark) {
        alert("Please fill all required fields!");
        return
    }

    const vehicleNoValidation = /^[A-Z]{2}\d{2}[A-Z]{1,2}\d{4}$/;
    const vehicleErr = document.getElementById("vehicleError");
    if (!vehicleNoValidation.test(vehicleNumber)) {
        // Invalid vehicle number format! Example: MH49AB2509
        vehicleErr.style.display = "block";
        return;
    }
    else {
        vehicleErr.style.display = "none";
    }

    if (isEditMode) {
        const Updaterecord = { vehicleType, vehicleNumber, ownerName, serviceType, serviceDate, remark }
        localStorage.setItem(currentEditId, JSON.stringify(Updaterecord));

        const row = document.getElementById(currentEditId);

        row.innerHTML = `<td class="ml-5 text-center text-gray-200 bg-black/60 p-2">${Updaterecord.vehicleType}</td>
    <td class="ml-5 text-center text-gray-200 bg-black/30 p-2">${Updaterecord.vehicleNumber}</td>
    <td class="ml-5 text-center text-gray-200 bg-black/60 p-2">${Updaterecord.ownerName}</td>
    <td class="ml-5 text-center text-gray-200 bg-black/30 p-2">${Updaterecord.serviceType}</td>
    <td class="ml-5 text-center text-gray-200 bg-black/60 p-2">${Updaterecord.serviceDate}</td>
    <td class="ml-5 text-center text-gray-200 bg-black/30 p-2">${Updaterecord.remark}</td>
    <td class="ml-5 text-center text-gray-200 bg-black/60 p-2"><button onclick="deleteRecord('${currentEditId}')" class="w-25 px-2 text-sm bg-black text-white font-semibold py-2 rounded-xl hover:bg-gray-200 hover:text-black transition duration-200">Delete</button>   <button onclick="editRecord('${currentEditId}')" class="w-25 px-2 text-sm bg-black text-white font-semibold py-2 rounded-xl hover:bg-gray-200 hover:text-black transition duration-200">Edit</button></td>
    `;
        isEditMode = false;
        currentEditId = null;
    }
    else {
        let id = "record: " + Date.now();
        const record = { vehicleType, vehicleNumber, ownerName, serviceType, serviceDate, remark };
        localStorage.setItem(id, JSON.stringify(record));
        addRow(id, record);
    }
    form.reset();
    document.getElementById("submitBtn").innerHTML = "Add Record";

    loadRecords();

})

const addRow = (id, record) => {
    // console.log(id);
    // console.log(record);
    let row = document.createElement("tr");
    row.id = id;

    row.innerHTML = `<td class="ml-5 text-center text-gray-200 bg-black/60 p-2">${record.vehicleType}</td>
    <td class="ml-5 text-center text-gray-200 bg-black/30 p-2">${record.vehicleNumber}</td>
    <td class="ml-5 text-center text-gray-200 bg-black/60 p-2">${record.ownerName}</td>
    <td class="ml-5 text-center text-gray-200 bg-black/30 p-2">${record.serviceType}</td>
    <td class="ml-5 text-center text-gray-200 bg-black/60 p-2">${record.serviceDate}</td>
    <td class="ml-5 text-center text-gray-200 bg-black/30 p-2">${record.remark}</td>
    <td class="ml-5 text-center text-gray-200 bg-black/60 p-2"><button onclick="deleteRecord('${id}')" class="w-25 px-2 text-sm bg-black text-white font-semibold py-2 rounded-xl hover:bg-gray-200 hover:text-black transition duration-200">Delete</button>   <button onclick="editRecord('${id}')" class="w-25 px-2 text-sm bg-black text-white font-semibold py-2 rounded-xl hover:bg-gray-200 hover:text-black transition duration-200">Edit</button></td>
    `;

    tableBody.appendChild(row);
}

function loadRecords() {
    tableBody.innerHTML = "";
    for (let i = 0; i < localStorage.length; i++) {
        // console.log("value of i: " ,i);
        const key = localStorage.key(i);
        if (key.startsWith("record:")) {
            let record = JSON.parse(localStorage.getItem(key));
            addRow(key, record);
        }
    }
}

const deleteRecord = (id) => {
    localStorage.removeItem(id);
    document.getElementById(id).remove();
}

const editRecord = (id) => {
    isEditMode = true;
    currentEditId = id;
    let record = JSON.parse(localStorage.getItem(id));
    document.getElementById("vehicleType").value = record.vehicleType;
    document.getElementById("ownerName").value = record.ownerName;
    document.getElementById("vehicleNumber").value = record.vehicleNumber;
    document.getElementById("serviceType").value = record.serviceType;
    document.getElementById("serviceDate").value = record.serviceDate;
    document.getElementById("remark").value = record.remark;

    document.getElementById("vehicleError").style.display = "none";

    document.getElementById("submitBtn").innerHTML = "Update Record";
}

const SearchRecords = () => {

    const search = document.getElementById("searchInput").value.toLowerCase();
    tableBody.innerHTML = "";

    for (let i = 0; i < localStorage.length; i++) {
        let key = localStorage.key(i);
        console.log("key=", key)
        if (key.startsWith("record:")) {
            let record = JSON.parse(localStorage.getItem(key));

            let searchVehicle = record.vehicleNumber.toLowerCase().includes(search);
            let searchOwner = record.ownerName.toLowerCase().includes(search);

            if (searchVehicle || searchOwner) {
                addRow(key, record);
            }
        }
    }
}

const getAllRecords = () => {
    const search = document.getElementById("searchInput").value.toLowerCase();
    if (search === "") {
        loadRecords();
        return;
    }
}