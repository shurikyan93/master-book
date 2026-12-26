const STORE_KEY = 'master_book_demo_v2';

const ICONS = {
  cal: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>',
  cut: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><line x1="20" y1="4" x2="8.12" y2="15.88"/><line x1="14.47" y1="14.48" x2="20" y2="20"/><line x1="8.12" y1="8.12" x2="12" y2="12"/></svg>',
  users: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
  wallet: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="5" width="20" height="14" rx="2"/><line x1="2" y1="10" x2="22" y2="10"/></svg>',
  link: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>',
  msg: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>',
  clock: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>',
  edit: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>'
};

const addDaysStr = (n) => {
  const d = new Date();
  d.setDate(d.getDate() + n);
  return d.toISOString().slice(0, 10);
};

function createDefaultState() {
  return {
    masterName: 'Анна Соколова',
    masterSpec: 'Стилист-колорист · Студия «Блик»',
    monthPlan: 120000,
    scheduleCfg: { start: '09:00', end: '20:00', breakMin: 15, offDays: [], customDays: {} },
    services: [
      { id: 1, name: 'Стрижка женская (мытьё + сушка)', dur: 60, price: 2200 },
      { id: 2, name: 'Стрижка мужская модельная', dur: 45, price: 1500 },
      { id: 3, name: 'Стрижка чёлки / кончиков', dur: 30, price: 800 },
      { id: 4, name: 'Окрашивание корней (в 1 тон)', dur: 90, price: 3500 },
      { id: 5, name: 'Сложное окрашивание AirTouch / Балаяж', dur: 210, price: 8500 },
      { id: 6, name: 'Тонирование длины + уход', dur: 60, price: 2800 },
      { id: 7, name: 'Укладка брашинг / локоны', dur: 45, price: 1800 },
      { id: 8, name: 'Ботокс / Кератиновое восстановление', dur: 120, price: 4500 },
      { id: 9, name: 'Пилинг кожи головы + спа-маска', dur: 30, price: 1400 },
      { id: 10, name: 'Оформление и окрашивание бровей', dur: 30, price: 1100 }
    ],
    clients: [
      { id: 1, name: 'Елена Морозова', phone: '+7 918 442-11-09', discount: 10, note: 'Формула: 8.1 + 9.16 (1:1) на 6% оксиде', lastVisit: addDaysStr(0) },
      { id: 2, name: 'Ольга Белова', phone: '+7 928 310-55-82', discount: 5, note: 'Чувствительная кожа головы, без сульфатов', lastVisit: addDaysStr(0) },
      { id: 3, name: 'Дмитрий Ковалёв', phone: '+7 918 701-33-40', discount: 0, note: 'Виски 3 мм, верх ножницами, без укладки', lastVisit: addDaysStr(1) },
      { id: 4, name: 'Марина Смирнова', phone: '+7 988 214-88-19', discount: 15, note: 'VIP, любит кофе без сахара, AirTouch раз в 4 мес', lastVisit: addDaysStr(-42) },
      { id: 5, name: 'Виктория Лебедева', phone: '+7 961 509-72-11', discount: 0, note: 'Тонкий волос, сушить на брашинг', lastVisit: addDaysStr(-35) },
      { id: 6, name: 'Светлана Захарова', phone: '+7 918 620-14-95', discount: 10, note: 'Тонирование 10.76 + 10.0, просила напомнить про акцию', lastVisit: addDaysStr(-51) },
      { id: 7, name: 'Алина Громова', phone: '+7 928 890-41-03', discount: 0, note: 'Записалась сама по ссылке на укладку', lastVisit: addDaysStr(0) },
      { id: 8, name: 'Наталья Орлова', phone: '+7 918 335-67-28', discount: 5, note: 'Кератин на среднюю длину', lastVisit: addDaysStr(-28) },
      { id: 9, name: 'Ксения Романова', phone: '+7 988 774-12-60', discount: 0, note: 'Короткая пикси, запись каждые 3 недели', lastVisit: addDaysStr(-22) },
      { id: 10, name: 'Ирина Волкова', phone: '+7 918 905-19-44', discount: 10, note: 'Седина 60%, база 7.0 + 7.3', lastVisit: addDaysStr(-38) }
    ],
    bookings: [
      { id: 101, date: addDaysStr(0), start: '09:00', serviceIds: [1], clientId: 1, clientName: 'Елена Морозова', phone: '+7 918 442-11-09', discount: 10, unread: false, source: 'master' },
      { id: 102, date: addDaysStr(0), start: '13:00', serviceIds: [7], clientId: 7, clientName: 'Алина Громова', phone: '+7 928 890-41-03', discount: 0, unread: true, source: 'client' },
      { id: 103, date: addDaysStr(0), start: '16:30', serviceIds: [2], clientId: 2, clientName: 'Ольга Белова', phone: '+7 928 310-55-82', discount: 5, unread: false, source: 'master' },
      { id: 104, date: addDaysStr(1), start: '11:00', serviceIds: [2], clientId: 3, clientName: 'Дмитрий Ковалёв', phone: '+7 918 701-33-40', discount: 0, unread: true, source: 'client' },
      { id: 105, date: addDaysStr(1), start: '14:00', serviceIds: [4], clientId: 10, clientName: 'Ирина Волкова', phone: '+7 918 905-19-44', discount: 10, unread: false, source: 'master' },
      { id: 106, date: addDaysStr(2), start: '10:00', serviceIds: [5], clientId: 4, clientName: 'Марина Смирнова', phone: '+7 988 214-88-19', discount: 15, unread: false, source: 'master' },
      { id: 107, date: addDaysStr(-3), start: '12:00', serviceIds: [1], clientId: 5, clientName: 'Виктория Лебедева', phone: '+7 961 509-72-11', discount: 0, unread: false, source: 'master' },
      { id: 108, date: addDaysStr(-6), start: '15:00', serviceIds: [8], clientId: 8, clientName: 'Наталья Орлова', phone: '+7 918 335-67-28', discount: 5, unread: false, source: 'master' }
    ]
  };
}

