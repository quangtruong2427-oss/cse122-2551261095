const form = document.getElementById("form-dang-ky");
const inputHoTen = document.getElementById("ho-ten");
const inputEmail = document.getElementById("email");
const inputMatKhau = document.getElementById("mat-khau");
const inputXacNhan = document.getElementById("xac-nhan");
const elKetQuaChung = document.getElementById("ket-qua-chung");

const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function datTrangThai(input, idThongBao, hopLe, thongBao) {
    const nhom = input.closest(".nhom");
    const elTb = document.getElementById(idThongBao);

    nhom.classList.remove("loi", "ok");
    if (hopLe) {
        nhom.classList.add("ok");
        elTb.textContent = "✓ Hợp lệ";
    } else {
        nhom.classList.add("loi");
        elTb.textContent = "✗ " + thongBao;
    }
    return hopLe;
}

function kiemTraHoTen() {
    const val = inputHoTen.value.trim();
    return datTrangThai(
        inputHoTen,
        "tb-ho-ten",
        val.length >= 2,
        "Họ và tên phải có ít nhất 2 ký tự."
    );
}

function kiemTraEmail() {
    const val = inputEmail.value.trim();
    return datTrangThai(
        inputEmail,
        "tb-email",
        regexEmail.test(val),
        "Email không đúng định dạng."
    );
}

function kiemTraMatKhau() {
    const val = inputMatKhau.value;
    return datTrangThai(
        inputMatKhau,
        "tb-mat-khau",
        val.length >= 6,
        "Mật khẩu phải có ít nhất 6 ký tự."
    );
}

function kiemTraXacNhan() {
    const val = inputXacNhan.value;
    const khop = val.length > 0 && val === inputMatKhau.value;
    return datTrangThai(
        inputXacNhan,
        "tb-xac-nhan",
        khop,
        "Mật khẩu xác nhận không khớp."
    );
}

inputHoTen.addEventListener("input", kiemTraHoTen);
inputEmail.addEventListener("input", kiemTraEmail);
inputMatKhau.addEventListener("input", () => {
    kiemTraMatKhau();
    if (inputXacNhan.value.length > 0) {
        kiemTraXacNhan();
    }
});
inputXacNhan.addEventListener("input", kiemTraXacNhan);

form.addEventListener("submit", (event) => {
    event.preventDefault();
    const ok1 = kiemTraHoTen();
    const ok2 = kiemTraEmail();
    const ok3 = kiemTraMatKhau();
    const ok4 = kiemTraXacNhan();

    if (ok1 && ok2 && ok3 && ok4) {
        elKetQuaChung.textContent = "✓ Đăng ký thành công!";
    } else {
        elKetQuaChung.textContent = "";
    }
});
