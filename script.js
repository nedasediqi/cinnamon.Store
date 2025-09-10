
(() => {
  // Datas here 
  /// هر محصول  ای دی نام عکس و کتگوری داره
  const products = [
    // kitchen
    { id:1, name:"Coffee Grinder (قهوه آسیاب)", price:1200, category:"Kitchen", image:"Coffee Grinder.jpg" },
    { id:2, name:"Silicone Food Bags (کیسه سیلیکونی)", price:900, category:"Kitchen", image:"Silicone Food Bags.jpg" },
    { id:3, name:"Compact Air Fryer (ایرفرایر)", price:4500, category:"Kitchen", image:"Compact Air Fryer.jpg" },
    { id:4, name:"Insulated Lunch Box (جعبه ناهار)", price:800, category:"Kitchen", image:"Insulated Lunch box.jpg" },
    { id:5, name:"Stainless Water Bottle (بطری استیل)", price:700, category:"Kitchen", image:"Stainless Water Bottle.jpg" },
    // electronics
    { id:6, name:"Power Bank 20000mAh", price:2500, category:"Electronics", image:"Power Bank 20000mAh.jpg" },
    { id:7, name:"Wireless Earbuds", price:3000, category:"Electronics", image:"Wireless Earbuds.jpg" },
    { id:8, name:"USB-C Hub 7-in-1", price:1500, category:"Electronics", image:"USB-C Hub 7-in-1.jpg" },
    { id:9, name:"Smart LED Bulb", price:1200, category:"Electronics", image:"Smart LED Bulb.jpg" },
    { id:10, name:"Mini Projector", price:5500, category:"Electronics", image:"Mini Projector.jpg" },
    // Stationery
    { id:11, name:"Ergonomic Notebook", price:500, category:"Stationery", image:"Ergonomic Notebook.jpg" },
    { id:12, name:"Fountain Pen", price:700, category:"Stationery", image:"Fountain Pen.jpg" },
    { id:13, name:"Sticky Note Set", price:300, category:"Stationery", image:"Sticky Note Set.jpg" },
    { id:14, name:"Planner / Organizer", price:800, category:"Stationery", image:"Planner.jpg" },
    { id:15, name:"Desk Cable Organizer", price:400, category:"Stationery", image:"Desk Cable Organizer.jpg" },
    // Fashion
    { id:16, name:"Travel Backpack", price:3500, category:"Fashion", image:"Travel Backpack.jpg" },
    { id:17, name:"RFID Wallet", price:1200, category:"Fashion", image:"RFID Wallet.jpg" },
    { id:18, name:"Eco-friendly Sneakers", price:5000, category:"Fashion", image:"Eco-friendly Sneakers.jpg" },
    { id:19, name:"Reusable Shopping Bag", price:400, category:"Fashion", image:"Reusable Shopping Bag.jpg" },
    { id:20, name:"Insulated Travel Mug", price:900, category:"Fashion", image:"Insulated Travel Mug.jpg" } ];

  const LS = {
    cartKey: "shin_cart_v1",
    wishKey: "shin_wish_v1",
    themeKey: "shin_theme_v1",
    currencyKey: "shin_currency_v1",
    promoKey: "shin_promo_v1"};
  //وضعیت اولیه ا

// 1 USD = 90 afn مثلن

  let cart = JSON.parse(localStorage.getItem(LS.cartKey)) || [];
  let wish = JSON.parse(localStorage.getItem(LS.wishKey)) || [];
  let theme = localStorage.getItem(LS.themeKey) || "light";
  let currency = localStorage.getItem(LS.currencyKey) || "AFN";
  let activePromo = localStorage.getItem(LS.promoKey) || null;


  // static conversion
  const rates = { AFN:1, USD:1/90 }; 
  // dom
  const el = id => document.getElementById(id);
  const qs = s => document.querySelector(s);
  const qsa = s => Array.from(document.querySelectorAll(s));

  const productListEl = el("productList");
  const template = document.getElementById("product-card-template");
  const searchInput = el("searchInput");
  const categoryFilter = el("categoryFilter");
  const priceRange = el("priceRange");
  const priceValue = el("priceValue");
  const cartIcon = el("cartIcon");
  const cartDrawer = el("cartDrawer");
  const cartItemsEl = el("cartItems");
  const cartCountEl = el("cartCount");
  const wishBtn = el("wishlistBtn");
  const wishCountEl = el("wishCount");
  const wishDrawer = el("wishDrawer");
  const wishItemsEl = el("wishItems");
  const toastEl = el("toast");
  const productModal = el("productModal");
  const productDetail = el("productDetail");
  const closeProductModal = el("closeProductModal");
  const closeCartBtn = el("closeCart");
  const closeWishBtn = el("closeWish");
  const applyDiscountBtn = el("applyDiscount");
  const discountInput = el("discountCode");
  const subtotalEl = el("subtotal");
  const discountAmountEl = el("discountAmount");
  const cartTotalEl = el("cartTotal");
  const checkoutBtn = el("checkoutBtn");
  const clearCartBtn = el("clearCart");
  const checkoutView = el("checkoutView");
  const checkoutSummary = el("checkoutSummary");
  const backToShop = el("backToShop");
  const checkoutForm = el("checkoutForm");
  const themeToggle = el("themeToggle");
  const currencySelect = el("currency");

  const save = () => {
    localStorage.setItem(LS.cartKey, JSON.stringify(cart));
    localStorage.setItem(LS.wishKey, JSON.stringify(wish));
    localStorage.setItem(LS.themeKey, theme);
    localStorage.setItem(LS.currencyKey, currency);
    if (activePromo) localStorage.setItem(LS.promoKey, activePromo);
    else localStorage.removeItem(LS.promoKey);
  };
    // نمایش مبلغ با در نظر گرفتن به ارز که انتخاب میشه بی





  const format = amt => {
    // so show according to currencyyy
    if (currency === "AFN") return `${Math.round(amt)} AFN`;
    return `${(amt * rates.USD).toFixed(2)} USD`;
  };

  const showToast = (msg, timeout=2500) => {
    toastEl.textContent = msg;
    toastEl.classList.remove("hidden");
    toastEl.classList.add("show");
    setTimeout(()=>{ toastEl.classList.remove("show"); setTimeout(()=>toastEl.classList.add("hidden"),300) }, timeout);
  };
//محصول را با ای دی  پیدا  
  const findProduct = id => products.find(p=>p.id===id);

  //rendering 
  const renderProducts = (list=products) => {
    productListEl.innerHTML = "";
    list.forEach(p => {
      const node = template.content.cloneNode(true);
      const card = node.querySelector(".product-card");
      const img = node.querySelector("img");
      img.src = p.image;
      img.alt = p.name;
      node.querySelector(".p-name").textContent = p.name;
      node.querySelector(".p-price").textContent = format(p.price);
      node.querySelector(".p-cat").textContent = p.category;
      const addBtn = node.querySelector(".add-cart");
      const detailBtn = node.querySelector(".detail");
      const likeBtn = node.querySelector(".icon-like");

      // set attributes
      addBtn.dataset.id = p.id;
      detailBtn.dataset.id = p.id;
      likeBtn.dataset.id = p.id;
      // بررسی علاقه‌مندی
      if (wish.some(w=>w.id===p.id)) likeBtn.textContent = "❤️"; else likeBtn.textContent = "♡";

      productListEl.appendChild(node);
    });
  };

  const updateCounts = () => {
    cartCountEl.textContent = cart.reduce((s,i)=>s+i.qty,0) || 0;
    wishCountEl.textContent = wish.length || 0;
  };

  // Cart rendering
  const renderCart = () => {
    cartItemsEl.innerHTML = "";
    if (cart.length===0) cartItemsEl.innerHTML = "<p>سبد خرید خالی است.</p>";
    cart.forEach(item => {
      const prod = findProduct(item.id);
      const div = document.createElement("div");
      div.className = "cart-item";
      div.innerHTML = `
        <img src="${prod.image}" alt="${prod.name}">
        <div style="flex:1">
          <div style="font-weight:600">${prod.name}</div>
          <div style="color:#666;font-size:0.9rem">${format(prod.price)} × ${item.qty} = <strong>${format(prod.price*item.qty)}</strong></div>
        </div>
        <div class="qty-controls" data-id="${item.id}">
          <button class="dec">-</button>
          <span>${item.qty}</span>
          <button class="inc">+</button>
          <button class="remove" title="حذف">🗑️</button>
        </div>
      `;
      cartItemsEl.appendChild(div);
    });

    // totals
    
    // محاسبه جمع و تخفیف
    const subtotal = cart.reduce((s,i)=>s + i.qty * findProduct(i.id).price, 0);
    let discount = 0;
    if (activePromo === "SAVE10") discount = subtotal * 0.10;
    if (activePromo === "SALE20") discount = subtotal * 0.20;
    const total = subtotal - discount;

    subtotalEl.textContent = format(subtotal);
    discountAmountEl.textContent = format(discount);
    cartTotalEl.textContent = format(total);

    updateCounts();
    save();
  };

  //  render
  const renderWish = () => {
    wishItemsEl.innerHTML = "";
    if (wish.length===0) wishItemsEl.innerHTML = "<p>لیست علاقه‌مندی خالی است.</p>";
    wish.forEach(w => {
      const p = findProduct(w.id);
      const div = document.createElement("div");
      div.className = "cart-item";
      div.innerHTML = `
        <img src="${p.image}" alt="${p.name}">
        <div style="flex:1">
          <div style="font-weight:600">${p.name}</div>
          <div style="color:#666;font-size:0.9rem">${format(p.price)}</div>
        </div>
        <div style="display:flex;flex-direction:column;gap:6px">
          <button class="btn to-cart" data-id="${p.id}">افزودن به سبد</button>
          <button class="icon-btn remove-wish" data-id="${p.id}">حذف</button>
        </div>
      `;
      wishItemsEl.appendChild(div);
    });
    updateCounts();
  };

  //actions
  // add to cart by id
  //  افزودن به سبد خرید
 // اگر محصول وجود داره تعدادش اضافه شود
  const addToCart = (id, qty=1, animatedEl=null) => {
    const item = cart.find(c=>c.id===id);
    if (item) item.qty += qty; else cart.push({ id, qty });
    renderCart();
    showToast("به سبد اضافه شد ✅");
    // fly animation
    if (animatedEl) flyToCart(animatedEl);
  };

  // change qty or remove
  const changeQty = (id, amount) => {
    const item = cart.find(c=>c.id===id);
    if (!item) return;
    item.qty += amount;
    if (item.qty <= 0) cart = cart.filter(c=>c.id!==id);
    renderCart();
  };
 // حذف کامل محصول
  const removeFromCart = id => {
    cart = cart.filter(c=>c.id!==id);
    renderCart();
    showToast("محصول حذف شد");
  };

  // the wishlist toggle
  const toggleWish = id => {
    const exists = wish.find(w=>w.id===id);
    if (exists) { wish = wish.filter(w=>w.id!==id); showToast("از علاقه‌مندی‌ها حذف شد"); }
    else { wish.push({ id }); showToast("به علاقه‌مندی‌ها اضافه شد"); }
    renderWish();
    // update product cards like icon
    qsa(".icon-like").forEach(btn => { btn.textContent = wish.find(w=>w.id===+btn.dataset.id) ? "❤️" : "♡" });
    save();
  };

  // open and close drawers
  const openCart = () => { cartDrawer.classList.add("visible"); cartDrawer.classList.remove("hidden"); cartDrawer.setAttribute("aria-hidden","false"); renderCart(); };
  const closeCart = () => { cartDrawer.classList.remove("visible"); cartDrawer.setAttribute("aria-hidden","true"); };
  const openWish = () => { wishDrawer.classList.add("visible"); wishDrawer.classList.remove("hidden"); wishDrawer.setAttribute("aria-hidden","false"); renderWish(); };
  const closeWish = () => { wishDrawer.classList.remove("visible"); wishDrawer.setAttribute("aria-hidden","true"); };

  // product modal
  const openProductModal = id => {
    const p = findProduct(id);
    productDetail.innerHTML = `
      <div style="display:flex;gap:14px;align-items:flex-start;flex-wrap:wrap">
        <div style="flex:1;min-width:220px">
          <img src="${p.image}" alt="${p.name}" style="width:100%;border-radius:10px;object-fit:cover" />
        </div>
        <div style="flex:1;min-width:220px">
          <h2>${p.name}</h2>
          <p style="color:#666">${p.category}</p>
          <p style="font-weight:700;margin:8px 0">${format(p.price)}</p>
          <p style="margin:10px 0;color:#444">این محصول کیفیت بالا و مناسب برای استفاده روزمره است.</p>
          <div style="display:flex;gap:8px">
            <button class="btn add-cart" data-id="${p.id}">افزودن به سبد</button>
            <button class="btn detail-view" data-id="${p.id}">افزودن به علاقه‌مندی</button>
          </div>
        </div>
      </div>
    `;
    productModal.classList.remove("hidden");
    productModal.setAttribute("aria-hidden","false");  };

       const closeProduct = () => {
                   productModal.classList.add("hidden");
             productModal.setAttribute("aria-hidden","true");};

  // fly to cart animation (clone image)
  const flyToCart = (imgEl) => {
    const rect = imgEl.getBoundingClientRect();
    const clone = imgEl.cloneNode(true);
    clone.style.position = "fixed";
    clone.style.left = `${rect.left}px`;
    clone.style.top = `${rect.top}px`;
    clone.style.width = `${rect.width}px`;
    clone.style.height = `${rect.height}px`;
    clone.style.transition = "transform .8s cubic-bezier(.2,.9,.25,1), opacity .8s";
    clone.style.zIndex = 9999;
    document.body.appendChild(clone);

    const cartRect = cartIcon.getBoundingClientRect();
    const dx = cartRect.left - rect.left;
    const dy = cartRect.top - rect.top;

    requestAnimationFrame(()=>{
      clone.style.transform = `translate(${dx}px, ${dy}px) scale(.2) rotate(10deg)`;
      clone.style.opacity = "0.2";
    });
    setTimeout(()=> clone.remove(), 900);
  };

  // promo
  const applyPromo = (code) => {
    const c = code.trim().toUpperCase();
    if (c === "SAVE10") { activePromo = "SAVE10"; showToast("کد SAVE10 اعمال شد (۱۰٪)"); }
    else if (c === "SALE20") { activePromo = "SALE20"; showToast("کد SALE20 اعمال شد (۲۰٪)"); }
    else { activePromo = null; showToast("کد نامعتبر است"); }
    save();
    renderCart();
  };

  // checkout
  const openCheckout = () => {
    //  summary
    const subtotal = cart.reduce((s,i) => s + findProduct(i.id).price * i.qty, 0);
    let discount = 0;
    if (activePromo === "SAVE10") discount = subtotal * 0.10;
    if (activePromo === "SALE20") discount = subtotal * 0.20;
    const total = subtotal - discount;
    checkoutSummary.innerHTML = `
      <div style="margin-bottom:8px">
        <strong>خلاصه سفارش</strong>
        <div>تعداد آیتم: ${cart.reduce((s,i)=>s+i.qty,0)}</div>
        <div>جمع جزئی: ${format(subtotal)}</div>
        <div>تخفیف: ${format(discount)}</div>
        <div>جمع قابل پرداخت: <strong>${format(total)}</strong></div>
      </div>
      <hr />
    `;
    checkoutView.classList.remove("hidden");
    checkoutView.classList.add("visible");
    document.body.style.overflow = "hidden";
  };

  const closeCheckout = () => {
    checkoutView.classList.add("hidden");
    checkoutView.classList.remove("visible");
    document.body.style.overflow = "";
  };

  //  Events
  // product area clicks add and  detail and like
  productListEl.addEventListener("click", e => {
    const addBtn = e.target.closest(".add-cart");
    const detailBtn = e.target.closest(".detail");
    const likeBtn = e.target.closest(".icon-like");
    const imgWrap = e.target.closest(".img-wrap");
    if (addBtn) {
      const id = +addBtn.dataset.id;
      // find image element nearby to animate
      const card = addBtn.closest(".product-card");
      const img = card.querySelector("img");
      addToCart(id, 1, img);
    } else if (detailBtn) {
      const id = +detailBtn.dataset.id;
      openProductModal(id);
    } else if (likeBtn) {
      const id = +likeBtn.dataset.id;
      toggleWish(id);
      likeBtn.textContent = wish.find(w=>w.id===id) ? "❤️" : "♡";
    } else if (imgWrap) {
      // click image => open modal
      const card = imgWrap.closest(".product-card");
      const idBtn = card.querySelector(".detail");
      if (idBtn) openProductModal(+idBtn.dataset.id);
    }
  });

  // cart drawer controls (qty / remove)
  cartItemsEl.addEventListener("click", e => {
    const dec = e.target.closest(".dec");
    const inc = e.target.closest(".inc");
    const rem = e.target.closest(".remove");
    const to = e.target.closest(".to-cart");
    if (dec || inc || rem) {
      const parent = e.target.closest(".qty-controls");
      const id = +parent.dataset.id;
      if (dec) changeQty(id, -1);
      if (inc) changeQty(id, 1);
      if (rem) removeFromCart(id);
    }
  });

  // wishlist actions
  wishItemsEl.addEventListener("click", e => {
    const toCart = e.target.closest(".to-cart");
    const rem = e.target.closest(".remove-wish");
    if (toCart) { addToCart(+toCart.dataset.id, 1); wish = wish.filter(w=>w.id !== +toCart.dataset.id); renderWish(); }
    if (rem) { wish = wish.filter(w=>w.id !== +rem.dataset.id); renderWish(); }
  });

  // modal actions
  productModal.addEventListener("click", e => {
    const addBtn = e.target.closest(".add-cart");
    const favBtn = e.target.closest(".detail-view");
    if (addBtn) { addToCart(+addBtn.dataset.id, 1); closeProduct(); }
    if (favBtn) { toggleWish(+favBtn.dataset.id); }
  });

  // header actions
  cartIcon.addEventListener("click", openCart);
  closeCartBtn.addEventListener("click", closeCart);
  wishBtn.addEventListener("click", openWish);
  closeWishBtn.addEventListener("click", closeWish);
  closeProductModal.addEventListener("click", closeProduct);

  // discount apply
  // کد تخفیف

  applyDiscountBtn.addEventListener("click", ()=> applyPromo(discountInput.value));

  // clear cart
  clearCartBtn.addEventListener("click", ()=> { cart=[]; renderCart(); showToast("سبد خرید خالی شد"); });

  // checkout
  checkoutBtn.addEventListener("click", ()=> {
    if (cart.length===0) { showToast("سبد خرید خالی است"); return; }
    closeCart();
    openCheckout();
  });
  backToShop.addEventListener("click", ()=> { closeCheckout(); });

  // on checkout submit
  checkoutForm.addEventListener("submit", e => {
    e.preventDefault();
    const form = new FormData(checkoutForm);
    // fake processing
    showToast("پرداخت انجام شد — سفارش شما ثبت گردید 🎉", 3000);
    // clear cart
    cart = [];
    renderCart();
    closeCheckout();
    checkoutForm.reset();
  });

  // search + filters
  const applyFilters = () => {
    const q = searchInput.value.trim().toLowerCase();
    const cat = categoryFilter.value;
    const maxPrice = +priceRange.value;
    priceValue.textContent = maxPrice;
    let filtered = products.filter(p => p.price <= maxPrice);
    if (q) filtered = filtered.filter(p => p.name.toLowerCase().includes(q));
    if (cat !== "All") filtered = filtered.filter(p => p.category === cat);
    // currency adjust display price when currency changes via format()
    renderProducts(filtered);
  };

  searchInput.addEventListener("input", ()=> applyFilters());
  categoryFilter.addEventListener("change", ()=> applyFilters());
  priceRange.addEventListener("input", ()=> applyFilters());

  // cart qty buttons (delegated earlier) are handled

  // theme toggle
  const applyTheme = () => {
 if (theme === "dark") {
      document.documentElement.style.setProperty("--bg","#0f1720");
      document.documentElement.style.setProperty("--card","#304132ff");
      document.documentElement.style.setProperty("--muted","#bfc7c0");
      document.documentElement.style.setProperty("--accent","#176b44");
      document.documentElement.style.setProperty("--accent-2","#9ad3a3");
      themeToggle.textContent = "☀️";
 } else {
      // reset to default root values (the CSS has defaults)
      document.documentElement.style.removeProperty("--bg");
      document.documentElement.style.removeProperty("--card");
      document.documentElement.style.removeProperty("--muted");
      document.documentElement.style.removeProperty("--accent");
      document.documentElement.style.removeProperty("--accent-2");
      themeToggle.textContent = "🌙";}
    save();
  };
  themeToggle.addEventListener("click", ()=> { theme = theme === "dark" ? "light" : "dark"; applyTheme(); });

  // currency select
  currencySelect.value = currency;
  currencySelect.addEventListener("change", e => {
    currency = e.target.value;
    renderProducts(); renderCart(); renderWish();
    save();
  });
  // global click to close drawers when click outside
  document.addEventListener("click", (e) => {
    if (!cartDrawer.contains(e.target) && !cartIcon.contains(e.target)) closeCart();
    if (!wishDrawer.contains(e.target) && !wishBtn.contains(e.target)) closeWish();  });

  // initial render and state
  renderProducts();
  renderCart();
  renderWish();
  updateCounts();
  applyTheme();
  priceValue.textContent = priceRange.value;

  // accessibility: Esc to close modal
  document.addEventListener("keydown", e => {
    if (e.key === "Escape") {
      closeProduct(); closeCart(); closeWish(); closeCheckout();
    }
  });  window.addToCart = addToCart;})();
