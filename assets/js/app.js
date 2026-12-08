(() => {
  const STORAGE_KEY = "co_hanh_hanoi_cart_v1";

  const state = {
    activeCategory: "all",
    searchQuery: "",
    cart: loadCart(),
    deliveryMethod: "ahamove", // 'ahamove' | 'pickup'
    selectedZoneId: window.AHAMOVE_ZONES[0].id,
    selectedServiceId: window.AHAMOVE_SERVICES[0].id,
    checkinDiscount: false,
    modalItem: null,
    modalSizeIdx: 0,
    modalTemp: null,
    modalExtra: null,
    modalToppings: new Set(),
    modalNote: ""
  };

  function loadCart() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }

  function saveCart() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.cart));
    } catch {
      // ignore storage errors
    }
  }

  function formatVnd(amount) {
    return new Intl.NumberFormat("vi-VN").format(amount) + "đ";
  }

  function stripAccents(str) {
    return str
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/đ/g, "d")
      .replace(/Đ/g, "D")
      .toLowerCase();
  }

  function showToast(message) {
    const toastEl = document.getElementById("toast");
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add("show");
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => {
      toastEl.classList.remove("show");
    }, 2600);
  }

  function renderItemVisualMedia(item) {
    if (item.image) {
      return `<img src="${item.image}" alt="${item.name}" loading="lazy" />`;
    }
    return `<span>${(item.visual && item.visual.emoji) || "☕"}</span>`;
  }

  function renderBestSellers() {
    const container = document.getElementById("bestSellerGrid");
    if (!container) return;
    const items = window.MENU_ITEMS.filter((item) => item.isBestSeller);
    container.innerHTML = items
      .map((item) => {
        const minPrice = item.sizes[0].price;
        return `
          <article class="best-card">
            <div>
              <div class="best-visual" style="background: ${item.visual.bg}">
                <span class="best-tag">Best Seller</span>
                ${renderItemVisualMedia(item)}
              </div>
              <h4>${item.name}</h4>
              <p class="menu-desc">${item.description}</p>
            </div>
            <div class="best-price-row">
              <span class="price-text">${formatVnd(minPrice)}</span>
              <button class="btn-mini" data-open-item="${item.id}">+ Chọn</button>
            </div>
          </article>
        `;
      })
      .join("");
  }

  function renderCategoryTabs() {
    const container = document.getElementById("categoryTabs");
    if (!container) return;
    container.innerHTML = window.MENU_CATEGORIES.map((cat) => {
      const activeClass = state.activeCategory === cat.id ? "active" : "";
      return `<button class="cat-tab ${activeClass}" data-cat="${cat.id}">${cat.label}</button>`;
    }).join("");
  }

  function renderMenuGrid() {
    const container = document.getElementById("menuGrid");
    if (!container) return;

    const queryNorm = stripAccents(state.searchQuery.trim());
    const filtered = window.MENU_ITEMS.filter((item) => {
      const matchCat =
        state.activeCategory === "all" ||
        (state.activeCategory === "bestseller" && item.isBestSeller) ||
        item.category === state.activeCategory;
      if (!matchCat) return false;
      if (!queryNorm) return true;
      return (
        stripAccents(item.name).includes(queryNorm) ||
        stripAccents(item.description).includes(queryNorm)
      );
    });

    if (filtered.length === 0) {
      container.innerHTML = `
        <div style="grid-column: 1 / -1; text-align: center; padding: 36px; background: #fff; border-radius: 16px; border: 1px solid var(--border-color);">
          <p style="font-weight: 700; color: var(--brand-brown); margin-bottom: 6px;">Không tìm thấy món phù hợp</p>
          <p style="font-size: 0.9rem; color: var(--text-muted);">Thử xóa từ khóa hoặc chọn lại danh mục "Tất cả món".</p>
        </div>
      `;
      return;
    }

    container.innerHTML = filtered
      .map((item) => {
        const sizeLabel =
          item.sizes.length > 1
            ? `${item.sizes[0].label} ${item.sizes[0].price / 1000}k · ${item.sizes[1].label} ${item.sizes[1].price / 1000}k`
            : `${item.sizes[0].label}: ${formatVnd(item.sizes[0].price)}`;
        const badgeHtml = item.badge
          ? `<span class="menu-badge">${item.badge}</span>`
          : "";
        return `
          <article class="menu-card">
            <div class="menu-thumb" style="background: ${item.visual.bg}">
              ${renderItemVisualMedia(item)}
              <span class="menu-thumb-tag">${item.visual.tag}</span>
            </div>
            <div class="menu-info">
              <div>
                <div class="menu-title-row">
                  <h4>${item.name}</h4>
                  ${badgeHtml}
                </div>
                <p class="menu-desc">${item.description}</p>
              </div>
              <div class="menu-bottom">
                <span class="menu-sizes">${sizeLabel}</span>
                <button class="btn-mini" data-open-item="${item.id}">+ Thêm</button>
              </div>
            </div>
          </article>
        `;
      })
      .join("");
  }

  function openItemModal(itemId) {
    const item = window.MENU_ITEMS.find((x) => x.id === itemId);
    if (!item) return;

    state.modalItem = item;
    state.modalSizeIdx = 0;
    state.modalTemp = item.tempOptions ? item.tempOptions[0] : null;
    state.modalExtra = item.extraOptions ? item.extraOptions.choices[0] : null;
    state.modalToppings = new Set();
    state.modalNote = "";

    renderItemModalBody();
    document.getElementById("itemModalBackdrop").classList.add("open");
  }

  function closeItemModal() {
    document.getElementById("itemModalBackdrop").classList.remove("open");
  }

  function computeModalUnitTotal() {
    if (!state.modalItem) return 0;
    const base = state.modalItem.sizes[state.modalSizeIdx].price;
    let toppingSum = 0;
    state.modalToppings.forEach((tpId) => {
      const tp = window.TOPPING_OPTIONS.find((t) => t.id === tpId);
      if (tp) toppingSum += tp.price;
    });
    return base + toppingSum;
  }

  function renderItemModalBody() {
    const item = state.modalItem;
    if (!item) return;

    document.getElementById("modalItemTitle").textContent = item.name;
    document.getElementById("modalItemDesc").textContent = item.description;

    const body = document.getElementById("itemModalBody");
    const sizeChips = item.sizes
      .map(
        (sz, idx) => `
          <button type="button" class="chip-option ${state.modalSizeIdx === idx ? "selected" : ""}" data-modal-size="${idx}">
            Size ${sz.label} — ${formatVnd(sz.price)}
          </button>
        `
      )
      .join("");

    const tempHtml = item.tempOptions
      ? `
        <div class="option-group">
          <span class="option-label">Nhiệt độ</span>
          <div class="chip-group">
            ${item.tempOptions
              .map(
                (opt) => `
                  <button type="button" class="chip-option ${state.modalTemp === opt ? "selected" : ""}" data-modal-temp="${opt}">
                    ${opt}
                  </button>
                `
              )
              .join("")}
          </div>
        </div>
      `
      : "";

    const extraHtml = item.extraOptions
      ? `
        <div class="option-group">
          <span class="option-label">${item.extraOptions.label}</span>
          <div class="chip-group">
            ${item.extraOptions.choices
              .map(
                (opt) => `
                  <button type="button" class="chip-option ${state.modalExtra === opt ? "selected" : ""}" data-modal-extra="${opt}">
                    ${opt}
                  </button>
                `
              )
              .join("")}
          </div>
        </div>
      `
      : "";

    const toppingHtml = item.allowToppings
      ? `
        <div class="option-group">
          <span class="option-label">Topping thêm (tùy chọn)</span>
          <div class="topping-list">
            ${window.TOPPING_OPTIONS.map((tp) => {
              const checked = state.modalToppings.has(tp.id) ? "checked" : "";
              return `
                <label class="topping-item">
                  <span>
                    <input type="checkbox" data-modal-topping="${tp.id}" ${checked} />
                    ${tp.name}
                  </span>
                  <strong>+${tp.price / 1000}k</strong>
                </label>
              `;
            }).join("")}
          </div>
        </div>
      `
      : "";

    body.innerHTML = `
      <div class="option-group">
        <span class="option-label">Chọn kích cỡ</span>
        <div class="chip-group">${sizeChips}</div>
      </div>
      ${tempHtml}
      ${extraHtml}
      ${toppingHtml}
      <div class="option-group">
        <label class="option-label" for="modalNoteInput">Ghi chú cho quán (ít ngọt, ít đá...)</label>
        <input id="modalNoteInput" class="form-control" type="text" placeholder="Ví dụ: Ít đá, để riêng cốt dừa..." value="${state.modalNote.replace(/"/g, "&quot;")}" />
      </div>
      <button id="confirmAddToCartBtn" type="button" class="btn btn-primary" style="width: 100%; padding: 13px;">
        Thêm vào giỏ — ${formatVnd(computeModalUnitTotal())}
      </button>
    `;
  }

  function addCurrentModalItemToCart() {
    const item = state.modalItem;
    if (!item) return;

    const noteInput = document.getElementById("modalNoteInput");
    const note = noteInput ? noteInput.value.trim() : "";
    const chosenSize = item.sizes[state.modalSizeIdx];
    const toppings = Array.from(state.modalToppings)
      .map((id) => window.TOPPING_OPTIONS.find((t) => t.id === id))
      .filter(Boolean);

    const toppingKey = toppings.map((t) => t.id).sort().join(",");
    const key = [item.id, chosenSize.label, state.modalTemp || "", state.modalExtra || "", toppingKey, note].join("|");

    const unitPrice =
      chosenSize.price + toppings.reduce((sum, tp) => sum + tp.price, 0);

    const existing = state.cart.find((c) => c.key === key);
    if (existing) {
      existing.qty += 1;
    } else {
      state.cart.push({
        key,
        itemId: item.id,
        name: item.name,
        sizeLabel: chosenSize.label,
        temp: state.modalTemp,
        extra: state.modalExtra,
        toppings: toppings.map((t) => ({ name: t.name, price: t.price })),
        note,
        unitPrice,
        qty: 1
      });
    }

    saveCart();
    updateCartUI();
    closeItemModal();
    showToast(`Đã thêm ${item.name} vào giỏ hàng`);
  }

  function getShippingEstimate() {
    if (state.deliveryMethod === "pickup") {
      return { fee: 0, label: "Nhận tại quán (0đ)" };
    }
    const zone =
      window.AHAMOVE_ZONES.find((z) => z.id === state.selectedZoneId) ||
      window.AHAMOVE_ZONES[0];
    const service =
      window.AHAMOVE_SERVICES.find((s) => s.id === state.selectedServiceId) ||
      window.AHAMOVE_SERVICES[0];
    const rawFee = Math.round((zone.baseFee * service.multiplier) / 1000) * 1000;
    return {
      fee: rawFee,
      label: `${service.name} (${zone.distanceKm} km dự kiến)`
    };
  }

  function calculateTotals() {
    const subtotal = state.cart.reduce(
      (sum, item) => sum + item.unitPrice * item.qty,
      0
    );
    const discount =
      state.deliveryMethod === "pickup" && state.checkinDiscount
        ? Math.round(subtotal * window.SHOP_CONFIG.checkinDiscountRate)
        : 0;
    const shipping = subtotal > 0 ? getShippingEstimate().fee : 0;
    const total = Math.max(0, subtotal - discount + shipping);
    return { subtotal, discount, shipping, total };
  }

  function updateCartUI() {
    const totalCount = state.cart.reduce((sum, item) => sum + item.qty, 0);
    const badge = document.getElementById("headerCartCount");
    if (badge) badge.textContent = String(totalCount);

    const cartItemsEl = document.getElementById("cartItemsContainer");
    if (!cartItemsEl) return;

    if (state.cart.length === 0) {
      cartItemsEl.innerHTML = `
        <div style="text-align: center; padding: 28px 12px; background: var(--brand-cream); border-radius: 14px; border: 1px dashed var(--border-color);">
          <p style="font-weight: 700; color: var(--brand-brown); margin-bottom: 4px;">Giỏ hàng đang trống</p>
          <p style="font-size: 0.85rem; color: var(--text-muted);">Hãy chọn Cà phê cốt dừa, Kem bơ dừa hoặc Bánh mì que nhé!</p>
        </div>
      `;
    } else {
      cartItemsEl.innerHTML = state.cart
        .map((entry, idx) => {
          const metaParts = [`Size ${entry.sizeLabel}`];
          if (entry.extra) metaParts.push(entry.extra);
          if (entry.temp) metaParts.push(entry.temp);
          if (entry.toppings.length) {
            metaParts.push("+" + entry.toppings.map((t) => t.name).join(", "));
          }
          if (entry.note) metaParts.push(`Ghi chú: ${entry.note}`);
          return `
            <div class="cart-item">
              <div>
                <div class="cart-item-title">${entry.name}</div>
                <div class="cart-item-meta">${metaParts.join(" · ")}</div>
                <div class="qty-controls">
                  <button type="button" class="qty-btn" data-cart-dec="${idx}">−</button>
                  <strong>${entry.qty}</strong>
                  <button type="button" class="qty-btn" data-cart-inc="${idx}">+</button>
                  <button type="button" style="margin-left: 8px; border: none; background: none; color: var(--brand-red); font-size: 0.78rem; cursor: pointer; font-weight: 600;" data-cart-del="${idx}">Xóa</button>
                </div>
              </div>
              <div style="font-weight: 800; color: var(--brand-red); white-space: nowrap;">
                ${formatVnd(entry.unitPrice * entry.qty)}
              </div>
            </div>
          `;
        })
        .join("");
    }

    // Update shipping visibility & summary numbers
    const ahamoveBox = document.getElementById("ahamoveOptionsBox");
    const pickupBox = document.getElementById("pickupOptionsBox");
    if (ahamoveBox && pickupBox) {
      ahamoveBox.style.display = state.deliveryMethod === "ahamove" ? "grid" : "none";
      pickupBox.style.display = state.deliveryMethod === "pickup" ? "grid" : "none";
    }

    const totals = calculateTotals();
    document.getElementById("summarySubtotal").textContent = formatVnd(totals.subtotal);
    document.getElementById("summaryDiscount").textContent =
      totals.discount > 0 ? `-${formatVnd(totals.discount)}` : "0đ";
    document.getElementById("summaryShipping").textContent =
      state.deliveryMethod === "ahamove" && totals.subtotal > 0
        ? `~${formatVnd(totals.shipping)}`
        : "0đ";
    document.getElementById("summaryTotal").textContent = formatVnd(totals.total);
  }

  function openCartDrawer() {
    document.getElementById("cartDrawerBackdrop").classList.add("open");
    updateCartUI();
  }

  function closeCartDrawer() {
    document.getElementById("cartDrawerBackdrop").classList.remove("open");
  }

  function buildOrderTicketText(orderCode, customerName, customerPhone, customerAddress, orderNote) {
    const totals = calculateTotals();
    const shippingInfo = getShippingEstimate();
    const zone = window.AHAMOVE_ZONES.find((z) => z.id === state.selectedZoneId);
    const service = window.AHAMOVE_SERVICES.find((s) => s.id === state.selectedServiceId);

    const lines = [
      `ĐƠN ĐẶT MÓN - CÀ PHÊ CỐT DỪA CÔ HẠNH (HÀ NỘI)`,
      `Mã đơn: ${orderCode}`,
      `Cơ sở: 59 Tương Mai, Hoàng Mai, Hà Nội`,
      `----------------------------------------`,
      `Khách hàng: ${customerName}`,
      `Số điện thoại: ${customerPhone}`,
      state.deliveryMethod === "ahamove"
        ? `Giao hàng: Ahamove (${service.name}) -> ${customerAddress} [${zone.label}]`
        : `Hình thức: Khách tự đến quán lấy (59 Tương Mai)`,
      `----------------------------------------`,
      `CHI TIẾT MÓN:`
    ];

    state.cart.forEach((item, index) => {
      const extras = [item.sizeLabel, item.extra, item.temp].filter(Boolean).join(", ");
      const tops = item.toppings.length
        ? ` | Topping: ${item.toppings.map((t) => t.name).join(", ")}`
        : "";
      const note = item.note ? ` | Ghi chú: ${item.note}` : "";
      lines.push(
        `${index + 1}. ${item.name} (${extras}) x${item.qty} = ${formatVnd(item.unitPrice * item.qty)}${tops}${note}`
      );
    });

    lines.push(`----------------------------------------`);
    lines.push(`Tạm tính món: ${formatVnd(totals.subtotal)}`);
    if (totals.discount > 0) {
      lines.push(`Ưu đãi Check-in tại quán (-10%): -${formatVnd(totals.discount)}`);
    }
    if (state.deliveryMethod === "ahamove") {
      lines.push(`Phí ship Ahamove dự kiến (${shippingInfo.label}): ~${formatVnd(totals.shipping)}`);
    }
    lines.push(`TỔNG CỘNG DỰ KIẾN: ${formatVnd(totals.total)}`);
    if (orderNote) {
      lines.push(`Ghi chú chung: ${orderNote}`);
    }
    lines.push(`Liên hệ quán / Zalo: ${window.SHOP_CONFIG.phoneDisplay}`);
    if (window.SHOP_CONFIG.domain) {
      lines.push(`Website: ${window.SHOP_CONFIG.domain}`);
    }

    return lines.join("\n");
  }

  async function handleSubmitOrder(event) {
    event.preventDefault();
    if (state.cart.length === 0) {
      showToast("Giỏ hàng đang trống, vui lòng chọn món trước!");
      return;
    }

    const name = document.getElementById("custName").value.trim();
    const phone = document.getElementById("custPhone").value.trim();
    const address = document.getElementById("custAddress").value.trim();
    const note = document.getElementById("custNote").value.trim();

    if (!name || !phone) {
      showToast("Vui lòng nhập tên và số điện thoại nhận hàng.");
      return;
    }
    if (state.deliveryMethod === "ahamove" && !address) {
      showToast("Vui lòng nhập địa chỉ giao hàng tại Hà Nội cho tài xế Ahamove.");
      return;
    }

    const orderCode = "CH29-" + String(Date.now()).slice(-5);
    const ticketText = buildOrderTicketText(orderCode, name, phone, address, note);

    try {
      await navigator.clipboard.writeText(ticketText);
      showToast("Đã tự động sao chép phiếu đơn hàng!");
    } catch {
      // Clipboard may require HTTPS or explicit permission; modal still lets user copy.
    }

    document.getElementById("orderTicketPreview").textContent = ticketText;
    const ahaActionRow = document.getElementById("orderAhamoveHint");
    ahaActionRow.style.display = state.deliveryMethod === "ahamove" ? "block" : "none";

    closeCartDrawer();
    document.getElementById("orderSuccessBackdrop").classList.add("open");
  }

  function populateDeliveryControls() {
    const zoneSelect = document.getElementById("ahamoveZoneSelect");
    const serviceSelect = document.getElementById("ahamoveServiceSelect");
    if (zoneSelect) {
      zoneSelect.innerHTML = window.AHAMOVE_ZONES.map(
        (z) => `<option value="${z.id}">${z.label}</option>`
      ).join("");
      zoneSelect.value = state.selectedZoneId;
    }
    if (serviceSelect) {
      serviceSelect.innerHTML = window.AHAMOVE_SERVICES.map(
        (s) => `<option value="${s.id}">${s.name} — ${s.eta}</option>`
      ).join("");
      serviceSelect.value = state.selectedServiceId;
    }
  }

  function bindEvents() {
    document.addEventListener("click", (e) => {
      const openItemBtn = e.target.closest("[data-open-item]");
      if (openItemBtn) {
        openItemModal(openItemBtn.dataset.openItem);
        return;
      }

      const catBtn = e.target.closest("[data-cat]");
      if (catBtn) {
        state.activeCategory = catBtn.dataset.cat;
        renderCategoryTabs();
        renderMenuGrid();
        return;
      }

      const sizeBtn = e.target.closest("[data-modal-size]");
      if (sizeBtn) {
        state.modalSizeIdx = Number(sizeBtn.dataset.modalSize);
        const noteEl = document.getElementById("modalNoteInput");
        if (noteEl) state.modalNote = noteEl.value;
        renderItemModalBody();
        return;
      }

      const tempBtn = e.target.closest("[data-modal-temp]");
      if (tempBtn) {
        state.modalTemp = tempBtn.dataset.modalTemp;
        const noteEl = document.getElementById("modalNoteInput");
        if (noteEl) state.modalNote = noteEl.value;
        renderItemModalBody();
        return;
      }

      const extraBtn = e.target.closest("[data-modal-extra]");
      if (extraBtn) {
        state.modalExtra = extraBtn.dataset.modalExtra;
        const noteEl = document.getElementById("modalNoteInput");
        if (noteEl) state.modalNote = noteEl.value;
        renderItemModalBody();
        return;
      }

      if (e.target.id === "confirmAddToCartBtn") {
        addCurrentModalItemToCart();
        return;
      }

      const incBtn = e.target.closest("[data-cart-inc]");
      if (incBtn) {
        const idx = Number(incBtn.dataset.cartInc);
        if (state.cart[idx]) {
          state.cart[idx].qty += 1;
          saveCart();
          updateCartUI();
        }
        return;
      }

      const decBtn = e.target.closest("[data-cart-dec]");
      if (decBtn) {
        const idx = Number(decBtn.dataset.cartDec);
        if (state.cart[idx]) {
          if (state.cart[idx].qty > 1) {
            state.cart[idx].qty -= 1;
          } else {
            state.cart.splice(idx, 1);
          }
          saveCart();
          updateCartUI();
        }
        return;
      }

      const delBtn = e.target.closest("[data-cart-del]");
      if (delBtn) {
        const idx = Number(delBtn.dataset.cartDel);
        state.cart.splice(idx, 1);
        saveCart();
        updateCartUI();
        return;
      }

      const galleryCard = e.target.closest("[data-lightbox-img]");
      if (galleryCard) {
        const src = galleryCard.dataset.lightboxImg;
        const title = galleryCard.dataset.lightboxTitle;
        document.getElementById("lightboxImage").src = src;
        document.getElementById("lightboxTitle").textContent = title;
        document.getElementById("lightboxBackdrop").classList.add("open");
      }
    });

    document.addEventListener("change", (e) => {
      if (e.target.matches("[data-modal-topping]")) {
        const tpId = e.target.dataset.modalTopping;
        if (e.target.checked) {
          state.modalToppings.add(tpId);
        } else {
          state.modalToppings.delete(tpId);
        }
        const noteEl = document.getElementById("modalNoteInput");
        if (noteEl) state.modalNote = noteEl.value;
        renderItemModalBody();
      }
    });

    const searchInput = document.getElementById("menuSearchInput");
    if (searchInput) {
      searchInput.addEventListener("input", (e) => {
        state.searchQuery = e.target.value;
        renderMenuGrid();
      });
    }

    document.getElementById("openCartBtn")?.addEventListener("click", openCartDrawer);
    document.getElementById("heroOrderNowBtn")?.addEventListener("click", () => {
      document.getElementById("menu-section")?.scrollIntoView({ behavior: "smooth" });
    });
    document.getElementById("closeCartBtn")?.addEventListener("click", closeCartDrawer);
    document.getElementById("cartDrawerBackdrop")?.addEventListener("click", (e) => {
      if (e.target.id === "cartDrawerBackdrop") closeCartDrawer();
    });

    document.getElementById("closeItemModalBtn")?.addEventListener("click", closeItemModal);
    document.getElementById("itemModalBackdrop")?.addEventListener("click", (e) => {
      if (e.target.id === "itemModalBackdrop") closeItemModal();
    });

    document.getElementById("closeLightboxBtn")?.addEventListener("click", () => {
      document.getElementById("lightboxBackdrop").classList.remove("open");
    });
    document.getElementById("lightboxBackdrop")?.addEventListener("click", (e) => {
      if (e.target.id === "lightboxBackdrop") {
        document.getElementById("lightboxBackdrop").classList.remove("open");
      }
    });

    document.getElementById("closeOrderSuccessBtn")?.addEventListener("click", () => {
      document.getElementById("orderSuccessBackdrop").classList.remove("open");
    });

    document.getElementById("copyTicketBtn")?.addEventListener("click", async () => {
      const text = document.getElementById("orderTicketPreview").textContent;
      try {
        await navigator.clipboard.writeText(text);
        showToast("Đã sao chép nội dung đơn hàng!");
      } catch {
        showToast("Vui lòng bôi đen và copy thủ công.");
      }
    });

    document.getElementById("clearCartAfterOrderBtn")?.addEventListener("click", () => {
      state.cart = [];
      saveCart();
      updateCartUI();
      document.getElementById("orderSuccessBackdrop").classList.remove("open");
      showToast("Đã làm mới giỏ hàng.");
    });

    document.querySelectorAll('input[name="deliveryMethod"]').forEach((radio) => {
      radio.addEventListener("change", (e) => {
        state.deliveryMethod = e.target.value;
        updateCartUI();
      });
    });

    document.getElementById("ahamoveZoneSelect")?.addEventListener("change", (e) => {
      state.selectedZoneId = e.target.value;
      updateCartUI();
    });

    document.getElementById("ahamoveServiceSelect")?.addEventListener("change", (e) => {
      state.selectedServiceId = e.target.value;
      updateCartUI();
    });

    document.getElementById("checkinDiscountCheckbox")?.addEventListener("change", (e) => {
      state.checkinDiscount = e.target.checked;
      updateCartUI();
    });

    document.getElementById("checkoutForm")?.addEventListener("submit", handleSubmitOrder);
  }

  // Init
  populateDeliveryControls();
  renderBestSellers();
  renderCategoryTabs();
  renderMenuGrid();
  updateCartUI();
  bindEvents();
})();
