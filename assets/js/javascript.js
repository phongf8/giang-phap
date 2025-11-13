// Một số bài hát có thể bị lỗi do liên kết bị hỏng. Vui lòng thay thế liên kết khác để có thể phát
// Some songs may be faulty due to broken links. Please replace another link so that it can be played

const $ = document.querySelector.bind(document);
const $$ = document.querySelectorAll.bind(document);

const PlAYER_STORAGE_KEY = "F8_PLAYER";

const player = $(".player");
const cd = $(".cd");
const heading = $("header h2");
const cdThumb = $(".cd-thumb");
const audio = $("#audio");
const playBtn = $(".btn-toggle-play");
const progress = $("#progress");
const prevBtn = $(".btn-prev");
const nextBtn = $(".btn-next");
const randomBtn = $(".btn-random");
const repeatBtn = $(".btn-repeat");
const playlist = $(".playlist");
const linkPath = "https://archive.org/download/giang-phap-thich-thong-buu/";
const app = {
  currentIndex: 0,
  isPlaying: false,
  isRandom: false,
  isRepeat: false,
  config: {},
  // (1/2) Uncomment the line below to use localStorage
  // config: JSON.parse(localStorage.getItem(PlAYER_STORAGE_KEY)) || {},
  
  songs: [
    {
      name: "001-khoa2-Bai1-BuoiKhaiGiangK2 1a",
      singer: "Thich Thong Buu | Khoa 2",
      path: `${linkPath}001-khoa2-Bai1-BuoiKhaiGiangK21a.mp3`,
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStPTROxrscRylBA34OFnsfSLm_6TDYWSN_ag&s"
    },
    {
      name: "002-khoa2-Bai1-BuoiKhaiGiangK2 1b",
      singer: "Thich Thong Buu | Khoa 2",
      path: "https://archive.org/download/giang-phap-thich-thong-buu/002-khoa2-Bai1-BuoiKhaiGiangK21b.mp3",
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStPTROxrscRylBA34OFnsfSLm_6TDYWSN_ag&s"
    },
    {
      name: "003-khoa2-Bai1-BuoiKhaiGiangK2 2a",
      singer: "Thich Thong Buu | Khoa 2",
      path: "https://archive.org/download/giang-phap-thich-thong-buu/003-khoa2-Bai1-BuoiKhaiGiangK22a.mp3",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStPTROxrscRylBA34OFnsfSLm_6TDYWSN_ag&s"
    },
    {
      name: "004-khoa2-Bai1-BuoiKhaiGiangK22b",
      singer: "Thich Thong Buu | Khoa 2",
      path: "https://archive.org/download/giang-phap-thich-thong-buu/004-khoa2-Bai1-BuoiKhaiGiangK22b.mp3",
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStPTROxrscRylBA34OFnsfSLm_6TDYWSN_ag&s"
    },
    {
      name: "005-khoa2-Bai2-SinhLucThe_nhuanLuyenPhapTe 1a",
      singer: "Thich Thong Buu | Khoa 2",
      path: "https://archive.org/download/giang-phap-thich-thong-buu/005-khoa2-Bai2-SinhLucThe_nhuanLuyenPhapTe1a.mp3",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStPTROxrscRylBA34OFnsfSLm_6TDYWSN_ag&s"
    },
    {
      name: "006-khoa2-Bai2-SinhLucThe_nhuanLuyenPhapTe 1b",
      singer: "Thich Thong Buu | Khoa 2",
      path: "https://archive.org/download/giang-phap-thich-thong-buu/006-khoa2-Bai2-SinhLucThe_nhuanLuyenPhapTe1b.mp3",
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStPTROxrscRylBA34OFnsfSLm_6TDYWSN_ag&s"
    },
    {
      name: "007-khoa2-Bai2-SinhLucThe_nhuanLuyenPhapTe 2a",
      singer: "Thich Thong Buu | Khoa 2",
      path: "https://archive.org/download/giang-phap-thich-thong-buu/007-khoa2-Bai2-SinhLucThe_nhuanLuyenPhapTe2a.mp3",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStPTROxrscRylBA34OFnsfSLm_6TDYWSN_ag&s"
    },
    {
      name: "008-khoa2-Bai2-SinhLucThe_nhuanLuyenPhapTe2b",
      singer: "Thich Thong Buu | Khoa 2",
      path: "https://archive.org/download/giang-phap-thich-thong-buu/008-khoa2-Bai2-SinhLucThe_nhuanLuyenPhapTe2b.mp3",
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStPTROxrscRylBA34OFnsfSLm_6TDYWSN_ag&s"
    },
    {
      name: "009-khoa2-Bai3-CuaGio 1a",
      singer: " Thich Thong Buu | Khoa 2 ",
      path: "https://archive.org/download/giang-phap-thich-thong-buu/009-khoa2-Bai3-CuaGio1a.mp3",
      image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStPTROxrscRylBA34OFnsfSLm_6TDYWSN_ag&s"
      
    },
    {
      name: "010-khoa2-Bai3-CuaGio 1b",
      singer: " Thich Thong Buu | Khoa 2  ",
      path: "https://archive.org/download/giang-phap-thich-thong-buu/010-khoa2-Bai3-CuaGio1b.mp3",
      image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStPTROxrscRylBA34OFnsfSLm_6TDYWSN_ag&s"
      
    },
    {
      name: "011-khoa2-Bai3-CuaGio2a",
      singer: " Thich Thong Buu | Khoa 2 ",
      path: "https://archive.org/download/giang-phap-thich-thong-buu/011-khoa2-Bai3-CuaGio2a.mp3",
      image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStPTROxrscRylBA34OFnsfSLm_6TDYWSN_ag&s"
      
    },
    {
      name: "012-khoa2-Bai3-CuaGio 2b",
      singer: " Thich Thong Buu | Khoa 2 ",
      path: "https://archive.org/download/giang-phap-thich-thong-buu/012-khoa2-Bai3-CuaGio2b.mp3",
      image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStPTROxrscRylBA34OFnsfSLm_6TDYWSN_ag&s"
      
    },
    {
      name: "013-khoa2-Bai4-HoaNhap 1a",
      singer: " Thich Thong Buu | Khoa 2 ",
      path: "https://archive.org/download/giang-phap-thich-thong-buu/013-khoa2-Bai4-HoaNhap1a.mp3",
      image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStPTROxrscRylBA34OFnsfSLm_6TDYWSN_ag&s"
      
    },
    {
      name: "014-khoa2-Bai4-HoaNhap 1b",
      singer: " Thich Thong Buu | Khoa 2 ",
      path: `${linkPath}014-khoa2-Bai4-HoaNhap1b.mp3`,
      image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStPTROxrscRylBA34OFnsfSLm_6TDYWSN_ag&s"
      
    },
    {
      name: "015-khoa2-BAI 4 - HOA NHAP 2A ",
      singer: " Thich Thong Buu | Khoa 2 ",
      path: `${linkPath}015-khoa2-BAI 4 - HOA NHAP 2A.mp3`,
      image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStPTROxrscRylBA34OFnsfSLm_6TDYWSN_ag&s"
      
    },
    {
      name: "016-khoa2-BAI 4 - HOA NHAP 2B",
      singer: " Thich Thong Buu | Khoa 2 ",
      path: `${linkPath}016-khoa2-BAI 4 - HOA NHAP 2B.mp3`,
      image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStPTROxrscRylBA34OFnsfSLm_6TDYWSN_ag&s"
      
    },
    {
      name: "017-khoa2-BAI 5 - LUYEN HOI 1A",
      singer: " Thich Thong Buu | Khoa  2",
      path: `${linkPath}017-khoa2-BAI 5 - LUYEN HOI 1A.mp3`,
      image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStPTROxrscRylBA34OFnsfSLm_6TDYWSN_ag&s"
      
    },
    {
      name: "018-khoa2-BAI 5 - LUYEN HOI 1B",
      singer: " Thich Thong Buu | Khoa  2 ",
      path: `${linkPath}018-khoa2-BAI 5 - LUYEN HOI 1B.mp3`,
      image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStPTROxrscRylBA34OFnsfSLm_6TDYWSN_ag&s"
      
    },
    {
      name: "019-khoa2-BAI 5 - LUYEN HOI 2A",
      singer: " Thich Thong Buu | Khoa 2 ",
      path: `${linkPath}019-khoa2-BAI 5 - LUYEN HOI 2A.mp3`,
      image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStPTROxrscRylBA34OFnsfSLm_6TDYWSN_ag&s"
      
    },
    {
      name: "020-khoa2-BAI 5 - LUYEN HOI 2B",
      singer: " Thich Thong Buu | Khoa 2 ",
      path: `${linkPath}020-khoa2-BAI 5 - LUYEN HOI 2B.mp3`,
      image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStPTROxrscRylBA34OFnsfSLm_6TDYWSN_ag&s"
      
    },
    {
      name: "021-khoa2-BAI 6 - LUYEN HOI THO 1A",
      singer: " Thich Thong Buu | Khoa 2 ",
      path: `${linkPath}021-khoa2-BAI 6 - LUYEN HOI THO 1A.mp3`,
      image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStPTROxrscRylBA34OFnsfSLm_6TDYWSN_ag&s"
      
    },
    {
      name: "022-khoa2-BAI 6 - LUYEN HOI THO 1B",
      singer: " Thich Thong Buu | Khoa 2 ",
      path: `${linkPath}022-khoa2-BAI 6 - LUYEN HOI THO 1B.mp3`,
      image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStPTROxrscRylBA34OFnsfSLm_6TDYWSN_ag&s"
      
    },
    {
      name: "023-khoa2-BAI 6 - LUYEN HOI THO 2A",
      singer: " Thich Thong Buu | Khoa 2 ",
      path: `${linkPath}023-khoa2-BAI 6 - LUYEN HOI THO 2A.mp3`,
      image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStPTROxrscRylBA34OFnsfSLm_6TDYWSN_ag&s"
      
    },
    {
      name: "024-khoa2-BAI 6 - LUYEN HOI THO 2B",
      singer: " Thich Thong Buu | Khoa 2 ",
      path: `${linkPath}024-khoa2-BAI 6 - LUYEN HOI THO 2B.mp3`,
      image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStPTROxrscRylBA34OFnsfSLm_6TDYWSN_ag&s"
      
    },
    {
      name: "025-khoa2-BAI 7 - Y NGHIA VE GIOI LUAT 1A",
      singer: " Thich Thong Buu | Khoa 2 ",
      path: `${linkPath}025-khoa2-BAI 7 - Y NGHIA VE GIOI LUAT 1A.mp3`,
      image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStPTROxrscRylBA34OFnsfSLm_6TDYWSN_ag&s"
      
    },
    {
      name: "026-khoa2-BAI 7 - Y NGHIA VE GIOI LUAT 1B",
      singer: " Thich Thong Buu |",
      path: `${linkPath}026-khoa2-BAI 7 - Y NGHIA VE GIOI LUAT 1B.mp3`,
      image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStPTROxrscRylBA34OFnsfSLm_6TDYWSN_ag&s"
      
    },
    {
      name: "027-khoa2-BAI 7 - Y NGHIA VE GIOI LUAT 2A",
      singer: " Thich Thong Buu | ",
      path: `${linkPath}027-khoa2-BAI 7 - Y NGHIA VE GIOI LUAT 2A.mp3`,
      image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStPTROxrscRylBA34OFnsfSLm_6TDYWSN_ag&s"
      
    },
    {
      name: "028-khoa2-BAI 7 - Y NGHIA VE GIOI LUAT 2B",
      singer: " Thich Thong Buu |",
      path: `${linkPath}028-khoa2-BAI 7 - Y NGHIA VE GIOI LUAT 2B.mp3`,
      image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStPTROxrscRylBA34OFnsfSLm_6TDYWSN_ag&s"
      
    },
    {
      name: "029-khoa2-BAI 8 - CHAT KHI THO 1A",
      singer: " Thich Thong Buu | ",
      path: `${linkPath}029-khoa2-BAI 8 - CHAT KHI THO 1A.mp3`,
      image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStPTROxrscRylBA34OFnsfSLm_6TDYWSN_ag&s"
      
    },
    {
      name: "030-khoa2-BAI 8 - CHAT KHI THO 1B",
      singer: " Thich Thong Buu |",
      path: `${linkPath}030-khoa2-BAI 8 - CHAT KHI THO 1B.mp3`,
      image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStPTROxrscRylBA34OFnsfSLm_6TDYWSN_ag&s"
      
    },
    {
      name: "031-khoa2-BAI 8 - CHAT KHI THO 2A",
      singer: " Thich Thong Buu | ",
      path: `${linkPath}031-khoa2-BAI 8 - CHAT KHI THO 2A.mp3`,
      image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStPTROxrscRylBA34OFnsfSLm_6TDYWSN_ag&s"
      
    },
    {
      name: "032-khoa2-BAI 8 - CHAT KHI THO 2B",
      singer: " Thich Thong Buu |",
      path: `${linkPath}032-khoa2-BAI 8 - CHAT KHI THO 2B.mp3`,
      image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStPTROxrscRylBA34OFnsfSLm_6TDYWSN_ag&s"
      
    },
    {
      name: "033-khoa2-BAI 9 - LY TANH BAT NHA 1A",
      singer: " Thich Thong Buu | ",
      path: `${linkPath}033-khoa2-BAI 9 - LY TANH BAT NHA 1A.mp3`,
      image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStPTROxrscRylBA34OFnsfSLm_6TDYWSN_ag&s"
      
    },
    {
      name: "034-khoa2-BAI 9 - LY TANH BAT NHA 1B",
      singer: " Thich Thong Buu |",
      path: `${linkPath}034-khoa2-BAI 9 - LY TANH BAT NHA 1B.mp3`,
      image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStPTROxrscRylBA34OFnsfSLm_6TDYWSN_ag&s"
      
    },
    {
      name: "035-khoa2-BAI 9 - LY TANH BAT NHA 2A",
      singer: " Thich Thong Buu | ",
      path: `${linkPath}035-khoa2-BAI 9 - LY TANH BAT NHA 2A.mp3`,
      image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStPTROxrscRylBA34OFnsfSLm_6TDYWSN_ag&s"
      
    },
    {
      name: "036-khoa2-BAI 9 - LY TANH BAT NHA 2B",
      singer: " Thich Thong Buu |",
      path: `${linkPath}036-khoa2-BAI 9 - LY TANH BAT NHA 2B.mp3`,
      image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStPTROxrscRylBA34OFnsfSLm_6TDYWSN_ag&s"
      
    },
    {
      name: "037-khoa2-BAI 10 - LOC THANH KHI 1A",
      singer: " Thich Thong Buu | ",
      path: `${linkPath}037-khoa2-BAI 10 - LOC THANH KHI 1A.mp3`,
      image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStPTROxrscRylBA34OFnsfSLm_6TDYWSN_ag&s"
      
    },
    {
      name: "038-khoa2-BAI 10 - LOC THANH KHI 2A",
      singer: " Thich Thong Buu |",
      path: `${linkPath}038-khoa2-BAI 10 - LOC THANH KHI 2A.mp3`,
      image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStPTROxrscRylBA34OFnsfSLm_6TDYWSN_ag&s"
      
    },
    {
      name: "039-khoa2-BAI 10 - LOC THANH KHI 2B",
      singer: " Thich Thong Buu | ",
      path: `${linkPath}039-khoa2-BAI 10 - LOC THANH KHI 2B.mp3`,
      image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStPTROxrscRylBA34OFnsfSLm_6TDYWSN_ag&s"
      
    },
    {
      name: "040-khoa2-BAI 11 - VAI NET VE HOI THO 1A",
      singer: " Thich Thong Buu |",
      path: `${linkPath}040-khoa2-BAI 11 - VAI NET VE HOI THO 1A.mp3`,
      image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStPTROxrscRylBA34OFnsfSLm_6TDYWSN_ag&s"
      
    },
    {
      name: "041-khoa2-BAI 11 - VAI NET VE HOI THO 1B",
      singer: " Thich Thong Buu | ",
      path: `${linkPath}041-khoa2-BAI 11 - VAI NET VE HOI THO 1B.mp3`,
      image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStPTROxrscRylBA34OFnsfSLm_6TDYWSN_ag&s"
      
    },
    {
      name: "042-khoa2-BAI 11 - VAI NET VE HOI THO 2A",
      singer: " Thich Thong Buu |",
      path: `${linkPath}042-khoa2-BAI 11 - VAI NET VE HOI THO 2A.mp3`,
      image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStPTROxrscRylBA34OFnsfSLm_6TDYWSN_ag&s"
      
    },
    {
      name: "043-khoa2-BAI 11 - VAI NET VE HOI THO 2B",
      singer: " Thich Thong Buu | ",
      path: `${linkPath}043-khoa2-BAI 11 - VAI NET VE HOI THO 2B.mp3`,
      image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStPTROxrscRylBA34OFnsfSLm_6TDYWSN_ag&s"
      
    },
    {
      name: "044-khoa2-BAI 12 - Y NGHIA PHAT DAN SANH 1A",
      singer: " Thich Thong Buu |",
      path: `${linkPath}044-khoa2-BAI 12 - Y NGHIA PHAT DAN SANH 1A.mp3`,
      image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStPTROxrscRylBA34OFnsfSLm_6TDYWSN_ag&s"
      
    },
    {
      name: "045-khoa2-BAI 12 - Y NGHIA PHAT DAN SANH 1B",
      singer: " Thich Thong Buu | ",
      path: `${linkPath}045-khoa2-BAI 12 - Y NGHIA PHAT DAN SANH 1B.mp3`,
      image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStPTROxrscRylBA34OFnsfSLm_6TDYWSN_ag&s"
      
    },
    {
      name: "046-khoa2-BAI 12 - Y NGHIA PHAT DAN SANH 2A",
      singer: " Thich Thong Buu |",
      path: `${linkPath}046-khoa2-BAI 12 - Y NGHIA PHAT DAN SANH 2A.mp3`,
      image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStPTROxrscRylBA34OFnsfSLm_6TDYWSN_ag&s"
      
    },
    {
      name: "047-khoa2-BAI 12 - Y NGHIA PHAT DAN SANH 2B",
      singer: " Thich Thong Buu | ",
      path: `${linkPath}047-khoa2-BAI 12 - Y NGHIA PHAT DAN SANH 2B.mp3`,
      image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStPTROxrscRylBA34OFnsfSLm_6TDYWSN_ag&s"
      
    },
    {
      name: "048-khoa2-BAI 13 - Y TRAI KHAP KO GIAN 1",
      singer: " Thich Thong Buu |",
      path: `${linkPath}048-khoa2-BAI 13 - Y TRAI KHAP KO GIAN 1.mp3`,
      image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStPTROxrscRylBA34OFnsfSLm_6TDYWSN_ag&s"
      
    },
    {
      name: "049-khoa2-BAI 13 - Y TRAI KHAP KO GIAN 2A",
      singer: " Thich Thong Buu | ",
      path: `${linkPath}049-khoa2-BAI 13 - Y TRAI KHAP KO GIAN 2A.mp3`,
      image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStPTROxrscRylBA34OFnsfSLm_6TDYWSN_ag&s"
      
    },
    {
      name: "050-khoa2-BAI 13 - Y TRAI KHAP KO GIAN 2B",
      singer: " Thich Thong Buu |",
      path: `${linkPath}050-khoa2-BAI 13 - Y TRAI KHAP KO GIAN 2B.mp3`,
      image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStPTROxrscRylBA34OFnsfSLm_6TDYWSN_ag&s"
      
    },
    {
      name: "051-khoa2-BAI 14 - BO TAT HANH 1",
      singer: " Thich Thong Buu | ",
      path: `${linkPath}051-khoa2-BAI 14 - BO TAT HANH 1.mp3`,
      image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStPTROxrscRylBA34OFnsfSLm_6TDYWSN_ag&s"
      
    },
    {
      name: "052-khoa2-BAI 14 - BO TAT HANH 2A",
      singer: " Thich Thong Buu |",
      path: `${linkPath}052-khoa2-BAI 14 - BO TAT HANH 2A.mp3`,
      image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStPTROxrscRylBA34OFnsfSLm_6TDYWSN_ag&s"
      
    },
    {
      name: "053-khoa2-BAI 14 - BO TAT HANH 2B",
      singer: " Thich Thong Buu | ",
      path: `${linkPath}053-khoa2-BAI 14 - BO TAT HANH 2B.mp3`,
      image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStPTROxrscRylBA34OFnsfSLm_6TDYWSN_ag&s"
      
    },
    {
      name: "054-khoa2-BAI 15 - BO TAT HANH TT 1",
      singer: " Thich Thong Buu |",
      path: `${linkPath}054-khoa2-BAI 15 - BO TAT HANH TT 1.mp3`,
      image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStPTROxrscRylBA34OFnsfSLm_6TDYWSN_ag&s"
      
    },
    {
      name: "055-khoa2-BAI 15 - BO TAT HANH TT 2",
      singer: " Thich Thong Buu | ",
      path: `${linkPath}055-khoa2-BAI 15 - BO TAT HANH TT 2.mp3`,
      image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStPTROxrscRylBA34OFnsfSLm_6TDYWSN_ag&s"
      
    },
    {
      name: "056-khoa2-BAI 16 - HAT NGOC TRAI 1",
      singer: " Thich Thong Buu |",
      path: `${linkPath}056-khoa2-BAI 16 - HAT NGOC TRAI 1.mp3`,
      image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStPTROxrscRylBA34OFnsfSLm_6TDYWSN_ag&s"
      
    },
    {
      name: "057-khoa2-BAI 16 - HAT NGOC TRAI 2",
      singer: " Thich Thong Buu | ",
      path: `${linkPath}057-khoa2-BAI 16 - HAT NGOC TRAI 2.mp3`,
      image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStPTROxrscRylBA34OFnsfSLm_6TDYWSN_ag&s"
      
    },
    {
      name: "058-khoa2-BAI 17 - VIEN NGOC RONG 1",
      singer: " Thich Thong Buu |",
      path: `${linkPath}058-khoa2-BAI 17 - VIEN NGOC RONG 1.mp3`,
      image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStPTROxrscRylBA34OFnsfSLm_6TDYWSN_ag&s"
      
    },
    {
      name: "059-khoa2-BAI 17 - VIEN NGOC RONG 2",
      singer: " Thich Thong Buu | ",
      path: `${linkPath}059-khoa2-BAI 17 - VIEN NGOC RONG 2.mp3`,
      image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStPTROxrscRylBA34OFnsfSLm_6TDYWSN_ag&s"
      
    },
    {
      name: "060-khoa2-BAI 18 - TU TUONG DAI THUA PGVN 1",
      singer: " Thich Thong Buu |",
      path: `${linkPath}060-khoa2-BAI 18 - TU TUONG DAI THUA PGVN 1.mp3`,
      image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStPTROxrscRylBA34OFnsfSLm_6TDYWSN_ag&s"
      
    },
    {
      name: "061-khoa2-BAI 18 - TU TUONG DAI THUA PGVN 2",
      singer: " Thich Thong Buu | ",
      path: `${linkPath}061-khoa2-BAI 18 - TU TUONG DAI THUA PGVN 2.mp3`,
      image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStPTROxrscRylBA34OFnsfSLm_6TDYWSN_ag&s"
      
    },
    {
      name: "062-khoa2-BAI 19- MAT NGHIA CUA CAC BAI KINH 1_2",
      singer: " Thich Thong Buu |",
      path: `${linkPath}062-khoa2-BAI 19- MAT NGHIA CUA CAC BAI KINH 1_2.mp3`,
      image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStPTROxrscRylBA34OFnsfSLm_6TDYWSN_ag&s"
      
    },
    {
      name: "063-khoa2-BAI 19- MAT NGHIA CUA CAC BAI KINH 2",
      singer: " Thich Thong Buu | ",
      path: `${linkPath}063-khoa2-BAI 19- MAT NGHIA CUA CAC BAI KINH 2.mp3`,
      image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStPTROxrscRylBA34OFnsfSLm_6TDYWSN_ag&s"
      
    },
    {
      name: "064-khoa2-BAI 20 - THOI GIAN VO TAN 1",
      singer: " Thich Thong Buu |",
      path: `${linkPath}064-khoa2-BAI 20 - THOI GIAN VO TAN 1.mp3`,
      image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStPTROxrscRylBA34OFnsfSLm_6TDYWSN_ag&s"
      
    },
    {
      name: "065-khoa2-BAI 20 - THOI GIAN VO TAN 2",
      singer: " Thich Thong Buu | ",
      path: `${linkPath}065-khoa2-BAI 20 - THOI GIAN VO TAN 2.mp3`,
      image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStPTROxrscRylBA34OFnsfSLm_6TDYWSN_ag&s"
      
    },
    {
      name: "066-khoa2-BAI 21 - LUYEN NGOC 1",
      singer: " Thich Thong Buu |",
      path: `${linkPath}066-khoa2-BAI 21 - LUYEN NGOC 1.mp3`,
      image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStPTROxrscRylBA34OFnsfSLm_6TDYWSN_ag&s"
      
    },
    {
      name: "067-khoa2-BAI 21 - LUYEN NGOC 2",
      singer: " Thich Thong Buu | ",
      path: `${linkPath}067-khoa2-BAI 21 - LUYEN NGOC 2.mp3`,
      image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStPTROxrscRylBA34OFnsfSLm_6TDYWSN_ag&s"
      
    },
    {
      name: "068-khoa2-BAI 22 - VU LAN 11",
      singer: " Thich Thong Buu |",
      path: `${linkPath}068-khoa2-BAI 22 - VU LAN 11.mp3`,
      image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStPTROxrscRylBA34OFnsfSLm_6TDYWSN_ag&s"
      
    },
    {
      name: "069-khoa2-BAI 22 - VU LAN 22",
      singer: " Thich Thong Buu | ",
      path: `${linkPath}069-khoa2-BAI 22 - VU LAN 22.mp3`,
      image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStPTROxrscRylBA34OFnsfSLm_6TDYWSN_ag&s"
      
    },
    {
      name: "070-khoa2-BAI 23 - CON NGUYEN MEN THUONG MUON LOAI 11",
      singer: " Thich Thong Buu |",
      path: `${linkPath}070-khoa2-BAI 23 - CON NGUYEN MEN THUONG MUON LOAI 11.mp3`,
      image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStPTROxrscRylBA34OFnsfSLm_6TDYWSN_ag&s"
      
    },
    {
      name: "071-khoa2-BAI 23 - CON NGUYEN MEN THUONG MUON LOAI 22",
      singer: " Thich Thong Buu | ",
      path: `${linkPath}071-khoa2-BAI 23 - CON NGUYEN MEN THUONG MUON LOAI 22.mp3`,
      image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStPTROxrscRylBA34OFnsfSLm_6TDYWSN_ag&s"
      
    },
    {
      name: "072-khoa2-BAI 24 - PHUONG PHAP TU XA 11",
      singer: " Thich Thong Buu |",
      path: `${linkPath}072-khoa2-BAI 24 - PHUONG PHAP TU XA 11.mp3`,
      image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStPTROxrscRylBA34OFnsfSLm_6TDYWSN_ag&s"
      
    },
    {
      name: "073-khoa2-BAI 24 - PHUONG PHAP TU XA 22",
      singer: " Thich Thong Buu | ",
      path: `${linkPath}073-khoa2-BAI 24 - PHUONG PHAP TU XA 22.mp3`,
      image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStPTROxrscRylBA34OFnsfSLm_6TDYWSN_ag&s"
      
    },
    {
      name: "074-khoa2-BAI 25 - VAN DE KHAI TAM 11",
      singer: " Thich Thong Buu |",
      path: `${linkPath}074-khoa2-BAI 25 - VAN DE KHAI TAM 11.mp3`,
      image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStPTROxrscRylBA34OFnsfSLm_6TDYWSN_ag&s"
      
    },
    {
      name: "075-khoa2-BAI 25 - VAN DE KHAI TAM 22",
      singer: " Thich Thong Buu | ",
      path: `${linkPath}075-khoa2-BAI 25 - VAN DE KHAI TAM 22.mp3`,
      image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStPTROxrscRylBA34OFnsfSLm_6TDYWSN_ag&s"
      
    },
    {
      name: "076-khoa2-BAI 26 - BANG MAT MA KO BANG LONG 1",
      singer: " Thich Thong Buu |",
      path: `${linkPath}076-khoa2-BAI 26 - BANG MAT MA KO BANG LONG 1.mp3`,
      image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStPTROxrscRylBA34OFnsfSLm_6TDYWSN_ag&s"
      
    },
    {
      name: "077-khoa2-BAI 26 - BANG MAT MA KO BANG LONG 2",
      singer: " Thich Thong Buu | ",
      path: `${linkPath}077-khoa2-BAI 26 - BANG MAT MA KO BANG LONG 2.mp3`,
      image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStPTROxrscRylBA34OFnsfSLm_6TDYWSN_ag&s"
      
    },
    {
      name: "078-khoa2-BAI 27 - TAM THUC VE MOT Y 1",
      singer: " Thich Thong Buu |",
      path: `${linkPath}078-khoa2-BAI 27 - TAM THUC VE MOT Y 1.mp3`,
      image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStPTROxrscRylBA34OFnsfSLm_6TDYWSN_ag&s"
      
    },
    {
      name: "079-khoa2-BAI 27 - TAM THUC VE MOT Y 2",
      singer: " Thich Thong Buu | ",
      path: `${linkPath}079-khoa2-BAI 27 - TAM THUC VE MOT Y 2.mp3`,
      image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStPTROxrscRylBA34OFnsfSLm_6TDYWSN_ag&s"
      
    },
    {
      name: "080-khoa2-BAI 28 - TRI THUC _TRI TUE KHAC NHAU THE NAO 1",
      singer: " Thich Thong Buu |",
      path: `${linkPath}080-khoa2-BAI 28 - TRI THUC _TRI TUE KHAC NHAU THE NAO 1.mp3`,
      image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStPTROxrscRylBA34OFnsfSLm_6TDYWSN_ag&s"
      
    },
    {
      name: "081-khoa2-BAI 28 - TRI THUC _TRI TUE KHAC NHAU THE NAO 2",
      singer: " Thich Thong Buu | ",
      path: `${linkPath}081-khoa2-BAI 28 - TRI THUC _TRI TUE KHAC NHAU THE NAO 2.mp3`,
      image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStPTROxrscRylBA34OFnsfSLm_6TDYWSN_ag&s"
      
    },
    {
      name: "082-khoa2-BAI 29 - DINH LUAT QUAN BINH 1",
      singer: " Thich Thong Buu |",
      path: `${linkPath}082-khoa2-BAI 29 - DINH LUAT QUAN BINH 1.mp3`,
      image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStPTROxrscRylBA34OFnsfSLm_6TDYWSN_ag&s"
      
    },
    {
      name: "083-khoa2-BAI 29 - DINH LUAT QUAN BINH 2",
      singer: " Thich Thong Buu | ",
      path: `${linkPath}083-khoa2-BAI 29 - DINH LUAT QUAN BINH 2.mp3`,
      image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStPTROxrscRylBA34OFnsfSLm_6TDYWSN_ag&s"
      
    },
    {
      name: "084-khoa2-BAI 30 - TRIET LY HOA 1",
      singer: " Thich Thong Buu |",
      path: `${linkPath}084-khoa2-BAI 30 - TRIET LY HOA 1.mp3`,
      image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStPTROxrscRylBA34OFnsfSLm_6TDYWSN_ag&s"
      
    },
    {
      name: "085-khoa2-BAI 30 - TRIET LY HOA 2",
      singer: " Thich Thong Buu | ",
      path: `${linkPath}085-khoa2-BAI 30 - TRIET LY HOA 2.mp3`,
      image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStPTROxrscRylBA34OFnsfSLm_6TDYWSN_ag&s"
      
    },
    {
      name: "086-khoa2-BAI 31- HUU CAU TAT UNG 1",
      singer: " Thich Thong Buu |",
      path: `${linkPath}086-khoa2-BAI 31- HUU CAU TAT UNG 1.mp3`,
      image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStPTROxrscRylBA34OFnsfSLm_6TDYWSN_ag&s"
      
    },
    {
      name: "087-khoa2-BAI 31- HUU CAU TAT UNG 2",
      singer: " Thich Thong Buu | ",
      path: `${linkPath}087-khoa2-BAI 31- HUU CAU TAT UNG 2.mp3`,
      image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStPTROxrscRylBA34OFnsfSLm_6TDYWSN_ag&s"
      
    },
    {
      name: "088-khoa2-BAI 32 - TINH TOA 1",
      singer: " Thich Thong Buu |",
      path: `${linkPath}088-khoa2-BAI 32 - TINH TOA 1.mp3`,
      image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStPTROxrscRylBA34OFnsfSLm_6TDYWSN_ag&s"
      
    },
    {
      name: "089-khoa2-BAI 32 - TINH TOA 2",
      singer: " Thich Thong Buu | ",
      path: `${linkPath}089-khoa2-BAI 32 - TINH TOA 2.mp3`,
      image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStPTROxrscRylBA34OFnsfSLm_6TDYWSN_ag&s"
      
    },
    {
      name: "090-khoa2-BAI 33 - BAN DONG TU 1",
      singer: " Thich Thong Buu |",
      path: `${linkPath}090-khoa2-BAI 33 - BAN DONG TU 1.mp3`,
      image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStPTROxrscRylBA34OFnsfSLm_6TDYWSN_ag&s"
      
    },
    {
      name: "091-khoa2-BAI 33 - BAN DONG TU 2",
      singer: " Thich Thong Buu | ",
      path: `${linkPath}091-khoa2-BAI 33 - BAN DONG TU 2.mp3`,
      image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStPTROxrscRylBA34OFnsfSLm_6TDYWSN_ag&s"
      
    },
    {
      name: "092-khoa2-BAI 35 - DI SAU VAO NIEM TIN 1",
      singer: " Thich Thong Buu |",
      path: `${linkPath}092-khoa2-BAI 35 - DI SAU VAO NIEM TIN 1.mp3`,
      image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStPTROxrscRylBA34OFnsfSLm_6TDYWSN_ag&s"
      
    },
    {
      name: "093-khoa2-BAI 35 - DI SAU VAO NIEM TIN 2",
      singer: " Thich Thong Buu | ",
      path: `${linkPath}093-khoa2-BAI 35 - DI SAU VAO NIEM TIN 2.mp3`,
      image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStPTROxrscRylBA34OFnsfSLm_6TDYWSN_ag&s"
      
    },
    {
      name: "094-khoa2-AAKHOA 3 NAM 94_BAI 38 - NEN TANG NIEM TIN",
      singer: " Thich Thong Buu |",
      path: `${linkPath}094-khoa2-AAKHOA 3 NAM 94_BAI 38 - NEN TANG NIEM TIN.mp3`,
      image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStPTROxrscRylBA34OFnsfSLm_6TDYWSN_ag&s"
      
    },
    {
      name: "095-khoa2-AAKHOA 3 NAM 94_BAI LUYEN 38 - DAN GIAI VO THUC LA SAO",
      singer: " Thich Thong Buu | ",
      path: `${linkPath}095-khoa2-AAKHOA 3 NAM 94_BAI LUYEN 38 - DAN GIAI VO THUC LA SAO.mp3`,
      image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStPTROxrscRylBA34OFnsfSLm_6TDYWSN_ag&s"
      
    },
    {
      name: "096-khoa-2-BAI 36 - GIOI DUC 1",
      singer: " Thich Thong Buu |",
      path: `${linkPath}096-khoa-2-BAI 36 - GIOI DUC 1.mp3`,
      image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStPTROxrscRylBA34OFnsfSLm_6TDYWSN_ag&s"
      
    },
    {
      name: "097-khoa2-BAI 36 - GIOI DUC 2",
      singer: " Thich Thong Buu | ",
      path: `${linkPath}097-khoa2-BAI 36 - GIOI DUC 2.mp3`,
      image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStPTROxrscRylBA34OFnsfSLm_6TDYWSN_ag&s"
      
    },
    {
      name: "098-khoa2-BAI 37 - Y NGHIA CHU NAM MO 1",
      singer: " Thich Thong Buu |",
      path: `${linkPath}098-khoa2-BAI 37 - Y NGHIA CHU NAM MO 1.mp3`,
      image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStPTROxrscRylBA34OFnsfSLm_6TDYWSN_ag&s"
      
    },
    {
      name: "099-khoa2-BAI 37 - Y NGHIA CHU NAM MO 2",
      singer: " Thich Thong Buu | ",
      path: `${linkPath}099-khoa2-BAI 37 - Y NGHIA CHU NAM MO 2.mp3`,
      image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStPTROxrscRylBA34OFnsfSLm_6TDYWSN_ag&s"
      
    },
    {
      name: "100-khoa2-BAI 38 - THAN LUC _SINH LUC THE 1",
      singer: " Thich Thong Buu |",
      path: `${linkPath}100-khoa2-BAI 38 - THAN LUC _SINH LUC THE 1.mp3`,
      image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStPTROxrscRylBA34OFnsfSLm_6TDYWSN_ag&s"
      
    },
    {
      name: "",
      singer: " Thich Thong Buu | ",
      path: `${linkPath}`,
      image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStPTROxrscRylBA34OFnsfSLm_6TDYWSN_ag&s"
      
    },
    {
      name: "",
      singer: " Thich Thong Buu |",
      path: `${linkPath}`,
      image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStPTROxrscRylBA34OFnsfSLm_6TDYWSN_ag&s"
      
    },
    {
      name: "",
      singer: " Thich Thong Buu | ",
      path: `${linkPath}`,
      image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStPTROxrscRylBA34OFnsfSLm_6TDYWSN_ag&s"
      
    },
    {
      name: "",
      singer: " Thich Thong Buu |",
      path: `${linkPath}`,
      image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStPTROxrscRylBA34OFnsfSLm_6TDYWSN_ag&s"
      
    },
    {
      name: "",
      singer: " Thich Thong Buu | ",
      path: `${linkPath}`,
      image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStPTROxrscRylBA34OFnsfSLm_6TDYWSN_ag&s"
      
    },
    {
      name: "",
      singer: " Thich Thong Buu |",
      path: `${linkPath}`,
      image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStPTROxrscRylBA34OFnsfSLm_6TDYWSN_ag&s"
      
    },
    {
      name: "",
      singer: " Thich Thong Buu | ",
      path: `${linkPath}`,
      image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStPTROxrscRylBA34OFnsfSLm_6TDYWSN_ag&s"
      
    },
    {
      name: "",
      singer: " Thich Thong Buu |",
      path: `${linkPath}`,
      image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStPTROxrscRylBA34OFnsfSLm_6TDYWSN_ag&s"
      
    },
    {
      name: "",
      singer: " Thich Thong Buu | ",
      path: `${linkPath}`,
      image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStPTROxrscRylBA34OFnsfSLm_6TDYWSN_ag&s"
      
    },
    {
      name: "",
      singer: " Thich Thong Buu |",
      path: `${linkPath}`,
      image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStPTROxrscRylBA34OFnsfSLm_6TDYWSN_ag&s"
      
    },
    {
      name: "",
      singer: " Thich Thong Buu | ",
      path: `${linkPath}`,
      image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStPTROxrscRylBA34OFnsfSLm_6TDYWSN_ag&s"
      
    },
    {
      name: "",
      singer: " Thich Thong Buu |",
      path: `${linkPath}`,
      image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStPTROxrscRylBA34OFnsfSLm_6TDYWSN_ag&s"
      
    },
    {
      name: "",
      singer: " Thich Thong Buu | ",
      path: `${linkPath}`,
      image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStPTROxrscRylBA34OFnsfSLm_6TDYWSN_ag&s"
      
    },
    {
      name: "",
      singer: " Thich Thong Buu |",
      path: `${linkPath}`,
      image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStPTROxrscRylBA34OFnsfSLm_6TDYWSN_ag&s"
      
    },
    {
      name: "",
      singer: " Thich Thong Buu | ",
      path: `${linkPath}`,
      image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStPTROxrscRylBA34OFnsfSLm_6TDYWSN_ag&s"
      
    },
    {
      name: "",
      singer: " Thich Thong Buu |",
      path: `${linkPath}`,
      image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStPTROxrscRylBA34OFnsfSLm_6TDYWSN_ag&s"
      
    },
    {
      name: "",
      singer: " Thich Thong Buu | ",
      path: `${linkPath}`,
      image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStPTROxrscRylBA34OFnsfSLm_6TDYWSN_ag&s"
      
    },
    {
      name: "",
      singer: " Thich Thong Buu |",
      path: `${linkPath}`,
      image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStPTROxrscRylBA34OFnsfSLm_6TDYWSN_ag&s"
      
    },
    {
      name: "",
      singer: " Thich Thong Buu | ",
      path: `${linkPath}`,
      image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStPTROxrscRylBA34OFnsfSLm_6TDYWSN_ag&s"
      
    },
    {
      name: "",
      singer: " Thich Thong Buu |",
      path: `${linkPath}`,
      image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStPTROxrscRylBA34OFnsfSLm_6TDYWSN_ag&s"
      
    },
    {
      name: "",
      singer: " Thich Thong Buu | ",
      path: `${linkPath}`,
      image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStPTROxrscRylBA34OFnsfSLm_6TDYWSN_ag&s"
      
    },
    {
      name: "",
      singer: " Thich Thong Buu |",
      path: `${linkPath}`,
      image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStPTROxrscRylBA34OFnsfSLm_6TDYWSN_ag&s"
      
    },
    {
      name: "",
      singer: " Thich Thong Buu | ",
      path: `${linkPath}`,
      image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStPTROxrscRylBA34OFnsfSLm_6TDYWSN_ag&s"
      
    },
    {
      name: "",
      singer: " Thich Thong Buu |",
      path: `${linkPath}`,
      image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStPTROxrscRylBA34OFnsfSLm_6TDYWSN_ag&s"
      
    },
    {
      name: "",
      singer: " Thich Thong Buu | ",
      path: `${linkPath}`,
      image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStPTROxrscRylBA34OFnsfSLm_6TDYWSN_ag&s"
      
    },
    {
      name: "",
      singer: " Thich Thong Buu |",
      path: `${linkPath}`,
      image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStPTROxrscRylBA34OFnsfSLm_6TDYWSN_ag&s"
      
    },
    {
      name: "",
      singer: " Thich Thong Buu | ",
      path: `${linkPath}`,
      image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStPTROxrscRylBA34OFnsfSLm_6TDYWSN_ag&s"
      
    },
    {
      name: "",
      singer: " Thich Thong Buu |",
      path: `${linkPath}`,
      image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStPTROxrscRylBA34OFnsfSLm_6TDYWSN_ag&s"
      
    },
    {
      name: "",
      singer: " Thich Thong Buu | ",
      path: `${linkPath}`,
      image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStPTROxrscRylBA34OFnsfSLm_6TDYWSN_ag&s"
      
    },
    {
      name: "",
      singer: " Thich Thong Buu |",
      path: `${linkPath}`,
      image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStPTROxrscRylBA34OFnsfSLm_6TDYWSN_ag&s"
      
    },
    {
      name: "",
      singer: " Thich Thong Buu | ",
      path: `${linkPath}`,
      image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStPTROxrscRylBA34OFnsfSLm_6TDYWSN_ag&s"
      
    },
    {
      name: "",
      singer: " Thich Thong Buu |",
      path: `${linkPath}`,
      image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStPTROxrscRylBA34OFnsfSLm_6TDYWSN_ag&s"
      
    },
    {
      name: "",
      singer: " Thich Thong Buu | ",
      path: `${linkPath}`,
      image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStPTROxrscRylBA34OFnsfSLm_6TDYWSN_ag&s"
      
    },
    {
      name: "",
      singer: " Thich Thong Buu |",
      path: `${linkPath}`,
      image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStPTROxrscRylBA34OFnsfSLm_6TDYWSN_ag&s"
      
    },
    {
      name: "",
      singer: " Thich Thong Buu | ",
      path: `${linkPath}`,
      image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStPTROxrscRylBA34OFnsfSLm_6TDYWSN_ag&s"
      
    },
    {
      name: "",
      singer: " Thich Thong Buu |",
      path: `${linkPath}`,
      image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStPTROxrscRylBA34OFnsfSLm_6TDYWSN_ag&s"
      
    },
    {
      name: "",
      singer: " Thich Thong Buu | ",
      path: `${linkPath}`,
      image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStPTROxrscRylBA34OFnsfSLm_6TDYWSN_ag&s"
      
    },
    {
      name: "",
      singer: " Thich Thong Buu |",
      path: `${linkPath}`,
      image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStPTROxrscRylBA34OFnsfSLm_6TDYWSN_ag&s"
      
    },
    {
      name: "",
      singer: " Thich Thong Buu | ",
      path: `${linkPath}`,
      image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStPTROxrscRylBA34OFnsfSLm_6TDYWSN_ag&s"
      
    },
    {
      name: "",
      singer: " Thich Thong Buu |",
      path: `${linkPath}`,
      image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStPTROxrscRylBA34OFnsfSLm_6TDYWSN_ag&s"
      
    },
    {
      name: "",
      singer: " Thich Thong Buu | ",
      path: `${linkPath}`,
      image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStPTROxrscRylBA34OFnsfSLm_6TDYWSN_ag&s"
      
    },
    {
      name: "",
      singer: " Thich Thong Buu |",
      path: `${linkPath}`,
      image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStPTROxrscRylBA34OFnsfSLm_6TDYWSN_ag&s"
      
    },
    {
      name: "",
      singer: " Thich Thong Buu | ",
      path: `${linkPath}`,
      image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStPTROxrscRylBA34OFnsfSLm_6TDYWSN_ag&s"
      
    },
    {
      name: "",
      singer: " Thich Thong Buu |",
      path: `${linkPath}`,
      image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStPTROxrscRylBA34OFnsfSLm_6TDYWSN_ag&s"
      
    },
    {
      name: "",
      singer: " Thich Thong Buu | ",
      path: `${linkPath}`,
      image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStPTROxrscRylBA34OFnsfSLm_6TDYWSN_ag&s"
      
    },
    {
      name: "",
      singer: " Thich Thong Buu |",
      path: `${linkPath}`,
      image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStPTROxrscRylBA34OFnsfSLm_6TDYWSN_ag&s"
      
    },
    {
      name: "",
      singer: " Thich Thong Buu | ",
      path: `${linkPath}`,
      image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStPTROxrscRylBA34OFnsfSLm_6TDYWSN_ag&s"
      
    },
    {
      name: "",
      singer: " Thich Thong Buu |",
      path: `${linkPath}`,
      image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStPTROxrscRylBA34OFnsfSLm_6TDYWSN_ag&s"
      
    },
    {
      name: "",
      singer: " Thich Thong Buu | ",
      path: `${linkPath}`,
      image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStPTROxrscRylBA34OFnsfSLm_6TDYWSN_ag&s"
      
    },
  ],
  setConfig: function (key, value) {
    this.config[key] = value;
    // (2/2) Uncomment the line below to use localStorage
    // localStorage.setItem(PlAYER_STORAGE_KEY, JSON.stringify(this.config));
  },
  render: function () {
      const htmls = this.songs.map((song, index) => {
      return `
                        <div class="song ${
                          index === this.currentIndex ? "active" : ""
                        }" data-index="${index}">
                            <div class="thumb"
                                style="background-image: url('${song.image}')">
                            </div>
                            <div class="body">
                                <h3 class="title"> ${song.name}</h3>
                                <p class="author">${song.singer}</p>
                            </div>
                            <div class="option">
                                <i class="fas fa-ellipsis-h"></i>
                            </div>
                        </div>
                    `;
    });
    playlist.innerHTML = htmls.join("");
  },
  defineProperties: function () {
    Object.defineProperty(this, "currentSong", {
      get: function () {
        return this.songs[this.currentIndex];
      }
    });
  },
  handleEvents: function () {
    const _this = this;
    const cdWidth = cd.offsetWidth;

    // Xử lý CD quay / dừng
    // Handle CD spins / stops
    const cdThumbAnimate = cdThumb.animate([{ transform: "rotate(360deg)" }], {
      duration: 10000, // 10 seconds
      iterations: Infinity
    });
    cdThumbAnimate.pause();

    // Xử lý phóng to / thu nhỏ CD
    // Handles CD enlargement / reduction
    document.onscroll = function () {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const newCdWidth = cdWidth - scrollTop;

      cd.style.width = newCdWidth > 0 ? newCdWidth + "px" : 0;
      cd.style.opacity = newCdWidth / cdWidth;
    };

    // Xử lý khi click play
    // Handle when click play
    playBtn.onclick = function () {
      if (_this.isPlaying) {
        audio.pause();
      } else {
        audio.play();
      }
    };

    // Khi song được play
    // When the song is played
    audio.onplay = function () {
      _this.isPlaying = true;
      player.classList.add("playing");
      cdThumbAnimate.play();
    };

    // Khi song bị pause
    // When the song is pause
    audio.onpause = function () {
      _this.isPlaying = false;
      player.classList.remove("playing");
      cdThumbAnimate.pause();
    };

    // Khi tiến độ bài hát thay đổi
    // When the song progress changes
    audio.ontimeupdate = function () {
      if (audio.duration) {
        const progressPercent = Math.floor(
          (audio.currentTime / audio.duration) * 100
        );
        progress.value = progressPercent;
      }
    };

    // Xử lý khi tua song
    // Handling when seek
    progress.onchange = function (e) {
      const seekTime = (audio.duration / 100) * e.target.value;
      audio.currentTime = seekTime;
    };

    // Khi next song
    // When next song
    nextBtn.onclick = function () {
      if (_this.isRandom) {
        _this.playRandomSong();
      } else {
        _this.nextSong();
      }
      audio.play();
      _this.render();
      _this.scrollToActiveSong();
    };

    // Khi prev song
    // When prev song
    prevBtn.onclick = function () {
      if (_this.isRandom) {
        _this.playRandomSong();
      } else {
        _this.prevSong();
      }
      audio.play();
      _this.render();
      _this.scrollToActiveSong();
    };

    // Xử lý bật / tắt random song
    // Handling on / off random song
    randomBtn.onclick = function (e) {
      _this.isRandom = !_this.isRandom;
      _this.setConfig("isRandom", _this.isRandom);
      randomBtn.classList.toggle("active", _this.isRandom);
    };

    // Xử lý lặp lại một song
    // Single-parallel repeat processing
    repeatBtn.onclick = function (e) {
      _this.isRepeat = !_this.isRepeat;
      _this.setConfig("isRepeat", _this.isRepeat);
      repeatBtn.classList.toggle("active", _this.isRepeat);
    };

    // Xử lý next song khi audio ended
    // Handle next song when audio ended
    audio.onended = function () {
      if (_this.isRepeat) {
        audio.play();
      } else {
        nextBtn.click();
      }
    };

    // Lắng nghe hành vi click vào playlist
    // Listen to playlist clicks
    playlist.onclick = function (e) {
      const songNode = e.target.closest(".song:not(.active)");

      if (songNode || e.target.closest(".option")) {
        // Xử lý khi click vào song
        // Handle when clicking on the song
        if (songNode) {
          _this.currentIndex = Number(songNode.dataset.index);
          _this.loadCurrentSong();
          _this.render();
          audio.play();
        }

        // Xử lý khi click vào song option
        // Handle when clicking on the song option
        if (e.target.closest(".option")) {
        }
      }
    };
  },
  scrollToActiveSong: function () {
    setTimeout(() => {
      $(".song.active").scrollIntoView({
        behavior: "smooth",
        block: "nearest"
      });
    }, 300);
  },
  loadCurrentSong: function () {
    heading.textContent = this.currentSong.name;
    cdThumb.style.backgroundImage = `url('${this.currentSong.image}')`;
    audio.src = this.currentSong.path;
  },
  loadConfig: function () {
    this.isRandom = this.config.isRandom;
    this.isRepeat = this.config.isRepeat;
  },
  nextSong: function () {
    this.currentIndex++;
    if (this.currentIndex >= this.songs.length) {
      this.currentIndex = 0;
    }
    this.loadCurrentSong();
  },
  prevSong: function () {
    this.currentIndex--;
    if (this.currentIndex < 0) {
      this.currentIndex = this.songs.length - 1;
    }
    this.loadCurrentSong();
  },
  playRandomSong: function () {
    let newIndex;
    do {
      newIndex = Math.floor(Math.random() * this.songs.length);
    } while (newIndex === this.currentIndex);

    this.currentIndex = newIndex;
    this.loadCurrentSong();
  },
  start: function () {
    // Gán cấu hình từ config vào ứng dụng
    // Assign configuration from config to application
    this.loadConfig();

    // Định nghĩa các thuộc tính cho object
    // Defines properties for the object
    this.defineProperties();

    // Lắng nghe / xử lý các sự kiện (DOM events)
    // Listening / handling events (DOM events)
    this.handleEvents();

    // Tải thông tin bài hát đầu tiên vào UI khi chạy ứng dụng
    // Load the first song information into the UI when running the app
    this.loadCurrentSong();

    // Render playlist
    this.render();

    // Hiển thị trạng thái ban đầu của button repeat & random
    // Display the initial state of the repeat & random button
    randomBtn.classList.toggle("active", this.isRandom);
    repeatBtn.classList.toggle("active", this.isRepeat);
  }
};

app.start();