let state = (() => {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    const parsed = raw ? JSON.parse(raw) : createDefaultState();
    if (!parsed.scheduleCfg.customDays) parsed.scheduleCfg.customDays = {};
    return parsed;
  } catch (e) { return createDefaultState(); }
})();

const saveState = () => { try { localStorage.setItem(STORE_KEY, JSON.stringify(state)); } catch (e) {} };

let curTab = 'schedule';
let selDate = addDaysStr(0);
let clientPreviewMode = false;
let clientFilter = 'all';

const toMin = (hhmm) => { const [h, m] = String(hhmm || '09:00').split(':').map(Number); return (h || 0) * 60 + (m || 0); };
const fromMin = (m) => `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;
const fmtRuDate = (iso) => { const [y, m, d] = String(iso).split('-'); return `${d}.${m}.${y}`; };
const fmtShortDate = (iso) => {
  const [, m, d] = String(iso).split('-');
  const w = ['Вс', 'Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб'][new Date(iso + 'T12:00:00').getDay()];
  return `${w}, ${d}.${m}`;
};

function getDaySchedule(dateStr) {
  const custom = (state.scheduleCfg.customDays || {})[dateStr];
  if (custom) return custom;
  const isOff = (state.scheduleCfg.offDays || []).includes(new Date(dateStr + 'T12:00:00').getDay());
  return { isOff, start: state.scheduleCfg.start || '09:00', end: state.scheduleCfg.end || '20:00' };
}

function calcBookingMeta(serviceIds, discount = 0) {
  const list = (serviceIds || []).map(id => state.services.find(s => Number(s.id) === Number(id))).filter(Boolean);
  const totalMin = list.reduce((a, b) => a + Number(b.dur || 0), 0);
  const rawPrice = list.reduce((a, b) => a + Number(b.price || 0), 0);
  const finalPrice = Math.round(rawPrice * (1 - (Number(discount) || 0) / 100));
  return { list, totalMin, rawPrice, finalPrice };
}

function getFreeWindows(dateStr, needMin = 30, ignoreBookingId = null) {
  const dCfg = getDaySchedule(dateStr);
  if (dCfg.isOff) return [];
  const dayStart = toMin(dCfg.start);
  const dayEnd = toMin(dCfg.end);
  const brk = Number(state.scheduleCfg.breakMin || 0);

  const busy = state.bookings
    .filter(b => b.date === dateStr && Number(b.id) !== Number(ignoreBookingId))
    .map(b => {
      const st = toMin(b.start);
      const dur = calcBookingMeta(b.serviceIds).totalMin || 60;
      return { start: st, end: st + dur + brk };
    })
    .sort((a, b) => a.start - b.start);

  const gaps = [];
  let cursor = dayStart;
  for (const b of busy) {
    if (b.start - cursor >= needMin) gaps.push({ start: cursor, end: b.start });
    cursor = Math.max(cursor, b.end);
  }
  if (dayEnd - cursor >= needMin) gaps.push({ start: cursor, end: dayEnd });
  return gaps;
}

function getStartSlotsForDuration(dateStr, needMin, ignoreBookingId = null) {
  const gaps = getFreeWindows(dateStr, needMin, ignoreBookingId);
  const slots = [];
  gaps.forEach(g => {
    for (let t = g.start; t + needMin <= g.end; t += 30) slots.push(fromMin(t));
  });
  return slots;
}

function findNextAvailableDates(needMin, daysAhead = 14) {
  const res = [];
  for (let i = 0; i < daysAhead; i++) {
    const dStr = addDaysStr(i);
    const slots = getStartSlotsForDuration(dStr, needMin);
    if (slots.length) res.push({ date: dStr, slots });
    if (res.length >= 5) break;
  }
  return res;
}
function openModal(html) {
  document.getElementById('modal-box').innerHTML = html;
  document.getElementById('modal-bg').classList.remove('hidden');
}
function closeModal() { document.getElementById('modal-bg').classList.add('hidden'); }

function setTab(t) {
  curTab = t;
  ['schedule', 'services', 'clients', 'income'].forEach(k => {
    document.getElementById('tab-' + k).classList.toggle('hidden', k !== t);
  });
  renderAll();
}

function toggleClientMode(flag) {
  clientPreviewMode = flag;
  if (flag) curTab = 'schedule';
  renderAll();
}

function renderHeader() {
  const unreadCnt = state.bookings.filter(b => b.unread).length;
  const hdr = document.getElementById('app-hdr');
  const banner = document.getElementById('client-banner');

  if (clientPreviewMode) {
    hdr.innerHTML = `<div class="row between">
      <div><div style="font-size:16px;font-weight:700;">Онлайн-запись к мастеру</div><div style="font-size:12px;color:#94a3b8;">${state.masterName} · ${state.masterSpec}</div></div>
      <button class="btn-amber btn-sm" onclick="toggleClientMode(false)">В режим мастера</button>
    </div>`;
    banner.classList.remove('hidden');
    banner.innerHTML = `<div style="font-size:12.5px;color:#1e3a8a;"><strong>👁️ Режим клиента по ссылке:</strong> выберите нужные услуги — система сама посчитает общее время и покажет ближайшие подходящие дни и окна.</div>`;
    document.getElementById('bottom-nav').classList.add('hidden');
  } else {
    hdr.innerHTML = `<div class="row between">
      <div><div style="font-size:17px;font-weight:700;">${state.masterName}</div><div style="font-size:12px;color:#94a3b8;">${state.masterSpec}</div></div>
      <div class="row" style="gap:6px;">
        <button class="btn-amber btn-sm" onclick="toggleClientMode(true)">${ICONS.link} Ссылка клиента</button>
        <button class="btn-dark btn-sm" onclick="resetDemoData()" title="Сбросить демо">↺</button>
      </div>
    </div>`;
    banner.classList.add('hidden');
    document.getElementById('bottom-nav').classList.remove('hidden');
  }

  const navItems = [
    { id: 'schedule', icon: ICONS.cal, label: 'График', badge: unreadCnt },
    { id: 'services', icon: ICONS.cut, label: 'Услуги' },
    { id: 'clients', icon: ICONS.users, label: 'Клиенты' },
    { id: 'income', icon: ICONS.wallet, label: 'Доход' }
  ];
  document.getElementById('bottom-nav').innerHTML = navItems.map(n => `
    <button class="nav-btn ${curTab === n.id ? 'active' : ''}" onclick="setTab('${n.id}')">
      ${n.icon}<span>${n.label}</span>
      ${n.badge ? `<span style="position:absolute;top:2px;right:18%;background:#f59e0b;color:#fff;font-size:10px;padding:1px 5px;border-radius:999px;font-weight:700;">${n.badge}</span>` : ''}
    </button>`).join('');
}

function renderScheduleTab() {
  const box = document.getElementById('tab-schedule');
  if (clientPreviewMode) {
    box.innerHTML = renderClientBookingForm();
    return;
  }

  const days = [];
  const weekNames = ['Вс', 'Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб'];
  for (let i = -1; i < 13; i++) {
    const dStr = addDaysStr(i);
    const dObj = new Date(dStr + 'T12:00:00');
    const dCfg = getDaySchedule(dStr);
    const hasUnread = state.bookings.some(b => b.date === dStr && b.unread);
    const freeMinSlots = dCfg.isOff ? [] : getFreeWindows(dStr, 30);
    const isFull = !dCfg.isOff && freeMinSlots.length === 0;
    const isSel = selDate === dStr;

    let statusDot = '';
    if (dCfg.isOff) statusDot = '<div style="font-size:9px;margin-top:2px;opacity:.7;">вых</div>';
    else if (isFull) statusDot = '<div style="font-size:9px;margin-top:2px;color:#ef4444;font-weight:700;">полн.</div>';
    else statusDot = '<div style="width:14px;height:3px;border-radius:99px;background:#10b981;margin:4px auto 0;"></div>';

    const bgStyle = isSel ? '' : (dCfg.isOff ? '' : (isFull ? 'background:#fef2f2;border-color:#fca5a5;' : ''));
    days.push(`<div class="day-pill ${isSel ? 'active' : ''} ${dCfg.isOff ? 'off' : ''}" style="${bgStyle}" onclick="selDate='${dStr}';renderAll()">
      ${hasUnread ? '<span class="day-dot"></span>' : ''}
      <div style="font-size:11px;opacity:.75;">${weekNames[dObj.getDay()]}</div>
      <div style="font-size:15px;font-weight:700;margin-top:1px;">${dObj.getDate()}</div>
      ${statusDot}
    </div>`);
  }

  const dCfg = getDaySchedule(selDate);
  const dayBookings = state.bookings.filter(b => b.date === selDate).sort((a, b) => toMin(a.start) - toMin(b.start));
  const freeGaps = getFreeWindows(selDate, 30);
  const unreadList = state.bookings.filter(b => b.unread);

  const unreadBanner = unreadList.length ? `<div class="card" style="background:#fffbeb;border-color:#f59e0b;">
    <div class="row between" style="margin-bottom:4px;">
      <strong style="color:#b45309;font-size:13px;">🆕 Новые онлайн-записи (${unreadList.length})</strong>
      <button class="btn-amber btn-sm" onclick="markAllRead()">Просмотрено</button>
    </div>
    <div style="font-size:12px;color:#92400e;">Нажмите на выделенную запись в графике, чтобы открыть и снять подсветку.</div>
  </div>` : '';

  const timelineItems = [];
  dayBookings.forEach(b => timelineItems.push({ type: 'busy', start: toMin(b.start), data: b }));
  freeGaps.forEach(g => timelineItems.push({ type: 'free', start: g.start, data: g }));
  timelineItems.sort((a, b) => a.start - b.start);

  const slotsHtml = dCfg.isOff
    ? `<div class="card" style="text-align:center;color:#64748b;padding:20px;">Выходной день по графику мастера<br><button class="btn-light btn-sm" style="margin-top:8px;" onclick="openDayScheduleModal('${selDate}')">Сделать рабочим днём</button></div>`
    : (timelineItems.length ? timelineItems.map(item => {
      if (item.type === 'free') {
        const len = item.data.end - item.data.start;
        return `<div class="slot-free">
          <div>
            <span class="badge b-free">Свободно · ${len} мин</span>
            <div style="font-weight:700;font-size:14px;margin-top:3px;">${fromMin(item.data.start)} — ${fromMin(item.data.end)}</div>
          </div>
          <button class="btn-green btn-sm" onclick="openBookingModal('${selDate}', '${fromMin(item.data.start)}')">+ Записать</button>
        </div>`;
      }
      const b = item.data;
      const meta = calcBookingMeta(b.serviceIds, b.discount);
      const endStr = fromMin(toMin(b.start) + meta.totalMin);
      const srvNames = meta.list.map(s => s.name).join(' + ');
      return `<div class="slot-busy ${b.unread ? 'unread' : ''}" onclick="openBookingDetail(${b.id})">
        <div class="row between" style="margin-bottom:4px;">
          <strong style="font-size:14.5px;">${b.start} — ${endStr} <span style="font-weight:500;color:#64748b;font-size:12px;">(${meta.totalMin} мин)</span></strong>
          ${b.unread ? '<span class="badge b-new">🆕 Новая запись</span>' : `<span style="font-weight:700;color:#059669;">${meta.finalPrice.toLocaleString('ru-RU')} ₽</span>`}
        </div>
        <div style="font-weight:700;font-size:14px;">${b.clientName} ${b.discount ? `<small style="color:#059669;">(-${b.discount}%)</small>` : ''}</div>
        <div style="font-size:12.5px;color:#475569;margin-top:2px;">${srvNames}</div>
      </div>`;
    }).join('') : `<div class="card" style="text-align:center;color:#64748b;padding:18px;">Свободных окон на этот день нет</div>`);

  const dayHoursBadge = dCfg.isOff
    ? `<span style="color:#b91c1c;font-weight:600;">Выходной</span>`
    : `<span>Часы дня: <strong>${dCfg.start}–${dCfg.end}</strong></span>`;

  box.innerHTML = `${unreadBanner}
    <div class="card" style="padding:10px;">
      <div class="row between" style="margin-bottom:6px;">
        <h4>📅 График · ${fmtRuDate(selDate)}</h4>
        <button class="btn-primary btn-sm" onclick="openBookingModal('${selDate}', '')">+ Записать</button>
      </div>
      <div class="row between" style="background:#f8fafc;padding:6px 9px;border-radius:9px;margin-bottom:8px;font-size:12px;color:#334155;">
        ${dayHoursBadge}
        <button class="btn-light btn-sm" style="padding:4px 8px;" onclick="openDayScheduleModal('${selDate}')">${ICONS.edit} Изменить день</button>
      </div>
      <div class="day-strip">${days.join('')}</div>
      <div style="display:flex;gap:10px;font-size:10.5px;color:#64748b;margin-top:6px;">
        <span>🟢 Есть окна</span><span>🔴 Полная запись</span><span>🟠 Новая заявка</span>
      </div>
    </div>
    ${slotsHtml}`;
}

function openDayScheduleModal(dateStr) {
  const cfg = getDaySchedule(dateStr);
  openModal(`<h3 style="margin-bottom:8px;">⏰ График на ${fmtRuDate(dateStr)}</h3>
    <label class="chk-row" style="margin-bottom:8px;border:1px solid #e2e8f0;border-radius:10px;padding:8px 10px;">
      <input type="checkbox" id="ds-off" ${cfg.isOff ? 'checked' : ''} onchange="document.getElementById('ds-times').classList.toggle('hidden', this.checked)">
      <strong>Сделать этот день выходным</strong>
    </label>
    <div id="ds-times" class="${cfg.isOff ? 'hidden' : ''}">
      <div class="row">
        <div style="flex:1;"><small style="color:#64748b;">Начало работы</small><input type="time" id="ds-start" value="${cfg.start}"></div>
        <div style="flex:1;"><small style="color:#64748b;">Конец работы</small><input type="time" id="ds-end" value="${cfg.end}"></div>
      </div>
    </div>
    <div class="row">
      <button class="btn-green" style="flex:1;" onclick="saveDaySchedule('${dateStr}')">Сохранить</button>
      <button class="btn-light" onclick="closeModal()">Отмена</button>
    </div>`);
}

function saveDaySchedule(dateStr) {
  const isOff = document.getElementById('ds-off').checked;
  const start = document.getElementById('ds-start').value || '09:00';
  const end = document.getElementById('ds-end').value || '20:00';
  state.scheduleCfg.customDays[dateStr] = { isOff, start, end };
  saveState(); closeModal(); renderAll();
}

let bookingDraft = { editId: null, serviceIds: [], date: addDaysStr(0), time: '', clientName: '', phone: '', clientId: '' };

function renderClientBookingForm() {
  const meta = calcBookingMeta(bookingDraft.serviceIds);
  const needMin = meta.totalMin || 30;
  const nextDays = findNextAvailableDates(needMin, 14);
  if (nextDays.length && !nextDays.some(d => d.date === bookingDraft.date)) {
    bookingDraft.date = nextDays[0].date;
  }
  const slots = getStartSlotsForDuration(bookingDraft.date, needMin);
  if (bookingDraft.time && !slots.includes(bookingDraft.time)) bookingDraft.time = slots[0] || '';
  if (!bookingDraft.time && slots.length) bookingDraft.time = slots[0];

  const srvList = state.services.map(s => {
    const chk = bookingDraft.serviceIds.includes(s.id);
    return `<label class="chk-row">
      <input type="checkbox" ${chk ? 'checked' : ''} onchange="toggleDraftService(${s.id})">
      <div style="flex:1;"><strong>${s.name}</strong><br><small style="color:#64748b;">${s.dur} мин · ${s.price.toLocaleString('ru-RU')} ₽</small></div>
    </label>`;
  }).join('');

  const quickDaysHtml = nextDays.length
    ? `<div style="margin-bottom:8px;"><small style="color:#64748b;display:block;margin-bottom:4px;">Ближайшие подходящие дни:</small>
        <div style="display:flex;gap:5px;overflow-x:auto;padding-bottom:2px;">${nextDays.map(d => `<button type="button" class="win-chip ${bookingDraft.date === d.date ? 'sel' : ''}" style="flex-shrink:0;padding:6px 9px;font-size:12px;" onclick="bookingDraft.date='${d.date}';bookingDraft.time='';renderAll()">${fmtShortDate(d.date)} (${d.slots.length})</button>`).join('')}</div>
      </div>`
    : '';

  const slotBtns = slots.length
    ? `<div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:6px;">${slots.map(t => `<button type="button" class="win-chip ${bookingDraft.time === t ? 'sel' : ''}" onclick="bookingDraft.time='${t}';renderAll()">${t}</button>`).join('')}</div>`
    : `<div style="font-size:12.5px;color:#b91c1c;background:#fef2f2;padding:8px;border-radius:8px;">Нет окна на ${needMin} мин. Выберите другой день!</div>`;

  return `<div class="card">
    <h3 style="margin-bottom:6px;">1. Выберите услуги (можно несколько)</h3>
    <div style="max-height:220px;overflow-y:auto;border-top:1px solid #f1f5f9;">${srvList}</div>
    <div style="margin-top:8px;padding:8px 10px;background:#f8fafc;border-radius:10px;font-size:13px;" class="row between">
      <span>Время: <strong>${needMin} мин</strong></span>
      <span>Сумма: <strong style="color:#059669;">${meta.rawPrice.toLocaleString('ru-RU')} ₽</strong></span>
    </div>
  </div>
  <div class="card">
    <h3 style="margin-bottom:6px;">2. Подходящие окна на ${needMin} мин</h3>
    ${quickDaysHtml}
    <input type="date" value="${bookingDraft.date}" min="${addDaysStr(0)}" onchange="bookingDraft.date=this.value;bookingDraft.time='';renderAll()">
    ${slotBtns}
  </div>
  <div class="card">
    <h3 style="margin-bottom:6px;">3. Ваши контакты</h3>
    <input id="cl-book-name" placeholder="Ваше имя" value="${bookingDraft.clientName}" oninput="bookingDraft.clientName=this.value">
    <input id="cl-book-phone" placeholder="Телефон (+7 ...)" value="${bookingDraft.phone}" oninput="bookingDraft.phone=this.value">
    <button class="btn-green" style="width:100%;" onclick="submitDraftBooking(true)">Записаться на ${bookingDraft.time || '...'}</button>
  </div>`;
}

