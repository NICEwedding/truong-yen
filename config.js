/* config.js - cấu hình dễ chỉnh
   Nếu anh có iframe embed chính xác từ Google Maps (Share > Embed a map),
   paste src vào mapEmbed. Nếu không, mapEmbed để trống và script sẽ
   hiển thị một bản đồ tìm kiếm bằng mapUrl.
*/
const WEDDING_CONFIG = {
  groomName: "Văn Trường    ",
  brideName: " hải Yến ",

  weddingDate: "11/27/2025  11:00:00",
  location: "Tại Địa chỉ:451 Nguyễn Công Trứ, Bích Đà, Ninh Bình",

  // link mở ngoài (mở app Google Maps trên điện thoại)
  mapUrl: "https://www.google.com/maps/place/451+Nguy%E1%BB%85n+C%C3%B4ng+Tr%E1%BB%A9,+B%C3%ADch+%C4%90%C3%A0,+Ninh+B%C3%ACnh/@20.2456468,105.9904054,1205m/data=!3m2!1e3!4b1!4m6!3m5!1s0x313670b6f4f85cd1:0xd4ac27386a41d657!8m2!3d20.2456468!4d105.9904054!16s%2Fg%2F11fy_5dd7j?entry=ttu&g_ep=EgoyMDI1MTAyMi4wIKXMDSoASAFQAw%3D%3D",

  // link embed hiển thị trực tiếp trong trang
  mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d5249.418293343147!2d105.9904054!3d20.245646799999996!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x313670b6f4f85cd1%3A0xd4ac27386a41d657!2zNDUxIE5ndXnhu4VuIEPDtG5nIFRy4bupLCBCw61jaCDEkMOgLCBOaW5oIELDrG5o!5e1!3m2!1svi!2s!4v1761546852959!5m2!1svi!2s",

  heroImage: "assets/hero-cover.jpg",
  doorLeft: "assets/A.png",
  doorRight: "assets/B.png",

  music: "assets/Music.mp3",

  effectImage: "assets/effect.png",
  effectEnabled: true,

  videoUrl: "https://www.youtube.com/embed/v1Pc56Y7C-A",

  gallery: [
    {src:"assets/g1.jpg"},
    {src:"assets/g2.jpg"},
    {src:"assets/g3.jpg"},
    {src:"assets/g4.jpg"},
    {src:"assets/g5.jpg"},
    {src:"assets/g6.jpg"},
    {src:"assets/g7.jpg"},
    {src:"assets/g8.jpg"},
    {src:"assets/g9.jpg"},
    {src:"assets/g10.jpg"},
	{src:"assets/g11.jpg"},
    {src:"assets/g12.jpg"},
    {src:"assets/g13.jpg"},
    {src:"assets/g14.jpg"},
	{src:"assets/g15.jpg"},
    {src:"assets/g16.jpg"}
  ],

  invitation: {
    groomSide: {
      avatar: "assets/g1.jpg",
      name: "Văn Trường  ",
      parents: "Bố: Trần Văn Thanh<br>Mẹ: Đinh Thị Loan",
      address: "451 Nguyễn Công Trứ, phố Bắc Sơn, P.Bích Đào, TP.Ninh Bình, T.Ninh Bình"
    },
    brideSide: {
      avatar: "assets/g2.jpg",
      name: "Hải Yến ",
      parents: "Bố:Vũ Văn Hải<br>Mẹ: Lê Thị Ánh",
      address: "Địa chỉ: Thôn Bến, xã Hợp Tiến, thành phố Hải Phòng"
    }
  },

  qr: [
    {src: "assets/QR01.jpg", title: "Nhà Trai -Trần Văn Trường ", info: "Chân thành cảm ơn !"},
    {src: "assets/QR02.jpg", title: "Nhà Gái - Vũ Thị Hải Yến", info: "Chân thành cảm ơn !"}
  ],
};
