let phoneBooks = [];
function addPhoneBook(name, phone) {
    phoneBooks.push({ name, phone });
}

function displayPhoneBooks() {
    phoneBooks.forEach(phoneBook => {
        console.log(`Tên: ${phoneBook.name}, Số điện thoại: ${phoneBook.phone}`);
    });
}

do {
    let choice = prompt("Chọn chức năng:\n1. Thêm danh bạ\n2. Hiển thị danh bạ\n3. Thoát");
    switch (choice) {
        case '1':
            let name = prompt("Nhập tên:");
            let phone = prompt("Nhập số điện thoại:");
            addPhoneBook(name, phone);
            break;
        case '2':
            displayPhoneBooks();
            break;
        case '3':
            console.log("Thoát chương trình.");
            break;
        default:
            console.log("Lựa chọn không hợp lệ. Vui lòng thử lại.");
    } 
} while (choice !== '3');