function toggleDraftService(id) {
  const idx = bookingDraft.serviceIds.indexOf(id);
  if (idx >= 0) bookingDraft.serviceIds.splice(idx, 1);
  else bookingDraft.serviceIds.push(id);
  bookingDraft.time = '';
  if (clientPreviewMode) renderAll();
  else renderBookingModalContent();
}

function openBookingModal(dateStr, presetTime, editId = null) {
  if (editId) {
    const b = state.bookings.find(x => Number(x.id) === Number(editId));
    if (!b) return;
    bookingDraft = { editId: b.id, serviceIds: [...b.serviceIds], date: b.date, time: b.start, clientName: b.clientName, phone: b.phone, clientId: b.clientId || '' };
  } else {
    bookingDraft = { editId: null, serviceIds: [], date: dateStr || selDate, time: presetTime || '', clientName: '', phone: '', clientId: '' };
  }
  renderBookingModalContent();
}

function renderBookingModalContent() {
  const meta = calcBookingMeta(bookingDraft.serviceIds);
  const needMin = meta.totalMin || 30;
  const slots = getStartSlotsForDuration(bookingDraft.date, needMin, bookingDraft.editId);
  const nextDays = findNextAvailableDates(needMin, 14);
  if (!bookingDraft.time && slots.length) bookingDraft.time = slots[0];

  const clientOpts = `<option value="">— Новый клиент (ввести вручную) —</option>` + state.clients.map(c => `<option value="${c.id}" ${Number(bookingDraft.clientId) === Number(c.id) ? 'selected' : ''}>${c.name} (${c.phone})${c.discount ? ` · скидка ${c.discount}%` : ''}</option>`).join('');
  const srvChecks = state.services.map(s => `<label class="chk-row" style="padding:6px 2px;">
    <input type="checkbox" ${bookingDraft.serviceIds.includes(s.id) ? 'checked' : ''} onchange="toggleDraftService(${s.id})">
    <div style="flex:1;font-size:13px;"><strong>${s.name}</strong> <small style="color:#64748b;">(${s.dur} мин · ${s.price} ₽)</small></div>
  </label>`).join('');

  const quickDaysHtml = (!slots.length && nextDays.length)
    ? `<div style="background:#fffbeb;border:1px solid #fcd34d;padding:7px 9px;border-radius:8px;margin-bottom:8px;">
        <div style="font-size:11.5px;color:#92400e;margin-bottom:4px;">На ${fmtRuDate(bookingDraft.date)} нет окна на ${needMin} мин. Ближайшие свободные дни:</div>
        <div style="display:flex;flex-wrap:wrap;gap:4px;">${nextDays.map(d => `<button type="button" class="win-chip" style="padding:4px 8px;font-size:11.5px;" onclick="bookingDraft.date='${d.date}';bookingDraft.time='';renderBookingModalContent()">${fmtShortDate(d.date)} (${d.slots[0]})</button>`).join('')}</div>
      </div>`
    : '';

  const slotChips = slots.length
    ? slots.map(t => `<button type="button" class="win-chip ${bookingDraft.time === t ? 'sel' : ''}" onclick="document.querySelectorAll('.win-chip').forEach(x=>x.classList.remove('sel'));this.classList.add('sel');bookingDraft.time='${t}'">${t}</button>`).join('')
    : `<small style="color:#b91c1c;">Выберите другую дату выше</small>`;

  openModal(`<h3 style="margin-bottom:8px;">${bookingDraft.editId ? '✏️ Редактировать запись' : '📅 Новая запись'}</h3>
    <label style="font-size:12px;color:#64748b;display:block;margin-bottom:4px;">Услуги (время суммируется):</label>
    <div style="max-height:150px;overflow-y:auto;border:1px solid #e2e8f0;border-radius:10px;padding:0 6px;margin-bottom:6px;">${srvChecks}</div>
    <div style="font-size:12.5px;background:#f8fafc;padding:7px 9px;border-radius:8px;margin-bottom:8px;">Длительность: <strong>${needMin} мин</strong> · Базовая цена: <strong>${meta.rawPrice.toLocaleString('ru-RU')} ₽</strong></div>
    <input type="date" value="${bookingDraft.date}" onchange="bookingDraft.date=this.value;bookingDraft.time='';renderBookingModalContent()">
    ${quickDaysHtml}
    <div style="display:flex;flex-wrap:wrap;gap:5px;margin-bottom:8px;">${slotChips}</div>
    <select onchange="onSelectExistingClient(this.value)">${clientOpts}</select>
    <div class="row"><input id="m-cl-name" placeholder="Имя клиента" value="${bookingDraft.clientName}" oninput="bookingDraft.clientName=this.value"><input id="m-cl-phone" placeholder="Телефон" value="${bookingDraft.phone}" oninput="bookingDraft.phone=this.value"></div>
    <div class="row"><button class="btn-green" style="flex:1;" onclick="submitDraftBooking(false)">Сохранить</button><button class="btn-light" onclick="closeModal()">Отмена</button></div>`);
}
function onSelectExistingClient(cid) {
  const c = state.clients.find(x => Number(x.id) === Number(cid));
  bookingDraft.clientId = cid;
  if (c) {
    bookingDraft.clientName = c.name;
    bookingDraft.phone = c.phone;
    document.getElementById('m-cl-name').value = c.name;
    document.getElementById('m-cl-phone').value = c.phone;
  }
}

