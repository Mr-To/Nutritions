/**
 * Danh mục sản phẩm dinh dưỡng & chăm sóc sức khỏe
 * Nguồn tham khảo: Amway Việt Nam (Nutrilite™ & BodyKey by Nutrilite)
 * Thương hiệu phân phối & tư vấn: Ngọc Linh Health&Beauty
 */

export const CATEGORIES = [
  { id: "all", label: "Tất cả sản phẩm" },
  { id: "essential", label: "Dinh dưỡng thiết yếu" },
  { id: "immunity", label: "Vitamin & Sắc đẹp" },
  { id: "bodykey", label: "Quản lý cân nặng BodyKey" },
  { id: "targeted", label: "Xương khớp & Tim mạch" },
  { id: "gut", label: "Tiêu hóa & Gan" }
];

export const PRODUCTS = [
  {
    id: "double-x",
    sku: "120844VN",
    name: "Nutrilite™ Double X",
    shortName: "Double X",
    category: "essential",
    categoryLabel: "Dinh dưỡng thiết yếu",
    badge: "Bán chạy nhất",
    price: 1469000,
    altPriceNote: "1.390.000₫ (bản không khay)",
    pack: "Hộp 186 viên (có khay)",
    summary: "Bổ sung 12 vitamin, 10 khoáng chất và 22 dưỡng chất thực vật từ rau củ quả 5 sắc màu hữu cơ.",
    benefits: [
      "Tăng cường sức đề kháng và nâng cao thể trạng toàn diện",
      "Chống oxy hóa mạnh mẽ từ tổ hợp Phytonutrients 5 màu",
      "Bù đắp vi chất thiếu hụt cho người bận rộn, ăn ít rau xanh"
    ],
    ingredients: "Chiết xuất hương thảo, nghệ, đậu fava, cỏ linh lăng, acerola cherry, việt quất, bông cải xanh, cà chua cùng 12 vitamin và 10 khoáng chất.",
    usage: "Uống 2 lần mỗi ngày (mỗi lần 1 viên Vitamin + 1 viên Khoáng chất + 1 viên Dưỡng chất thực vật) ngay sau bữa ăn.",
    image: "assets/images/products/120844VN.jpg",
    accentTone: "#E9D3D3",
    featured: true
  },
  {
    id: "all-plant-protein",
    sku: "110415",
    name: "Nutrilite™ All Plant Protein Powder",
    shortName: "All Plant Protein",
    category: "essential",
    categoryLabel: "Dinh dưỡng thiết yếu",
    badge: "Nền tảng hằng ngày",
    price: 905000,
    pack: "Hộp 450g",
    summary: "100% đạm thực vật sạch từ đậu nành, lúa mì và đậu Hà Lan, cung cấp 9 axit amin thiết yếu.",
    benefits: [
      "Chỉ số PDCAAS = 1.0 giúp cơ thể hấp thu đạm tối đa",
      "Ít béo, không cholesterol, không lactose — êm dịu cho dạ dày",
      "Hỗ trợ săn chắc cơ bắp, tái tạo da tóc và bảo vệ tim mạch"
    ],
    ingredients: "Protein đậu nành phân lập (80,6%), protein lúa mì (10%), protein đậu Hà Lan (7,5%), lecithin.",
    usage: "Pha 1 muỗng (10g) với 200ml nước, sữa hạt hoặc sinh tố trái cây mỗi ngày 1–2 lần.",
    image: "assets/images/products/110415.jpg",
    accentTone: "#DDE6DC",
    featured: true
  },
  {
    id: "triple-omega-3",
    sku: "126136vn",
    name: "Nutrilite™ Advanced Triple Omega-3",
    shortName: "Triple Omega-3",
    category: "essential",
    categoryLabel: "Dinh dưỡng thiết yếu",
    badge: "Tim mạch & Trí não",
    price: 858000,
    pack: "Hộp 60 viên nang mềm",
    summary: "Nguồn axit béo Omega-3 (EPA & DHA) tinh khiết từ cá hồi vùng nước lạnh kết hợp dầu hạt chia trắng.",
    benefits: [
      "Hỗ trợ sức khỏe tim mạch và ổn định mỡ máu",
      "Nuôi dưỡng tế bào não bộ, cải thiện sự tập trung",
      "Bảo vệ thị lực, giảm khô mỏi mắt khi làm việc với màn hình"
    ],
    ingredients: "Dầu cá tinh chế từ cá hồi, cá trích, cá thu vùng nước lạnh Na Uy, dầu hạt chia trắng hữu cơ, Vitamin E tự nhiên.",
    usage: "Uống 1 viên mỗi ngày ngay sau bữa ăn để hấp thu tốt nhất cùng chất béo bữa ăn.",
    image: "assets/images/products/126136vn.jpg",
    accentTone: "#E9D3D3",
    featured: true
  },
  {
    id: "daily",
    sku: "126009VN",
    name: "Nutrilite™ Daily",
    shortName: "Nutrilite Daily",
    category: "essential",
    categoryLabel: "Dinh dưỡng thiết yếu",
    badge: "Tiết kiệm mỗi ngày",
    price: 292000,
    pack: "Hộp 60 viên",
    summary: "Vitamin và khoáng chất tổng hợp gọn nhẹ mỗi ngày 1 viên, kết hợp bột đông khô rau củ quả.",
    benefits: [
      "Cung cấp 11 vitamin và 7 khoáng chất thiết yếu hằng ngày",
      "Phù hợp người mới bắt đầu bổ sung vi chất cơ bản",
      "Giúp giảm mệt mỏi, duy trì năng lượng làm việc suốt ngày"
    ],
    ingredients: "Vitamin A, C, D, E, nhóm B, Canxi, Sắt, Kẽm, Đồng, Mangan và bột đông khô cỏ linh lăng, cải xoong, mùi tây, rau bina, cà rốt.",
    usage: "Uống 1 viên mỗi ngày cùng hoặc ngay sau bữa ăn.",
    image: "assets/images/products/126009VN.jpg",
    accentTone: "#DDE6DC",
    featured: false
  },
  {
    id: "vitamin-c-er",
    sku: "109745VN",
    name: "Nutrilite™ Vitamin C Extended Release",
    shortName: "Vitamin C Kéo Dài",
    category: "immunity",
    categoryLabel: "Vitamin & Sắc đẹp",
    badge: "Đề kháng & Sáng da",
    price: 407000,
    altPriceNote: "1.089.000₫ (hộp lớn 180 viên)",
    pack: "Hộp 60 viên",
    summary: "Vitamin C từ quả Acerola Cherry với công nghệ giải phóng kéo dài suốt 8 giờ, hấp thu êm dịu.",
    benefits: [
      "Giải phóng từ từ trong 8 giờ, hạn chế thất thoát qua đường tiểu",
      "Hỗ trợ tăng cường sức đề kháng và chống oxy hóa tế bào",
      "Thúc đẩy tổng hợp collagen tự nhiên giúp da sáng khỏe"
    ],
    ingredients: "Vitamin C (500mg/viên) từ axit ascorbic và bột đông khô quả Acerola Cherry hữu cơ cùng chiết xuất bioflavonoid vỏ cam chanh.",
    usage: "Uống 1 viên mỗi ngày ngay sau bữa ăn sáng.",
    image: "assets/images/products/109745VN.jpg",
    accentTone: "#E9D3D3",
    featured: true
  },
  {
    id: "vitamin-b-dual",
    sku: "110171",
    name: "Nutrilite™ Vitamin B Dual-Action",
    shortName: "Vitamin B Tác Động Kép",
    category: "immunity",
    categoryLabel: "Vitamin & Sắc đẹp",
    badge: "Năng lượng bền bỉ",
    price: 506000,
    pack: "Hộp 60 viên",
    summary: "Tổ hợp 8 Vitamin nhóm B với 2 lớp giải phóng nhanh & chậm, tiếp năng lượng suốt 8 giờ.",
    benefits: [
      "Hỗ trợ chuyển hóa năng lượng, giảm uể oải và căng thẳng",
      "Bổ sung đủ 8 vitamin nhóm B từ tảo xoắn Spirulina tự nhiên",
      "Hỗ trợ hệ thần kinh và làn da, mái tóc khỏe mạnh"
    ],
    ingredients: "Vitamin B1, B2, B3, B5, B6, B7 (Biotin), B9 (Axit Folic), B12 kết hợp bột tảo xoắn Spirulina.",
    usage: "Uống 1 viên mỗi ngày cùng bữa ăn sáng.",
    image: "assets/images/products/110171.jpg",
    accentTone: "#DDE6DC",
    featured: false
  },
  {
    id: "vitamin-e",
    sku: "A4261",
    name: "Nutrilite™ Vitamin E",
    shortName: "Vitamin E & Selen",
    category: "immunity",
    categoryLabel: "Vitamin & Sắc đẹp",
    badge: "Chống lão hóa da",
    price: 636000,
    pack: "Hộp 60 viên",
    summary: "Vitamin E tự nhiên kết hợp Selen từ men giúp bảo vệ màng tế bào, dưỡng ẩm và chống lão hóa.",
    benefits: [
      "Chống oxy hóa lipid màng tế bào, làm chậm dấu hiệu lão hóa",
      "Hỗ trợ làn da mềm mịn, giảm khô sạm từ bên trong",
      "Kết hợp Selen tăng hiệu quả bảo vệ tế bào và miễn dịch"
    ],
    ingredients: "Vitamin E tự nhiên (D-alpha tocopherol) và Selen từ nấm men, chiết xuất mùi tây.",
    usage: "Uống 1 viên mỗi ngày cùng bữa ăn có chất béo.",
    image: "assets/images/products/A4261.jpg",
    accentTone: "#E9D3D3",
    featured: false
  },
  {
    id: "zinc-holy-basil",
    sku: "125394",
    name: "Nutrilite™ Immunity Defense Zinc + Holy Basil",
    shortName: "Kẽm & Hương Nhu Tía",
    category: "immunity",
    categoryLabel: "Vitamin & Sắc đẹp",
    badge: "Miễn dịch hô hấp",
    price: 488000,
    pack: "Hộp 60 viên",
    summary: "Kết hợp Kẽm, Đồng và chiết xuất lá Hương Nhu Tía hỗ trợ hàng rào miễn dịch và đường hô hấp.",
    benefits: [
      "Hỗ trợ tăng sức đề kháng, nhất là khi giao mùa",
      "Bổ sung Kẽm & Đồng cân đối giúp da, móng và tóc khỏe",
      "Hương nhu tía hữu cơ giúp bảo vệ niêm mạc đường hô hấp"
    ],
    ingredients: "Kẽm (15mg), Đồng, Selen và chiết xuất lá Hương Nhu Tía (Holy Basil) hữu cơ.",
    usage: "Uống 1–2 viên mỗi ngày cùng bữa ăn.",
    image: "assets/images/products/125394.jpg",
    accentTone: "#DDE6DC",
    featured: false
  },
  {
    id: "iron-folic",
    sku: "102046",
    name: "Nutrilite™ Iron Folic",
    shortName: "Sắt & Axit Folic",
    category: "immunity",
    categoryLabel: "Vitamin & Sắc đẹp",
    badge: "Dành cho phái đẹp",
    price: 281000,
    pack: "Hộp 120 viên",
    summary: "Kết hợp 3 nguồn sắt êm dịu dạ dày cùng axit folic và chiết xuất rau bina hữu cơ.",
    benefits: [
      "Hỗ trợ quá trình tạo hồng cầu, giảm hoa mắt chóng mặt",
      "Giảm nguy cơ thiếu máu do thiếu sắt ở phụ nữ",
      "Bổ sung axit folic cần thiết cho phụ nữ chuẩn bị mang thai"
    ],
    ingredients: "Sắt bisglycinate, sắt fumarate, cải bẹ xanh, Axit Folic, Vitamin C từ Acerola Cherry và bột rau bina.",
    usage: "Uống 1–2 viên mỗi ngày cùng bữa ăn (tránh uống chung ngay với trà hoặc cà phê).",
    image: "assets/images/products/102046.jpg",
    accentTone: "#E9D3D3",
    featured: false
  },
  {
    id: "bodykey-choco",
    sku: "124490",
    name: "BodyKey by Nutrilite – Vị Sô Cô La",
    shortName: "BodyKey Sô Cô La",
    category: "bodykey",
    categoryLabel: "Quản lý cân nặng BodyKey",
    badge: "Bữa ăn kiểm soát calo",
    price: 1010000,
    pack: "Hộp 14 gói (51g/gói)",
    summary: "Bữa ăn thay thế khoa học hương Sô Cô La thơm ngậy, kiểm soát năng lượng nhưng vẫn đủ đạm, xơ và 22 vi chất.",
    benefits: [
      "Kiểm soát chính xác lượng calo mỗi bữa (~200 kcal khi pha)",
      "Giàu đạm thực vật và chất xơ giúp no lâu, hạn chế thèm ăn vặt",
      "Cân đối 22 vitamin & khoáng chất giúp giảm cân mà không mệt mỏi"
    ],
    ingredients: "Protein đậu nành phân lập, chất xơ hòa tan, bột ca cao tự nhiên, dầu thực vật lành mạnh, 22 vitamin và khoáng chất.",
    usage: "Pha 1 gói với 250ml nước lọc hoặc sữa tách béo/sữa hạt không đường thay cho 1–2 bữa chính mỗi ngày.",
    image: "assets/images/products/124490.jpg",
    accentTone: "#E9D3D3",
    featured: true
  },
  {
    id: "bodykey-milktea",
    sku: "124499",
    name: "BodyKey by Nutrilite – Vị Trà Sữa",
    shortName: "BodyKey Trà Sữa",
    category: "bodykey",
    categoryLabel: "Quản lý cân nặng BodyKey",
    badge: "Được yêu thích",
    price: 1010000,
    pack: "Hộp 14 gói",
    summary: "Thỏa mãn cơn thèm trà sữa theo cách lành mạnh: ít đường, giàu đạm thực vật và chất xơ.",
    benefits: [
      "Hương trà sữa thanh nhẹ, không lo dư thừa đường và chất béo xấu",
      "Hỗ trợ siết dáng giữ eo cho dân văn phòng bận rộn",
      "Pha nhanh trong 30 giây, tiện mang theo khi đi làm hoặc du lịch"
    ],
    ingredients: "Đạm thực vật, chất xơ hòa tan, chiết xuất trà đen, bột sữa tách béo và tổ hợp 22 vitamin khoáng chất.",
    usage: "Lắc đều 1 gói với 250ml nước mát hoặc nước ấm, dùng thay bữa sáng hoặc bữa tối nhẹ.",
    image: "assets/images/products/124499.jpg",
    accentTone: "#DDE6DC",
    featured: false
  },
  {
    id: "bodykey-coffee",
    sku: "124492",
    name: "BodyKey by Nutrilite – Vị Cà Phê",
    shortName: "BodyKey Cà Phê",
    category: "bodykey",
    categoryLabel: "Quản lý cân nặng BodyKey",
    badge: "Bữa sáng tỉnh táo",
    price: 1155000,
    pack: "Hộp 14 gói",
    summary: "Bữa sáng dinh dưỡng hương cà phê dịu nhẹ, giúp tỉnh táo làm việc và giữ vóc dáng thon gọn.",
    benefits: [
      "Thay thế bữa sáng nhanh gọn, giàu đạm & chất xơ",
      "Hương cà phê tự nhiên tạo cảm giác sảng khoái đầu ngày",
      "Kiểm soát calo thông minh, hỗ trợ duy trì cân nặng lý tưởng"
    ],
    ingredients: "Đạm thực vật, chất xơ tiêu hóa, bột cà phê rang xay hòa tan và 22 vitamin, khoáng chất thiết yếu.",
    usage: "Pha 1 gói với 250ml nước ấm hoặc lạnh, khuấy/lắc đều và thưởng thức.",
    image: "assets/images/products/124492.jpg",
    accentTone: "#E9D3D3",
    featured: false
  },
  {
    id: "bodykey-cereal",
    sku: "315512",
    name: "BodyKey by Nutrilite – Vị Ngũ Cốc",
    shortName: "BodyKey Ngũ Cốc",
    category: "bodykey",
    categoryLabel: "Quản lý cân nặng BodyKey",
    badge: "Giàu xơ no lâu",
    price: 1430000,
    pack: "Hộp 14 gói",
    summary: "Hương vị ngũ cốc bùi béo tự nhiên, bổ sung hạt ngũ cốc giòn nhẹ giúp no lâu và êm bụng.",
    benefits: [
      "Cung cấp năng lượng ổn định không gây tăng đường huyết đột ngột",
      "Hỗ trợ tiêu hóa tốt nhờ hàm lượng chất xơ thực vật cao",
      "Phù hợp cả người giữ dáng lẫn người cần bữa phụ lành mạnh"
    ],
    ingredients: "Protein thực vật, hỗn hợp ngũ cốc nguyên hạt, chất xơ hòa tan, vitamin và khoáng chất cân đối.",
    usage: "Pha 1 gói với 250ml nước ấm hoặc sữa hạt không đường, dùng ngay sau khi pha.",
    image: "assets/images/products/315512.jpg",
    accentTone: "#DDE6DC",
    featured: false
  },
  {
    id: "cb-plus",
    sku: "103050",
    name: "Nutrilite™ CB Plus",
    shortName: "CB Plus",
    category: "bodykey",
    categoryLabel: "Quản lý cân nặng BodyKey",
    badge: "Kiểm soát tinh bột",
    price: 901000,
    pack: "Hộp 90 viên",
    summary: "Chiết xuất đậu thận trắng và đậu nành lên men, hỗ trợ hạn chế hấp thu tinh bột dư thừa.",
    benefits: [
      "Hỗ trợ làm chậm quá trình phân giải tinh bột thành đường",
      "Đồng hành lý tưởng trong những bữa tiệc hoặc bữa ăn giàu cơm, bún, bánh",
      "Kết hợp hiệu quả cùng chương trình quản lý cân nặng BodyKey"
    ],
    ingredients: "Chiết xuất đậu thận trắng (Phaseolus vulgaris), chiết xuất đậu nành lên men và bột đông khô mùi tây.",
    usage: "Uống 1–3 viên ngay trước bữa ăn có nhiều tinh bột.",
    image: "assets/images/products/103050.jpg",
    accentTone: "#E9D3D3",
    featured: false
  },
  {
    id: "greentrim",
    sku: "117085",
    name: "Nutrilite™ GreenTrim",
    shortName: "GreenTrim",
    category: "bodykey",
    categoryLabel: "Quản lý cân nặng BodyKey",
    badge: "Đốt mỡ & Vòng eo",
    price: 923000,
    pack: "Hộp 60 viên",
    summary: "Chiết xuất trà xanh không caffein kết hợp công nghệ Phytosome (EGCG), hỗ trợ chuyển hóa mỡ thừa.",
    benefits: [
      "Công nghệ Phytosome giúp hấp thu EGCG trà xanh vượt trội",
      "Hỗ trợ giảm mỡ vùng bụng và kiểm soát số đo vòng eo",
      "Không chứa caffein gây mất ngủ hay hồi hộp"
    ],
    ingredients: "Phức hợp GreenSelect® Phytosome (chiết xuất trà xanh chuẩn hóa EGCG và phospholipid đậu nành), chiết xuất tảo nâu.",
    usage: "Uống 2 viên mỗi ngày chia 2 lần (trước hoặc trong bữa ăn).",
    image: "assets/images/products/117085.jpg",
    accentTone: "#DDE6DC",
    featured: false
  },
  {
    id: "cal-mag-d",
    sku: "110610",
    name: "Nutrilite™ Cal Mag D",
    shortName: "Cal Mag D",
    category: "targeted",
    categoryLabel: "Xương khớp & Tim mạch",
    badge: "Xương chắc khỏe",
    price: 715000,
    pack: "Hộp 180 viên",
    summary: "Canxi từ tảo biển đỏ thiên nhiên kết hợp Magiê và Vitamin D3 theo tỷ lệ vàng giúp xương răng chắc khỏe.",
    benefits: [
      "Nguồn Canxi thực vật từ tảo biển đỏ vùng biển Iceland dễ hấp thu",
      "Vitamin D3 và Magiê hỗ trợ dẫn truyền Canxi vào xương tối ưu",
      "Giảm nguy cơ loãng xương, chuột rút ở người trưởng thành và người lớn tuổi"
    ],
    ingredients: "Canxi cacbonat, bột tảo biển đỏ (Calcified Seaweed), Magiê oxit, Kẽm, Đồng, Mangan và Vitamin D3.",
    usage: "Uống 1 viên/lần, 3 lần mỗi ngày cùng bữa ăn.",
    image: "assets/images/products/110610.jpg",
    accentTone: "#DDE6DC",
    featured: true
  },
  {
    id: "joint-health",
    sku: "104664",
    name: "Nutrilite™ Joint Health (Glucosamine)",
    shortName: "Joint Health",
    category: "targeted",
    categoryLabel: "Xương khớp & Tim mạch",
    badge: "Linh hoạt khớp",
    price: 990000,
    pack: "Hộp 120 viên",
    summary: "Bổ sung Glucosamine, chiết xuất nhũ hương và Vitamin C hỗ trợ tái tạo sụn và tăng dịch khớp.",
    benefits: [
      "Hỗ trợ tăng tiết dịch khớp, giảm khô cứng khớp khi vận động",
      "Giúp giảm nhẹ triệu chứng đau mỏi, thoái hóa khớp",
      "Phù hợp người chơi thể thao, đi lại nhiều hoặc người trung niên"
    ],
    ingredients: "Glucosamine Hydrochloride, chiết xuất nhựa cây nhũ hương (Boswellia serrata), bột đông khô Acerola Cherry, chiết xuất cam chanh.",
    usage: "Uống 2 lần mỗi ngày, mỗi lần 2 viên cùng bữa ăn.",
    image: "assets/images/products/104664.jpg",
    accentTone: "#E9D3D3",
    featured: false
  },
  {
    id: "coq10",
    sku: "860100",
    name: "Nutrilite™ Heart Health CoQ10",
    shortName: "Heart Health CoQ10",
    category: "targeted",
    categoryLabel: "Xương khớp & Tim mạch",
    badge: "Năng lượng tim mạch",
    price: 1168000,
    pack: "Hộp 60 viên",
    summary: "Bổ sung Coenzyme Q10 và chiết xuất hương thảo giúp nuôi dưỡng cơ tim và chống oxy hóa.",
    benefits: [
      "Cung cấp năng lượng cho tế bào cơ tim hoạt động bền bỉ",
      "Chống oxy hóa, hỗ trợ giảm mệt mỏi ở người sau tuổi 30",
      "Đặc biệt hữu ích cho người làm việc cường độ cao hoặc lớn tuổi"
    ],
    ingredients: "Coenzyme Q10 (Ubidecarenone), L-Carnitine, Taurine, chiết xuất lá hương thảo và phức hợp Bioflavonoid.",
    usage: "Uống 1–2 viên mỗi ngày cùng bữa ăn.",
    image: "assets/images/products/860100.jpg",
    accentTone: "#DDE6DC",
    featured: false
  },
  {
    id: "vision-health",
    sku: "124321",
    name: "Nutrilite™ Vision Health Plus",
    shortName: "Vision Health Plus",
    category: "targeted",
    categoryLabel: "Xương khớp & Tim mạch",
    badge: "Bảo vệ đôi mắt",
    price: 913000,
    pack: "Hộp 62 viên",
    summary: "Bổ sung Lutein, Zeaxanthin và chiết xuất việt quất đen giúp lọc ánh sáng xanh và giảm mỏi mắt.",
    benefits: [
      "Bảo vệ điểm vàng và võng mạc trước ánh sáng xanh từ điện thoại, máy tính",
      "Giảm khô nhức, mỏi mắt khi học tập và làm việc lâu",
      "Hỗ trợ duy trì thị lực sáng khỏe theo tuổi tác"
    ],
    ingredients: "Lutein và Zeaxanthin từ hoa cúc vạn thọ, chiết xuất quả việt quất đen (Bilberry), Beta-carotene và Vitamin E.",
    usage: "Uống 2 viên mỗi ngày ngay sau bữa ăn.",
    image: "assets/images/products/124321.jpg",
    accentTone: "#E9D3D3",
    featured: false
  },
  {
    id: "probiotic",
    sku: "120571VN",
    name: "Nutrilite™ Probiotic",
    shortName: "Nutrilite Probiotic",
    category: "gut",
    categoryLabel: "Tiêu hóa & Gan",
    badge: "Đường ruột & Đề kháng",
    price: 1041000,
    pack: "Hộp 30 gói",
    summary: "Bổ sung 6,3 tỷ lợi khuẩn sống bền axit dạ dày kết hợp chất xơ hòa tan Inulin cho hệ tiêu hóa khỏe.",
    benefits: [
      "Chủng lợi khuẩn chọn lọc (HN019, NCFM) sống sót tốt qua dịch vị dạ dày",
      "Cân bằng hệ vi sinh đường ruột, giảm đầy hơi, khó tiêu",
      "Hỗ trợ tăng cường miễn dịch đường ruột (nơi tập trung 70% tế bào miễn dịch)"
    ],
    ingredients: "5 chủng lợi khuẩn (Bifidobacterium lactis HN019, Lactobacillus acidophilus NCFM...), chất xơ hòa tan Inulin từ rễ rau diếp xoăn.",
    usage: "Dùng trực tiếp 1 gói/ngày hoặc rắc lên đồ ăn/nước nguội (không pha nước nóng).",
    image: "assets/images/products/120571VN.jpg",
    accentTone: "#DDE6DC",
    featured: true
  },
  {
    id: "fiber-powder",
    sku: "102736",
    name: "Nutrilite™ Fiber Powder",
    shortName: "Chất Xơ Hòa Tan",
    category: "gut",
    categoryLabel: "Tiêu hóa & Gan",
    badge: "Nhẹ bụng mỗi ngày",
    price: 770000,
    pack: "Hộp 30 gói",
    summary: "Chất xơ hòa tan tinh khiết từ 3 nguồn thực vật, không màu không mùi, dễ hòa tan vào mọi thức uống.",
    benefits: [
      "Bổ sung 4g chất xơ hòa tan mỗi gói cho người ăn thiếu rau",
      "Hỗ trợ nhu động ruột đều đặn, giảm táo bón",
      "Nuôi dưỡng lợi khuẩn đường ruột và hỗ trợ kiểm soát đường huyết, cholesterol"
    ],
    ingredients: "Maltodextrin kháng tiêu hóa, Guar Gum thủy phân một phần và Inulin từ rễ cây diếp xoăn.",
    usage: "Pha 1 gói vào 250–350ml nước lọc, nước ép hoặc canh súp mỗi ngày 1–2 lần, nhớ uống đủ nước.",
    image: "assets/images/products/102736.jpg",
    accentTone: "#E9D3D3",
    featured: false
  },
  {
    id: "liver-health",
    sku: "A0804",
    name: "Nutrilite™ Liver Health",
    shortName: "Liver Health (Kế Sữa)",
    category: "gut",
    categoryLabel: "Tiêu hóa & Gan",
    badge: "Bảo vệ lá gan",
    price: 959000,
    pack: "Hộp 60 viên",
    summary: "Chiết xuất cây Kế Sữa (Milk Thistle), rễ bồ công anh và nghệ giúp giải độc và bảo vệ tế bào gan.",
    benefits: [
      "Hỗ trợ tăng cường chức năng gan và thải độc cơ thể",
      "Bảo vệ tế bào gan trước áp lực thức khuya, ăn uống nhiều dầu mỡ, rượu bia",
      "Giúp giảm tình trạng nóng trong, mệt mỏi và da xỉn màu do gan yếu"
    ],
    ingredients: "Chiết xuất hạt Kế Sữa (Silymarin), chiết xuất rễ Bồ Công Anh, chiết xuất Nghệ và bột đông khô Acerola Cherry.",
    usage: "Uống 2 viên mỗi ngày cùng bữa ăn.",
    image: "assets/images/products/A0804.jpg",
    accentTone: "#DDE6DC",
    featured: false
  },
  {
    id: "collagen-peptide",
    sku: "119293",
    name: "Nutrilite™ Mixed Collagen Peptide Drink",
    shortName: "Collagen Peptide",
    category: "immunity",
    categoryLabel: "Vitamin & Sắc đẹp",
    badge: "Săn chắc làn da",
    price: 1112000,
    pack: "Hộp 30 gói",
    summary: "Bổ sung Collagen Peptide từ cá biển sâu kết hợp chiết xuất hoa cúc và đậu nành giúp da đàn hồi, căng mịn.",
    benefits: [
      "Collagen phân tử nhỏ (Peptide) dễ hấp thu vào tầng trung bì da",
      "Kết hợp chiết xuất hoa cúc trắng & đậu nành hỗ trợ chống oxy hóa",
      "Dạng gói bột hòa tan tiện lợi, hương thơm dịu nhẹ dễ uống"
    ],
    ingredients: "Collagen Peptide từ cá (Marine Collagen Peptide), peptide đậu nành, chiết xuất hoa cúc tự nhiên.",
    usage: "Pha 1 gói với 100–150ml nước ấm hoặc nước nguội mỗi ngày trước khi ngủ hoặc buổi sáng.",
    image: "assets/images/products/119293.jpg",
    accentTone: "#E9D3D3",
    featured: true
  }
];

