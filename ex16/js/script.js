const danhSachViec = [
    { id: 1, ten: "Ôn tập HTML5 & thẻ ngữ nghĩa", hoanThanh: true },
    { id: 2, ten: "Thực hành CSS Grid & Responsive", hoanThanh: false },
    { id: 3, ten: "Hoàn thành bài tập JavaScript DOM", hoanThanh: false }
];

const formThem = document.getElementById("form-them");
const inputViec = document.getElementById("nhap-viec");
const ulDanhSach = document.getElementById("danh-sach");
const elDemViec = document.getElementById("dem-viec");

function capNhatSoViec() {
    const chuaXong = danhSachViec.filter((v) => !v.hoanThanh).length;
    elDemViec.textContent = `Còn ${chuaXong} việc chưa hoàn thành`;
}

function renderDanhSach() {
    ulDanhSach.innerHTML = "";

    danhSachViec.forEach((viec) => {
        const li = document.createElement("li");
        if (viec.hoanThanh) {
            li.classList.add("done");
        }

        const btnKiem = document.createElement("button");
        btnKiem.type = "button";
        btnKiem.className = "o-kiem";
        btnKiem.setAttribute("aria-label", "Đánh dấu hoàn thành");
        btnKiem.textContent = viec.hoanThanh ? "✓" : "";
        btnKiem.addEventListener("click", () => {
            viec.hoanThanh = !viec.hoanThanh;
            renderDanhSach();
        });

        const spanTen = document.createElement("span");
        spanTen.className = "ten-viec";
        spanTen.textContent = viec.ten;

        const btnXoa = document.createElement("button");
        btnXoa.type = "button";
        btnXoa.className = "nut-xoa";
        btnXoa.textContent = "Xoá";
        btnXoa.addEventListener("click", () => {
            const idx = danhSachViec.findIndex((item) => item.id === viec.id);
            if (idx !== -1) {
                danhSachViec.splice(idx, 1);
                renderDanhSach();
            }
        });

        li.append(btnKiem, spanTen, btnXoa);
        ulDanhSach.appendChild(li);
    });

    capNhatSoViec();
}

formThem.addEventListener("submit", (event) => {
    event.preventDefault();
    const noiDung = inputViec.value.trim();
    if (!noiDung) {
        return;
    }

    danhSachViec.push({
        id: Date.now(),
        ten: noiDung,
        hoanThanh: false
    });
    inputViec.value = "";
    renderDanhSach();
});

renderDanhSach();
