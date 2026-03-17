// let products = [
//   {
//     id: 1,
//     name: "Khô gà",
//     category: "Thực phẩm",
//     price: 18000,
//     description: "Bã mía",
//   },
//   {
//     id: 2,
//     name: "Mực Cao Bằng",
//     category: "Thực phẩm",
//     price: 200000,
//     description: "Mực ống Cao Bằng",
//   },
//   {
//     id: 3,
//     name: "Bình nước Mixi Gaming",
//     category: "Đồ gia dụng",
//     price: 50000,
//     description: "Bình nước 20l",
//   },
// ];

// localStorage.setItem("products", JSON.stringify(products));
let products = JSON.parse(localStorage.getItem("products")) || [];
// console.log(data);

let inputSearch = document.getElementById(`searchInput`);
inputSearch.addEventListener("input", (e) => {
  //   e.preventDefault();
  let productFiltered = products.filter((product) =>
    product.name.toLowerCase().includes(inputSearch.value.toLowerCase()),
  );
  console.log(productFiltered);
});
let selectCategory = document.getElementById(`filterCategory`);
console.log(selectCategory);

selectCategory.addEventListener(`change`, (e) => {
  e.preventDefault();
  console.log(selectCategory.value);
  let filterCategory = products.filter(
    (product) => product.category === selectCategory.value,
  );
  console.log(filterCategory);
});


function generateId() {
  let maxId = 0;
  for (let i = 0; i < products.length; i++) {
    if (products[i].id > maxId) {
      maxId = products[i].id;
    }
  }
  return maxId + 1;
}

function renderProduct() {
  let str = "";
  for (let i = 0; i < products.length; i++) {
    str += `<tr>
                <td>${products[i].id}</td>
                <td><strong>${products[i].name}</strong></td>
                <td>${products[i].category}</td>
                <td class="price">${products[i].price}</td>
                <td class="quantity">${products[i].quantity}</td>
                <td class="description">${products[i].description}</td>
                <td>
                  <div class="action-buttons">
                    <button class="btn-edit" onclick="editProduct(${products[i].id})">
                      ✏️ Sửa
                    </button>
                    <button class="btn-delete" onclick="deleteProduct(event,${products[i].id})">
                      🗑️ Xóa
                    </button>
                  </div>
                </td>
              </tr>`
  }
  document.getElementById("productTableBody").innerHTML = str;
  document.getElementById("totalProducts").innerHTML = products.length;
  document.getElementById("totalValue").innerHTML = products.reduce((acc, el) => {
    return acc + el.price
  }, 0);
  document.getElementById("totalQuantity").innerHTML = products.reduce((acc, el) => {
    return acc + el.quantity;
  }, 0);
}
renderProduct();







function addProduct(e) {
  e.preventDefault();
  let newId = generateId();
  let newName = document.getElementById("productName").value;
  let newCategory = document.getElementById("productCategory").value;
  let newPrice = document.getElementById("productPrice").value;
  let newQuantity = document.getElementById("productQuantity").value;
  let newDescription = document.getElementById("productDescription").value;

  let newProduct = {
    id: generateId(),
    name: newName,
    category: newCategory,
    price: Number(newPrice),
    quantity: Number(newQuantity),
    description: newDescription,

  };
  products.push(newProduct);
  localStorage.setItem("products", JSON.stringify(products));
  renderProduct();

  document.getElementById("productForm").reset();
}

function deleteProduct(e, newId) {
  e.preventDefault();
  let indexProduct = products.findIndex((product) => product.id == newId);
  if (indexProduct == -1) {
    alert("sản phẩm không tồn tại");
  } else {
    if (confirm("Bạn có chắc chắn muốn xóa sản phẩm không")) {
      products.splice(indexProduct, 1);
      alert("Xóa thành công");
    }
  }
  localStorage.setItem("products", JSON.stringify(products));
  renderProduct();

}

function clearAllProducts() {
  if (products.length === 0) {
    alert("Không có sản phẩm để xóa!");
    return;
  }

  if (confirm("Bạn có chắc chắn muốn xóa TẤT CẢ sản phẩm không?")) {
    products = [];

    localStorage.removeItem("products");

    renderProduct();

    alert("Đã xóa toàn bộ sản phẩm!");
  }
}

function editProduct(id) {
  let product = products.find(p => p.id == id);

  if (!product) {
    alert("Không tìm thấy sản phẩm");
    return;
  }


  document.getElementById("productName").value = product.name;
  document.getElementById("productCategory").value = product.category;
  document.getElementById("productPrice").value = product.price;
  document.getElementById("productQuantity").value = product.quantity;
  document.getElementById("productDescription").value = product.description;

  editingId = id;


  document.getElementById("submitBtn").style.display = "none";
  document.getElementById("cancelBtn").style.display = "inline-block";
  document.getElementById("updateBtn").style.display = "inline-block";
}