export const NEEDS_RECOMMENDER = [
  {
    id: "foundation",
    pill: "Nền tảng hằng ngày",
    title: "Bộ Nền Tảng Dinh Dưỡng Sống Khỏe",
    why: "Phù hợp cho bạn bận rộn, thường ăn uống thất thường, muốn bổ sung đủ đạm sạch – vitamin – chất béo tốt mỗi ngày.",
    comboPrice: 3232000,
    meta: "3 sản phẩm trụ cột · Dùng 1–2 tháng",
    productIds: ["all-plant-protein", "double-x", "triple-omega-3"],
    benefits: [
      "Đủ 9 axit amin thiết yếu từ 100% đạm thực vật nhẹ bụng",
      "12 vitamin, 10 khoáng chất & 22 dưỡng chất thực vật chống oxy hóa",
      "Bảo vệ tim mạch, trí não và đôi mắt sáng khỏe mỗi ngày"
    ]
  },
  {
    id: "beauty",
    pill: "Sáng da & Đề kháng",
    title: "Lộ Trình Da Sáng Khỏe Từ Bên Trong",
    why: "Dành cho chị em muốn cải thiện làn da xỉn màu, thiếu sức sống và tăng hàng rào bảo vệ cơ thể trước khói bụi, nắng nóng.",
    comboPrice: 1948000,
    meta: "3 sản phẩm làm đẹp · Dùng ~2 tháng",
    productIds: ["all-plant-protein", "vitamin-c-er", "vitamin-e"],
    benefits: [
      "Protein + Vitamin C kích thích tổng hợp collagen tự nhiên cho da căng mịn",
      "Vitamin E & Selen dưỡng ẩm và làm chậm quá trình oxy hóa da",
      "Tăng cường sức đề kháng, giảm ốm vặt khi giao mùa"
    ]
  },
  {
    id: "weight",
    pill: "Kiểm soát cân nặng",
    title: "Giải Pháp Giữ Dáng BodyKey Khoa Học",
    why: "Không nhịn ăn cực đoan — thay 1 bữa chính bằng bữa ăn cân đối dinh dưỡng kết hợp kiểm soát tinh bột và chuyển hóa mỡ.",
    comboPrice: 2834000,
    meta: "3 sản phẩm kiểm soát vóc dáng",
    productIds: ["bodykey-choco", "cb-plus", "greentrim"],
    benefits: [
      "Kiểm soát calo thông minh (~200 kcal/bữa) nhưng vẫn no lâu, đủ 22 vi chất",
      "Hỗ trợ hạn chế hấp thu tinh bột dư thừa trong các bữa ăn nhiều cơm/bún",
      "Hỗ trợ đốt mỡ vùng eo nhẹ nhàng mà không gây mất ngủ"
    ]
  },
  {
    id: "bone-heart",
    pill: "Xương khớp & Tim mạch",
    title: "Chăm Sóc Xương Khớp & Trái Tim Bền Bỉ",
    why: "Gợi ý thiết thực cho người trung niên, bố mẹ lớn tuổi hoặc người thường xuyên ngồi văn phòng, đau mỏi vai gáy, khớp gối.",
    comboPrice: 2873000,
    meta: "3 sản phẩm chuyên sâu · Tặng lịch nhắc uống",
    productIds: ["cal-mag-d", "joint-health", "coq10"],
    benefits: [
      "Canxi tảo biển đỏ + Magiê + Vitamin D3 giúp xương răng chắc khỏe",
      "Glucosamine & Nhũ hương hỗ trợ tăng dịch khớp, đi lại linh hoạt",
      "CoQ10 tiếp năng lượng cho cơ tim khỏe mạnh bền bỉ"
    ]
  },
  {
    id: "gut-liver",
    pill: "Tiêu hóa & Thải độc",
    title: "Thanh Lọc Gan & Êm Dịu Đường Ruột",
    why: "Dành cho người hay đầy bụng, tiêu hóa kém, ăn ít rau hoặc thường xuyên thức khuya, tiếp khách cần bảo vệ lá gan.",
    comboPrice: 2770000,
    meta: "3 sản phẩm tiêu hóa – gan · Dùng 1–2 tháng",
    productIds: ["probiotic", "fiber-powder", "liver-health"],
    benefits: [
      "6,3 tỷ lợi khuẩn sống giúp cân bằng hệ vi sinh và hấp thu dinh dưỡng tốt hơn",
      "Chất xơ hòa tan từ 3 nguồn thực vật hỗ trợ nhẹ bụng, đều đặn mỗi ngày",
      "Kế sữa, Bồ công anh & Nghệ bảo vệ và phục hồi chức năng gan"
    ]
  }
];

