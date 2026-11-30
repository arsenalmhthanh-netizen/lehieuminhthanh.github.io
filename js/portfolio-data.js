/**
 * Dữ liệu hoàn chỉnh cho Digital Portfolio của sinh viên Lê Hiếu Minh Thành (MSSV: 26100265).
 * Nguồn dữ liệu duy nhất cho cả 4 trang: Giới thiệu, Dự án (Bài 1–6), Tổng kết và Xuất PDF.
 */
window.PORTFOLIO_DATA = {
  meta: {
    courseName: "Nhập môn Công nghệ số và Ứng dụng Trí tuệ nhân tạo (VNU1001)",
    portfolioTitle: "Digital Portfolio — Lê Hiếu Minh Thành",
    academicYear: "2026 - 2027",
    portfolioUrl: "https://arsenalmhthanh-netizen.github.io/lehieuminhthanh.github.io/",
    lastUpdated: "30/11/2026",
    isDraftPlaceholder: false
  },

  profile: {
    fullName: "Lê Hiếu Minh Thành",
    studentId: "26100265",
    major: "Y Khoa (Lớp YB)",
    university: "Khoa Y Khoa",
    email: "chenglee (Discord) · Hiếu Minh Thành (Google Workspace)",
    avatarUrl: "assets/avatar.jpg",
    tagline:
      "Sinh viên ngành Y Khoa hướng tới kỳ thi Bác sĩ nội trú, thông thạo ngoại ngữ (Anh – Trung), làm chủ kỹ năng số và mở rộng cơ hội trải nghiệm, làm việc quốc tế.",
    hobbies: [
      "Xem phim",
      "Chơi game",
      "Tập gym"
    ],
    bio: "Tôi là Lê Hiếu Minh Thành (MSSV: 26100265), sinh viên lớp YB ngành Y Khoa. Ngoài thời gian học tập trên giảng đường, tôi thích xem phim, chơi game để thư giãn và tập gym đều đặn nhằm giữ gìn thể lực. Trong chặng đường 6 năm đại học, tôi chủ động rèn luyện kỹ năng công nghệ số, ngoại ngữ và ứng dụng Trí tuệ nhân tạo có trách nhiệm để tạo bệ phóng cho mục tiêu chuyên môn lẫn định hướng phát triển quốc tế.",
    learningGoals: [
      {
        title: "Hoàn thành 6 năm Y Khoa & Đỗ Bác sĩ nội trú",
        description:
          "Hoàn thành vững chắc chương trình 6 năm đại học ngành Y Khoa, nắm chắc kiến thức lâm sàng – cận lâm sàng và phấn đấu thi đỗ kỳ thi Bác sĩ nội trú."
      },
      {
        title: "Ngoại ngữ (Tiếng Anh – Trung) & Công việc thứ 2",
        description:
          "Học thêm tiếng Anh và tiếng Trung để tiếp cận tri thức y học toàn cầu, đồng thời xây dựng thêm một công việc thứ 2 nhằm đảm bảo nguồn thu nhập ổn định cho tương lai."
      },
      {
        title: "Định hướng trải nghiệm & Làm việc tại nước ngoài",
        description:
          "Phát triển năng lực hội nhập để có thể đi nhiều nơi trên thế giới ngoài Việt Nam, tích lũy trải nghiệm đa văn hóa và mở ra cơ hội việc làm tại môi trường quốc tế."
      }
    ],
    portfolioObjectives: [
      "Thể hiện toàn diện các kỹ năng số và ứng dụng AI đã học qua 6 bài tập thực hành từ Chương 1 đến Chương 6 của học phần VNU1001.",
      "Lưu trữ tập trung các báo cáo nghiên cứu, bảng đánh giá, prompt thực nghiệm và minh chứng hình ảnh để dễ dàng truy cập và chia sẻ với giảng viên, đối tác.",
      "Xây dựng nền tảng hồ sơ năng lực số chuyên nghiệp phục vụ hành trình học tập 6 năm Y Khoa, công việc thứ hai và các cơ hội nghề nghiệp quốc tế."
    ]
  },

  projects: [
    {
      id: "bai-1",
      number: "Bài 1",
      curriculumRef: "Bài tập 1 - Mục 1.4",
      chapterTitle: "Máy tính và các thiết bị ngoại vi",
      title: "Thao tác cơ bản với tệp tin và thư mục",
      shortSummary:
        "Thực hành quy trình 12 bước quản trị tệp tin và thư mục trên Windows File Explorer kèm ảnh chụp minh họa từng thao tác.",
      objective:
        "Nắm vững và thực hành chuẩn xác các thao tác cơ bản quản lý tệp tin, thư mục trên hệ điều hành Windows (tạo, đổi tên, phân cấp thư mục con, sao chép, di chuyển, xóa tạm, xóa vĩnh viễn và khôi phục từ Recycle Bin).",
      processSteps: [
        "Mở File Explorer (Windows + E), điều hướng từ This PC sang phân vùng dữ liệu New Volume (E:) để tách biệt dữ liệu thực hành khỏi ổ hệ thống C:.",
        "Khởi tạo thư mục thực hành ThucHanh_NguyenVanA, tạo tệp văn bản GhiChu.txt và đổi tên chuẩn thành GhiChuQuanTrong.txt, đồng thời tạo thư mục con TaiLieu.",
        "Thực hiện sao chép (Copy & Paste - Ctrl+C/V) và di chuyển tệp DiChuyen.txt (Cut & Paste - Ctrl+X/V) giữa các cấp thư mục để phân biệt giữ bản gốc và chuyển vị trí.",
        "Kiểm thử xóa an toàn vào Recycle Bin (Delete), xóa vĩnh viễn không qua Thùng rác (Shift + Delete) và khôi phục dữ liệu (Restore) từ Recycle Bin."
      ],
      details: {
        type: "file-structure",
        folderTree: `New Volume (E:)
└── ThucHanh_NguyenVanA/
    ├── GhiChuQuanTrong.txt        (tệp gốc tạo từ GhiChu.txt -> Rename)
    ├── DiChuyen.txt               (tạo mới -> Cut sang TaiLieu -> Shift+Delete)
    └── TaiLieu/
        ├── GhiChuQuanTrong.txt    (bản sao Copy từ thư mục cha -> Delete -> Restore)
        └── DiChuyen.txt           (di chuyển bằng Cut & Paste)`,
        namingConvention:
          "Đặt tên thư mục và tệp không dấu, viết liền theo cấu trúc CamelCase/Gạch dưới (ThucHanh_hotensinhvien, GhiChuQuanTrong.txt, DiChuyen.txt, TaiLieu) để tránh lỗi đường dẫn và dễ tìm kiếm.",
        highlights: [
          "12 bước thao tác đầy đủ từ khởi tạo đến phục hồi dữ liệu.",
          "16 ảnh chụp màn hình Windows 11 File Explorer thực tế theo đúng trình tự."
        ]
      },
      attachments: [
        { label: "Bước 1: Mở File Explorer (Quick Access)", type: "image", url: "assets/bai-1/img_01.png" },
        { label: "Bước 2: Truy cập ổ đĩa New Volume (E:)", type: "image", url: "assets/bai-1/img_02.png" },
        { label: "Bước 3: Tạo thư mục ThucHanh_NguyenVanA", type: "image", url: "assets/bai-1/img_03.png" },
        { label: "Bước 4: Mở vào bên trong thư mục vừa tạo", type: "image", url: "assets/bai-1/img_04.png" },
        { label: "Bước 5a: Menu New tạo tệp tin văn bản", type: "image", url: "assets/bai-1/img_05.png" },
        { label: "Bước 5b: Tệp GhiChu.txt được tạo", type: "image", url: "assets/bai-1/img_06.png" },
        { label: "Bước 6: Đổi tên thành GhiChuQuanTrong.txt", type: "image", url: "assets/bai-1/img_07.png" },
        { label: "Bước 7: Tạo thư mục con TaiLieu", type: "image", url: "assets/bai-1/img_08.png" },
        { label: "Bước 8a: Chọn Copy tệp GhiChuQuanTrong.txt", type: "image", url: "assets/bai-1/img_09.png" },
        { label: "Bước 8b: Dán bản sao vào thư mục TaiLieu", type: "image", url: "assets/bai-1/img_10.png" },
        { label: "Bước 9a: Chọn Cut tệp DiChuyen.txt", type: "image", url: "assets/bai-1/img_11.png" },
        { label: "Bước 9b: DiChuyen.txt đã chuyển vào TaiLieu", type: "image", url: "assets/bai-1/img_12.png" },
        { label: "Bước 10: Chọn Delete chuyển tệp vào Thùng rác", type: "image", url: "assets/bai-1/img_13.png" },
        { label: "Bước 11: Hộp thoại xác nhận xóa vĩnh viễn (Shift + Delete)", type: "image", url: "assets/bai-1/img_14.png" },
        { label: "Bước 12a: Thao tác khôi phục tệp đã xóa", type: "image", url: "assets/bai-1/img_15.png" },
        { label: "Bước 12b: GhiChuQuanTrong.txt được khôi phục về TaiLieu", type: "image", url: "assets/bai-1/img_16.png" },
        { label: "Tải báo cáo gốc Bài 1 (.docx)", type: "doc", url: "assets/docs/Bai_1_Thao_tac_tep_tin_thu_muc.docx" }
      ]
    },

    {
      id: "bai-2",
      number: "Bài 2",
      curriculumRef: "Bài tập 2 - Mục 2.4",
      chapterTitle: "Khai thác dữ liệu và thông tin",
      title: "Tìm kiếm và đánh giá thông tin học thuật",
      shortSummary:
        "Báo cáo nghiên cứu thực trạng sử dụng kháng sinh và kháng kháng sinh (AMR) tại Việt Nam (2010–2026), đối chiếu 4 nhóm nguồn và chấm điểm 10 nguồn theo thang 25 điểm.",
      objective:
        "Vận dụng truy vấn nâng cao trên 4 loại nguồn học thuật và áp dụng bộ tiêu chí định lượng (thang 25 điểm, phân hạng A–D) để thẩm định độ tin cậy dữ liệu về thực trạng sử dụng kháng sinh và kháng kháng sinh ở Việt Nam (2010–2026).",
      processSteps: [
        "Xác định câu hỏi nghiên cứu hẹp và phạm vi (2010–2026, song ngữ Anh–Việt, dữ liệu bệnh viện & cộng đồng đối chiếu chuẩn WHO AWaRe/GLASS).",
        "Truy vấn từ 4 loại nguồn: Cơ sở dữ liệu (PubMed/PMC, OpenAlex, Google Scholar), Tạp chí chuyên ngành (The Lancet, JAC, BMC Public Health, Tạp chí Y học VN), Báo cáo chuyên đề (WHO, Chiến lược quốc gia AMR 2023–2030, Kế hoạch 2026–2030 Bộ Y tế) và Nguồn mở (OUCRU, VnExpress, Tuổi Trẻ).",
        "Tổng hợp bức tranh nhất quán: tỷ lệ bán kháng sinh không kê đơn 88–97%, ~1/3 sử dụng không phù hợp, nhóm Access ở bệnh viện công 41–54% (chưa đạt mục tiêu ≥60% của WHO), E. coli & K. pneumoniae kháng cephalosporin thế hệ 3 ở mức 55–70%+ và ước tính ~70.000 ca tử vong liên quan AMR/năm.",
        "Chấm điểm 10 nguồn đại diện trên 5 tiêu chí (Tác giả, Cơ quan XB, Phương pháp, Trích dẫn, Tính cập nhật) và chuẩn hóa danh mục tài liệu tham khảo theo định dạng Harvard."
      ],
      details: {
        type: "academic-search",
        queries: [
          "antibiotic use OR antimicrobial resistance OR AMR AND Vietnam",
          "kháng sinh AND \"kháng kháng sinh\" AND \"Việt Nam\" AND (\"bán không kê đơn\" OR AWaRe)"
        ],
        keyFindings: [
          "Bán kháng sinh không kê đơn tại nhà thuốc: 88–97% (tỷ lệ tự mua ~62%).",
          "Tỷ lệ nhóm Access tại bệnh viện công (2018–2022): 41–54% (mục tiêu WHO ≥60%).",
          "Kháng cephalosporin thế hệ 3 ở E. coli & K. pneumoniae: 55–70%+; gánh nặng ước tính ~70.000 ca tử vong/năm."
        ],
        evaluationRows: [
          {
            sourceName: "WHO / Báo cáo & Chiến lược quốc gia VN (2023–2030, KH 2026–2030)",
            authorOrDomain: "Báo cáo chính sách (WHO / Bộ Y tế)",
            criteriaSummary: "TG:5 · CQ:5 · PP:4 · TD:4 · CN:5",
            conclusion: "23/25 — Mức A"
          },
          {
            sourceName: "Nghiên cứu tiêu thụ kháng sinh bệnh viện công 2018–2022 (AWaRe)",
            authorOrDomain: "Bài báo gốc (PMC / JAC)",
            criteriaSummary: "TG:4 · CQ:5 · PP:5 · TD:4 · CN:4",
            conclusion: "22/25 — Mức A"
          },
          {
            sourceName: "Phân tích gộp / Systematic review AMR One Health (Enterobacteriaceae)",
            authorOrDomain: "Tổng quan hệ thống",
            criteriaSummary: "TG:4 · CQ:5 · PP:5 · TD:4 · CN:3",
            conclusion: "21/25 — Mức A"
          },
          {
            sourceName: "OUCRU / Nghiên cứu sử dụng không phù hợp & AMS",
            authorOrDomain: "Oxford University Clinical Research Unit",
            criteriaSummary: "TG:5 · CQ:4 · PP:4 · TD:4 · CN:4",
            conclusion: "21/25 — Mức A/B"
          },
          {
            sourceName: "Giám sát SOAR 2020–21 (S. pneumoniae, H. influenzae)",
            authorOrDomain: "Journal of Antimicrobial Chemotherapy",
            criteriaSummary: "TG:4 · CQ:5 · PP:4 · TD:3 · CN:4",
            conclusion: "20/25 — Mức B"
          },
          {
            sourceName: "Khảo sát quốc gia bán kháng sinh không kê đơn (nhà thuốc)",
            authorOrDomain: "Bài báo gốc",
            criteriaSummary: "TG:4 · CQ:4 · PP:4 · TD:4 · CN:3",
            conclusion: "19/25 — Mức B"
          },
          {
            sourceName: "Nghiên cứu cộng đồng tiêu thụ theo AWaRe (nông thôn)",
            authorOrDomain: "Bài báo gốc",
            criteriaSummary: "TG:4 · CQ:5 · PP:4 · TD:3 · CN:2",
            conclusion: "18/25 — Mức B"
          },
          {
            sourceName: "Báo cáo / bài về gánh nặng tử vong (~70.000 ca/năm)",
            authorOrDomain: "Báo cáo trích dẫn",
            criteriaSummary: "TG:3 · CQ:3 · PP:2–3 · TD:3 · CN:5",
            conclusion: "16–17/25 — Mức B/C"
          },
          {
            sourceName: "Nghiên cứu MRSA / kháng thuốc tại bệnh viện chuyên khoa",
            authorOrDomain: "Bài báo gốc",
            criteriaSummary: "TG:3 · CQ:3 · PP:3 · TD:2 · CN:5",
            conclusion: "16/25 — Mức C"
          },
          {
            sourceName: "Bài báo chí tổng hợp (VnExpress, Tuổi Trẻ, Mekong Eye…)",
            authorOrDomain: "Báo điện tử (chỉ dùng làm bối cảnh)",
            criteriaSummary: "TG:2 · CQ:2 · PP:1 · TD:2 · CN:5",
            conclusion: "12/25 — Mức D"
          }
        ]
      },
      attachments: [
        { label: "Tải báo cáo đầy đủ & Tài liệu tham khảo Harvard (.docx)", type: "doc", url: "assets/docs/Bai_2_Tim_kiem_danh_gia_thong_tin.docx" }
      ]
    },

    {
      id: "bai-3",
      number: "Bài 3",
      curriculumRef: "Bài tập 2 - Mục 3.4",
      chapterTitle: "Tổng quan về trí tuệ nhân tạo",
      title: "Viết Prompt hiệu quả cho các tác vụ học tập",
      shortSummary:
        "Thử nghiệm 9 prompt (V1 → V2 → V3) trên ChatGPT GPT-4 cho 3 tác vụ học tập; điểm trung bình tăng 166% (3.5/10 lên 9.3/10) cùng bộ 7 nguyên tắc CRAFT.",
      objective:
        "Kiểm chứng tác động của các kỹ thuật Prompt Engineering (Role Prompting, Chain-of-Thought, Few-shot Examples, Constraints, Structured Output) thông qua đối chiếu trực tiếp kết quả từ ChatGPT (GPT-4) trên 3 tác vụ học tập cốt lõi.",
      processSteps: [
        "Thiết kế 3 tác vụ đại diện: (1) Tóm tắt tài liệu học thuật về AI trong giáo dục, (2) Giải thích khái niệm Blockchain, (3) Tạo bộ câu hỏi ôn tập Mô hình OSI.",
        "Thử nghiệm tuần tự 3 cấp độ cho mỗi tác vụ: Prompt cơ bản (V1) → Prompt cải tiến có ràng buộc (V2) → Prompt nâng cao kết hợp Vai trò + Suy luận từng bước + Few-shot + Thang Bloom/Feynman (V3).",
        "Chấm điểm đối chiếu trên 6 tiêu chí, phân tích nguyên nhân tăng điểm từ 3.5/10 (V1) → 6.8/10 (V2) → 9.3/10 (V3) và đúc kết 7 Nguyên tắc vàng + công thức CRAFT."
      ],
      details: {
        type: "prompt-comparison",
        aiTool: "ChatGPT (GPT-4)",
        taskTopic: "Thử nghiệm 3 tác vụ: Tóm tắt học thuật (AI trong giáo dục) · Giải thích Blockchain (Feynman) · Bộ đề Mô hình OSI (Bloom's Taxonomy)",
        initialPrompt: `V1 (Cơ bản):
- Tác vụ 1: "Tóm tắt về trí tuệ nhân tạo trong giáo dục."
- Tác vụ 2: "Blockchain là gì?"
- Tác vụ 3: "Tạo câu hỏi ôn tập về mô hình OSI."`,
        initialOutputSummary:
          "Điểm trung bình 3.5/10 — Kết quả quá chung chung, thiếu đối tượng đọc, không có cấu trúc học thuật, thiếu ví dụ thực tế và không phân tầng mức độ nhận thức.",
        improvedPrompt: `V3 (Nâng cao — Áp dụng Role + CoT + Few-shot + Constraints):
• Tác vụ 1: Vai trò Giáo sư Công nghệ Giáo dục (15 năm kinh nghiệm) -> tóm tắt 300–400 từ cho SV năm 3–4, ≥2 ví dụ thật (Khanmigo, ChatGPT), có heading & 3 keywords, suy nghĩ step-by-step.
• Tác vụ 2: Vai trò giảng viên giảng theo phương pháp Feynman -> phép so sánh sổ ghi chép chung (Few-shot) -> định nghĩa kỹ thuật -> 2 ví dụ (Bitcoin & xác minh bằng cấp) -> giải mã Hash, Node, Consensus -> 2 câu tự kiểm tra.
• Tác vụ 3: Bộ 15 câu ôn tập Mô hình OSI chia đúng 5 mức Bloom (Nhớ, Hiểu, Vận dụng, Phân tích, Sáng tạo) kèm tình huống mẫu & thang điểm chấm 10 điểm.`,
        improvedOutputSummary:
          "Điểm trung bình 9.3/10 (tăng 166%): Tác vụ 1 đạt 9.0/10, Tác vụ 2 đạt 9.5/10, Tác vụ 3 đạt 9.5/10 — đầu ra mạch lạc, chuẩn sư phạm, có ví dụ xác thực và dùng được ngay cho học tập.",
        scoreRows: [
          { task: "Tác vụ 1: Tóm tắt tài liệu (AI trong giáo dục)", v1: "4.0 / 10", v2: "7.0 / 10", v3: "9.0 / 10" },
          { task: "Tác vụ 2: Giải thích khái niệm (Blockchain)", v1: "3.0 / 10", v2: "6.5 / 10", v3: "9.5 / 10" },
          { task: "Tác vụ 3: Bộ đề ôn tập (Mô hình OSI - Bloom)", v1: "3.5 / 10", v2: "7.0 / 10", v3: "9.5 / 10" },
          { task: "Điểm trung bình toàn thử nghiệm", v1: "3.5 / 10", v2: "6.8 / 10", v3: "9.3 / 10" }
        ],
        craftFormula:
          "Công thức CRAFT: Context (Bối cảnh) + Role (Vai trò) + Action (Hành động) + Format (Định dạng) + Tone (Giọng điệu) — kết hợp 7 Nguyên tắc vàng và kiểm chứng thông tin đầu ra."
      },
      attachments: [
        { label: "Tác vụ 1 — Prompt V1: Kết quả cơ bản", type: "image", url: "assets/bai-3/img_01.png" },
        { label: "Tác vụ 1 — Prompt V2 (phần 1)", type: "image", url: "assets/bai-3/img_02.png" },
        { label: "Tác vụ 1 — Prompt V2 (phần 2)", type: "image", url: "assets/bai-3/img_03.png" },
        { label: "Tác vụ 1 — Prompt V3: Mở đầu & cá nhân hóa học tập", type: "image", url: "assets/bai-3/img_04.png" },
        { label: "Tác vụ 1 — Prompt V3: Lợi ích, thách thức & xu hướng", type: "image", url: "assets/bai-3/img_05.png" },
        { label: "Tác vụ 1 — Prompt V3: Kết luận & 3 Keywords", type: "image", url: "assets/bai-3/img_06.png" },
        { label: "Tác vụ 2 — Prompt V1: Giải thích Blockchain cơ bản", type: "image", url: "assets/bai-3/img_07.png" },
        { label: "Tác vụ 2 — Prompt V2 (phần 1)", type: "image", url: "assets/bai-3/img_08.png" },
        { label: "Tác vụ 2 — Prompt V2 (phần 2)", type: "image", url: "assets/bai-3/img_09.png" },
        { label: "Tác vụ 2 — Prompt V2 (phần 3)", type: "image", url: "assets/bai-3/img_10.png" },
        { label: "Tác vụ 2 — Prompt V3 (Feynman - Bước 1: Phép so sánh)", type: "image", url: "assets/bai-3/img_11.png" },
        { label: "Tác vụ 2 — Prompt V3 (Feynman - Bước 2: Xây dựng dần)", type: "image", url: "assets/bai-3/img_12.png" },
        { label: "Tác vụ 2 — Prompt V3 (2 ví dụ thực tế)", type: "image", url: "assets/bai-3/img_13.png" },
        { label: "Tác vụ 2 — Prompt V3 (Hash, Node, Consensus & Tự kiểm tra)", type: "image", url: "assets/bai-3/img_14.png" },
        { label: "Tác vụ 3 — Prompt V1: Bộ câu hỏi OSI cơ bản", type: "image", url: "assets/bai-3/img_15.png" },
        { label: "Tác vụ 3 — Prompt V2 (phần 1)", type: "image", url: "assets/bai-3/img_16.png" },
        { label: "Tác vụ 3 — Prompt V2 (phần 2)", type: "image", url: "assets/bai-3/img_17.png" },
        { label: "Tác vụ 3 — Prompt V3: Ma trận mục tiêu theo Bloom", type: "image", url: "assets/bai-3/img_18.png" },
        { label: "Tác vụ 3 — Prompt V3: Mức 1 (Nhớ)", type: "image", url: "assets/bai-3/img_19.png" },
        { label: "Tác vụ 3 — Prompt V3: Mức 4 (Phân tích OSI vs TCP/IP)", type: "image", url: "assets/bai-3/img_20.png" },
        { label: "Tác vụ 3 — Prompt V3: Đáp án tham khảo", type: "image", url: "assets/bai-3/img_21.png" },
        { label: "Tác vụ 3 — Prompt V3: Thang điểm đề xuất 10 điểm", type: "image", url: "assets/bai-3/img_22.png" },
        { label: "Tải báo cáo đầy đủ Bài 3 (.docx)", type: "doc", url: "assets/docs/Bai_3_Ky_nang_viet_Prompt.docx" }
      ]
    },

    {
      id: "bai-4",
      number: "Bài 4",
      curriculumRef: "Bài tập 3 - Mục 4.4",
      chapterTitle: "Giao tiếp và hợp tác trong môi trường số",
      title: "Sử dụng công cụ hợp tác trực tuyến cho dự án nhóm",
      shortSummary:
        "Phối hợp Nhóm 21 (5 thành viên) thực hiện dự án 'Cách xây dựng Digital Portfolio' (02/11–09/11/2026) trên Trello, Google Docs, Google Drive và Discord.",
      objective:
        "Minh chứng năng lực tự quản lý tiến độ cá nhân và phối hợp làm việc nhóm trực tuyến thông qua bộ 4 công cụ chuyên biệt (Kanban, đồng soạn thảo thời gian thực, lưu trữ đám mây và giao tiếp đa kênh).",
      processSteps: [
        "Trello (Quản lý dự án): Thiết lập bảng Kanban 5 cột (Backlog, To Do, In Progress, Review, Done); trực tiếp quản lý và hoàn thành đúng hạn 5/5 thẻ nhiệm vụ gắn nhãn ưu tiên và checklist chi tiết.",
        "Google Docs (Đồng soạn thảo): Biên soạn trực tiếp Phần 2 (~600 từ), Phần 3 (~900 từ) và Phần 5.1 (~500 từ); ghi nhận 18 lần chỉnh sửa qua Version History và dùng Suggesting Mode để góp ý tôn trọng đồng đội.",
        "Google Drive (Tổ chức & Chia sẻ): Xây dựng cây thư mục chuẩn hóa 5 lớp (01_Tài liệu tham khảo đến 05_Bản nộp cuối), quản lý 7 tệp theo quy ước [Loại]_[Mô tả]_[Chi tiết].",
        "Discord (Giao tiếp nhóm): Hoạt động qua 4 kênh chuyên đề (#thông-báo-chung, #thảo-luận-nội-dung, #chia-sẻ-tài-liệu, #họp-voice) với 50+ tin nhắn trao đổi và 3 buổi họp voice (~4.5 giờ)."
      ],
      details: {
        type: "collaboration",
        toolsUsed: [
          "Trello (Kanban 5 cột · 5/5 task Done)",
          "Google Docs (18 lần chỉnh sửa · Suggesting Mode)",
          "Google Drive (5 thư mục · 7 tệp chuẩn hóa)",
          "Discord (4 kênh · 50+ tin nhắn · 3 buổi voice)"
        ],
        workflowSummary:
          "Dự án Nhóm 21 (02/11–09/11/2026) phân vai rõ 5 thành viên (Lê Hiếu Minh Thành phụ trách Nội dung & Trình bày). Nhóm khắc phục 4 thách thức (lệch lịch học, xung đột chỉnh sửa, trôi tin nhắn, lệch tiến độ) bằng poll chọn giờ họp trên Discord, Suggesting Mode trên Docs, kênh #thông-báo-chung ghim deadline và cập nhật thẻ Trello hằng ngày.",
        ratingSummary: [
          "Trello: 5/5 sao dễ sử dụng & quản lý cá nhân (4/5 cộng tác).",
          "Google Docs: 5/5 sao dễ sử dụng, cộng tác & tích hợp.",
          "Google Drive: 5/5 sao tích hợp hệ sinh thái Google (4/5 sử dụng & cộng tác).",
          "Discord: 5/5 sao hỗ trợ cộng tác đa kênh (4/5 dễ sử dụng)."
        ]
      },
      attachments: [
        { label: "Minh chứng 1: Board Trello Nhóm 21 (5 cột Kanban)", type: "image", url: "assets/bai-4/img_01.png" },
        { label: "Minh chứng 2: Chi tiết thẻ Trello (Checklist & Deadline)", type: "image", url: "assets/bai-4/img_02.png" },
        { label: "Minh chứng 3: Version History Google Docs", type: "image", url: "assets/bai-4/img_03.png" },
        { label: "Minh chứng 4: Chế độ Suggesting Mode Google Docs", type: "image", url: "assets/bai-4/img_04.png" },
        { label: "Minh chứng 5: Cây thư mục Google Drive Nhóm 21", type: "image", url: "assets/bai-4/img_05.png" },
        { label: "Minh chứng 6: Chi tiết tệp và quyền sở hữu Drive", type: "image", url: "assets/bai-4/img_06.png" },
        { label: "Minh chứng 7: Thảo luận trên kênh Discord #thảo-luận-nội-dung", type: "image", url: "assets/bai-4/img_07.png" },
        { label: "Minh chứng 8: Kênh #họp-voice và lịch sử cuộc gọi nhóm", type: "image", url: "assets/bai-4/img_08.png" },
        { label: "Tải báo cáo đầy đủ Bài 4 (.docx)", type: "doc", url: "assets/docs/Bai_4_Cong_cu_hop_tac_truc_tuyen.docx" }
      ]
    },

    {
      id: "bai-5",
      number: "Bài 5",
      curriculumRef: "Bài tập 2 - Mục 5.4",
      chapterTitle: "Sáng tạo nội dung số",
      title: "Sử dụng AI tạo sinh để hỗ trợ sáng tạo nội dung",
      shortSummary:
        "Hoàn thiện bài thuyết trình 10 slide 'AI Trong Khoa Học Sức Khoẻ & Sự Sống' kết hợp Google Gemini 1.5 Pro, Claude Sonnet, DALL-E 3 và Canva AI, rút thời gian từ 12–16h xuống ~3.5h.",
      objective:
        "Khai thác quy trình phối hợp đa công cụ AI tạo sinh (văn bản, hình ảnh, thiết kế slide) để tạo sản phẩm học thuật chuyên ngành Y khoa có tính thẩm mỹ cao, đồng thời đảm bảo kiểm chứng khoa học và minh bạch đóng góp giữa AI với con người.",
      processSteps: [
        "Lập dàn ý & nội dung 10 slide bằng Google Gemini 1.5 Pro (Prompt G1–G5), đối chiếu với Claude Sonnet (Prompt C1) cho phần phân tích 4 vấn đề y đức (trách nhiệm pháp lý, thiên kiến thuật toán, bảo mật dữ liệu bệnh nhân, phụ thuộc lâm sàng).",
        "Kiểm chứng thủ công 100% số liệu y tế (phát hiện & loại bỏ số liệu AI không xác minh được về ung thư tuyến tụy/WHO), bổ sung bối cảnh Việt Nam (Bệnh viện Bạch Mai, VinAI Research, Bluezone, Viện Pasteur TP.HCM).",
        "Tạo 4 bộ ảnh khoa học với DALL-E 3 (tinh chỉnh Prompt lần 2 để loại bỏ lỗi giải phẫu ngón tay và cấu trúc DNA sai), sau đó hoàn thiện layout 10 slide trên Canva AI bằng Magic Design, Background Remover, Brand Kit (#0D2B55 + #00897B) và tự viết 100% Speaker Notes."
      ],
      details: {
        type: "creative-ai",
        mediaType: "Bài thuyết trình 10 slide (v1.0 hoàn thành 25/11/2026) — \"AI Trong Khoa Học Sức Khoẻ & Sự Sống: Cuộc Cách Mạng Y Tế Thế Kỷ 21\"",
        toolsUsed: [
          "Google Gemini 1.5 Pro (Outline & slide content)",
          "Claude Sonnet (Phân tích y đức chuyên sâu)",
          "DALL-E 3 (4 bộ ảnh minh họa khoa học)",
          "Canva AI (Magic Design, Brand Kit #0D2B55 / #00897B)"
        ],
        aiDisclosure:
          "AI đảm nhận: Gemini 100% outline thô & 70% nội dung slide; Claude 60% phần đạo đức; DALL-E 90% ảnh nền/biểu tượng; Canva AI 60% bố cục. Sinh viên thực hiện 100% bước kiểm chứng số liệu y khoa (PubMed/WHO/Nature), 100% Speaker Notes, 40% quyết định thẩm mỹ và bổ sung thực tiễn Việt Nam — tối ưu thời gian từ 12–16 giờ xuống ~3.5 giờ.",
        slidePlan: [
          "Slide 1–3: Trang bìa · Định nghĩa AI Y tế · Thực trạng toàn cầu (Infographic & Pie Chart)",
          "Slide 4–5: Chẩn đoán hình ảnh (X-quang, MRI, CT) · Khám phá thuốc & AlphaFold",
          "Slide 6–7: Y học cá nhân hóa (Genomics) · Quản lý dịch bệnh (BlueDot, Bluezone, Wearable)",
          "Slide 8–10: Thách thức đạo đức · Tương lai Y tế Việt Nam · Kết luận & khuyến nghị"
        ]
      },
      attachments: [
        { label: "Tải báo cáo chi tiết quy trình & phụ lục Prompts Bài 5 (.docx)", type: "doc", url: "assets/docs/Bai_5_AI_tao_sinh_sang_tao_noi_dung.docx" }
      ]
    },

    {
      id: "bai-6",
      number: "Bài 6",
      curriculumRef: "Bài tập 4 - Mục 6.4",
      chapterTitle: "An toàn và liêm chính học thuật trong môi trường số",
      title: "Sử dụng AI có trách nhiệm trong học tập và nghiên cứu",
      shortSummary:
        "Nghiên cứu Thông tư 49/2026/TT-BGDĐT và quy định VNU–HUST–UEH, thực hành dùng AI có kiểm chứng APA 7th và đúc kết Bộ 6 nguyên tắc + Infographic.",
      objective:
        "Phân tích khung pháp lý và chuẩn mực liêm chính học thuật về AI tại Việt Nam, thực nghiệm quy trình sử dụng AI minh bạch cho nhiệm vụ học thuật và thiết lập Bộ 6 nguyên tắc cá nhân bền vững.",
      processSteps: [
        "Nghiên cứu Thông tư số 49/2026/TT-BGDĐT (hiệu lực 15/08/2026) và so sánh chính sách AI tại 3 trường đại học: ĐHQGHN (VNU1001), ĐH Bách khoa Hà Nội (HUST) và ĐH Kinh tế TP.HCM (UEH - QĐ 4002/QĐ-ĐHKT).",
        "Thực hành xây dựng đề cương tiểu luận ~2.500 từ ('Kinh tế tuần hoàn trong chuỗi cung ứng xanh tại Việt Nam') qua 3 Prompt, kiểm chứng thực tế Luật Bảo vệ Môi trường 2020 (Điều 54–55 về EPR), tự biên tập giọng văn và thực hiện trích dẫn APA (7th Edition) + AI Usage Declaration.",
        "Phân định ranh giới Vùng xanh / Vùng xám / Vùng đỏ, phân tích rủi ro sở hữu trí tuệ, ảo giác AI và suy giảm nhận thức (cognitive offloading), từ đó thiết kế Bộ 6 nguyên tắc cá nhân kèm Infographic minh họa."
      ],
      details: {
        type: "ai-ethics",
        principles: [
          "1. Chủ thể tư duy (Human-in-the-Loop): Luôn giữ vai trò người cầm lái; dùng AI như trợ lý gợi ý và phản biện, không để AI quyết định thay lập luận cốt lõi.",
          "2. Minh bạch tuyệt đối (Transparency): Ghi chép lại công cụ, câu lệnh (prompt) và phạm vi sử dụng AI; thực hiện khai báo và trích dẫn đầy đủ theo quy định.",
          "3. Kiểm chứng đa nguồn (Verification): Không mặc định tin vào câu trả lời của AI; mọi số liệu, định nghĩa pháp lý và trích dẫn phải được đối chiếu với nguồn gốc đáng tin cậy.",
          "4. Bảo mật và tôn trọng bản quyền (Privacy & IP): Không tải dữ liệu nghiên cứu chưa công bố, thông tin cá nhân hoặc tài liệu có bản quyền lên các công cụ AI công cộng.",
          "5. Liêm chính học thuật (Academic Integrity): Nói không với việc dùng AI làm hộ bài thi, viết thuê tiểu luận hay vượt rào phần mềm kiểm tra đạo văn.",
          "6. Phát triển kỹ năng bền vững (Skill Growth): Dùng AI để vượt qua điểm nghẽn tư duy và tối ưu quy trình, luôn ưu tiên rèn luyện năng lực đọc hiểu, viết học thuật và tư duy phản biện."
        ],
        policyHighlights: [
          "Thông tư 49/2026/TT-BGDĐT: AI là công cụ hỗ trợ, người học chịu trách nhiệm cuối cùng và phải minh bạch.",
          "ĐHQGHN (VNU1001) · HUST · UEH (QĐ 4002): Phân định rõ Vùng xanh (hỗ trợ) – Vùng xám (cần kiểm chứng & khai báo) – Vùng đỏ (gian lận)."
        ]
      },
      attachments: [
        { label: "Infographic: 6 Nguyên tắc cốt lõi sử dụng AI có trách nhiệm", type: "image", url: "assets/bai-6/img_04.png" },
        { label: "Nhật ký Prompt 1: Đề xuất dàn ý & từ khóa tìm kiếm", type: "image", url: "assets/bai-6/img_01.png" },
        { label: "Nhật ký Prompt 2: Hệ thống hóa cơ hội & thách thức (cấm bịa số liệu)", type: "image", url: "assets/bai-6/img_02.png" },
        { label: "Nhật ký Prompt 3: Phản biện văn phong giữ nguyên ý cá nhân", type: "image", url: "assets/bai-6/img_03.png" },
        { label: "Tải báo cáo nghiên cứu đầy đủ Bài 6 (.docx)", type: "doc", url: "assets/docs/Bai_6_Su_dung_AI_co_trach_nhiem.docx" }
      ]
    }
  ],

  reflection: {
    experiences:
      "Quá trình thực hiện chuỗi 6 bài tập và tích hợp thành Digital Portfolio mang lại cho mình một cái nhìn hệ thống về hành trang kỹ năng số của sinh viên hiện đại. Thay vì làm từng bài rời rạc, việc biên tập lại từ thao tác quản lý tệp tin cơ bản, tra cứu nguồn tin Y khoa về kháng kháng sinh, thực nghiệm Prompt Engineering, phối hợp Nhóm 21 trên Trello/Docs/Drive/Discord, sáng tạo slide AI Y tế cho đến thiết lập bộ quy tắc liêm chính học thuật đã giúp mình thấy rõ sự liên kết chặt chẽ giữa kỹ năng công nghệ và tư duy chuyên ngành.",
    keyLearnings: [
      {
        title: "Kỷ luật dữ liệu & Thẩm định thông tin khoa học",
        detail:
          "Biết cách tổ chức cây thư mục khoa học và đặc biệt là khả năng đánh giá nguồn tin theo thang điểm định lượng (mức A–D) để không nhầm lẫn giữa nghiên cứu peer-reviewed với tin báo chí thiếu phương pháp."
      },
      {
        title: "Làm chủ Prompt Engineering & Phối hợp đa công cụ AI",
        detail:
          "Hiểu bản chất giao tiếp có cấu trúc (công thức CRAFT, Role + CoT + Few-shot) giúp chất lượng đầu ra AI tăng từ 3.5 lên 9.3/10, đồng thời biết kết hợp thế mạnh riêng của Gemini, Claude, DALL-E 3 và Canva AI."
      },
      {
        title: "Cộng tác số & Giữ vững Liêm chính học thuật",
        detail:
          "Thành thạo làm việc nhóm minh bạch qua Kanban/Version History/Suggesting Mode, luôn kiểm chứng 100% số liệu AI tạo ra (nhất là trong lĩnh vực Y khoa) và đặt con người ở vị trí trung tâm dẫn lối."
      }
    ],
    highlights:
      "Điểm mình tâm đắc nhất là sự kết nối thực tế vào đúng chuyên ngành Y Khoa đang theo học: từ báo cáo thực trạng kháng kháng sinh (AMR) tại Việt Nam ở Bài 2 đến dự án slide AI trong Khoa học Sức khỏe ở Bài 5 và Bộ 6 nguyên tắc AI có trách nhiệm kèm Infographic ở Bài 6. Bên cạnh đó, quá trình làm việc cùng Nhóm 21 giúp mình rèn thói quen quản lý deadline bằng Trello và phối hợp có hệ thống trên Drive/Docs.",
    challenges:
      "Thách thức lớn nhất gặp phải là hiện tượng AI 'ảo giác' số liệu y tế và lỗi giải phẫu khi tạo ảnh minh họa (như thừa ngón tay, sai cấu trúc DNA ở Bài 5), cũng như việc lệch lịch họp và trùng lặp chỉnh sửa khi làm việc nhóm (Bài 4). Mình đã khắc phục bằng cách chuyển quy trình sang vòng lặp 'Prompt → Kiểm chứng đa nguồn (PubMed/WHO/Luật gốc) → Chỉnh sửa thủ công', tinh chỉnh prompt mô tả trừu tượng thay cho hình người và sử dụng Suggesting Mode kết hợp poll lịch họp trên Discord.",
    academicIntegrityStatement:
      "Tôi cam kết toàn bộ báo cáo, ảnh chụp minh chứng và sản phẩm trong Digital Portfolio này được tổng hợp trung thực từ quá trình học tập của cá nhân (Lê Hiếu Minh Thành — MSSV: 26100265) và Nhóm 21; mọi số liệu, văn bản pháp lý và nguồn hỗ trợ từ AI đều được kiểm chứng độc lập, trích dẫn rõ ràng (Harvard / APA 7th) và tuân thủ đầy đủ tinh thần Thông tư 49/2026/TT-BGDĐT."
  }
};
