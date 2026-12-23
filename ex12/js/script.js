function thuTrongTuan(ngay) {
    const cacThu = ["Chủ Nhật", "Thứ Hai", "Thứ Ba", "Thứ Tư", "Thứ Năm", "Thứ Sáu", "Thứ Bảy"];
    return cacThu[ngay];
}

function inLich(event) {
    if (event) {
        event.preventDefault();
    }

    const d = parseInt(document.getElementById("inputDay").value, 10);
    const m = parseInt(document.getElementById("inputMonth").value, 10);
    const y = parseInt(document.getElementById("inputYear").value, 10);

    const date = new Date(y, m - 1, d);
    const hopLe =
        !Number.isNaN(d) &&
        !Number.isNaN(m) &&
        !Number.isNaN(y) &&
        date.getFullYear() === y &&
        date.getMonth() === m - 1 &&
        date.getDate() === d;

    if (!hopLe) {
        document.getElementById("weekday").textContent = "Ngày không hợp lệ";
        return;
    }

    document.getElementById("year").textContent = y;
    document.getElementById("month").textContent = "Tháng " + m;
    document.getElementById("day").textContent = d;
    document.getElementById("weekday").textContent = thuTrongTuan(date.getDay());
}

function chaoMung() {
    const gio = new Date().getHours();
    let loi = "Chào buổi tối!";
    if (gio < 12) {
        loi = "Chào buổi sáng!";
    } else if (gio <= 17) {
        loi = "Chào buổi chiều!";
    }
    document.getElementById("greeting").textContent = loi;
}

document.getElementById("form-lich").addEventListener("submit", inLich);

chaoMung();
inLich();