export const FOUR_STEPS = [
  {
    step: "01",
    title: "Bổ sung Đạm & Vi chất nền tảng",
    desc: "Xây dựng nền móng cơ thể vững chắc với Đạm thực vật All Plant Protein và tổ hợp đa vitamin Double X / Daily.",
    meta: "Khởi đầu mỗi sáng",
    price: "Từ 292.000₫",
    productId: "all-plant-protein"
  },
  {
    step: "02",
    title: "Làm sạch Đường ruột & Lá gan",
    desc: "Đường ruột khỏe giúp hấp thu tối đa dưỡng chất: kết hợp Probiotic, Chất xơ hòa tan và Kế sữa Liver Health.",
    meta: "Thanh lọc & hấp thu",
    price: "Từ 770.000₫",
    productId: "probiotic"
  },
  {
    step: "03",
    title: "Nuôi dưỡng Sắc đẹp & Đề kháng",
    desc: "Vitamin C giải phóng kéo dài 8 giờ kết hợp Vitamin E tự nhiên giúp chống oxy hóa, sáng da và tăng miễn dịch.",
    meta: "Rạng rỡ mỗi ngày",
    price: "Từ 407.000₫",
    productId: "vitamin-c-er"
  },
  {
    step: "04",
    title: "Chăm sóc Chuyên sâu theo độ tuổi",
    desc: "Bảo vệ tim mạch, đôi mắt, xương khớp và vóc dáng với Triple Omega-3, Cal Mag D, CoQ10 hoặc BodyKey.",
    meta: "Bền bỉ dài lâu",
    price: "Từ 715.000₫",
    productId: "cal-mag-d"
  }
];

