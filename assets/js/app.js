(() => {
  const STORAGE_KEY = "co_hanh_hanoi_cart_v1";

  const SHOP_COORDS = { lat: 20.9884, lon: 105.8505 }; // Số 59 Tương Mai, Hoàng Mai, Hà Nội

  const state = {
    activeCategory: "all",
    searchQuery: "",
    cart: loadCart(),
    deliveryMethod: "ahamove", // 'ahamove' | 'pickup'
    selectedZoneId: window.AHAMOVE_ZONES[0].id,
    selectedServiceId: window.AHAMOVE_SERVICES[0].id,
    autoDistanceKm: null,
    autoMatchedAddress: "",
    autoProxyFee: null,
    autoCalculating: false,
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

  function renderCardButtons(item) {
    const canCustomize =
      item.sizes.length > 1 ||
      Boolean(item.tempOptions) ||
      Boolean(item.extraOptions) ||
      Boolean(item.allowToppings);
    if (!canCustomize) {
      return `<button class="btn-mini" data-quick-add="${item.id}">+ Đặt</button>`;
    }
    return `
      <div class="card-btn-group">
        <button class="btn-tune" data-open-item="${item.id}" title="Chọn Size / Topping">Size</button>
        <button class="btn-mini" data-quick-add="${item.id}">+ Đặt</button>
      </div>
    `;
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
              <div class="best-visual" style="background: ${item.visual.bg}; cursor: pointer;" data-open-item="${item.id}">
                <span class="best-tag">Best Seller</span>
                ${renderItemVisualMedia(item)}
              </div>
              <h4>${item.name}</h4>
              <p class="menu-desc">${item.description}</p>
            </div>
            <div class="best-price-row">
              <span class="price-text">${formatVnd(minPrice)}</span>
              ${renderCardButtons(item)}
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
            <div class="menu-thumb" style="background: ${item.visual.bg}; cursor: pointer;" data-open-item="${item.id}">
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
                ${renderCardButtons(item)}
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
      <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px;">
        <button id="confirmAddToCartBtn" type="button" class="btn btn-outline" style="width: 100%; padding: 12px;">
          + Thêm vào giỏ (${formatVnd(computeModalUnitTotal())})
        </button>
        <button id="addAndOpenCartBtn" type="button" class="btn btn-primary" style="width: 100%; padding: 12px;">
          Đặt ngay món này →
        </button>
      </div>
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

  function haversineKm(lat1, lon1, lat2, lon2) {
    const toRad = (deg) => (deg * Math.PI) / 180;
    const R = 6371;
    const dLat = toRad(lat2 - lat1);
    const dLon = toRad(lon2 - lon1);
    const a =
      Math.sin(dLat / 2) ** 2 +
      Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;
    return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  }

  function calculateAhamoveFeeFromKm(km, serviceId) {
    // Biểu phí tham chiếu Ahamove Hà Nội:
    // - Siêu Tốc (HAN-BIKE): 15.709đ cho 2km đầu + 5.400đ/km từ km thứ 3
    // - Tiết Kiệm (HAN-EXPRESS-2H): 13.745đ cho 2km đầu + 4.909đ/km từ km thứ 3
    const isEconomy = serviceId === "HAN-EXPRESS-2H";
    const base2Km = isEconomy ? 13745 : 15709;
    const perKm = isEconomy ? 4909 : 5400;
    const raw = km <= 2 ? base2Km : base2Km + (km - 2) * perKm;
    return Math.max(14000, Math.round(raw / 1000) * 1000);
  }

  function setDistanceStatusHtml(html) {
    const box = document.getElementById("distanceStatusBox");
    if (box) box.innerHTML = html;
  }

  async function calculateShippingFromAddress(rawAddress) {
    const addr = (rawAddress || "").trim();
    if (addr.length < 5) {
      setDistanceStatusHtml("Vui lòng nhập rõ số nhà, tên đường hoặc phường tại Hà Nội.");
      return;
    }

    state.autoCalculating = true;
    setDistanceStatusHtml("⏳ Đang đo quãng đường từ 59 Tương Mai tới địa chỉ của bạn...");

    try {
      state.autoProxyFee = null;
      const query = /hà nội|ha noi/i.test(addr) ? `${addr}, Việt Nam` : `${addr}, Hà Nội, Việt Nam`;
      const geoUrl = `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(
        query
      )}&format=json&limit=1&viewbox=105.65,21.18,106.02,20.82&bounded=1`;
      const geoRes = await fetch(geoUrl, { headers: { Accept: "application/json" } });
      const geoJson = await geoRes.json();

      if (!Array.isArray(geoJson) || geoJson.length === 0) {
        state.autoDistanceKm = null;
        setDistanceStatusHtml(
          "⚠️ Chưa định vị được chính xác địa chỉ này trên bản đồ. Bạn hãy nhập thêm tên đường/quận hoặc chọn nhanh khu vực bên dưới."
        );
        updateCartUI();
        return;
      }

      const destLat = Number(geoJson[0].lat);
      const destLon = Number(geoJson[0].lon);
      const matchedLabel = geoJson[0].display_name.split(",").slice(0, 3).join(", ");

      // Nếu quán đã gắn Cloudflare Worker / server trung gian kết nối Ahamove API v3 thì ưu tiên lấy giá trực tiếp từ Ahamove
      if (window.SHOP_CONFIG.ahamoveProxyUrl) {
        try {
          const name = (document.getElementById("custName")?.value || "Khách đặt web").trim();
          const phone = (document.getElementById("custPhone")?.value || "84900000000").trim();
          const proxyBase = window.SHOP_CONFIG.ahamoveProxyUrl.replace(/\/+$/, "");
          const resp = await fetch(`${proxyBase}/api/ahamove/estimate`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              customerAddress: matchedLabel || `${addr}, Hà Nội`,
              customerName: name,
              customerPhone: phone,
              destLat,
              destLng: destLon,
              serviceId: state.selectedServiceId
            })
          });
          if (resp.ok) {
            const data = await resp.json();
            if (typeof data.total_fee === "number") {
              state.autoProxyFee = data.total_fee;
              state.autoDistanceKm =
                typeof data.distance === "number" ? Number(data.distance.toFixed(1)) : state.autoDistanceKm;
              state.autoMatchedAddress = matchedLabel;
              setDistanceStatusHtml(
                `✅ <strong>Giá Ahamove trực tiếp:</strong> ${formatVnd(data.total_fee)}` +
                  (state.autoDistanceKm ? ` (~${state.autoDistanceKm} km)` : "") +
                  `<br><span style="font-size:0.74rem;color:var(--text-muted);">Điểm nhận: ${matchedLabel}</span>`
              );
              updateCartUI();
              return;
            }
          }
        } catch {
          // Fallback về đo quãng đường bản đồ nếu proxy tạm thời không phản hồi
        }
      }

      let distanceKm = null;

      try {
        const routeUrl = `https://router.project-osrm.org/route/v1/driving/${SHOP_COORDS.lon},${SHOP_COORDS.lat};${destLon},${destLat}?overview=false`;
        const routeRes = await fetch(routeUrl);
        const routeJson = await routeRes.json();
        if (routeJson && routeJson.routes && routeJson.routes[0]) {
          distanceKm = routeJson.routes[0].distance / 1000;
        }
      } catch {
        // Fallback sang khoảng cách đường chim bay x hệ số đường phố Hà Nội
      }

      if (distanceKm === null) {
        distanceKm = haversineKm(SHOP_COORDS.lat, SHOP_COORDS.lon, destLat, destLon) * 1.32;
      }

      state.autoDistanceKm = Math.max(0.5, Number(distanceKm.toFixed(1)));
      state.autoMatchedAddress = geoJson[0].display_name.split(",").slice(0, 3).join(", ");
      const estFee = calculateAhamoveFeeFromKm(state.autoDistanceKm, state.selectedServiceId);
      setDistanceStatusHtml(
        `✅ <strong>Đã đo quãng đường:</strong> ~${state.autoDistanceKm} km → Phí ship dự kiến: <strong>${formatVnd(
          estFee
        )}</strong><br><span style="font-size:0.74rem;color:var(--text-muted);">Điểm nhận: ${state.autoMatchedAddress} (Quán sẽ tự đặt ship giao bạn)</span>`
      );
      updateCartUI();
    } catch {
      state.autoDistanceKm = null;
      setDistanceStatusHtml(
        "⚠️ Không kết nối được bản đồ lúc này. Hệ thống tạm dùng mức ước tính theo khu vực bên dưới."
      );
      updateCartUI();
    } finally {
      state.autoCalculating = false;
    }
  }

  function getShippingEstimate() {
    if (state.deliveryMethod === "pickup") {
      return { fee: 0, label: "Nhận tại quán (0đ)" };
    }
    const service =
      window.AHAMOVE_SERVICES.find((s) => s.id === state.selectedServiceId) ||
      window.AHAMOVE_SERVICES[0];

    if (typeof state.autoProxyFee === "number") {
      return {
        fee: state.autoProxyFee,
        label: `${service.name}${state.autoDistanceKm ? ` (${state.autoDistanceKm} km)` : ""}`
      };
    }

    if (typeof state.autoDistanceKm === "number") {
      const fee = calculateAhamoveFeeFromKm(state.autoDistanceKm, service.id);
      return {
        fee,
        label: `${service.name} (~${state.autoDistanceKm} km theo bản đồ)`
      };
    }

    const zone =
      window.AHAMOVE_ZONES.find((z) => z.id === state.selectedZoneId) ||
      window.AHAMOVE_ZONES[0];
    const rawFee = Math.round((zone.baseFee * service.multiplier) / 1000) * 1000;
    return {
      fee: rawFee,
      label: `${service.name} (~${zone.distanceKm} km khu vực)`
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

    const stickyBar = document.getElementById("stickyCartBar");
    const stickyCount = document.getElementById("stickyCartCount");
    const stickySub = document.getElementById("stickyCartSubtotal");
    if (stickyBar && stickyCount && stickySub) {
      stickyCount.textContent = `🛒 ${totalCount} món`;
      stickySub.textContent = formatVnd(totals.subtotal);
      stickyBar.classList.toggle("visible", totalCount > 0);
    }
  }

  function openCartDrawer() {
    document.getElementById("cartDrawerBackdrop").classList.add("open");
    updateCartUI();
  }

  function closeCartDrawer() {
    document.getElementById("cartDrawerBackdrop").classList.remove("open");
  }

  function normalizeVnPhoneForZalo(rawPhone) {
    const digits = String(rawPhone || "").replace(/\D+/g, "");
    if (!digits) return "";
    if (digits.startsWith("84") && digits.length >= 10) {
      return "0" + digits.slice(2);
    }
    return digits;
  }

  function buildOrderTicketText(orderCode, customerName, customerPhone, customerAddress, orderNote) {
    const totals = calculateTotals();
    const shippingInfo = getShippingEstimate();
    const zone = window.AHAMOVE_ZONES.find((z) => z.id === state.selectedZoneId);
    const service = window.AHAMOVE_SERVICES.find((s) => s.id === state.selectedServiceId);
    const zaloPhone = normalizeVnPhoneForZalo(customerPhone);

    const lines = [
      `ĐƠN ĐẶT MÓN - CÀ PHÊ CỐT DỪA CÔ HẠNH (HÀ NỘI)`,
      `Mã đơn: ${orderCode}`,
      `Cơ sở: Số 59 đường Tương Mai, phường Tương Mai, Thành phố Hà Nội`,
      `----------------------------------------`,
      `Khách hàng: ${customerName}`,
      `Số điện thoại: ${customerPhone}`,
      ...(zaloPhone ? [`💬 Bấm chat Zalo trực tiếp với khách: https://zalo.me/${zaloPhone}`] : []),
      state.deliveryMethod === "ahamove"
        ? `Giao hàng: Ship tận nơi (${service.name}) -> ${customerAddress}` +
          (state.autoDistanceKm ? ` (~${state.autoDistanceKm} km)` : ` [${zone.label}]`)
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
      lines.push(`Phí ship dự kiến (${shippingInfo.label}): ~${formatVnd(totals.shipping)} (Quán tự đặt ship)`);
    }
    lines.push(`TỔNG CỘNG DỰ KIẾN: ${formatVnd(totals.total)}`);
    if (orderNote) {
      lines.push(`Ghi chú chung: ${orderNote}`);
    }
    lines.push(`Liên hệ quán / Zalo đặt đơn: ${window.SHOP_CONFIG.phoneDisplay}`);
    if (window.SHOP_CONFIG.cskhPhoneDisplay) {
      lines.push(`CSKH & Mua sỉ (Zalo/ĐT): ${window.SHOP_CONFIG.cskhPhoneDisplay}`);
    }
    if (window.SHOP_CONFIG.domain) {
      lines.push(`Website: ${window.SHOP_CONFIG.domain}`);
    }

    return lines.join("\n");
  }

  async function copyTextReliable(text) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        return true;
      }
    } catch {
      // Fallback sang execCommand ben duoi
    }
    try {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.top = "-9999px";
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand("copy");
      document.body.removeChild(ta);
      return ok;
    } catch {
      return false;
    }
  }

  function getPrimaryZaloUrl() {
    const oaUrl = (window.SHOP_CONFIG?.zaloOaUrl || "").trim();
    if (oaUrl) return oaUrl;
    return window.SHOP_CONFIG?.zaloUrl || "https://zalo.me/0931212282";
  }

  function applyDynamicZaloLinks() {
    const primaryUrl = getPrimaryZaloUrl();
    document.querySelectorAll("[data-zalo-chat-link]").forEach((el) => {
      el.setAttribute("href", primaryUrl);
    });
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
      showToast("Vui lòng nhập địa chỉ giao hàng tại Hà Nội.");
      return;
    }

    const submitBtn = document.getElementById("checkoutSubmitBtn");
    const origBtnHtml = submitBtn ? submitBtn.innerHTML : "";
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.innerHTML = "⏳ Đang gửi đơn tới Zalo quán...";
    }

    const orderCode = "CH29-" + String(Date.now()).slice(-5);
    const ticketText = buildOrderTicketText(orderCode, name, phone, address, note);
    const copied = await copyTextReliable(ticketText);

    let sentToZalo = false;
    try {
      if (window.SHOP_CONFIG.orderWebhookUrl) {
        const ctrl = new AbortController();
        const timer = setTimeout(() => ctrl.abort(), 7000);
        const resp = await fetch(window.SHOP_CONFIG.orderWebhookUrl, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ orderCode, name, phone, address, note, ticketText }),
          signal: ctrl.signal
        });
        clearTimeout(timer);
        if (resp.ok) {
          const resData = await resp.json();
          sentToZalo = Boolean(resData?.sentToZalo);
        }
      }
    } catch {
      sentToZalo = false;
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.innerHTML = origBtnHtml;
      }
    }

    const titleEl = document.getElementById("orderSuccessTitle");
    const subtitleEl = document.getElementById("orderSuccessSubtitle");
    const tipBoxEl = document.getElementById("orderCopyTipBox");
    const openZaloBtn = document.getElementById("openZaloOrderBtn");
    const zaloTargetUrl = getPrimaryZaloUrl();
    const isOaConfigured = Boolean((window.SHOP_CONFIG?.zaloOaUrl || "").trim());
    const zaloOrderLink =
      isOaConfigured && ticketText.length <= 1400
        ? `${zaloTargetUrl}${zaloTargetUrl.includes("?") ? "&" : "?"}text=${encodeURIComponent(ticketText)}`
        : zaloTargetUrl;

    if (openZaloBtn) {
      openZaloBtn.href = zaloOrderLink;
    }

    if (sentToZalo) {
      if (titleEl) titleEl.textContent = "✅ Đã gửi đơn trực tiếp tới Zalo quán!";
      if (subtitleEl) {
        subtitleEl.innerHTML = `Phiếu đơn <strong>${orderCode}</strong> đã được chuyển tự động tới Zalo của quán. Quán sẽ liên hệ xác nhận ngay qua SĐT <strong>${phone}</strong>.`;
      }
      if (tipBoxEl) tipBoxEl.style.display = "none";
      if (openZaloBtn) {
        openZaloBtn.textContent = isOaConfigured
          ? "💬 Nhắn thêm với Zalo OA Cô Hạnh"
          : "💬 Mở Zalo nếu cần nhắn thêm cho quán (0931.212.282)";
      }
      showToast("🎉 Đã gửi thẳng đơn hàng tới Zalo quán!");
    } else {
      if (titleEl) titleEl.textContent = "✅ Đã tạo & sao chép sẵn phiếu đơn!";
      if (subtitleEl) {
        subtitleEl.innerHTML = isOaConfigured
          ? `Khi bấm mở Zalo OA bên dưới, bạn chỉ cần bấm <strong>Dán (Ctrl+V hoặc chạm giữ → Dán)</strong> vào khung chat OA rồi bấm <strong>Gửi</strong>.`
          : `Khi bấm mở Zalo bên dưới, bạn chỉ cần bấm <strong>Dán (Ctrl+V hoặc chạm giữ → Dán)</strong> vào ô chat <strong>0931.212.282</strong> rồi bấm <strong>Gửi</strong>.`;
      }
      if (tipBoxEl) tipBoxEl.style.display = "block";
      if (openZaloBtn) {
        openZaloBtn.textContent = isOaConfigured
          ? "💬 Mở Zalo OA & Dán gửi đơn ngay"
          : "💬 Mở Zalo & Dán gửi quán (0931.212.282)";
      }
      if (copied) {
        showToast("Đã tự động sao chép phiếu đơn! Hãy mở Zalo và bấm Dán.");
      }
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

  function quickAddItemToCart(itemId) {
    const item = window.MENU_ITEMS.find((x) => x.id === itemId);
    if (!item) return;

    const chosenSize = item.sizes[0];
    const temp = item.tempOptions ? item.tempOptions[0] : null;
    const extra = item.extraOptions ? item.extraOptions.choices[0] : null;
    const key = [item.id, chosenSize.label, temp || "", extra || "", "", ""].join("|");

    const existing = state.cart.find((c) => c.key === key);
    if (existing) {
      existing.qty += 1;
    } else {
      state.cart.push({
        key,
        itemId: item.id,
        name: item.name,
        sizeLabel: chosenSize.label,
        temp,
        extra,
        toppings: [],
        note: "",
        unitPrice: chosenSize.price,
        qty: 1
      });
    }

    saveCart();
    updateCartUI();
    showToast(`Đã thêm ${item.name} (${chosenSize.label}) vào giỏ!`);
  }

  function bindEvents() {
    document.addEventListener("click", (e) => {
      const quickBtn = e.target.closest("[data-quick-add]");
      if (quickBtn) {
        quickAddItemToCart(quickBtn.dataset.quickAdd);
        return;
      }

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

      if (e.target.id === "addAndOpenCartBtn") {
        addCurrentModalItemToCart();
        openCartDrawer();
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
    document.getElementById("stickyOpenCartBtn")?.addEventListener("click", openCartDrawer);
    document.getElementById("calcDistanceBtn")?.addEventListener("click", () => {
      const addr = document.getElementById("custAddress")?.value || "";
      calculateShippingFromAddress(addr);
    });
    document.getElementById("custAddress")?.addEventListener("change", (e) => {
      if ((e.target.value || "").trim().length >= 6) {
        calculateShippingFromAddress(e.target.value);
      }
    });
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

    document.getElementById("openZaloOrderBtn")?.addEventListener("click", () => {
      const text = document.getElementById("orderTicketPreview").textContent;
      if (text) copyTextReliable(text);
    });

    document.getElementById("copyTicketBtn")?.addEventListener("click", async () => {
      const text = document.getElementById("orderTicketPreview").textContent;
      const ok = await copyTextReliable(text);
      showToast(ok ? "Đã sao chép nội dung đơn hàng!" : "Vui lòng bôi đen và copy thủ công.");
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
      state.autoDistanceKm = null;
      state.autoProxyFee = null;
      setDistanceStatusHtml("Đang dùng mức cước dự kiến theo khu vực bạn đã chọn.");
      updateCartUI();
    });

    document.getElementById("ahamoveServiceSelect")?.addEventListener("change", (e) => {
      state.selectedServiceId = e.target.value;
      if (window.SHOP_CONFIG.ahamoveProxyUrl && state.autoMatchedAddress) {
        calculateShippingFromAddress(document.getElementById("custAddress")?.value || "");
        return;
      }
      if (typeof state.autoDistanceKm === "number") {
        const estFee = calculateAhamoveFeeFromKm(state.autoDistanceKm, state.selectedServiceId);
        setDistanceStatusHtml(
          `✅ <strong>Đã đo quãng đường:</strong> ~${state.autoDistanceKm} km → Phí ship dự kiến: <strong>${formatVnd(
            estFee
          )}</strong><br><span style="font-size:0.74rem;color:var(--text-muted);">Điểm nhận: ${state.autoMatchedAddress} (Quán sẽ tự đặt ship giao bạn)</span>`
        );
      }
      updateCartUI();
    });

    document.getElementById("checkinDiscountCheckbox")?.addEventListener("change", (e) => {
      state.checkinDiscount = e.target.checked;
      updateCartUI();
    });

    document.getElementById("checkoutForm")?.addEventListener("submit", handleSubmitOrder);
  }

  // Init
  applyDynamicZaloLinks();
  populateDeliveryControls();
  renderBestSellers();
  renderCategoryTabs();
  renderMenuGrid();
  updateCartUI();
  bindEvents();
})();
