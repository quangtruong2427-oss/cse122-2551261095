const kyQuanVietNam = [
    {
        stt: 1,
        ten: "Vịnh Hạ Long",
        anh: "images/1-vinh-ha-long.jpg",
        moTa: "Di sản thiên nhiên thế giới tại Quảng Ninh với hàng nghìn đảo đá vôi kỳ vĩ trên làn nước xanh ngọc."
    },
    {
        stt: 2,
        ten: "Hang Sơn Đoòng",
        anh: "images/2-son-doong.jpg",
        moTa: "Hang động tự nhiên lớn nhất thế giới ở Quảng Bình với hệ sinh thái rừng nguyên sinh độc đáo bên trong."
    },
    {
        stt: 3,
        ten: "Thác Bản Giốc",
        anh: "images/3-thac-ban-gioc.jpg",
        moTa: "Ngọn thác hùng vĩ bậc nhất Đông Nam Á nằm giữa núi rừng Cao Bằng xanh mát."
    },
    {
        stt: 4,
        ten: "Đỉnh Fansipan",
        anh: "images/4-fansipan.jpg",
        moTa: "Nóc nhà Đông Dương cao 3.143m thuộc dãy Hoàng Liên Sơn, nổi tiếng với biển mây bồng bềnh."
    },
    {
        stt: 5,
        ten: "Đồng bằng sông Cửu Long",
        anh: "images/5-mekong.jpg",
        moTa: "Vùng đất chín rồng trù phú với hệ thống kênh rạch chằng chịt, chợ nổi và miệt vườn cây trái."
    },
    {
        stt: 6,
        ten: "Động Phong Nha",
        anh: "images/6-phong-nha.jpg",
        moTa: "Kỳ quan đệ nhất động nổi bật với dòng sông ngầm dài và hệ thống thạch nhũ muôn hình vạn trạng."
    }
];

function hienThiKyQuan() {
    const khung = document.getElementById("danh-sach-ky-quan");
    khung.innerHTML = kyQuanVietNam
        .map(
            (item) => `
            <article class="the">
                <img src="${item.anh}" alt="${item.ten}" width="400" height="150">
                <div class="noi-dung-the">
                    <h2>${item.stt}. ${item.ten}</h2>
                    <p>${item.moTa}</p>
                </div>
            </article>
        `
        )
        .join("");
}

hienThiKyQuan();
