function layTenAnhSo(so) {
    return "images/0" + so + ".gif";
}

function capNhatDongHo() {
    const bayGio = new Date();
    const gio = bayGio.getHours();
    const phut = bayGio.getMinutes();
    const giay = bayGio.getSeconds();

    document.getElementById("gio-chuc").src = layTenAnhSo(Math.floor(gio / 10));
    document.getElementById("gio-donvi").src = layTenAnhSo(gio % 10);
    document.getElementById("phut-chuc").src = layTenAnhSo(Math.floor(phut / 10));
    document.getElementById("phut-donvi").src = layTenAnhSo(phut % 10);
    document.getElementById("giay-chuc").src = layTenAnhSo(Math.floor(giay / 10));
    document.getElementById("giay-donvi").src = layTenAnhSo(giay % 10);

    let chao = "Chào buổi tối!";
    if (gio < 12) {
        chao = "Chào buổi sáng!";
    } else if (gio <= 17) {
        chao = "Chào buổi chiều!";
    }
    document.getElementById("loi-chao").textContent = chao;

    const dinhDangNgay = new Intl.DateTimeFormat("vi-VN", {
        weekday: "long",
        day: "2-digit",
        month: "2-digit",
        year: "numeric"
    }).format(bayGio);
    document.getElementById("ngay-thang").textContent = dinhDangNgay;
}

capNhatDongHo();
setInterval(capNhatDongHo, 1000);