function submitDraftBooking(isClientSelf) {
  if (!bookingDraft.serviceIds.length) return alert('Выберите хотя бы одну услугу');
  if (!bookingDraft.time) return alert('Нет выбранного свободного времени');
  const name = (isClientSelf ? bookingDraft.clientName : document.getElementById('m-cl-name')?.value || '').trim();
  const phone = (isClientSelf ? bookingDraft.phone : document.getElementById('m-cl-phone')?.value || '').trim();
  if (!name) return alert('Укажите имя клиента');

  let cl = state.clients.find(c => Number(c.id) === Number(bookingDraft.clientId) || (phone && c.phone === phone));
  if (!cl) {
    cl = { id: Date.now(), name, phone: phone || 'Не указан', discount: 0, note: '', lastVisit: bookingDraft.date };
    state.clients.unshift(cl);
  } else {
    cl.lastVisit = bookingDraft.date;
  }

  if (bookingDraft.editId) {
    const idx = state.bookings.findIndex(b => Number(b.id) === Number(bookingDraft.editId));
    if (idx >= 0) {
      state.bookings[idx] = { ...state.bookings[idx], date: bookingDraft.date, start: bookingDraft.time, serviceIds: [...bookingDraft.serviceIds], clientId: cl.id, clientName: cl.name, phone: cl.phone, discount: cl.discount || 0 };
    }
  } else {
    state.bookings.push({ id: Date.now() + 1, date: bookingDraft.date, start: bookingDraft.time, serviceIds: [...bookingDraft.serviceIds], clientId: cl.id, clientName: cl.name, phone: cl.phone, discount: cl.discount || 0, unread: isClientSelf, source: isClientSelf ? 'client' : 'master' });
  }
  saveState();
  selDate = bookingDraft.date;
  if (isClientSelf) {
    alert(`✅ Вы записаны на ${fmtRuDate(bookingDraft.date)} в ${bookingDraft.time}!`);
    clientPreviewMode = false;
  } else {
    closeModal();
  }
  renderAll();
}

