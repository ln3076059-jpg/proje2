(() => {
  const normalize = (value = "") =>
    value.toLowerCase().normalize("NFD").replace(/\p{Diacritic}/gu, "").replace(/đ/g, "d");

  function toast(message) {
    let element = document.querySelector(".luxe-toast");
    if (!element) {
      element = document.createElement("div");
      element.className = "luxe-toast";
      element.setAttribute("role", "status");
      document.body.append(element);
    }
    element.textContent = message;
    element.classList.add("is-visible");
    clearTimeout(window.luxeToastTimer);
    window.luxeToastTimer = setTimeout(() => element.classList.remove("is-visible"), 2600);
  }

  function markCurrentPage() {
    const current = location.pathname.split("/").pop() || "tong-quan.html";
    document.querySelectorAll(`a[href="${current}"]`).forEach((link) => {
      link.setAttribute("aria-current", "page");
    });
  }

  function installMobileMenu() {
    const sidebar = document.querySelector("aside");
    if (!sidebar) return;
    const trigger = document.createElement("button");
    trigger.className = "luxe-admin-menu";
    trigger.type = "button";
    trigger.setAttribute("aria-label", "Mở menu quản trị");
    trigger.innerHTML = '<span class="material-symbols-outlined">menu</span>';
    trigger.addEventListener("click", () => document.body.classList.toggle("admin-menu-open"));
    document.body.append(trigger);
  }

  function bindActions() {
    document.addEventListener("click", (event) => {
      const button = event.target.closest("button");
      if (!button) return;
      const label = normalize(button.textContent);
      const icon = normalize(button.querySelector(".material-symbols-outlined")?.textContent);

      if (label.includes("them san pham") || ((label.includes("chinh sua") || label === "sua" || icon === "edit") && window.LUXE_PAGE === "san-pham")) {
        location.href = "them-sua-san-pham.html";
      } else if ((label.includes("xem chi tiet") || icon === "visibility") && window.LUXE_PAGE === "don-hang") {
        location.href = "chi-tiet-don-hang.html";
      } else if (icon === "visibility" && window.LUXE_PAGE === "san-pham") {
        location.href = "../khach-hang/chi-tiet-san-pham.html";
      } else if (label.includes("xem bao cao chi tiet")) {
        location.href = "bao-cao.html";
      } else if (label.includes("quan ly yeu cau")) {
        location.href = "khach-hang.html";
      } else if (label.includes("tao don") || label.includes("them khach hang") || label.includes("them danh muc") || label.includes("tao khuyen mai")) {
        toast("Biểu mẫu tạo mới đã sẵn sàng trên bản trình diễn.");
      } else if (icon === "edit" || icon === "visibility" || label === "sua") {
        toast("Đã mở chế độ chỉnh sửa.");
      } else if (label.includes("xoa") || icon === "delete") {
        if (confirm("Bạn có chắc muốn xóa mục này?")) {
          button.closest("tr, article, .group")?.remove();
          toast("Đã xóa mục khỏi danh sách.");
        }
      } else if (includesAny(label, ["luu", "cap nhat", "xac nhan", "tao ma", "ap dung", "xuat"])) {
        toast("Thay đổi đã được ghi nhận trên bản trình diễn.");
      } else if (label.includes("dang xuat")) {
        location.href = "../khach-hang/dang-nhap.html";
      }
    });

    document.querySelectorAll("form").forEach((form) => {
      form.addEventListener("submit", (event) => {
        event.preventDefault();
        toast("Dữ liệu đã được lưu thành công.");
      });
    });
  }

  function includesAny(value, needles) {
    return needles.some((needle) => value.includes(needle));
  }

  document.addEventListener("DOMContentLoaded", () => {
    markCurrentPage();
    installMobileMenu();
    bindActions();
  });
})();
