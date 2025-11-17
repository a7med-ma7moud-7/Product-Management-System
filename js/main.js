let productName = document.getElementById("name");
let price = document.getElementById("price");
let taxes = document.getElementById("taxes");
let ads = document.getElementById("ADS");
let discount = document.getElementById("discount");
let total = document.getElementById("total");
let count = document.getElementById("count");
let category = document.getElementById("category");
let submit = document.getElementById("submit");
let mood = "create";
let ah;

// get total

function getTotal() {
    if (price.value != "") {
        let result = (+price.value + +taxes.value + +ads.value) - +discount.value;
        total.innerHTML = result;
        total.style.background = "#040";
    }else{
        total.innerHTML = "";
        total.style.background = "rgb(168, 4, 4)";
    }
}


//create


if (localStorage.product != null) {
    data = JSON.parse(localStorage.product);
}else {
    data = [];
}

submit.onclick = function(){
    let opj ={
        productName : productName.value.toLowerCase(),
        price : price.value,
        taxes : taxes.value,
        ads : ads.value,
        discount : discount.value,
        total : total.innerHTML,
        count : count.value,
        category : category.value.toLowerCase(),
    }
    if (productName.value != "" && price.value != "" && category.value != "" && opj.count < 100) {
            if (mood === "create") {
                    if(opj.count > 1){
                        for(let i = 0; i < opj.count; i++){
                        data.push(opj);
                    }
                    }else {
                        data.push(opj);
                    }
            }else {
                data[ah] = opj;
                mood = "create";
                submit.innerHTML = "Create";
                count.style.display = "block";
            }
        clearData();
        readData();
        }else {
            alert("Please Fill All Required Fields");
        }


//save in local storage


    localStorage.setItem("product", JSON.stringify(data));
    clearData();
    readData();
}

//clear all

function clearData() {
    productName.value = "";
    price.value = "";
    taxes.value = "";
    ads.value = "";
    discount.value = "";
    total.innerHTML = "";
    total.style.background = "rgb(168, 4, 4)";
    count.value = "";
    category.value = "";
}
//read 

function readData() {
    getTotal();
    let table = "";
    for(let i = 0; i < data.length; i++){
        table += `
        <tr>
            <td>${i}</td>
            <td>${data[i].productName}</td>
            <td>${data[i].price}</td>
            <td>${data[i].taxes}</td>
            <td>${data[i].ads}</td>
            <td>${data[i].discount}</td>
            <td>${data[i].total}</td>
            <td>${data[i].category}</td>
            <td><button onclick= "updateData(${i})" id="update">Update</button></td>
            <td><button onclick= "deleteData(${i})" class="delete">Delete</button></td>
        </tr>
    `;
    }
    document.getElementById("tbody").innerHTML = table;


//count


    let btnDelete = document.getElementById("delete-all");
    if(data.length > 0){
        btnDelete.innerHTML = `<button onclick="deleteall()">Delete All (${data.length})</button>`
    }else{
        btnDelete.innerHTML = "";
    }
}

//delete

function deleteData(i) {
    data.splice(i, 1);
    localStorage.product = JSON.stringify(data);
    readData();
}
function deleteall(){
    localStorage.clear();
    data.splice(0);
    readData();
}

//update

function updateData(i){
    productName.value = data[i].productName;
    price.value = data[i].price;
    taxes.value = data[i].taxes;
    ads.value = data[i].ads;
    discount.value = data[i].discount;
    getTotal();
    count.style.display = "none";
    category.value = data[i].category;
    submit.innerHTML = "Update";
    mood = "update";
    ah = i;
    scroll({
        top:0,
        behavior:"smooth"
    })
    getTotal();
}


//search


let searchMood = "title";
function setsearchMood(id){
    let search = document.getElementById("search");

    if (id === "searchName"){
        searchMood = "title";
        search.placeholder = "Search By Name";
    }else {
        searchMood = "category";
        search.placeholder = "Search By Category";
    }
    search.focus();
    search.value = "";
    readData();
}

function searchData(value) {
    let table = "";
    if (searchMood == "title") {
        for (let i = 0; i < data.length; i++) {
            if (data[i].productName.includes(value.toLowerCase())) {
                table += `
                        <tr>
                            <td>${i}</td>
                            <td>${data[i].productName}</td>
                            <td>${data[i].price}</td>
                            <td>${data[i].taxes}</td>
                            <td>${data[i].ads}</td>
                            <td>${data[i].discount}</td>
                            <td>${data[i].total}</td>
                            <td>${data[i].category}</td>
                            <td><button onclick= "updateData(${i})" id="update">Update</button></td>
                            <td><button onclick= "deleteData(${i})" class="delete">Delete</button></td>
                        </tr>
                        `;
        }
    }
}
    else {
        for (let i = 0; i < data.length; i++) {
            if (data[i].category.includes(value.toLowerCase())) {
                table += `
                        <tr>
                            <td>${i}</td>
                            <td>${data[i].productName}</td>
                            <td>${data[i].price}</td>
                            <td>${data[i].taxes}</td>
                            <td>${data[i].ads}</td>
                            <td>${data[i].discount}</td>
                            <td>${data[i].total}</td>
                            <td>${data[i].category}</td>
                            <td><button onclick= "updateData(${i})" id="update">Update</button></td>
                            <td><button onclick= "deleteData(${i})" class="delete">Delete</button></td>
                        </tr>
                        `;
            }
        }
    }
    document.getElementById("tbody").innerHTML = table;
}

readData();