export const JOURNAL_POSTS = [
  {
    id: "protein-thuc-vat",
    tag: "Kiến thức nền tảng",
    title: "Vì sao phụ nữ sau tuổi 25 nên ưu tiên Đạm thực vật mỗi sáng?",
    readTime: "4 phút đọc",
    image: "assets/images/digestive-ritual.jpg",
    excerpt: "Không chỉ giúp săn chắc cơ bắp, đạm thực vật tinh khiết còn là nguyên liệu tạo collagen và kháng thể giúp bạn khỏe đẹp bền lâu.",
    body: [
      "Nhiều chị em thường ăn sáng vội vàng bằng bánh mì, bún phở nhiều tinh bột nhưng lại thiếu hụt lượng đạm (protein) cần thiết. Hậu quả là giữa buổi dễ tụt năng lượng, thèm đồ ngọt và làn da nhanh mất độ đàn hồi.",
      "Đạm thực vật từ đậu nành phân lập, lúa mì và đậu Hà Lan trong Nutrilite All Plant Protein cung cấp trọn vẹn 9 axit amin thiết yếu với chỉ số hấp thu PDCAAS = 1.0, không chứa cholesterol hay lactose gây đầy bụng.",
      "Gợi ý từ Ngọc Linh: hãy khuấy 1 muỗng All Plant Protein với 200ml sữa hạt ấm hoặc xay cùng chuối và cải bó xôi vào buổi sáng, kết hợp thêm 1 viên Vitamin C kéo dài để hỗ trợ cơ thể tổng hợp collagen tốt hơn."
    ]
  },
  {
    id: "bodykey-khong-nhin-an",
    tag: "Quản lý cân nặng",
    title: "Giữ dáng cùng BodyKey: Ăn đủ chất thay vì nhịn ăn cực đoan",
    readTime: "5 phút đọc",
    image: "assets/images/bodykey-lifestyle.jpg",
    excerpt: "Nhịn ăn khiến cơ thể mất cơ, mệt mỏi và dễ tăng cân trở lại. Nguyên tắc thâm hụt calo thông minh với 1 gói BodyKey sẽ giúp bạn đi đường dài nhẹ nhàng.",
    body: [
      "Giảm cân bền vững không phải là cuộc chiến với cơn đói, mà là bài toán cân bằng giữa năng lượng nạp vào và giá trị dinh dưỡng của từng calo.",
      "Mỗi gói BodyKey by Nutrilite mang đến hương vị thơm ngon (Sô Cô La, Trà Sữa, Cà Phê, Ngũ Cốc) nhưng chỉ khoảng 200 kcal khi pha chuẩn, chứa đầy đủ đạm, chất xơ tạo cảm giác no lâu và 22 vitamin khoáng chất.",
      "Khi kết hợp cùng thói quen đi bộ 20 phút mỗi ngày và uống đủ nước, bạn hoàn toàn có thể cải thiện vòng eo mà làn da vẫn tươi tắn, tinh thần tỉnh táo."
    ]
  },
  {
    id: "combo-gia-dinh",
    tag: "Sống khỏe cả nhà",
    title: "Cách Ngọc Linh sắp xếp hộp vitamin hằng ngày cho bố mẹ và bản thân",
    readTime: "3 phút đọc",
    image: "assets/images/ngoc-linh-outdoor.jpg",
    excerpt: "Thực phẩm bảo vệ sức khỏe chỉ phát huy hiệu quả khi dùng đúng giờ, đúng liều và duy trì đều đặn như một thói quen yêu thương.",
    body: [
      "Vitamin tan trong dầu như Omega-3, Vitamin E hay CoQ10 nên uống ngay sau bữa ăn có chất béo (bữa trưa hoặc bữa tối) để hấp thu trọn vẹn.",
      "Các vi chất hỗ trợ năng lượng như Vitamin B Dual-Action hoặc Vitamin C rất hợp uống vào buổi sáng sau ăn sáng. Còn Canxi (Cal Mag D) nên chia đều các bữa trong ngày và tránh uống muộn sát giờ đi ngủ.",
      "Khi đặt mua tại Ngọc Linh Health&Beauty, bạn sẽ luôn nhận được hướng dẫn lịch uống cá nhân hóa theo thói quen sinh hoạt của từng thành viên trong gia đình."
    ]
  }
];

