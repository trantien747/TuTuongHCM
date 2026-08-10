// Nội dung được biên soạn/tóm lược lại (không sao chép nguyên văn giáo trình)
// dùng cho mục đích học tập, tra cứu nội bộ.

const HISTORY_TREE = [
  {
    id: "p1",
    range: "1858 – 1884",
    title: "Pháp nổ súng xâm lược",
    trunk: "Từ một quốc gia phong kiến độc lập, Việt Nam từng bước rơi vào tay thực dân Pháp.",
    branches: [
      {
        kind: "event",
        title: "01/09/1858 — Đà Nẵng",
        detail: "Liên quân Pháp – Tây Ban Nha nổ súng tấn công Đà Nẵng, mở đầu cuộc xâm lược. Quân dân Đà Nẵng kháng cự quyết liệt khiến Pháp phải đổi hướng vào Nam Kỳ."
      },
      {
        kind: "event",
        title: "1862 – 1867 — Mất Nam Kỳ",
        detail: "Triều Nguyễn lần lượt ký các hòa ước nhượng bộ, để mất sáu tỉnh Nam Kỳ vào tay Pháp."
      },
      {
        kind: "event",
        title: "1884 — Hiệp ước Patơnốt",
        detail: "Triều đình Huế chính thức thừa nhận quyền bảo hộ của Pháp trên toàn cõi Việt Nam."
      },
      {
        kind: "note",
        title: "Vì sao Việt Nam thất thủ nhanh?",
        detail: "Chủ nghĩa tư bản phương Tây khi đó chuyển sang giai đoạn độc quyền, ráo riết tìm thuộc địa. Trong khi đó triều Nguyễn bảo thủ, không canh tân, quân sự lạc hậu — khác hẳn Nhật Bản cùng thời kỳ đã Duy Tân thành công để giữ độc lập."
      }
    ]
  },
  {
    id: "p2",
    range: "1885 – 1896",
    title: "Phong trào Cần Vương",
    trunk: "Kháng chiến dưới ngọn cờ phong kiến — anh dũng nhưng thiếu đường lối phù hợp.",
    branches: [
      {
        kind: "movement",
        title: "Chiếu Cần Vương (7/1885)",
        detail: "Vua Hàm Nghi xuống chiếu kêu gọi văn thân, sĩ phu và nhân dân đứng lên 'giúp vua cứu nước'. Hàng trăm cuộc khởi nghĩa nổ ra khắp Bắc – Trung – Nam."
      },
      {
        kind: "movement",
        title: "Các cuộc khởi nghĩa tiêu biểu",
        detail: "Khởi nghĩa Ba Đình, Bãi Sậy, Hương Khê... đều bị đàn áp và thất bại sau nhiều năm cầm cự."
      },
      {
        kind: "note",
        title: "Bài học rút ra",
        detail: "Giai cấp phong kiến đã lỗi thời, không còn khả năng lãnh đạo sự nghiệp giành độc lập. Lực lượng phân tán, thiếu đường lối và phương pháp đấu tranh phù hợp — Việt Nam lâm vào khủng hoảng về đường lối cứu nước."
      }
    ]
  },
  {
    id: "p3",
    range: "1897 – 1918",
    title: "Khai thác thuộc địa & phong trào dân chủ tư sản",
    trunk: "Xã hội Việt Nam biến đổi, xuất hiện các giai tầng mới và những hướng đi cứu nước mới.",
    branches: [
      {
        kind: "event",
        title: "Chương trình khai thác thuộc địa lần I",
        detail: "Pháp đưa phương thức sản xuất tư bản vào Việt Nam, làm xuất hiện giai cấp công nhân, tư sản và tầng lớp trí thức Tây học."
      },
      {
        kind: "movement",
        title: "Đông Du, Duy Tân, Đông Kinh Nghĩa Thục",
        detail: "Các phong trào cứu nước theo khuynh hướng dân chủ tư sản, chịu ảnh hưởng tư tưởng cải cách từ Trung Quốc, Nhật Bản. Đều bị Pháp đàn áp, chỉ tồn tại thời gian ngắn."
      },
      {
        kind: "note",
        title: "Bài học rút ra",
        detail: "Hệ tư tưởng dân chủ tư sản cũng bất lực trước thực dân Pháp. Đến đầu thế kỷ XX, cách mạng Việt Nam vẫn bế tắc về đường lối — 'như đứng trước ngõ cụt'."
      }
    ]
  },
  {
    id: "p4",
    range: "1911 – 1930",
    title: "Nguyễn Ái Quốc tìm đường cứu nước",
    trunk: "Một hướng đi hoàn toàn mới — không theo lối mòn của các bậc tiền bối.",
    branches: [
      {
        kind: "event",
        title: "05/06/1911 — Ra đi từ Bến Nhà Rồng",
        detail: "Nguyễn Tất Thành lên tàu Amiral Latouche-Trévillle, bắt đầu hành trình gần 30 năm bôn ba tìm đường cứu nước, khác với hướng đi 'phương Đông truyền thống' của các nhà yêu nước trước đó."
      },
      {
        kind: "event",
        title: "1919 — Bản Yêu sách của nhân dân An Nam",
        detail: "Gửi tới Hội nghị Vécxây, không được xem xét — rút ra bài học: các dân tộc thuộc địa phải tự giải phóng bằng chính sức mình."
      },
      {
        kind: "event",
        title: "7/1920 — Đọc Luận cương Lênin",
        detail: "Tiếp cận Sơ thảo luận cương về vấn đề dân tộc và thuộc địa của Lênin, tìm thấy con đường giải phóng dân tộc — cách mạng vô sản."
      },
      {
        kind: "event",
        title: "1920 — Đại hội Tua",
        detail: "Nguyễn Ái Quốc bỏ phiếu tán thành Quốc tế III, trở thành một trong những người sáng lập Đảng Cộng sản Pháp — bước ngoặt từ người yêu nước thành người cộng sản."
      },
      {
        kind: "event",
        title: "02/1930 — Thành lập Đảng Cộng sản Việt Nam",
        detail: "Hợp nhất các tổ chức cộng sản, thông qua Cương lĩnh chính trị đầu tiên do Nguyễn Ái Quốc soạn thảo."
      },
      {
        kind: "note",
        title: "Bài học rút ra",
        detail: "Con đường 'độc lập dân tộc gắn liền với chủ nghĩa xã hội' chấm dứt sự khủng hoảng đường lối kéo dài suốt nửa thế kỷ."
      }
    ]
  },
  {
    id: "p5",
    range: "1930 – 1945",
    title: "Đảng lãnh đạo — Cách mạng Tháng Tám",
    trunk: "Từ một đảng non trẻ đến thắng lợi giành chính quyền trên cả nước.",
    branches: [
      {
        kind: "movement",
        title: "Cao trào 1930 – 1931 (Xô Viết Nghệ Tĩnh)",
        detail: "Cuộc tổng diễn tập đầu tiên của cách mạng Việt Nam dưới sự lãnh đạo của Đảng."
      },
      {
        kind: "movement",
        title: "Mặt trận Việt Minh (1941)",
        detail: "Thành lập tại Hội nghị Trung ương 8, tập hợp lực lượng toàn dân tộc chuẩn bị khởi nghĩa vũ trang."
      },
      {
        kind: "event",
        title: "19/08/1945 — Cách mạng Tháng Tám",
        detail: "Tổng khởi nghĩa giành chính quyền thắng lợi trên cả nước, chấm dứt chế độ phong kiến và ách đô hộ thực dân."
      },
      {
        kind: "event",
        title: "02/09/1945 — Tuyên ngôn Độc lập",
        detail: "Chủ tịch Hồ Chí Minh đọc Tuyên ngôn Độc lập tại Quảng trường Ba Đình, khai sinh nước Việt Nam Dân chủ Cộng hòa."
      }
    ]
  },
  {
    id: "p6",
    range: "1945 – 1954",
    title: "Kháng chiến chống thực dân Pháp",
    trunk: "Vừa xây dựng chính quyền non trẻ, vừa chống 'giặc đói, giặc dốt, giặc ngoại xâm'.",
    branches: [
      {
        kind: "movement",
        title: "Diệt giặc đói, giặc dốt",
        detail: "Phong trào 'Hũ gạo tiết kiệm', 'Bình dân học vụ' được phát động ngay sau ngày độc lập để cứu đói và xóa nạn mù chữ."
      },
      {
        kind: "event",
        title: "1946 — Toàn quốc kháng chiến",
        detail: "Lời kêu gọi toàn quốc kháng chiến, mở đầu 9 năm trường kỳ kháng chiến chống Pháp."
      },
      {
        kind: "event",
        title: "1954 — Chiến thắng Điện Biên Phủ",
        detail: "'Lừng lẫy năm châu, chấn động địa cầu' — buộc Pháp ký Hiệp định Genève, chấm dứt chiến tranh, tạm chia cắt đất nước ở vĩ tuyến 17."
      }
    ]
  },
  {
    id: "p7",
    range: "1954 – 1975",
    title: "Kháng chiến chống Mỹ, thống nhất đất nước",
    trunk: "Hai mươi mốt năm vừa xây dựng CNXH ở miền Bắc, vừa đấu tranh giải phóng miền Nam.",
    branches: [
      {
        kind: "movement",
        title: "Xây dựng CNXH ở miền Bắc",
        detail: "Miền Bắc trở thành hậu phương lớn, vừa sản xuất vừa chiến đấu chống chiến tranh phá hoại."
      },
      {
        kind: "event",
        title: "Tổng tiến công và nổi dậy Xuân 1968, 1972",
        detail: "Các bước ngoặt chiến lược làm lung lay ý chí xâm lược của Mỹ, buộc Mỹ ngồi vào bàn đàm phán Paris (1973)."
      },
      {
        kind: "event",
        title: "30/04/1975 — Đại thắng mùa Xuân",
        detail: "Chiến dịch Hồ Chí Minh toàn thắng, giải phóng hoàn toàn miền Nam, thống nhất đất nước."
      },
      {
        kind: "note",
        title: "Điều cần nhớ",
        detail: "Trước lúc đi xa (1969), Di chúc của Chủ tịch Hồ Chí Minh căn dặn: việc cần làm trước tiên là chỉnh đốn lại Đảng — tư tưởng nối thẳng vào nội dung Bài 5 đang học."
      }
    ]
  },
  {
    id: "p8",
    range: "1975 – 1986",
    title: "Thống nhất, khủng hoảng kinh tế – xã hội",
    trunk: "Đất nước thống nhất nhưng đối mặt khủng hoảng kinh tế nghiêm trọng, cơ chế bao cấp bộc lộ nhiều hạn chế.",
    branches: [
      {
        kind: "event",
        title: "1976 — Thống nhất về mặt Nhà nước",
        detail: "Nước Cộng hòa Xã hội chủ nghĩa Việt Nam ra đời, thống nhất hai miền Nam – Bắc."
      },
      {
        kind: "note",
        title: "Khủng hoảng bao cấp",
        detail: "Mô hình kinh tế kế hoạch hóa tập trung, quan liêu bao cấp bộc lộ nhiều bất cập, sản xuất trì trệ, đời sống nhân dân khó khăn — đặt ra yêu cầu bức thiết phải đổi mới."
      }
    ]
  },
  {
    id: "p9",
    range: "1986 – nay",
    title: "Thời kỳ Đổi mới",
    trunk: "Đại hội VI (1986) mở ra công cuộc đổi mới toàn diện đất nước, kiên định con đường độc lập dân tộc gắn liền CNXH.",
    branches: [
      {
        kind: "event",
        title: "Đại hội VI (1986)",
        detail: "Khởi xướng đường lối Đổi mới: chuyển sang kinh tế thị trường định hướng xã hội chủ nghĩa, mở cửa hội nhập quốc tế."
      },
      {
        kind: "movement",
        title: "Xây dựng, chỉnh đốn Đảng gắn với chống tham nhũng",
        detail: "Các Nghị quyết Trung ương 4 (khóa XI, XII) về xây dựng, chỉnh đốn Đảng gắn với học tập, làm theo tư tưởng, đạo đức, phong cách Hồ Chí Minh."
      },
      {
        kind: "event",
        title: "Đại hội XIII (2021)",
        detail: "Xác định 3 nhiệm vụ trọng tâm và 3 giải pháp đột phá trong công tác xây dựng, chỉnh đốn Đảng — nội dung cốt lõi của Bài 5."
      },
      {
        kind: "note",
        title: "Sợi chỉ xuyên suốt",
        detail: "Dù ở giai đoạn nào, tư tưởng 'độc lập dân tộc gắn liền chủ nghĩa xã hội' và yêu cầu 'Đảng phải luôn tự đổi mới, tự chỉnh đốn' vẫn là kim chỉ nam."
      }
    ]
  }
];

