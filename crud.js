var pNameIn = document.getElementById('productName');
var pPriceIn = document.getElementById('productPrice');
var pCategoryIn = document.getElementById('productCategory');
var pDescIn = document.getElementById('productDesc');
var dataElm = document.getElementById('data');
var toastElm = document.getElementById('toast');
var bootstraptoast= new bootstrap.Toast(toastElm, {delay:1000});
var toastBodyElm = document.getElementById('toastBody');
var addBtnElm = document.getElementById('addBtn');
var updateBtnElm = document.getElementById('updateBtn');
var searchInput = document.getElementById('searchInput');
var productImageIn = document.getElementById('productImage');

var productList = [];
if(localStorage.getItem("productlist")==null)
{
    productList = [];
}
else
{
    productList = JSON.parse(localStorage.getItem("productlist"));
}
displayProductList();
function addProduct() {
    if (pNameIn.value==""||pPriceIn.value==""||pCategoryIn.value==""||pDescIn.value=="") {
        showtoast("Please Fill all the fields");
        return;
    }
    // Ternary Operator
    var imageName = productImageIn.files[0] ? productImageIn.files[0].name : "Beauty Of Nature.jpg" ;
    // Optional Chaining
    var imageName = productImageIn.files[0] ?.name || "Beauty Of Nature.jpg" ;
    var product = {
        name : pNameIn.value ,
        price : pPriceIn.value ,
        category : pCategoryIn.value ,
        desc : pDescIn.value ,
        image : "./imgs/"+imageName
    }
    productList.push(product);
    clearForm();
    displayProductList();
    localStorage.setItem("productlist",JSON.stringify(productList))
    showtoast("Product added successfully");
    
}

function clearForm() {
    pNameIn.value = "";
    pPriceIn.value = "";
    pCategoryIn.value = "";
    pDescIn.value = "";
}
var userlist =[
    {
    name :'ahmed',
    age:25,
    country:'Egypt'
},
{
    name :'ali',
    age:22,
    country:'france'
},
{
    name :'magda',
    age:40,
    country:'Colombia'
}
]
var cartona = '';
for (var i = 0; i < userlist.length; i++) {
    cartona += `
    <tr>
    <td>${userlist[i].name}</td>
    <td>${userlist[i].age}</td>
    <td>${userlist[i].country}</td>
    </tr>
    `;
}
document.getElementById('userBody').innerHTML= cartona;
function displayProductList(list) {
    if(!list)
    {
        list=productList;
    }
    if (list.length==0) {
        dataElm.innerHTML = `<h2 class = "text-center text-danger">Empty Products</h2>`
        return;
    }
    var cartona = '<div class="row g-3">';
    for(var i=0;i<list.length;i++)
        {
            // Index in productList, not in the filtered list
            var productIndex = productList.indexOf(list[i]);
            cartona += `
            <div class="col-md-3">
            <div class="inner shadow position-relative">
            <div class="d-flex position-absolute top-0 end-0 m-2">
            <button class="btn p-0" onclick="setUpFormToUpdateProduct(${productIndex})">
            <span class="fa-stack">
            <i class="fa-solid fa-circle text-white fa-stack-2x"></i>
            <i class="fa-solid text-primary fa-pen fa-stack-1x fa-inverse"></i>
            </span>
            </button>
            <button class="btn p-0" onclick="deleteProduct(${productIndex})">
            <span class="fa-stack">
            <i class="fa-solid fa-circle text-white fa-stack-2x"></i>
            <i class="fa-solid text-danger fa-trash fa-stack-1x fa-inverse"></i>
            </span>
            </button>
            </div>
            <img src="${list[i].image}" class="w-100" alt="">
            <div class="p-2">
            <h2>${list[i].name}</h2>
            <div class="d-flex justify-content-between mb-3">
            <span>${list[i].price} $</span>
            <span>${list[i].category}</span>
            </div>
            <p>${list[i].desc}</p>
            </div>
            </div>
            </div>
            `;
        }
        dataElm.innerHTML = cartona + `</div>`;
    }
function showtoast(message) {
    toastBodyElm.innerHTML=message;
    bootstraptoast.show();
}
function deleteProduct(productIndex) {
    console.log("deleted",productIndex);
    productList.splice(productIndex,1);
    // Keep the open edit on the same product
    if (productIndex < currentUpdateIndex) {
        currentUpdateIndex--;
    }
    else if (productIndex == currentUpdateIndex) {
        currentUpdateIndex = -1;
        clearForm();
        toggleActionButtons();
    }
    displayProductList();
    localStorage.setItem('productlist',JSON.stringify(productList));
}
function toggleActionButtons(force) {
    if (updateBtnElm.classList.contains("d-none")|| force=="update") {
        addBtnElm.classList.add("d-none");
        updateBtnElm.classList.remove("d-none");
        return;
    }
    else
    {
        addBtnElm.classList.remove("d-none");
        updateBtnElm.classList.add("d-none");
    }
}
var currentUpdateIndex = -1;
function setUpFormToUpdateProduct(productIndex) {
    currentUpdateIndex = productIndex;
    console.log(productIndex);
    toggleActionButtons("update");
    var product = productList[productIndex];
    pNameIn.value = product.name;
    pPriceIn.value = product.price;
    pCategoryIn.value = product.category;
    pDescIn.value = product.desc;
    window.scrollTo({top:0});
}
function updateProduct() {
    productList[currentUpdateIndex].name = pNameIn.value; 
    productList[currentUpdateIndex].price = pPriceIn.value; 
    productList[currentUpdateIndex].category = pCategoryIn.value; 
    productList[currentUpdateIndex].desc = pDescIn.value; 
    displayProductList();
    localStorage.setItem('productlist',JSON.stringify(productList));
    currentUpdateIndex = -1;
    clearForm();
    toggleActionButtons();
    showtoast("Card Updated Successfully");
}
function searchbyname(term) {
    if (!term) {
        term="";
    }
    var result = [];
    for(var i=0;i<productList.length;i++)
    {
        if (productList[i].name.tolowercase().trim().includes(term.tolowercase().trim())) {
            result.push(productList[i])
        }
    }
    displayProductList(result)
}

function search_by_name() {
    var term = searchInput.value;
    if(!term)
    {
        term='';
    }
    var result = [];
    for(var i=0;i<productList.length;i++)
    {
        var isincluded = productList[i].name.toLowerCase().trim().includes(term.toLowerCase().trim());
        if (isincluded) {
            result.push(productList[i]);
        }
    }
    displayProductList(result);
}