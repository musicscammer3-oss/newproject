// FORM SUBMIT
let form = document.getElementById("form");

if(form){
form.addEventListener("submit", function(e){
    e.preventDefault();

    let product = document.getElementById("product").value;
    let type = document.getElementById("type").value;
    let desc = document.getElementById("desc").value;
    let shop = document.getElementById("shop").value;
    let area = document.getElementById("area").value;

    if(product=="" || desc=="" || shop=="" || area==""){
        alert("Fill all fields");
        return;
    }

    let complaint = {product, type, desc, shop, area};

    let data = JSON.parse(localStorage.getItem("complaints")) || [];
    data.push(complaint);

    localStorage.setItem("complaints", JSON.stringify(data));

    document.getElementById("msg").innerText="Complaint Submitted ✅";

    form.reset();
});
}

// LOAD DATA
let table = document.getElementById("data");

if(table){
let data = JSON.parse(localStorage.getItem("complaints")) || [];

data.forEach((c,i)=>{
    let row = `<tr>
    <td>${c.product}</td>
    <td>${c.type}</td>
    <td>${c.desc}</td>
    <td>${c.shop}</td>
    <td>${c.area}</td>
    <td><button onclick="del(${i})">Delete</button></td>
    </tr>`;
    table.innerHTML += row;
});
}

// DELETE
function del(i){
    let data = JSON.parse(localStorage.getItem("complaints")) || [];
    data.splice(i,1);
    localStorage.setItem("complaints", JSON.stringify(data));
    location.reload();
}