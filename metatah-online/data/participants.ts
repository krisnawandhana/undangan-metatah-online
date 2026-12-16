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
 */
export const participants: Participant[] = [
  {
    name: "Gede Haricandra Nandakusuma",
    gender: "",
    parents: orangTuaHaricandra,
    photo: "/people/gede-haricandra.png",
  },
  {
    name: "Made Aditya Nanda Pratama",
    gender: "",
    parents: orangTuaHaricandra,
    photo: "/people/made-aditya.png",
  },
  {
    name: "Komang Ariasatya Nanda Pramudia",
    gender: "",
    parents: orangTuaHaricandra,
    photo: "/people/komang-ariasatya.png",
  },
  {
    name: "Gede Aris Permana",
    gender: "",
    parents: { father: "Kadek Mangku Ariawan", mother: "" },
    photo: "/people/gede-aris.png",
  },
  {
    name: "Gede Nemo Merta Pratama",
    gender: "",
    parents: { father: "Gede Budanaya", mother: "" },
    photo: "/people/gede-nemo.png",
  },
  {
    name: "Kadek Firgo Dwi Putra",
    gender: "",
    parents: { father: "Kadek Budiartawan", mother: "" },
    photo: "/people/kadek-firgo.png",
  },
  {
    name: "Kadek Gian Murti Wijayanti",
    gender: "",
    parents: { father: "Made Mangku Suarnawa", mother: "" },
    photo: "/people/kadek-gian.png",
  },
  {
    name: "Kadek Krisna Saputra",
    gender: "",
    parents: { father: "Putu Tirta", mother: "" },
    photo: "/people/kadek-krisna.png",
  },
  {
    name: "Ketut Hardi Saryana Surya",
    gender: "",
    parents: { father: "Made Mara ", mother: "" },
    photo: "/people/ketut-hardi.png",
    photoPosition: "50% 20%",
  },
  {
    name: "Komang Firnanda Nariasih Eka Putri",
    gender: "",
    parents: { father: "Kadek Budiartawan", mother: "" },
    photo: "/people/komang-firnanda.png",
  },
  {
    name: "Komang Harshita Sri Martini",
    gender: "",
    parents: { father: "Gede Sura", mother: "" },
    photo: "/people/komang-harshita.png",
  },
  {
    name: "Putu Miska Kusuma Dewi",
    gender: "",
    parents: { father: "Gede Subiakta", mother: "" },
    photo: "/people/putu-miska.png",
  },
];