function openBookingDetail(id) {
  const b = state.bookings.find(x => Number(x.id) === Number(id));
  if (!b) return;
  if (b.unread) { b.unread = false; saveState(); renderHeader(); }
  const cl = state.clients.find(c => Number(c.id) === Number(b.clientId));
  const meta = calcBookingMeta(b.serviceIds, b.discount);
  const waText = encodeURIComponent(`Здравствуйте, ${b.clientName}! Напоминаю о вашей записи ${fmtRuDate(b.date)} в ${b.start} (${meta.list.map(s => s.name).join(', ')}). Жду вас!`);
  const waDigits = String(b.phone).replace(/\D/g, '');

  openModal(`<h3 style="margin-bottom:6px;">Запись · ${fmtRuDate(b.date)} в ${b.start}</h3>
    <div class="card" style="background:#f8fafc;">
      <div style="font-size:15px;font-weight:700;">${b.clientName}</div>
      <div style="font-size:13px;color:#475569;">${b.phone} ${b.discount ? `· Скидка ${b.discount}%` : ''}</div>
      ${cl && cl.note ? `<div style="margin-top:6px;font-size:12px;color:#1e3a8a;background:#eff6ff;padding:6px 8px;border-radius:8px;">📝 ${cl.note}</div>` : ''}
    </div>
    <div style="font-size:13px;margin-bottom:10px;">
      <strong>Услуги (${meta.totalMin} мин):</strong><br>${meta.list.map(s => `• ${s.name} (${s.dur} мин)`).join('<br>')}
      <div style="margin-top:6px;font-size:14px;">К оплате: <strong style="color:#059669;">${meta.finalPrice.toLocaleString('ru-RU')} ₽</strong></div>
    </div>
    <div class="row" style="margin-bottom:8px;">
      <a href="https://wa.me/${waDigits}?text=${waText}" target="_blank" style="flex:1;text-decoration:none;"><button class="btn-green" style="width:100%;">${ICONS.msg} Напомнить в WhatsApp</button></a>
      <button class="btn-light" onclick="openBookingModal('${b.date}', '${b.start}', ${b.id})">${ICONS.edit} Изменить</button>
    </div>
    <div class="row">
      <button class="btn-red" onclick="deleteBooking(${b.id})">Отменить запись</button>
      <button class="btn-dark" style="flex:1;" onclick="closeModal();renderAll()">Готово</button>
    </div>`);
}

