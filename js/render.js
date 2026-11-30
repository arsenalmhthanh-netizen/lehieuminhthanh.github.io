(function () {
  var galleryRegistry = {};
  var lightboxState = { groupId: null, index: 0 };

  function escapeHtml(str) {
    if (str === null || str === undefined) return "";
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function formatText(str) {
    var safe = escapeHtml(str);
    if (safe.indexOf("[") === 0 && safe.lastIndexOf("]") === safe.length - 1) {
      return '<span class="placeholder-inline">' + safe + "</span>";
    }
    return safe;
  }

  function getInitials(name) {
    if (!name || name.indexOf("[") === 0) return "DP";
    var parts = name.trim().split(/\s+/);
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  }

  function renderDraftBanner(data) {
    if (!data.meta.isDraftPlaceholder) return "";
    return (
      '<div class="draft-banner no-print">' +
      "<span>📌</span>" +
      "<div><strong>Khung Portfolio đang ở chế độ nháp:</strong> Các ô có dấu <code>[...]</code> đang chờ bổ sung thông tin.</div>" +
      "</div>"
    );
  }

  function renderChrome(activePage) {
    var data = window.PORTFOLIO_DATA;
    var headerEl = document.getElementById("site-header");
    var footerEl = document.getElementById("site-footer");

    if (headerEl) {
      var brandMarkHtml = data.profile.avatarUrl
        ? '<img src="' + escapeHtml(data.profile.avatarUrl) + '" alt="' + escapeHtml(data.profile.fullName) + '">'
        : escapeHtml(getInitials(data.profile.fullName));
      headerEl.innerHTML =
        '<div class="container header-inner">' +
        '  <a class="brand" href="index.html">' +
        '    <span class="brand-mark">' + brandMarkHtml + "</span>" +
        '    <span class="brand-text">' +
        "      <strong>" + escapeHtml(data.meta.portfolioTitle) + "</strong>" +
        "      <span>" + escapeHtml(data.meta.courseName) + "</span>" +
        "    </span>" +
        "  </a>" +
        '  <button class="nav-toggle" type="button" aria-label="Mở menu">Menu</button>' +
        '  <nav class="site-nav" id="site-nav">' +
        '    <a class="nav-link ' + (activePage === "home" ? "active" : "") + '" href="index.html">Giới thiệu</a>' +
        '    <a class="nav-link ' + (activePage === "projects" ? "active" : "") + '" href="du-an.html">Dự án (6 bài)</a>' +
        '    <a class="nav-link ' + (activePage === "summary" ? "active" : "") + '" href="tong-ket.html">Tổng kết</a>' +
        '    <a class="nav-cta" href="xuat-pdf.html">Xuất PDF hồ sơ</a>' +
        "  </nav>" +
        "</div>";

      var btn = headerEl.querySelector(".nav-toggle");
      var nav = headerEl.querySelector("#site-nav");
      if (btn && nav) {
        btn.addEventListener("click", function () {
          nav.classList.toggle("open");
        });
      }
    }

    if (footerEl) {
      footerEl.innerHTML =
        '<div class="container footer-inner">' +
        "  <div><strong>" + escapeHtml(data.profile.fullName) + "</strong> (MSSV: " + escapeHtml(data.profile.studentId) + ") — " + escapeHtml(data.meta.courseName) + "</div>" +
        "  <div>Cập nhật: " + escapeHtml(data.meta.lastUpdated) + ' · <a href="xuat-pdf.html">Xem bản xuất PDF</a></div>' +
        "</div>";
    }
  }

  function renderCalloutList(title, items) {
    if (!items || !items.length) return "";
    return (
      '<div class="callout-strip">' +
      "  <strong>" + escapeHtml(title) + "</strong>" +
      "  <ul>" +
      items
        .map(function (it) {
          return "<li>" + formatText(it) + "</li>";
        })
        .join("") +
      "  </ul>" +
      "</div>"
    );
  }

  function renderProjectSpecificDetails(project) {
    var d = project.details || {};
    if (d.type === "file-structure") {
      return (
        '<div class="artifact-box">' +
        "  <h3>Cấu trúc thư mục thực hành &amp; Quy ước đặt tên tệp</h3>" +
        '  <pre class="mono-block">' + escapeHtml(d.folderTree) + "</pre>" +
        "  <p style='margin:0;'><strong>Quy tắc đặt tên:</strong> " + formatText(d.namingConvention) + "</p>" +
        renderCalloutList("Kết quả đạt được", d.highlights) +
        "</div>"
      );
    }

    if (d.type === "academic-search") {
      var qHtml = (d.queries || [])
        .map(function (q) {
          return "<li><code>" + escapeHtml(q) + "</code></li>";
        })
        .join("");
      var rowsHtml = (d.evaluationRows || [])
        .map(function (r) {
          return (
            "<tr>" +
            "<td>" + formatText(r.sourceName) + "</td>" +
            "<td>" + formatText(r.authorOrDomain) + "</td>" +
            "<td>" + formatText(r.criteriaSummary) + "</td>" +
            "<td><strong>" + formatText(r.conclusion) + "</strong></td>" +
            "</tr>"
          );
        })
        .join("");

      return (
        '<div class="artifact-box">' +
        "  <h3>Từ khóa truy vấn &amp; Bảng đánh giá 10 nguồn tin học thuật (Thang 25 điểm)</h3>" +
        '  <ul class="check-list" style="margin-bottom: 12px;">' + qHtml + "</ul>" +
        renderCalloutList("Tổng hợp số liệu trọng tâm (Việt Nam 2010–2026)", d.keyFindings) +
        '  <div style="overflow-x:auto; margin-top:14px;">' +
        '    <table class="data-table">' +
        "      <thead><tr><th>Nguồn tài liệu</th><th>Loại / Nơi công bố</th><th>5 Tiêu chí (1–5đ)</th><th>Tổng &amp; Mức</th></tr></thead>" +
        "      <tbody>" + rowsHtml + "</tbody>" +
        "    </table>" +
        "  </div>" +
        "</div>"
      );
    }

    if (d.type === "prompt-comparison") {
      var scoreHtml = "";
      if (d.scoreRows && d.scoreRows.length) {
        scoreHtml =
          '<div style="overflow-x:auto; margin-top:14px;">' +
          '  <table class="data-table">' +
          "    <thead><tr><th>Tác vụ thử nghiệm</th><th>V1 – Cơ bản</th><th>V2 – Cải tiến</th><th>V3 – Nâng cao</th></tr></thead>" +
          "    <tbody>" +
          d.scoreRows
            .map(function (s) {
              return (
                "<tr><td>" + escapeHtml(s.task) + "</td><td>" + escapeHtml(s.v1) + "</td><td>" + escapeHtml(s.v2) + "</td><td><strong>" + escapeHtml(s.v3) + "</strong></td></tr>"
              );
            })
            .join("") +
          "    </tbody>" +
          "  </table>" +
          "</div>";
      }

      return (
        '<div class="artifact-box">' +
        "  <h3>Đối chiếu Prompt V1 vs V3 (" + formatText(d.aiTool) + ")</h3>" +
        '  <p style="margin:0 0 12px;"><strong>Phạm vi thử nghiệm:</strong> ' + formatText(d.taskTopic) + "</p>" +
        '  <div class="prompt-compare">' +
        '    <div class="prompt-col">' +
        "      <h4>Prompt cơ bản (V1)</h4>" +
        '      <div class="prompt-text">' + escapeHtml(d.initialPrompt) + "</div>" +
        "      <p style='margin:0;font-size:0.9rem;'><strong>Kết quả &amp; hạn chế:</strong> " + formatText(d.initialOutputSummary) + "</p>" +
        "    </div>" +
        '    <div class="prompt-col improved">' +
        "      <h4>Prompt nâng cao (V3)</h4>" +
        '      <div class="prompt-text">' + escapeHtml(d.improvedPrompt) + "</div>" +
        "      <p style='margin:0;font-size:0.9rem;'><strong>Kết quả &amp; cải thiện:</strong> " + formatText(d.improvedOutputSummary) + "</p>" +
        "    </div>" +
        "  </div>" +
        scoreHtml +
        (d.craftFormula
          ? '<div class="callout-strip"><strong>Tổng kết phương pháp:</strong> ' + escapeHtml(d.craftFormula) + "</div>"
          : "") +
        "</div>"
      );
    }

    if (d.type === "collaboration") {
      var toolsHtml = (d.toolsUsed || [])
        .map(function (t) {
          return '<span class="tag">' + formatText(t) + "</span>";
        })
        .join("");
      return (
        '<div class="artifact-box">' +
        "  <h3>Bộ công cụ hợp tác &amp; Quy trình phối hợp Nhóm 21</h3>" +
        '  <div class="tag-list" style="margin-bottom:12px;">' + toolsHtml + "</div>" +
        "  <p style='margin:0;'><strong>Cách thức phối hợp trực tuyến:</strong> " + formatText(d.workflowSummary) + "</p>" +
        renderCalloutList("Đánh giá hiệu quả công cụ", d.ratingSummary) +
        "</div>"
      );
    }

    if (d.type === "creative-ai") {
      var cTools = (d.toolsUsed || [])
        .map(function (t) {
          return '<span class="tag">' + formatText(t) + "</span>";
        })
        .join("");
      return (
        '<div class="artifact-box">' +
        "  <h3>Sản phẩm nội dung số &amp; Phối hợp đa công cụ AI</h3>" +
        '  <p style="margin:0 0 8px;"><strong>Sản phẩm hoàn thiện:</strong> ' + formatText(d.mediaType) + "</p>" +
        '  <div class="tag-list" style="margin-bottom:12px;">' + cTools + "</div>" +
        renderCalloutList("Cấu trúc 10 slide trình bày", d.slidePlan) +
        "  <p style='margin:12px 0 0;'><strong>Minh bạch đóng góp AI &amp; kiểm chứng:</strong> " + formatText(d.aiDisclosure) + "</p>" +
        "</div>"
      );
    }

    if (d.type === "ai-ethics") {
      var pHtml = (d.principles || [])
        .map(function (p) {
          return "<li>" + formatText(p) + "</li>";
        })
        .join("");
      return (
        '<div class="artifact-box">' +
        "  <h3>Bộ 6 nguyên tắc cá nhân về sử dụng AI có trách nhiệm</h3>" +
        renderCalloutList("Cơ sở pháp lý & chính sách đối chiếu", d.policyHighlights) +
        '  <ul class="principles-list" style="margin-top:14px;">' + pHtml + "</ul>" +
        "</div>"
      );
    }

    return "";
  }

  function renderAttachments(attachments, projectId, forPrint) {
    if (!attachments || !attachments.length) return "";
    var images = attachments.filter(function (a) {
      return a.type === "image" && a.url && a.url !== "#";
    });
    var links = attachments.filter(function (a) {
      return a.type !== "image" || !a.url || a.url === "#";
    });

    galleryRegistry[projectId] = images;

    var galleryHtml = "";
    if (images.length) {
      var collapseThreshold = 6;
      var shouldCollapse = !forPrint && images.length > collapseThreshold;
      var densePrintClass = forPrint && images.length > 4 ? " is-print-dense" : "";

      galleryHtml =
        '<div class="attachment-gallery' + densePrintClass + '" id="gallery-' + escapeHtml(projectId) + '">' +
        images
          .map(function (img, idx) {
            var hiddenClass = shouldCollapse && idx >= collapseThreshold ? " is-hidden" : "";
            var lazyAttr = forPrint ? "" : ' loading="lazy"';
            return (
              '<div class="gallery-item' + hiddenClass + '" data-group="' + escapeHtml(projectId) + '" data-index="' + idx + '">' +
              '  <img src="' + escapeHtml(img.url) + '" alt="' + escapeHtml(img.label) + '"' + lazyAttr + ">" +
              '  <div class="gallery-caption">' + escapeHtml(img.label) + "</div>" +
              "</div>"
            );
          })
          .join("") +
        "</div>";

      if (shouldCollapse) {
        galleryHtml +=
          '<div class="gallery-toggle-wrap no-print">' +
          '  <button class="gallery-toggle-btn" type="button" data-toggle-gallery="' + escapeHtml(projectId) + '" data-total="' + images.length + '" data-shown="' + collapseThreshold + '">' +
          "    Xem thêm " + (images.length - collapseThreshold) + " ảnh minh họa (Tổng " + images.length + " ảnh)" +
          "  </button>" +
          "</div>";
      }
    }

    var chipsHtml = "";
    if (links.length) {
      chipsHtml =
        '<div class="attachments-row">' +
        links
          .map(function (item) {
            if (item.type === "placeholder" || !item.url || item.url === "#") {
              return '<span class="attachment-chip is-placeholder">📎 ' + escapeHtml(item.label) + "</span>";
            }
            var icon = item.type === "pdf" ? "📄" : item.type === "video" ? "🎬" : item.type === "doc" ? "📘" : "🔗";
            var dlAttr = item.type === "doc" || item.type === "pdf" ? " download" : ' target="_blank" rel="noopener"';
            return (
              '<a class="attachment-chip" href="' + escapeHtml(item.url) + '"' + dlAttr + ">" +
              icon + " " + escapeHtml(item.label) +
              "</a>"
            );
          })
          .join("") +
        "</div>";
    }

    return galleryHtml + chipsHtml;
  }

  function renderSingleProject(project, forPrint) {
    var stepsHtml = (project.processSteps || [])
      .map(function (step) {
        return "<li>" + formatText(step) + "</li>";
      })
      .join("");

    return (
      '<article class="project-detail-card" id="' + escapeHtml(project.id) + '">' +
      '  <div class="project-top">' +
      "    <div>" +
      '      <span class="badge">' + escapeHtml(project.number) + " · " + escapeHtml(project.curriculumRef) + "</span>" +
      "      <h2>" + escapeHtml(project.title) + "</h2>" +
      '      <div class="project-chapter">Chủ đề: ' + escapeHtml(project.chapterTitle) + "</div>" +
      "    </div>" +
      "  </div>" +
      '  <div class="project-subgrid">' +
      '    <div class="sub-panel">' +
      "      <h3>1. Mục tiêu bài tập</h3>" +
      "      <p style='margin:0;'>" + formatText(project.objective) + "</p>" +
      "    </div>" +
      '    <div class="sub-panel">' +
      "      <h3>2. Tóm tắt quá trình thực hiện</h3>" +
      "      <ol>" + stepsHtml + "</ol>" +
      "    </div>" +
      "  </div>" +
      renderProjectSpecificDetails(project) +
      renderAttachments(project.attachments, project.id, forPrint) +
      "</article>"
    );
  }

  function renderHomeContent(container, data, forPrint) {
    var p = data.profile;
    var avatarHtml = p.avatarUrl
      ? '<img src="' + escapeHtml(p.avatarUrl) + '" alt="' + escapeHtml(p.fullName) + '">'
      : '<span class="avatar-initials">' + escapeHtml(getInitials(p.fullName)) + '</span><span class="avatar-hint">' + escapeHtml(p.studentId) + "</span>";

    var hobbiesHtml = (p.hobbies || [])
      .map(function (h) {
        return '<span class="tag">' + formatText(h) + "</span>";
      })
      .join("");

    var goalsHtml = (p.learningGoals || [])
      .map(function (g) {
        return (
          '<div class="card card-accent">' +
          "  <h3>" + escapeHtml(g.title) + "</h3>" +
          "  <p>" + formatText(g.description) + "</p>" +
          "</div>"
        );
      })
      .join("");

    var objectivesHtml = (p.portfolioObjectives || [])
      .map(function (o) {
        return "<li>" + formatText(o) + "</li>";
      })
      .join("");

    var projectsOverviewHtml = "";
    if (!forPrint) {
      projectsOverviewHtml =
        '<section class="section-block">' +
        '  <div class="section-header">' +
        "    <div>" +
        '      <h2 class="section-title"><span class="section-num">3</span> Danh mục 6 bài tập thành phần</h2>' +
        '      <p class="section-sub">Nhấp vào từng bài tập để xem mục tiêu, quy trình thực hiện và minh chứng sản phẩm.</p>' +
        "    </div>" +
        '    <a class="btn btn-outline" href="du-an.html">Mở toàn bộ Trang Dự án →</a>' +
        "  </div>" +
        '  <div class="grid-3">' +
        data.projects
          .map(function (proj) {
            return (
              '<div class="card mini-project-card">' +
              "  <div>" +
              '    <span class="badge">' + escapeHtml(proj.curriculumRef) + "</span>" +
              "    <h3>" + escapeHtml(proj.number + ": " + proj.title) + "</h3>" +
              "    <p>" + escapeHtml(proj.shortSummary) + "</p>" +
              "  </div>" +
              '  <a class="mini-project-link" href="du-an.html#' + escapeHtml(proj.id) + '">Xem chi tiết sản phẩm →</a>' +
              "</div>"
            );
          })
          .join("") +
        "  </div>" +
        "</section>";
    }

    container.innerHTML =
      (forPrint ? "" : renderDraftBanner(data)) +
      '<section class="hero-card">' +
      '  <div class="avatar-box">' + avatarHtml + "</div>" +
      '  <div class="hero-content">' +
      '    <span class="eyebrow">Trang Giới thiệu · Digital Portfolio</span>' +
      "    <h1>" + formatText(p.fullName) + "</h1>" +
      '    <div class="hero-meta">' +
      "      <span>🎓 Ngành học: " + formatText(p.major) + "</span>" +
      "      <span>🆔 MSSV: " + formatText(p.studentId) + "</span>" +
      "      <span>🏫 " + formatText(p.university) + "</span>" +
      "    </div>" +
      '    <p class="hero-tagline">' + formatText(p.bio) + "</p>" +
      '    <div class="tag-list"><span class="jump-label" style="align-self:center;">Sở thích:</span>' + hobbiesHtml + "</div>" +
      (forPrint
        ? ""
        : '<div class="hero-actions no-print">' +
          '  <a class="btn btn-primary" href="du-an.html">Khám phá 6 Bài tập Dự án →</a>' +
          '  <a class="btn btn-outline" href="tong-ket.html">Xem Trang Tổng kết</a>' +
          "</div>") +
      "  </div>" +
      "</section>" +
      '<section class="section-block">' +
      '  <div class="section-header">' +
      "    <div>" +
      '      <h2 class="section-title"><span class="section-num">1</span> Mục tiêu học tập &amp; Định hướng phát triển</h2>' +
      '      <p class="section-sub">Định hướng rèn luyện năng lực số và ứng dụng Trí tuệ nhân tạo qua học phần VNU1001.</p>' +
      "    </div>" +
      "  </div>" +
      '  <div class="grid-3">' + goalsHtml + "</div>" +
      "</section>" +
      '<section class="section-block">' +
      '  <div class="section-header">' +
      "    <div>" +
      '      <h2 class="section-title"><span class="section-num">2</span> Mục tiêu của Portfolio này</h2>' +
      "    </div>" +
      "  </div>" +
      '  <div class="card card-accent">' +
      '    <ul class="check-list">' + objectivesHtml + "</ul>" +
      "  </div>" +
      "</section>" +
      projectsOverviewHtml;
  }

  function renderSummaryContent(container, data) {
    var r = data.reflection;
    var learningsHtml = (r.keyLearnings || [])
      .map(function (item) {
        return (
          '<div class="card card-accent">' +
          "  <h3>" + escapeHtml(item.title) + "</h3>" +
          "  <p>" + formatText(item.detail) + "</p>" +
          "</div>"
        );
      })
      .join("");

    container.innerHTML =
      '<div class="page-banner">' +
      '  <span class="eyebrow">Trang Tổng kết · Bước 3</span>' +
      "  <h1>Tổng kết quá trình thực hiện Digital Portfolio</h1>" +
      "  <p>Nhìn lại trải nghiệm học tập, những kiến thức tâm đắc và bài học rút ra sau khi hoàn thiện 6 bài tập thành phần.</p>" +
      "</div>" +
      '<section class="section-block">' +
      '  <h2 class="section-title"><span class="section-num">1</span> Trải nghiệm và cảm nhận cá nhân</h2>' +
      '  <div class="card" style="margin-top:14px;">' +
      "    <p style='margin:0;'>" + formatText(r.experiences) + "</p>" +
      "  </div>" +
      "</section>" +
      '<section class="section-block">' +
      '  <h2 class="section-title"><span class="section-num">2</span> Kiến thức và kỹ năng quan trọng nhất đã học</h2>' +
      '  <div class="grid-3" style="margin-top:14px;">' + learningsHtml + "</div>" +
      "</section>" +
      '<section class="section-block">' +
      '  <div class="grid-2">' +
      '    <div class="card card-accent">' +
      "      <h3>✨ Điểm tâm đắc nhất</h3>" +
      "      <p>" + formatText(r.highlights) + "</p>" +
      "    </div>" +
      '    <div class="card card-accent">' +
      "      <h3>🧭 Thách thức &amp; cách vượt qua</h3>" +
      "      <p>" + formatText(r.challenges) + "</p>" +
      "    </div>" +
      "  </div>" +
      "</section>" +
      '<section class="section-block">' +
      '  <div class="card" style="background:var(--surface-soft);border-color:var(--primary-light);">' +
      "    <h3>🛡️ Cam kết Liêm chính học thuật</h3>" +
      "    <p style='margin:0;'>" + formatText(r.academicIntegrityStatement) + "</p>" +
      "  </div>" +
      "</section>";
  }

  function updateLightboxView() {
    var list = galleryRegistry[lightboxState.groupId] || [];
    if (!list.length) return;
    var item = list[lightboxState.index];
    document.getElementById("lb-img").src = item.url;
    document.getElementById("lb-img").alt = item.label;
    document.getElementById("lb-caption").textContent =
      item.label + " (" + (lightboxState.index + 1) + "/" + list.length + ")";
  }

  function initInteractiveGallery() {
    if (!document.getElementById("portfolio-lightbox")) {
      var lb = document.createElement("div");
      lb.id = "portfolio-lightbox";
      lb.className = "lightbox";
      lb.innerHTML =
        '<div class="lightbox-inner">' +
        '  <div class="lightbox-stage"><img id="lb-img" src="" alt=""></div>' +
        '  <div class="lightbox-bar">' +
        '    <span id="lb-caption"></span>' +
        '    <div class="lightbox-controls">' +
        '      <button class="lightbox-btn" type="button" id="lb-prev">← Trước</button>' +
        '      <button class="lightbox-btn" type="button" id="lb-next">Sau →</button>' +
        '      <button class="lightbox-close" type="button">Đóng</button>' +
        "    </div>" +
        "  </div>" +
        "</div>";
      document.body.appendChild(lb);

      lb.addEventListener("click", function (e) {
        if (e.target === lb || e.target.classList.contains("lightbox-close")) {
          lb.classList.remove("open");
        }
      });

      document.getElementById("lb-prev").addEventListener("click", function () {
        var list = galleryRegistry[lightboxState.groupId] || [];
        if (!list.length) return;
        lightboxState.index = (lightboxState.index - 1 + list.length) % list.length;
        updateLightboxView();
      });

      document.getElementById("lb-next").addEventListener("click", function () {
        var list = galleryRegistry[lightboxState.groupId] || [];
        if (!list.length) return;
        lightboxState.index = (lightboxState.index + 1) % list.length;
        updateLightboxView();
      });

      document.addEventListener("keydown", function (e) {
        if (!lb.classList.contains("open")) return;
        if (e.key === "Escape") lb.classList.remove("open");
        if (e.key === "ArrowLeft") document.getElementById("lb-prev").click();
        if (e.key === "ArrowRight") document.getElementById("lb-next").click();
      });
    }

    document.addEventListener("click", function (e) {
      var item = e.target.closest(".gallery-item[data-group]");
      if (item) {
        lightboxState.groupId = item.getAttribute("data-group");
        lightboxState.index = parseInt(item.getAttribute("data-index"), 10) || 0;
        updateLightboxView();
        document.getElementById("portfolio-lightbox").classList.add("open");
        return;
      }

      var toggleBtn = e.target.closest("[data-toggle-gallery]");
      if (toggleBtn) {
        var gid = toggleBtn.getAttribute("data-toggle-gallery");
        var total = parseInt(toggleBtn.getAttribute("data-total"), 10);
        var shown = parseInt(toggleBtn.getAttribute("data-shown"), 10);
        var container = document.getElementById("gallery-" + gid);
        if (!container) return;
        var expanded = toggleBtn.getAttribute("data-expanded") === "1";
        var cards = container.querySelectorAll(".gallery-item");
        cards.forEach(function (card, idx) {
          if (idx >= shown) {
            card.classList.toggle("is-hidden", expanded);
          }
        });
        toggleBtn.setAttribute("data-expanded", expanded ? "0" : "1");
        toggleBtn.textContent = expanded
          ? "Xem thêm " + (total - shown) + " ảnh minh họa (Tổng " + total + " ảnh)"
          : "Thu gọn bớt ảnh minh họa";
      }
    });
  }

  window.PORTFOLIO_RENDER = {
    renderHome: function () {
      renderChrome("home");
      var target = document.getElementById("page-content");
      if (target) renderHomeContent(target, window.PORTFOLIO_DATA, false);
    },
    renderProjects: function () {
      renderChrome("projects");
      var data = window.PORTFOLIO_DATA;
      var target = document.getElementById("page-content");
      if (!target) return;

      var jumpLinks = data.projects
        .map(function (p) {
          return '<a class="jump-pill" href="#' + escapeHtml(p.id) + '">' + escapeHtml(p.number) + "</a>";
        })
        .join("");

      target.innerHTML =
        renderDraftBanner(data) +
        '<div class="page-banner">' +
        '  <span class="eyebrow">Trang Dự án · 6 Bài tập thành phần</span>' +
        "  <h1>Hệ thống sản phẩm &amp; Minh chứng kỹ năng số</h1>" +
        "  <p>Tổng hợp đầy đủ 6 bài tập từ Mục 1.4 đến Mục 6.4 của sinh viên " + escapeHtml(data.profile.fullName) + " kèm ảnh chụp minh họa và báo cáo gốc.</p>" +
        "</div>" +
        '<nav class="jump-bar no-print" aria-label="Đi nhanh đến từng bài">' +
        '  <span class="jump-label">Đi nhanh:</span>' +
        jumpLinks +
        "</nav>" +
        data.projects
          .map(function (proj) {
            return renderSingleProject(proj, false);
          })
          .join("");

      initInteractiveGallery();
    },
    renderSummary: function () {
      renderChrome("summary");
      var target = document.getElementById("page-content");
      if (!target) return;
      target.innerHTML = renderDraftBanner(window.PORTFOLIO_DATA) + '<div id="summary-mount"></div>';
      renderSummaryContent(document.getElementById("summary-mount"), window.PORTFOLIO_DATA);
    },
    renderPrintDossier: function () {
      var data = window.PORTFOLIO_DATA;
      var mount = document.getElementById("print-mount");
      if (!mount) return;

      var coverHtml =
        '<section class="print-cover">' +
        '  <span class="eyebrow">Hồ sơ Dự án Cá nhân (Digital Portfolio)</span>' +
        "  <h1>" + escapeHtml(data.meta.portfolioTitle) + "</h1>" +
        "  <p style='margin:0 0 10px;'><strong>Học phần:</strong> " + escapeHtml(data.meta.courseName) + "</p>" +
        "  <p style='margin:0 0 6px;'><strong>Sinh viên thực hiện:</strong> " + formatText(data.profile.fullName) + " — MSSV: " + formatText(data.profile.studentId) + "</p>" +
        "  <p style='margin:0 0 6px;'><strong>Ngành học:</strong> " + formatText(data.profile.major) + "</p>" +
        "  <p style='margin:0 0 6px;'><strong>URL Website Portfolio:</strong> " +
        (data.meta.portfolioUrl && /^https?:\/\//i.test(data.meta.portfolioUrl)
          ? '<a href="' + escapeHtml(data.meta.portfolioUrl) + '" target="_blank" rel="noopener noreferrer">' + escapeHtml(data.meta.portfolioUrl) + "</a>"
          : formatText(data.meta.portfolioUrl)) +
        "</p>" +
        "  <p style='margin:0;'><strong>Năm học:</strong> " + escapeHtml(data.meta.academicYear) + " · <strong>Ngày cập nhật:</strong> " + escapeHtml(data.meta.lastUpdated) + "</p>" +
        "</section>";

      var homeDiv = document.createElement("div");
      renderHomeContent(homeDiv, data, true);

      var projectsHtml =
        '<div class="print-section-break page-break-before">' +
        '  <div class="page-banner">' +
        '    <span class="eyebrow">Phần II · Trang Dự án</span>' +
        "    <h1>Các bài tập thành phần (Bài 1 – Bài 6)</h1>" +
        "  </div>" +
        data.projects
          .map(function (proj) {
            return renderSingleProject(proj, true);
          })
          .join("") +
        "</div>";

      var summaryDiv = document.createElement("div");
      summaryDiv.className = "print-section-break page-break-before";
      renderSummaryContent(summaryDiv, data);

      mount.innerHTML = coverHtml + homeDiv.innerHTML + projectsHtml + summaryDiv.outerHTML;
    }
  };
})();