export const FAQS = [
  {
    q: "Sản phẩm tại Ngọc Linh Health&Beauty có phải hàng chính hãng Amway Việt Nam không?",
    a: "Cam kết 100% sản phẩm Nutrilite™ và BodyKey chính hãng từ Amway Việt Nam, nguyên tem niêm phong, hạn sử dụng mới và hỗ trợ xuất hóa đơn/kiểm tra thông tin nguồn gốc minh bạch khi khách hàng yêu cầu."
  },
  {
    q: "Nếu chưa biết mình hợp sản phẩm nào thì tôi nên bắt đầu từ đâu?",
    a: "Bạn có thể chọn mục tiêu ở phần “Bạn đang quan tâm điều gì?” ngay trên trang để xem gợi ý combo phù hợp, hoặc để lại thông tin ở cuối trang. Ngọc Linh sẽ tư vấn 1-1 miễn phí theo độ tuổi, chế độ ăn và ngân sách của bạn."
  },
  {
    q: "Thời gian giao hàng và hình thức thanh toán như thế nào?",
    a: "Đơn hàng nội thành nhận trong 1–2 ngày, các tỉnh thành khác từ 2–4 ngày làm việc. Bạn có thể chọn thanh toán chuyển khoản ngân hàng hoặc thanh toán khi nhận hàng (COD). Miễn phí giao hàng cho đơn từ 1.500.000₫."
  },
  {
    q: "Thực phẩm bảo vệ sức khỏe Nutrilite có thay thế thuốc chữa bệnh không?",
    a: "Không. Tất cả sản phẩm Nutrilite và BodyKey là thực phẩm bảo vệ sức khỏe / thực phẩm dùng cho chế độ ăn đặc biệt, giúp bổ sung dinh dưỡng và hỗ trợ nâng cao sức khỏe, không phải là thuốc và không có tác dụng thay thế thuốc chữa bệnh."
  }
];