function markAllRead() { state.bookings.forEach(b => b.unread = false); saveState(); renderAll(); }
function deleteBooking(id) { if (!confirm('Удалить запись?')) return; state.bookings = state.bookings.filter(b => b.id !== id); saveState(); closeModal(); renderAll(); }

function renderServicesTab() {
  const days = ['Вс', 'Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб'];
  const dayBtns = days.map((d, idx) => {
    const isWork = !(state.scheduleCfg.offDays || []).includes(idx);
    return `<button type="button" class="btn-sm ${isWork ? 'btn-green' : 'btn-light'}" style="flex:1;padding:7px 2px;" onclick="toggleWorkDay(${idx})">${d}</button>`;
  }).join('');

  document.getElementById('tab-services').innerHTML = `<div class="card">
    <h4 style="margin-bottom:8px;">⏰ Базовый график и буфер на уборку</h4>
    <div class="row" style="margin-bottom:6px;">
      <div style="flex:1;"><small style="color:#64748b;">Начало дня</small><input type="time" value="${state.scheduleCfg.start}" onchange="state.scheduleCfg.start=this.value;saveState()"></div>
      <div style="flex:1;"><small style="color:#64748b;">Конец дня</small><input type="time" value="${state.scheduleCfg.end}" onchange="state.scheduleCfg.end=this.value;saveState()"></div>
      <div style="flex:1;"><small style="color:#64748b;">Буфер после клиента, мин</small><input type="number" value="${state.scheduleCfg.breakMin}" onchange="state.scheduleCfg.breakMin=Number(this.value)||0;saveState()"></div>
    </div>
    <small style="display:block;color:#64748b;margin-bottom:8px;">Буфер — пауза после каждого клиента на уборку/дезинфекцию. Индивидуальные часы на любую дату меняются прямо в «Графике».</small>
    <div class="row" style="gap:4px;">${dayBtns}</div>
  </div>
  <div class="card">
    <div class="row between" style="margin-bottom:8px;">
      <h4>✂️ Прайс услуг (${state.services.length})</h4>
      <button class="btn-primary btn-sm" onclick="openServiceFormModal()">+ Услуга</button>
    </div>
    ${state.services.map(s => `<div class="row between" style="padding:8px 0;border-bottom:1px solid #f1f5f9;">
      <div style="flex:1;"><strong>${s.name}</strong><br><small style="color:#64748b;">${ICONS.clock} ${s.dur} мин · <strong style="color:#059669;">${s.price.toLocaleString('ru-RU')} ₽</strong></small></div>
      <div class="row" style="gap:4px;">
        <button class="btn-light btn-sm" onclick="openServiceFormModal(${s.id})">${ICONS.edit}</button>
        <button class="btn-red btn-sm" onclick="delService(${s.id})">✕</button>
      </div>
    </div>`).join('')}
  </div>`;
}

