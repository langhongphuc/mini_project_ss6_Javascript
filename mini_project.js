let libraries = ["Toán", "Văn", "Anh"];
const ADMIN = "admin";
const PASSWORD = "12345";
let loginCount = 0;
let isLogin = false;

while (loginCount < 3) {
    let userName = prompt("Nhập tên đăng nhập:");
    let password = prompt("Nhập mật khẩu:");

    if (userName === ADMIN && password === PASSWORD) {
        alert("Đăng nhập thành công !!!");
        isLogin = true;
        break;
    } else {
        loginCount++;
        alert("Sai tài khoản hoặc mật khẩu !!!");
    }
}

if (!isLogin) {
    alert("Tài khoản đã bị khóa");
} else {
    let running = true;

    while (running) {
        let choice = prompt(
            "-----MENU QUẢN LÍ THƯ VIỆN-----\n" +
            "1. Nhập thêm lô sách\n" +
            "2. Hiển thị danh sách sách\n" +
            "3. Tìm kiếm sách\n" +
            "4. Cập nhật tên sách\n" +
            "5. Đảo ngược kệ sách\n" +
            "6. Nhập kho từ chi nhánh khác\n" +
            "0. Thoát" 
        );

        switch (choice) {
            case "1": {
                let bookName = prommpt("Nhập tên sách:");
                if (!bookName) {
                    break;
                }

                let books = bookName.split(",");
                let count = 0;

                for (let book of books) {
                    let cleanBook = book.trim();
                    if (cleanBook !== "") {
                        libraries.push(cleanBook);
                        count++;
                    }
                }

                alert(`Đã thêm ${count} cuốn sách vào kho`);
                break;
            }

            case "2": {
                console.log("-----DANH SÁCH SÁCH-----");
                for (let i = 0; i < libraries.length; i++) {
                    console.log(`${i + 1}. ${libraries[i]}`);
                }
                break;
            }

            case "3": {
                let keyword = prompt("Nhập tên sách cần tìm:");
                if (!keyword) {
                    break;
                }

                let index = -1;
                for (let i = 0; i < libraries.length; i++) {
                    if (libraries[i].toLowerCase() === keyword.toLowerCase()) {
                        index = i;
                        break;
                    }
                }

                if (index !== -1) {
                    alert(`Tìm thấy tại vị trí ${index}`);
                } else {
                    alert("Không tìm thấy sách");
                }
                break;
            }

            case "4": {
                let oldName = prompt("Nhập tên sách cũ:");
                let newName = prompt("Nhập tên sách mới:");

                if (!oldName || !newName) {
                    break;
                }

                let position = -1;
                for (let i = 0; i < libraries.length; i++) {
                    if (libraries[i].toLowerCase() === oldName.toLowerCase()) {
                        position = i;
                        break;
                    }
                }

                if (position !== -1) {
                    libraries[position] = newName.trim();
                    alert("Cập nhật sách thành công !!!");
                } else {
                    alert("Không tìm thấy sách cần cập nhật !!!");
                }
                break;
            }

            case "5": {
                libraries.reverse();
                console.log("-----KỆ SÁCH ĐẢ0-----");
                for (let index in libraries) {
                    console.log(`${index}: ${libraries[index]}`);
                }
                break;
            }

            case "6": {
                let branchBooks = ["A", "B", "C"];
                libraries = libraries.concat(branchBooks);
                alert("Đã gộp kho sách thành công !!!");
                break;
            }

            case "0":
                alert("Vĩnh biệt !!!");
                running = false;
                break;

            default:
                alert("Lựa chọn không hợp lệ !!!");
        }
    }
}