// Tóm lược các bài học — biên soạn lại theo cách hiểu riêng, không sao chép nguyên văn giáo trình gốc.
const LESSONS = [
  {
    id: "bai1",
    code: "Bài 1",
    title: "Nguồn gốc, quá trình hình thành và phát triển tư tưởng Hồ Chí Minh",
    points: [
      "Khái niệm: hệ thống quan điểm toàn diện, sâu sắc về cách mạng Việt Nam — vận dụng sáng tạo Mác-Lênin, kế thừa giá trị dân tộc, tiếp thu tinh hoa nhân loại.",
      "3 nguồn gốc chính: giá trị truyền thống dân tộc (yêu nước, đoàn kết, nhân nghĩa) — tinh hoa văn hóa nhân loại (Nho, Phật, tư tưởng khai sáng phương Tây) — chủ nghĩa Mác-Lênin.",
      "Giá trị: nền tảng tư tưởng của Đảng, soi đường cho cách mạng Việt Nam và có ý nghĩa với phong trào cách mạng thế giới."
    ]
  },
  {
    id: "bai2",
    code: "Bài 2",
    title: "Tư tưởng Hồ Chí Minh về độc lập dân tộc gắn liền với chủ nghĩa xã hội",
    points: [
      "Bối cảnh: các phong trào cứu nước theo hệ tư tưởng phong kiến và tư sản đều thất bại — khủng hoảng đường lối đầu thế kỷ XX.",
      "Hành trình HCM tìm đường: nghiên cứu cách mạng Mỹ, Pháp, Nga — đến với chủ nghĩa Mác-Lênin, khẳng định con đường cách mạng vô sản là duy nhất đúng.",
      "3 điều kiện bảo đảm: (1) vai trò lãnh đạo của Đảng — trong đó có yêu cầu thường xuyên chỉnh đốn Đảng; (2) khối liên minh công-nông-trí thức; (3) gắn cách mạng Việt Nam với cách mạng thế giới."
    ]
  },
  {
    id: "bai3",
    code: "Bài 3",
    title: "Tư tưởng Hồ Chí Minh về nhân dân và đại đoàn kết toàn dân tộc",
    points: [
      "Nhân dân là gốc, có sức mạnh vô địch — 'dân là chủ, dân làm chủ'; Đảng phải dựa vào dân để xây dựng Đảng.",
      "Quan điểm chăm lo đời sống nhân dân: làm cho dân có ăn, có mặc, có chỗ ở, có học hành.",
      "Phát huy sức mạnh nhân dân: trọng dụng nhân tài, phát huy dân chủ cơ sở ('dân biết, dân bàn, dân làm, dân kiểm tra, dân giám sát, dân thụ hưởng')."
    ]
  },
  {
    id: "bai4",
    code: "Bài 4",
    title: "Tư tưởng Hồ Chí Minh về Nhà nước của dân, do dân, vì dân",
    points: [
      "HCM là người sáng lập nhà nước kiểu mới ở Việt Nam — phê phán bản chất bóc lột của các nhà nước tư sản dù tiến bộ hơn phong kiến.",
      "Nhà nước dân chủ nhân dân: quyền lực thuộc về nhân dân, cán bộ là công bộc của dân.",
      "Yêu cầu xây dựng Nhà nước pháp quyền XHCN: trong sạch, hoạt động hiệu lực, hiệu quả, quản lý bằng pháp luật."
    ]
  },
  {
    id: "bai5",
    code: "Bài 5",
    title: "Tư tưởng Hồ Chí Minh về xây dựng và chỉnh đốn Đảng",
    points: [
      "Tính tất yếu: 'Đảng có vững, cách mạng mới thành công' — xây dựng Đảng là nhiệm vụ then chốt, quyết định sự thành bại của cách mạng.",
      "3 mặt xây dựng Đảng: tư tưởng - chính trị, tổ chức - cán bộ, và đạo đức. Chi bộ là 'gốc rễ của Đảng'.",
      "5 nguyên tắc tổ chức, sinh hoạt Đảng: tập trung dân chủ; tự phê bình & phê bình; đoàn kết thống nhất; kỷ luật nghiêm minh, tự giác; quan hệ mật thiết Đảng – Dân.",
      "Vận dụng hiện nay (Đại hội XIII): 10 nhóm giải pháp, 3 nhiệm vụ trọng tâm, 3 giải pháp đột phá — trọng tâm là chống suy thoái tư tưởng chính trị, 'tự diễn biến', 'tự chuyển hóa'."
    ]
  },
  {
    id: "bai6",
    code: "Bài 6",
    title: "Tư tưởng Hồ Chí Minh với sự nghiệp đổi mới ở Việt Nam",
    points: [
      "Tư tưởng HCM là nền tảng lý luận, kim chỉ nam cho công cuộc đổi mới — hình thành từ chính tinh thần 'đổi mới, tìm hướng đi mới' của Người khi ra đi tìm đường cứu nước.",
      "Chủ nghĩa Mác-Lênin là 'chiếc cẩm nang thần kỳ' được HCM vận dụng sáng tạo, không giáo điều, để tìm ra con đường phù hợp thực tiễn Việt Nam.",
      "Đổi mới hiện nay tiếp tục kiên định mục tiêu độc lập dân tộc gắn liền CNXH, vận dụng sáng tạo tư tưởng HCM vào từng giai đoạn lịch sử cụ thể."
    ]
  }
];