function toggleWorkDay(dayIdx) {
  const off = state.scheduleCfg.offDays || [];
  const i = off.indexOf(dayIdx);
  if (i >= 0) off.splice(i, 1); else off.push(dayIdx);
  state.scheduleCfg.offDays = off;
  saveState(); renderAll();
}

function openServiceFormModal(editId = null) {
  const s = editId ? state.services.find(x => Number(x.id) === Number(editId)) : null;
  openModal(`<h3 style="margin-bottom:8px;">${s ? '✏️ Редактировать услугу' : 'Новая услуга'}</h3>
    <input id="ns-name" placeholder="Название (напр. Стрижка + укладка)" value="${s ? s.name.replace(/"/g, '&quot;') : ''}">
    <div class="row"><input id="ns-dur" type="number" placeholder="Время, мин (60)" value="${s ? s.dur : ''}"><input id="ns-price" type="number" placeholder="Цена, ₽" value="${s ? s.price : ''}"></div>
    <div class="row"><button class="btn-green" style="flex:1;" onclick="saveServiceForm(${editId || 'null'})">Сохранить</button><button class="btn-light" onclick="closeModal()">Отмена</button></div>`);
}

function saveServiceForm(editId) {
  const name = document.getElementById('ns-name').value.trim();
  const dur = Number(document.getElementById('ns-dur').value) || 60;
  const price = Number(document.getElementById('ns-price').value) || 0;
  if (!name) return alert('Введите название');
  if (editId) {
    const s = state.services.find(x => Number(x.id) === Number(editId));
    if (s) { s.name = name; s.dur = dur; s.price = price; }
  } else {
    state.services.push({ id: Date.now(), name, dur, price });
  }
  saveState(); closeModal(); renderAll();
}
function delService(id) { if (!confirm('Удалить услугу?')) return; state.services = state.services.filter(s => s.id !== id); saveState(); renderAll(); }
function renderClientsTab() {
  const now = new Date();
  const daysAgo = (dStr) => Math.floor((now - new Date(dStr + 'T12:00:00')) / 86400000);
  const list = state.clients.filter(c => clientFilter === 'all' || daysAgo(c.lastVisit) >= 30);
  const oldCnt = state.clients.filter(c => daysAgo(c.lastVisit) >= 30).length;

  const cardsHtml = list.map(c => {
    const ago = daysAgo(c.lastVisit);
    const promoMsg = encodeURIComponent(`Привет, ${c.name}! Давно не виделись 😊 На этой неделе есть свободные окошки и для вас действует скидка ${c.discount || 10}%. Записать вас?`);
    const waDigits = String(c.phone).replace(/\D/g, '');
    return `<div class="card">
      <div class="row between">
        <div style="flex:1;min-width:0;"><strong>${c.name}</strong> ${c.discount ? `<span class="badge b-ok">Скидка ${c.discount}%</span>` : ''}<br><small style="color:#64748b;">${c.phone} · визит: ${fmtRuDate(c.lastVisit)} (${ago > 0 ? ago + ' дн. назад' : 'сегодня'})</small></div>
        <div class="row" style="gap:4px;flex-shrink:0;">
          <button class="btn-light btn-sm" onclick="openClientFormModal(${c.id})">${ICONS.edit}</button>
          <a href="https://wa.me/${waDigits}?text=${promoMsg}" target="_blank" style="text-decoration:none;"><button class="btn-green btn-sm">${ICONS.msg}</button></a>
        </div>
      </div>
      ${c.note ? `<div style="margin-top:6px;font-size:12px;color:#475569;background:#f8fafc;padding:6px 8px;border-radius:8px;">📝 ${c.note}</div>` : ''}
    </div>`;
  }).join('');

  document.getElementById('tab-clients').innerHTML = `<div class="card">
    <div class="row between" style="margin-bottom:8px;">
      <h4>👥 Клиенты (${state.clients.length})</h4>
      <button class="btn-primary btn-sm" onclick="openClientFormModal()">+ Клиент</button>
    </div>
    <div class="row">
      <button class="btn-sm ${clientFilter === 'all' ? 'btn-dark' : 'btn-light'}" style="flex:1;" onclick="clientFilter='all';renderAll()">Все (${state.clients.length})</button>
      <button class="btn-sm ${clientFilter === 'old' ? 'btn-amber' : 'btn-light'}" style="flex:1;" onclick="clientFilter='old';renderAll()">Давно не были 30+ дн. (${oldCnt})</button>
    </div>
  </div>${cardsHtml}`;
}

