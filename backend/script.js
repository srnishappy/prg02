let items = [];
let editIndex = -1;

function calculatePreview() {
  const price = parseFloat(document.getElementById('price').value) || 0;
  const qty = parseInt(document.getElementById('qty').value) || 0;
  document.getElementById('previewTotal').innerText = price * qty;
}

function addItem() {
  const name = document.getElementById('productName').value;
  const price = parseFloat(document.getElementById('price').value);
  const qty = parseInt(document.getElementById('qty').value);

  if (!name || price <= 0 || qty <= 0) {
    alert('กรอกข้อมูลให้ครบ');
    return;
  }

  const total = price * qty;
  const item = { name, price, qty, total };

  if (editIndex === -1) {
    items.push(item);
  } else {
    items[editIndex] = item;
    editIndex = -1;
  }

  renderTable();
  clearForm();
}

function renderTable() {
  const table = document.getElementById('itemTable');

  table.innerHTML = `
    <tr>
      <td><input id="productName" class="form-control"></td>
      <td><input id="price" type="number" class="form-control" oninput="calculatePreview()"></td>
      <td><input id="qty" type="number" class="form-control" oninput="calculatePreview()"></td>
      <td id="previewTotal">0</td>
      <td>
        <button class="btn btn-primary btn-sm" onclick="addItem()">Add</button>
      </td>
    </tr>
    `;

  let grandTotal = 0;

  for (let i = 0; i < items.length; i++) {
    table.innerHTML += `
        <tr>
          <td>${items[i].name}</td>
          <td>${items[i].price}</td>
          <td>${items[i].qty}</td>
          <td>${items[i].total}</td>
          <td>
            <button class="btn btn-warning btn-sm" onclick="editItem(${i})">Edit</button>
            <button class="btn btn-danger btn-sm" onclick="deleteItem(${i})">Delete</button>
          </td>
        </tr>
        `;
    grandTotal += items[i].total;
  }

  document.getElementById('grandTotal').innerText = grandTotal;
}

function deleteItem(index) {
  items.splice(index, 1);
  renderTable();
}

function editItem(index) {
  const item = items[index];
  document.getElementById('productName').value = item.name;
  document.getElementById('price').value = item.price;
  document.getElementById('qty').value = item.qty;
  calculatePreview();
  editIndex = index;
}

function clearForm() {
  document.getElementById('productName').value = '';
  document.getElementById('price').value = '';
  document.getElementById('qty').value = '';
  document.getElementById('previewTotal').innerText = 0;
}

function submitOrder() {
  if (items.length === 0) {
    alert('ยังไม่มีรายการสินค้า');
    return;
  }

  const orderData = {
    orderNo: document.getElementById('orderNo').value,
    customerName: document.getElementById('customerName').value,
    phone: document.getElementById('phone').value,
    address: document.getElementById('address').value,
    items: items,
    grandTotal: document.getElementById('grandTotal').innerText,
  };

  fetch('http://localhost:3000/orders', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(orderData),
  })
    .then((res) => res.json())
    .then((data) => {
      alert('บันทึกสำเร็จ');
      items = [];
      renderTable();
    })
    .catch((err) => {
      alert('เชื่อมต่อ Backend ไม่ได้');
      console.error(err);
    });
}
