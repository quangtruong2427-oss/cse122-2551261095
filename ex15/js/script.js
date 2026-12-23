let bieuThuc = "";

const elPhepTinh = document.getElementById("phep-tinh");
const elKetQua = document.getElementById("ket-qua");

function capNhatManHinh(ketQuaText) {
    elPhepTinh.textContent = bieuThuc || "0";
    if (ketQuaText !== undefined) {
        elKetQua.textContent = ketQuaText;
    }
}

function tinhAnToan(chuoi) {
    const hopLe = /^[0-9+\-*/.%()\s]+$/.test(chuoi);
    if (!hopLe || chuoi.trim() === "") {
        throw new Error("Biểu thức không hợp lệ");
    }
    const ham = new Function("return (" + chuoi + ")");
    const giaTri = ham();
    if (typeof giaTri !== "number" || !Number.isFinite(giaTri)) {
        throw new Error("Lỗi phép tính");
    }
    return Number(giaTri.toFixed(8));
}

document.querySelector(".ban-phim").addEventListener("click", (event) => {
    const nut = event.target.closest("button");
    if (!nut) {
        return;
    }

    const hanhDong = nut.dataset.action;
    const giaTri = nut.dataset.value;

    if (hanhDong === "clear") {
        bieuThuc = "";
        capNhatManHinh("0");
        return;
    }

    if (hanhDong === "equal") {
        try {
            const kq = tinhAnToan(bieuThuc);
            capNhatManHinh(String(kq));
            bieuThuc = String(kq);
        } catch (err) {
            capNhatManHinh("Lỗi");
        }
        return;
    }

    if (giaTri) {
        bieuThuc += giaTri;
        capNhatManHinh();
    }
});