function openClientFormModal(editId = null) {
  const c = editId ? state.clients.find(x => Number(x.id) === Number(editId)) : null;
  openModal(`<h3 style="margin-bottom:8px;">${c ? '✏️ Редактировать клиента' : 'Новый клиент'}</h3>
    <input id="nc-name" placeholder="ФИО клиента" value="${c ? c.name.replace(/"/g, '&quot;') : ''}">
    <div class="row"><input id="nc-phone" placeholder="Телефон" value="${c ? c.phone : ''}"><input id="nc-disc" type="number" placeholder="Скидка % (0)" value="${c ? c.discount : ''}"></div>
    <textarea id="nc-note" rows="2" placeholder="Заметка мастера (формула краски, предпочтения)">${c ? c.note : ''}</textarea>
    <div class="row"><button class="btn-green" style="flex:1;" onclick="saveClientForm(${editId || 'null'})">Сохранить</button><button class="btn-light" onclick="closeModal()">Отмена</button></div>`);
}

function saveClientForm(editId) {
  const name = document.getElementById('nc-name').value.trim();
  if (!name) return alert('Введите имя');
  const phone = document.getElementById('nc-phone').value.trim() || 'Не указан';
  const discount = Number(document.getElementById('nc-disc').value) || 0;
  const note = document.getElementById('nc-note').value.trim();
  if (editId) {
    const c = state.clients.find(x => Number(x.id) === Number(editId));
    if (c) { c.name = name; c.phone = phone; c.discount = discount; c.note = note; }
  } else {
    state.clients.unshift({ id: Date.now(), name, phone, discount, note, lastVisit: addDaysStr(0) });
  }
  saveState(); closeModal(); renderAll();
}

function renderIncomeTab() {
  const todayStr = addDaysStr(0);
  const monthPrefix = todayStr.slice(0, 7);
  const todaySum = state.bookings.filter(b => b.date === todayStr).reduce((a, b) => a + calcBookingMeta(b.serviceIds, b.discount).finalPrice, 0);
  const monthBookings = state.bookings.filter(b => b.date.startsWith(monthPrefix));
  const monthSum = monthBookings.reduce((a, b) => a + calcBookingMeta(b.serviceIds, b.discount).finalPrice, 0);
  const avgCheck = monthBookings.length ? Math.round(monthSum / monthBookings.length) : 0;
  const pct = Math.min(100, Math.round((monthSum / (state.monthPlan || 100000)) * 100));

  document.getElementById('tab-income').innerHTML = `<div class="stat-grid">
    <div class="stat-card"><small style="color:#94a3b8;">Сегодня по записи</small><div style="font-size:18px;font-weight:700;color:#34d399;margin-top:3px;">${todaySum.toLocaleString('ru-RU')} ₽</div></div>
    <div class="stat-card"><small style="color:#94a3b8;">За текущий месяц</small><div style="font-size:18px;font-weight:700;margin-top:3px;">${monthSum.toLocaleString('ru-RU')} ₽</div></div>
    <div class="stat-card"><small style="color:#94a3b8;">Записей в месяце</small><div style="font-size:18px;font-weight:700;margin-top:3px;">${monthBookings.length}</div></div>
    <div class="stat-card"><small style="color:#94a3b8;">Средний чек</small><div style="font-size:18px;font-weight:700;color:#fbbf24;margin-top:3px;">${avgCheck.toLocaleString('ru-RU')} ₽</div></div>
  </div>
  <div class="card">
    <div class="row between" style="margin-bottom:6px;">
      <strong>🎯 План месяца: ${(state.monthPlan || 0).toLocaleString('ru-RU')} ₽ (${pct}%)</strong>
      <button class="btn-light btn-sm" onclick="editMonthPlan()">Изменить</button>
    </div>
    <div style="height:10px;background:#e2e8f0;border-radius:999px;overflow:hidden;">
      <div style="height:100%;width:${pct}%;background:#059669;"></div>
    </div>
  </div>`;
}

function editMonthPlan() {
  const v = prompt('План выручки на месяц, ₽:', String(state.monthPlan || 120000));
  if (v !== null && Number(v) > 0) { state.monthPlan = Number(v); saveState(); renderAll(); }
}

function resetDemoData() {
  if (!confirm('Вернуть исходные 10 услуг, 10 клиентов и тестовые записи?')) return;
  state = createDefaultState();
  saveState(); renderAll();
}

function renderAll() {
  renderHeader();
  renderScheduleTab();
  renderServicesTab();
  renderClientsTab();
  renderIncomeTab();
}

renderAll();
