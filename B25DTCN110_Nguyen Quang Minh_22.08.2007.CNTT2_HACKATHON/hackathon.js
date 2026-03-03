let bookStore = [
    { id: "B01", name: "Dế Mèn Phiêu Lưu Ký", price: 50000, author: "Tô Hoài", category: "Tiểu thuyết" },
    { id: "B02", name: "Đắc Nhân Tâm", price: 75000, author: "Dale Carnegie", category: "Kinh tế" },
    { id: "B03", name: "Nguồn gốc các loài", price: 120000, author: "Charles Darwin", category: "Khoa học" },
    { id: "B04", name: "Đại Việt Sử Ký Toàn Thư", price: 150000, author: "Ngô Sĩ Liên", category: "Lịch sử" }
];

const validCategories = ["Tiểu thuyết", "Kinh tế", "Khoa học", "Lịch sử"];

let choice;

function displayBooks() {
    if (bookStore.length === 0) {
        alert("Kho sách hiện đang trống.");
        return;
    }

    let message = "=== DANH SÁCH SÁCH ===\n";
    message += "ID    | Tên sách                     | Tác giả            | Giá     | Thể loại\n";
    message += "----------------------------------------------------------------\n";
    bookStore.forEach(book => {
        
        let name = book.name.padEnd(28, ' ');
        let author = book.author.padEnd(18, ' ');
        let price = book.price.toString().padEnd(7, ' ');
        let category = book.category;
        message += `${book.id.padEnd(5,' ')} | ${name} | ${author} | ${price} | ${category}\n`;
    });
    alert(message);
}

function addBook(id, name, price, author, category) {
    if (bookStore.some(book => book.id === id)) {
       alert("ID sách đã tồn tại.");
        return;
    }

    if (bookStore.some(book => book.name === name)) {
       alert("Tên sách đã tồn tại.");
        return;
    }

    if (isNaN(price) || price <= 0) {
       alert("Giá không hợp lệ.");
        return;
    }

    if (!validCategories.includes(category)) {
       alert("Thể loại không hợp lệ.");
        return;
    }

    bookStore.push({ id, name, price, author, category });
   alert("Thêm sách thành công!");
}

function deleteBook(name) {
    let index = bookStore.findIndex(book => book.name === name);

    if (index === -1) {
       alert("Không tìm thấy sách.");
        return;
    }

    let confirmDelete = confirm("Bạn có chắc muốn xóa?");
    if (confirmDelete) {
        bookStore.splice(index, 1);
       alert("Xóa thành công!");
    }
}

function updateBook(name, newPrice, newCategory) {
    let book = bookStore.find(book => book.name === name);

    if (!book) {
       alert("Không tìm thấy sách.");
        return;
    }

    if (isNaN(newPrice) || newPrice <= 0) {
       alert("Giá không hợp lệ.");
        return;
    }

    if (!validCategories.includes(newCategory)) {
       alert("Thể loại không hợp lệ.");
        return;
    }

    book.price = newPrice;
    book.category = newCategory;

   alert("Cập nhật thành công!");
}

function findByName(name) {
    let book = bookStore.find(book => book.name === name);

    if (!book) {
        alert("Không tìm thấy sách.");
        return;
    }

    alert(`ID: ${book.id} | Tên: ${book.name} | Tác giả: ${book.author} | Giá: ${book.price} VND | Thể loại: ${book.category}`);
}

function filterByCategory(category) {
    if (!validCategories.includes(category)) {
        alert("Thể loại không hợp lệ.");
        return;
    }

    let results = bookStore.filter(book => book.category === category);
    if (results.length === 0) {
        alert("Không có sách thuộc thể loại này.");
        return;
    }

 
    let message = "=== KẾT QUẢ LỌC ===\n";
    results.forEach(book => {
        message += `ID: ${book.id} | Tên: ${book.name} | Tác giả: ${book.author} | Giá: ${book.price} VND\n`;
    });
    alert(message);
}

function totalValue() {
    let total = bookStore.reduce((sum, book) => sum + book.price, 0);
    alert(`Tổng giá trị kho: ${total} VND`);
}

do {
    choice = +prompt(`
--- QUẢN LÝ KHO HÀNG ---
1. Thêm sách
2. Xóa sách
3. Hiển thị danh sách
4. Cập nhật sách
5. Tìm sách theo tên
6. Lọc theo thể loại
7. Tổng giá trị kho
8. Sắp xếp theo giá
9. Tìm theo khoảng giá
0. Thoát
`);

    switch (choice) {
        case 1:
            addBook(
                prompt("Nhập ID:"),
                prompt("Nhập tên sách:"),
                +prompt("Nhập giá:"),
                prompt("Nhập tác giả:"),
                prompt("Nhập thể loại:")
            );
            break;

        case 2:
            deleteBook(prompt("Nhập tên sách cần xóa:"));
            break;

        case 3:
            displayBooks();
            break;

        case 4:
            updateBook(
                prompt("Nhập tên sách cần cập nhật:"),
                +prompt("Nhập giá mới:"),
                prompt("Nhập thể loại mới:")
            );
            break;

        case 5:
            findByName(prompt("Nhập tên sách cần tìm:"));
            break;

        case 6:
            
            filterByCategory(prompt(`Nhập thể loại (một trong: ${validCategories.join(", ")}):`));
            break;

        case 7:
            totalValue();
            break;

        case 8:

            sortByPrice(prompt("Nhập 'tăng' hoặc 'giảm':"));
            break;

        case 9:
            findByPriceRange(
                +prompt("Nhập giá min:"),
                +prompt("Nhập giá max:")
            );
            break;

        case 0:
           alert("Thoát chương trình.");
            break;

        default:
           alert("Lựa chọn không hợp lệ.");
    }

} while (choice !== 0);