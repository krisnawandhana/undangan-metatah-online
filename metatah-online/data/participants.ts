import type { Participant } from "@/types/invitation";

// Gede Haricandra, Made Aditya, dan Komang Ariasatya bersaudara — cukup isi sekali.
const orangTuaHaricandra = { father: "Komang Ariawan", mother: "" };

/**
 * Daftar peserta metatah — urutan di sini = urutan kartu di halaman.
 *
 * - name    : nama lengkap (sementara diambil dari nama file foto)
 * - gender  : "putra" atau "putri"; kalau kosong tertulis "Anak dari"
 * - parents : nama ayah & ibu; yang kosong tidak ditampilkan
 * - photo   : file di public/people/
 * - photoFocus : (ponsel) titik tengah kepala di foto, x/y 0–1 + zoom
 */
export const participants: Participant[] = [
  {
    name: "Gede Haricandra Nandakusuma",
    gender: "",
    parents: orangTuaHaricandra,
    photo: "/people/gede-haricandra2.png",
    photoFocus: { x: 0.52, y: 0.42, zoom: 1.3 },
  },
  {
    name: "Made Aditya Nanda Pratama",
    gender: "",
    parents: orangTuaHaricandra,
    photo: "/people/made-aditya2.png",
    photoFocus: { x: 0.46, y: 0.40, zoom: 1.5 },
  },
  {
    name: "Komang Ariasatya Nanda Pramudia",
    gender: "",
    parents: orangTuaHaricandra,
    photo: "/people/komang-ariasatya2.png",
    photoFocus: { x: 0.46, y: 0.39, zoom: 1.25 },
  },
  {
    name: "Gede Aris Permana",
    gender: "",
    parents: { father: "Kadek Mangku Ariawan", mother: "" },
    photo: "/people/gede-aris2.png",
    photoFocus: { x: 0.46, y: 0.23, zoom: 1.7 },
    photoPosition: "50% 6%",
  },
  {
    name: "Gede Nemo Merta Pratama",
    gender: "",
    parents: { father: "Gede Budanaya", mother: "" },
    photo: "/people/gede-nemo2.png",
    photoFocus: { x: 0.52, y: 0.45, zoom: 1.3 },
  },
  {
    name: "Kadek Firgo Dwi Putra",
    gender: "",
    parents: { father: "Kadek Budiartawan", mother: "" },
    photo: "/people/kadek-firgo2.png",
    photoBackground: "/people/bg-image.png",
    photoFocus: { x: 0.49, y: 0.40, zoom: 0.85 },
  },
  {
    name: "Kadek Gian Murti Wijayanti",
    gender: "",
    parents: { father: "Made Mangku Suarnawa", mother: "" },
    photo: "/people/kadek-gian2.png",
    photoFocus: { x: 0.49, y: 0.30, zoom: 2.5 },
    photoPosition: "49% 50%",
  },
  {
    name: "Kadek Krisna Saputra",
    gender: "",
    parents: { father: "Putu Tirta", mother: "" },
    photo: "/people/kadek-krisna2.png",
    photoFocus: { x: 0.49, y: 0.13, zoom: 1.6 },
    photoPosition: "50% 6%",
  },
  {
    name: "Ketut Hardi Saryana Surya",
    gender: "",
    parents: { father: "Made Mara ", mother: "" },
    photo: "/people/ketut-hardi2.png",
    photoFocus: { x: 0.49, y: 0.27, zoom: 0.9 },
    photoBackground: "/people/bg-image.png",
    photoPosition: "50% 15%",
  },
  {
    name: "Komang Firnanda Nariasih Eka Putri",
    gender: "",
    parents: { father: "Kadek Budiartawan", mother: "" },
    photo: "/people/komang-firnanda2.png",
    photoFocus: { x: 0.5, y: 0.28, zoom: 1.25 },
  },
  {
    name: "Komang Harshita Sri Martini",
    gender: "",
    parents: { father: "Gede Sura", mother: "" },
    photo: "/people/komang-harshita.png",
    photoFocus: { x: 0.5, y: 0.285, zoom: 3.4 },
    photoPosition: "50% 5%",
  },
  {
    name: "Putu Miska Kusuma Dewi",
    gender: "",
    parents: { father: "Gede Subiakta", mother: "" },
    photo: "/people/putu-miska2.png",
    photoBackground: "/people/bg-image.png",
    photoFocus: { x: 0.5, y: 0.30, zoom: 1.05 },
  },
];
