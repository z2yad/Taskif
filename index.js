// ─── Cart state ───────────────────────────────────────────
    let cart = []; // [{id, name, nameAr, price, qty}]
    let localQty = 1;

    const PRODUCT = {
      id: 'side-table-01',
      name: 'Side table with magazine rack',
      nameAr: 'ترابيزة جانبية بحامل مجلات',
      price: 2500
    };

    // ─── Quantity control (product page) ─────────────────────
    function updateQty(delta) {
      localQty = Math.max(1, localQty + delta);
      document.getElementById('qty').textContent = localQty;
    }

    // ─── Add to bag ───────────────────────────────────────────
    function addToBag() {
      const existing = cart.find(i => i.id === PRODUCT.id);
      if (existing) {
        existing.qty += localQty;
      } else {
        cart.push({ ...PRODUCT, qty: localQty });
      }
      localQty = 1;
      document.getElementById('qty').textContent = 1;
      updateBagUI();
      openBag();
    }

    // ─── Remove item ──────────────────────────────────────────
    function removeItem(id) {
      cart = cart.filter(i => i.id !== id);
      updateBagUI();
      renderBagItems();
      if (cart.length === 0) {
        document.getElementById('bag-footer').style.display = 'none';
        document.getElementById('bag-empty').style.display = 'block';
        document.getElementById('bag-items').innerHTML = '';
      }
    }

    // ─── Change item qty in bag ───────────────────────────────
    function changeItemQty(id, delta) {
      const item = cart.find(i => i.id === id);
      if (!item) return;
      item.qty = Math.max(1, item.qty + delta);
      updateBagUI();
      renderBagItems();
    }

    // ─── Update badge + totals ────────────────────────────────
    function updateBagUI() {
      const totalItems = cart.reduce((s, i) => s + i.qty, 0);
      const totalPrice = cart.reduce((s, i) => s + i.price * i.qty, 0);

      // Nav count badge
      document.querySelectorAll('.cart-badge').forEach(el => el.textContent = totalItems);

      // Panel header
      document.getElementById('bag-count-label').textContent =
        totalItems === 0 ? '0 items' :
        totalItems === 1 ? '1 item' : `${totalItems} items`;

      // Total
      document.getElementById('bag-total').textContent = totalPrice.toLocaleString('en-EG') + ' EGP';
    }

    // ─── Render bag items list ────────────────────────────────
    function renderBagItems() {
      const container = document.getElementById('bag-items');
      if (cart.length === 0) { container.innerHTML = ''; return; }

      document.getElementById('bag-empty').style.display = 'none';
      document.getElementById('bag-footer').style.display = 'block';

      container.innerHTML = cart.map(item => `
        <div style="padding:20px 0; border-bottom:0.5px solid var(--hairline); display:grid; grid-template-columns:64px 1fr; gap:16px; align-items:start;">
          <div style="aspect-ratio:1; background-image:var(--prod-img-2); background-size:cover; background-position:center;"></div>
          <div>
            <div style="font-family:var(--font-serif-en); font-size:15px; font-weight:400; color:var(--onyx); margin-bottom:2px;">${item.name}</div>
            <div style="font-family:var(--font-serif-ar); font-size:13px; color:var(--sage); direction:rtl; margin-bottom:12px;">${item.nameAr}</div>
            <div style="display:flex; align-items:center; justify-content:space-between;">
              <div style="display:inline-flex; align-items:center; border:0.5px solid var(--hairline-strong);">
                <button onclick="changeItemQty('${item.id}',-1)" style="width:32px;height:32px;font-size:14px;color:var(--onyx);background:none;border:none;cursor:pointer;">−</button>
                <span style="width:32px;text-align:center;font-size:13px;font-weight:500;">${item.qty}</span>
                <button onclick="changeItemQty('${item.id}',1)" style="width:32px;height:32px;font-size:14px;color:var(--onyx);background:none;border:none;cursor:pointer;">+</button>
              </div>
              <span style="font-family:var(--font-serif-en); font-size:16px; color:var(--onyx);">${(item.price * item.qty).toLocaleString('en-EG')} EGP</span>
            </div>
            <button onclick="removeItem('${item.id}')" style="margin-top:10px;font-size:10px;letter-spacing:2px;text-transform:uppercase;color:var(--sage);background:none;border:none;cursor:pointer;padding:0;">Remove · إزالة</button>
          </div>
        </div>
      `).join('');
    }

    // ─── Open / close bag ─────────────────────────────────────
    function openBag() {
      showBagPage();
      renderBagItems();
      document.getElementById('bag-overlay').style.display = 'block';
      document.body.style.overflow = 'hidden';
    }
    function closeBag() {
      document.getElementById('bag-overlay').style.display = 'none';
      document.body.style.overflow = '';
    }

    // ─── Navigate between bag / checkout / success ────────────
    function showBagPage() {
      document.getElementById('bag-page').style.display = 'block';
      document.getElementById('checkout-page').style.display = 'none';
      document.getElementById('success-page').style.display = 'none';
      document.getElementById('bag-footer').style.display = cart.length ? 'block' : 'none';
    }

    function goToCheckout() {
      if (cart.length === 0) return;
      const totalPrice = cart.reduce((s, i) => s + i.price * i.qty, 0);

      // Render checkout summary
      document.getElementById('checkout-items').innerHTML = cart.map(item => `
        <div style="padding:16px 0; border-bottom:0.5px solid var(--hairline); display:flex; justify-content:space-between; align-items:center; gap:12px;">
          <div>
            <div style="font-size:13px;font-weight:500;color:var(--onyx);">${item.name}</div>
            <div style="font-size:11px;color:var(--sage);margin-top:2px;">Qty ${item.qty} · الكمية ${item.qty}</div>
          </div>
          <span style="font-family:var(--font-serif-en);font-size:16px;color:var(--onyx);white-space:nowrap;">${(item.price*item.qty).toLocaleString('en-EG')} EGP</span>
        </div>
      `).join('');

      document.getElementById('checkout-total').textContent = totalPrice.toLocaleString('en-EG') + ' EGP';

      document.getElementById('bag-page').style.display = 'none';
      document.getElementById('bag-footer').style.display = 'none';
      document.getElementById('checkout-page').style.display = 'flex';
      document.getElementById('success-page').style.display = 'none';
    }

    function backToBag() {
      showBagPage();
      renderBagItems();
    }

    function selectPayment(val) {
      ['cod','instapay','whatsapp'].forEach(v => {
        const el = document.getElementById('pm-' + v);
        el.style.border = v === val ? '0.5px solid var(--onyx)' : '0.5px solid var(--hairline)';
        el.style.background = v === val ? 'var(--bone-warm)' : 'transparent';
      });
    }

    function placeOrder() {
      const name = document.getElementById('co-name').value.trim();
      const phone = document.getElementById('co-phone').value.trim();
      const address = document.getElementById('co-address').value.trim();
      if (!name || !phone || !address) {
        alert('Please fill in all delivery details · من فضلك أكمل بيانات التوصيل');
        return;
      }
      const payment = document.querySelector('input[name="payment"]:checked').value;
      if (payment === 'whatsapp') {
        const orderText = cart.map(i => `${i.name} x${i.qty} — ${(i.price*i.qty).toLocaleString('en-EG')} EGP`).join('\n');
        const total = cart.reduce((s,i)=>s+i.price*i.qty,0);
        const msg = encodeURIComponent(`أهلاً، عايز أطلب:\n${orderText}\nالإجمالي: ${total.toLocaleString('en-EG')} EGP\nالاسم: ${name}\nالتليفون: ${phone}\nالعنوان: ${address}`);
        window.open(`https://wa.me/201000000000?text=${msg}`, '_blank');
      }
      // Show success
      cart = [];
      updateBagUI();
      document.getElementById('bag-page').style.display = 'none';
      document.getElementById('bag-footer').style.display = 'none';
      document.getElementById('checkout-page').style.display = 'none';
      document.getElementById('success-page').style.display = 'flex';
    }

    function resetBag() {
      closeBag();
      showBagPage();
    }

    // ─── Wire up all "Add to bag" buttons ─────────────────────
    document.querySelectorAll('.add-to-bag').forEach(btn => {
      btn.addEventListener('click', addToBag);
    });

    // ─── Wire up nav bag button ───────────────────────────────
    document.querySelector('.cart-btn').addEventListener('click', (e) => {
      e.preventDefault();
      openBag();
    });

    // ─── Close on overlay click ───────────────────────────────
    document.getElementById('bag-overlay').addEventListener('click', (e) => {
      if (e.target === document.getElementById('bag-overlay')) closeBag();
    });

    // ─── Reveal on scroll ─────────────────────────────────────
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          setTimeout(() => entry.target.classList.add('in'), i * 80);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -80px 0px' });
    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

    // ─── Thumbnail switcher ───────────────────────────────────
    function switchImage(n) {
      const mainImg = document.getElementById('mainImage');
      mainImg.style.backgroundImage = `var(--prod-img-${n})`;
      document.querySelectorAll('.thumb').forEach(t => t.classList.remove('active'));
      const thumbs = document.querySelectorAll('.thumb');
      if (thumbs[n-1]) thumbs[n-1].classList.add('active');
    }

    document.querySelectorAll('.thumb').forEach((thumb, i) => {
      thumb.addEventListener('click', () => {
        document.querySelectorAll('.thumb').forEach(t => t.classList.remove('active'));
        thumb.classList.add('active');
      });
    });

    // Init badge
    updateBagUI();