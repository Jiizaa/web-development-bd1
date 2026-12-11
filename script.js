
// ==========================================
// ЭНХ МЭНД
// Эрүүл мэндийн цахим систем
// ==========================================

const app = document.getElementById('app');
const nav = document.getElementById('nav');

let role = '';
let user = '';
let currentAccount = null;

let chosen = '';
let day = '';
let time = '';

let authMode = 'login';
let authRole = 'patient';

let ratingValue = 0;
let toastTimer;


// ==========================================
// 12 ЧИГЛЭЛИЙН 60 ЭМЧ
// ==========================================

const specs = [

    ["👁️", "Нүд",
        "Б. Номин", "Д. Энхжин",
        "Г. Мөнхзаяа", "Ц. Энхтүвшин",
        "Л. Амин-Эрдэнэ"],

    ["👂", "Чих, хамар, хоолой",
        "С. Тэмүүлэн", "Б. Саруул",
        "Н. Батсайхан", "О. Ундрал",
        "Д. Мөнхцэцэг"],

    ["❤️", "Зүрх судас",
        "А. Мөнх", "Д. Уянга",
        "П. Алтангэрэл", "Х. Энхбаяр",
        "М. Ариунзаяа"],

    ["🧠", "Мэдрэл, толгой",
        "Г. Анужин", "Ц. Бат",
        "Б. Тэнүүн", "Ж. Нарантуяа",
        "Э. Билгүүн"],

    ["🦷", "Шүд",
        "Б. Мишээл", "О. Төгөлдөр",
        "С. Марал", "Т. Анхбаяр",
        "Г. Сувдмаа"],

    ["🩻", "Рентген, дүрс оношилгоо",
        "Н. Энх", "Ж. Оюун",
        "Ц. Наран", "А. Түвшин",
        "Р. Энхтуяа"],

    ["🩺", "Дотор",
        "Б. Ариун", "С. Болд",
        "Л. Батбаяр", "Д. Оюунчимэг",
        "Н. Цэлмэг"],

    ["🧸", "Хүүхэд",
        "Д. Хулан", "Э. Нандин",
        "О. Хонгорзул", "Б. Энэрэл",
        "М. Анударь"],

    ["🦴", "Гэмтэл, үе мөч",
        "Г. Тулга", "П. Сондор",
        "Э. Батзориг", "Д. Хүслэн",
        "С. Мөнхбат"],

    ["🌸", "Арьс",
        "А. Солонго", "М. Халиун",
        "Г. Номинзул", "Ч. Уянга",
        "П. Энхсайхан"],

    ["🔬", "Лаборатори",
        "Т. Сувд", "Б. Эрдэнэ",
        "А. Саран", "Х. Мөнхжин",
        "Л. Баярмаа"],

    ["🌿", "Ерөнхий үзлэг",
        "Ч. Мөнгөн", "Л. Туяа",
        "Ж. Тэмүүжин", "Р. Цэцэгмаа",
        "Н. Дөлгөөн"]

];

const baseSpecs = specs.map(s => [...s]);


// ==========================================
// МЭДЭЭЛЭЛ ХАДГАЛАХ, УНШИХ
// ==========================================

function getData(key) {

    return JSON.parse(
        localStorage.getItem(key) || '[]'
    );

}

function saveData(key, data) {

    localStorage.setItem(
        key,
        JSON.stringify(data)
    );

}

function accounts() {

    return getData('enhAccountsV3');

}

function read() {

    return getData('enhBookings');

}

function saveBookings(data) {

    saveData('enhBookings', data);

}

function notifications() {

    return getData('enhNotifications');

}


// HTML тэмдэгтүүдийг аюулгүй харуулах

function safe(value) {

    return String(value ?? '').replace(

        /[&<>"']/g,

        c => ({
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            '"': '&quot;',
            "'": '&#39;'
        }[c])

    );

}


// Хуудасны агуулга солих

function set(html) {

    app.innerHTML = html;

    window.scrollTo(0, 0);

}


// Талбарын утга авах

function val(id) {

    return document.getElementById(id)
        ?.value.trim() || '';

}


// Амжилттай мэдэгдэл

function toast(message) {

    const box = document.getElementById('toast');

    box.textContent = message;

    box.classList.add('show');

    clearTimeout(toastTimer);

    toastTimer = setTimeout(() => {

        box.classList.remove('show');

    }, 3000);

}


// ==========================================
// ШИНЭ ЭМЧИЙГ ЖАГСААЛТАД НЭМЭХ
// ==========================================

function syncDoctors() {

    specs.forEach((s, i) => {

        s.splice(2, s.length - 2, ...baseSpecs[i].slice(2));

    });

    accounts().filter(a => a.role === 'doctor')
        .forEach(a => {

            const doctorName = a.profile || a.name;

            const group = specs.find(s =>

                s[1] === a.specialty

            );

            if (
                group &&
                !group.slice(2).includes(doctorName)
            ) {

                group.push(doctorName);

            }

        });

}


// ==========================================
// НҮҮР ХУУДАС
// ==========================================

function start() {

    role = '';
    user = '';
    currentAccount = null;

    chosen = '';
    day = '';
    time = '';

    authMode = 'login';
    authRole = 'patient';

    syncDoctors();

    document.body.className = 'landing';

    nav.innerHTML = '';

    set(`

        <section class="welcome">

            <img class="doctorart"
                 src="hero-doctor.webp"
                 alt="Эмчийн зураг">

            <div class="brand">

                <img class="heartart"
                     src="heart.webp"
                     alt="Эрүүл мэнд">

                <h1>ЭНХ МЭНД</h1>

                <p class="tag">

                    Эмчийн цаг захиалах ухаалаг систем

                </p>

                <p>

                    Таны эрүүл мэндэд нэг алхам ойр.

                    <br>

                    Онлайнаар бүртгүүлж,
                    хүссэн эмчдээ цаг аваарай.

                </p>

            </div>

            <section class="auth" id="auth"></section>

            <img class="corner"
                 src="bandage.webp"
                 alt="">

        </section>


        <section class="steps">

            <div class="panel">

                <h2>Цаг захиалах үйл явц</h2>

                ${flow()}

            </div>

            <div class="panel">

                <img class="sideart"
                     src="family.webp"
                     alt="">

                <p class="notice">

                    Бүртгүүлсний дараа өөрийн
                    сонгосон эрхээр нэвтэрнэ.

                </p>

            </div>

        </section>

        <img class="friends"
             src="friends.webp"
             alt="Эмнэлгийн хөөрхөн зургууд">

    `);

    renderAuth();

}


function flow() {

    return `

        <div class="flowline">

            <div>
                <b>🏥</b>
                Чиглэл сонгох
            </div>

            <div>
                <b>🧑‍⚕️</b>
                Эмч сонгох
            </div>

            <div>
                <b>📅</b>
                Өдөр, цаг сонгох
            </div>

            <div>
                <b>📋</b>
                Анкет бөглөх
            </div>

        </div>

    `;

}


// ==========================================
// НЭВТРЭХ, БҮРТГҮҮЛЭХ
// ==========================================

function showAuth(mode) {

    authMode = mode;

    renderAuth();

}


function renderAuth(message = '', success = false) {

    const reg = authMode === 'register';

    document.getElementById('auth').innerHTML = `

        <h2>

            ${reg
                ? 'Шинэ хэрэглэгчээр бүртгүүлэх'
                : 'Тавтай морилно уу'}

        </h2>

        <form onsubmit="authenticate(event)">

            <label for="username">
                Нэвтрэх нэр
            </label>

            <input id="username"
                   required
                   maxlength="60"
                   autocomplete="username"
                   placeholder="Нэрээ оруулна уу">

            <label for="password">
                Нууц үг
            </label>

            <input id="password"
                   type="password"
                   minlength="4"
                   required
                   autocomplete="${reg
                       ? 'new-password'
                       : 'current-password'}"
                   placeholder="Нууц үгээ оруулна уу">

            ${reg ? `

                <label for="confirmPassword">

                    Нууц үг давтах

                </label>

                <input id="confirmPassword"
                       type="password"
                       minlength="4"
                       required
                       placeholder="Нууц үгээ давтана уу">

            ` : ''}

            <label>Эрх сонгох</label>

            <div class="rolepicker">

                <label>

                    <input type="radio"
                           name="role"
                           value="patient"
                           ${authRole === 'patient'
                               ? 'checked' : ''}
                           onchange="changeRole(this.value)">

                    👤 Өвчтөн

                </label>

                <label>

                    <input type="radio"
                           name="role"
                           value="doctor"
                           ${authRole === 'doctor'
                               ? 'checked' : ''}
                           onchange="changeRole(this.value)">

                    🩺 Эмч

                </label>

            </div>


            ${reg && authRole === 'doctor' ? `

                <label for="specialty">

                    Мэргэжлийн чиглэл

                </label>

                <select id="specialty" required>

                    <option value="">

                        -- Чиглэлээ сонгоно уу --

                    </option>

                    ${specs.map((s, i) => `

                        <option value="${i}">

                            ${s[0]} ${s[1]}

                        </option>

                    `).join('')}

                </select>

            ` : ''}


            <p id="authError"
               class="error"
               role="status"
               style="color:${success
                   ? '#31876b'
                   : '#b34455'}">${safe(message)}</p>


            <button type="submit" class="primary">

                ${reg ? 'Бүртгүүлэх' : 'Нэвтрэх'}

            </button>

        </form>


        <p class="notice" style="text-align:center">

            ${reg
                ? 'Бүртгэлтэй юу?'
                : 'Бүртгэл байхгүй юу?'}

            <button class="link"
                    onclick="showAuth('${reg
                        ? 'login'
                        : 'register'}')">

                ${reg ? 'Нэвтрэх' : 'Бүртгүүлэх'}

            </button>

        </p>

    `

}


// Эрх солих үед бичсэн мэдээллийг хадгалах

function changeRole(r) {

    const name = val('username');

    const password =
        document.getElementById('password').value;

    const confirmPassword =
        document.getElementById('confirmPassword')?.value;

    authRole = r;

    renderAuth();

    document.getElementById('username').value = name;

    document.getElementById('password').value = password;

    if (confirmPassword !== undefined) {

        document.getElementById('confirmPassword').value =
            confirmPassword;

    }

}


// ==========================================
// НУУЦ ҮГ ХЭШЛЭХ
// ==========================================

async function digest(password, salt) {

    if (!globalThis.crypto?.subtle) {

        throw new Error(
            'Live Server ашиглан вебээ нээнэ үү.'
        );

    }

    const bytes = await crypto.subtle.digest(

        'SHA-256',

        new TextEncoder().encode(salt + password)

    );

    return Array.from(

        new Uint8Array(bytes),

        b => b.toString(16).padStart(2, '0')

    ).join('');

}


// ==========================================
// ХЭРЭГЛЭГЧ БҮРТГЭХ, НЭВТРҮҮЛЭХ
// ==========================================

async function authenticate(e) {

    e.preventDefault();

    const name = val('username');

    const password =
        document.getElementById('password').value;

    const key = name.toLocaleLowerCase();

    const r = authRole;

    const reg = authMode === 'register';

    const err = document.getElementById('authError');

    const btn = e.target.querySelector(
        'button[type="submit"]'
    );

    err.style.color = '#b34455';

    if (!name || password.length < 4) {

        err.textContent =
            'Нэр, нууц үгээ зөв оруулна уу.';

        return;

    }

    btn.disabled = true;

    try {

        const all = accounts();


        // ШИНЭ БҮРТГЭЛ

        if (reg) {

            const confirmation =
                document.getElementById('confirmPassword').value;

            if (password !== confirmation) {

                err.textContent = 'Нууц үг таарахгүй байна.';

                return;

            }

            if (all.some(a => a.key === key)) {

                err.textContent = 'Энэ нэр бүртгэлтэй байна.';

                return;

            }

            let specialty = '';
            let profile = '';


            if (r === 'doctor') {

                const index = val('specialty');

                if (index === '' || !specs[Number(index)]) {

                    err.textContent =
                        'Мэргэжлийн чиглэлээ сонгоно уу.';

                    return;

                }

                specialty = specs[Number(index)][1];

                profile = name;

                const duplicate = specs.some(s =>

                    s.slice(2).some(d =>

                        d.toLocaleLowerCase() === key

                    )

                );

                if (duplicate) {

                    err.textContent =
                        'Ижил нэртэй эмч байна. Өөр нэр ашиглана уу.';

                    return;

                }

            }


            const salt = crypto.randomUUID();

            const hash = await digest(password, salt);

            all.push({

                name,
                key,

                role: r,

                specialty,
                profile,

                displayName: name,

                phone: '',
                email: '',

                salt,
                hash

            });

            saveData('enhAccountsV3', all);

            syncDoctors();

            authMode = 'login';

            renderAuth(
                'Бүртгэл амжилттай! Одоо нэвтэрнэ үү.',
                true
            );

            document.getElementById('username').value = name;

            return;

        }


        // НЭВТРЭХ

        const account = all.find(a =>

            a.key === key && a.role === r

        );

        if (

            !account ||

            await digest(password, account.salt)
                !== account.hash

        ) {

            err.textContent =
                'Нэр, нууц үг эсвэл эрх буруу байна.';

            return;

        }

        currentAccount = account;

        role = account.role;

        user = role === 'doctor'

            ? account.profile || account.name

            : account.name;

        syncDoctors();

        document.body.className =

            role === 'doctor' ? 'doctor' : '';

        renderNav();

        if (role === 'doctor') {

            dashboard();

        } else {

            home();

        }

        toast('Амжилттай нэвтэрлээ!');


    } catch (error) {

        err.textContent = error.message;

    } finally {

        btn.disabled = false;

    }

}


// ==========================================
// НЭВТЭРСНИЙ ДАРААХ ЦЭС
// ==========================================

function renderNav() {

    if (!currentAccount) return;

    const count = notifications().filter(n =>

        n.user === currentAccount.key && !n.read

    ).length;

    nav.innerHTML = `

        <button class="secondary"
                onclick="${role === 'doctor'
                    ? 'dashboard()'
                    : 'home()'}">

            Нүүр

        </button>

        ${role === 'patient' ? `

            <button class="secondary"
                    onclick="categories()">

                Эмчийн сонголт

            </button>

            <button class="secondary"
                    onclick="mine()">

                Захиалга

            </button>

            <button class="secondary"
                    onclick="history()">

                Үзлэгийн түүх

            </button>

        ` : `

            <button class="secondary"
                    onclick="dashboard()">

                Үзлэгийн хуваарь

            </button>

        `}

        <button class="secondary"
                onclick="showNotifications()">

            🔔

            ${count
                ? `<span class="count">${count}</span>`
                : ''}

        </button>

        <button class="secondary"
                onclick="profilePage()">

            👤

        </button>

        <button onclick="start()">

            Гарах

        </button>

    `;

}


// ==========================================
// ӨВЧТӨНИЙ НҮҮР ХУУДАС
// ==========================================

function home() {

    if (role !== 'patient') return;

    set(`

        <section class="hero">

            <div>

                <p class="tag">Өвчтөний хэсэг</p>

                <h1>

                    Сайн байна уу,
                    ${safe(currentAccount.displayName || user)}!

                </h1>

                <p>

                    Таны эрүүл мэнд бидэнд чухал.

                </p>

                <p class="muted">

                    Үйлчилгээгээ сонгоно уу.

                </p>

            </div>

            <img src="art0.webp" alt="Эмч">

        </section>


        <div class="grid">

            ${menuCard(
                '🩺',
                'Эмчийн сонголт',
                'Эмчид цаг захиалах',
                'categories()'
            )}

            ${menuCard(
                '📅',
                'Миний захиалга',
                'Захиалсан цагуудаа харах',
                'mine()'
            )}

            ${menuCard(
                '📋',
                'Үзлэгийн түүх',
                'Эмчийн бичиг, онош харах',
                'history()'
            )}

            ${menuCard(
                '💊',
                'Эмийн жор',
                'Эмчийн бичсэн жор харах',
                'prescriptions()'
            )}

            ${menuCard(
                '🔔',
                'Мэдэгдэл',
                'Шинэ мэдээлэл харах',
                'showNotifications()'
            )}

            ${menuCard(
                '👤',
                'Хувийн мэдээлэл',
                'Мэдээллээ засах',
                'profilePage()'
            )}

        </div>

        <br>

        <section class="panel">

            <h2>Цаг захиалах дараалал</h2>

            ${flow()}

        </section>

        <img class="friends"
             src="friends.webp"
             alt="">

    `);

}


function menuCard(icon, title, description, action) {

    return `

        <button class="menu-card"
                onclick="${action}">

            <span class="menu-icon">${icon}</span>

            ${title}

            <small>${description}</small>

        </button>

    `;

}


// ==========================================
// МЭРГЭЖЛИЙН ЧИГЛЭЛ
// ==========================================

function categories() {

    if (role !== 'patient') return;

    syncDoctors();

    set(`

        <button class="secondary"
                onclick="home()">

            ← Нүүр

        </button>

        <h1 style="margin-top:25px">

            Эмчийн сонголт

        </h1>

        <p class="muted">

            Үзүүлэх чиглэлээ сонгоно уу.

        </p>

        <div class="grid">

            ${specs.map((s, i) => `

                <button class="tile"
                        onclick="listDoctors(${i})">

                    <span>${s[0]}</span>

                    ${s[1]}

                    <p class="muted">

                        ${s.length - 2} эмч

                    </p>

                </button>

            `).join('')}

        </div>

    `);

}


// ==========================================
// ЭМЧИЙН ЖАГСААЛТ
// ==========================================

function listDoctors(i) {

    if (role !== 'patient') return;

    syncDoctors();

    const group = specs[i];

    if (!group) return;

    set(`

        <button class="secondary"
                onclick="categories()">

            ← Чиглэлүүд

        </button>

        <h2 style="margin-top:25px">

            ${group[0]} ${group[1]} — Эмч нар

        </h2>

        <div class="grid">

            ${group.slice(2).map((d, j) => {

                const reviews = read().filter(b =>

                    b.doctor === d && b.rating

                );

                const average = reviews.length

                    ? (
                        reviews.reduce(
                            (sum, b) => sum + b.rating, 0
                        ) / reviews.length
                    ).toFixed(1)

                    : 'Үнэлгээ байхгүй';

                const registered = accounts().some(a =>

                    a.role === 'doctor' &&
                    (a.profile || a.name) === d

                );

                return `

                    <button class="tile"
                            onclick="selectDoctor(${i},${j})">

                        <span>

                            ${j % 2 === 0
                                ? '👩🏻‍⚕️'
                                : '👨🏻‍⚕️'}

                        </span>

                        ${safe(d)}

                        <p class="muted">

                            ${group[1]}

                        </p>

                        <p>⭐ ${average}</p>

                        <p class="muted">

                            ${registered
                                ? 'Бүртгэлтэй эмч'
                                : 'Жишээ эмч'}

                        </p>

                        <p class="tag">Цаг харах →</p>

                    </button>

                `;

            }).join('')}

        </div>

    `);

}


function selectDoctor(i, j) {

    if (role !== 'patient') return;

    const d = specs[i]?.[j + 2];

    if (d) schedule(d);

}


// ==========================================
// ОГНОО БОЛОН ЦАГ
// ==========================================

function localDate(d = new Date()) {

    return [

        d.getFullYear(),

        String(d.getMonth() + 1).padStart(2, '0'),

        String(d.getDate()).padStart(2, '0')

    ].join('-');

}


function schedule(d) {

    if (role !== 'patient') return;

    chosen = d;

    const dates = [];

    const week = [

        'Ням', 'Даваа', 'Мягмар',

        'Лхагва', 'Пүрэв', 'Баасан', 'Бямба'

    ];

    for (let i = 1; dates.length < 7; i++) {

        const dt = new Date();

        dt.setDate(dt.getDate() + i);

        if (dt.getDay() !== 0 && dt.getDay() !== 6) {

            dates.push({

                value: localDate(dt),

                label: localDate(dt) +
                    ' — ' + week[dt.getDay()]

            });

        }

    }

    const group = specs.find(s => s.slice(2).includes(d));

    const index = specs.findIndex(s => s.slice(2).includes(d));

    set(`

        <button class="secondary"
                onclick="listDoctors(${index})">

            ← Эмч сонгох

        </button>

        <section class="panel" style="margin-top:20px">

            <h2>🩺 ${safe(d)} эмч</h2>

            <p class="tag">${safe(group?.[1])}</p>

            <h3>Үзлэгийн цагийн хуваарь</h3>

            <label for="date">

                Үзүүлэх өдөр

            </label>

            <select id="date" onchange="slots()">

                ${dates.map(x => `

                    <option value="${x.value}">

                        ${x.label}

                    </option>

                `).join('')}

            </select>

            <h3>Боломжит цагууд</h3>

            <p class="muted">

                Саарал өнгөтэй цаг захиалагдсан байна.

            </p>

            <div id="slots"></div>

        </section>

    `);

    slots();

}


function slots() {

    day = val('date');

    const times = [

        '09:00', '09:30', '10:00',

        '10:30', '11:00', '11:30',

        '14:00', '14:30', '15:00',

        '15:30', '16:00'

    ];

    const bookings = read();

    document.getElementById('slots').innerHTML =

        times.map(t => {

            const booked = bookings.some(b =>

                b.doctor === chosen &&

                b.day === day &&

                b.time === t &&

                b.status !== 'cancelled'

            );

            return `

                <button class="slot"
                        ${booked ? 'disabled' : ''}
                        onclick="formCard('${t}')">

                    ${t}

                    ${booked ? '✕' : ''}

                </button>

            `;

        }).join('');

}


// ==========================================
// УЛААН ДУГУЙТАЙ АНКЕТ
// ==========================================

function formCard(t) {

    if (role !== 'patient') return;

    time = t;

    set(`

        <section class="panel login">

            <h2>Үзлэгийн анкет</h2>

            <p>🩺 ${safe(chosen)} эмч</p>

            <p>📅 ${day} · ${time}</p>

            <div class="formicon">

                <img src="art4.webp"
                     alt="Анкет">

                <button class="seal"
                        onclick="questionnaire()"
                        aria-label="Анкет нээх">

                    →

                </button>

            </div>

            <p style="text-align:center">

                Улаан дугуй дээр дарж
                анкет бөглөнө үү.

            </p>

            <button class="secondary"
                    onclick="schedule(chosen)">

                ← Цаг солих

            </button>

        </section>

    `);

}


// ==========================================
// ӨВЧТӨНИЙ АНКЕТ
// ==========================================

function questionnaire() {

    if (role !== 'patient') return;

    set(`

        <section class="panel login">

            <h2>📋 Өвчтөний анкет</h2>

            <p class="tag">

                ${safe(chosen)} · ${day} · ${time}

            </p>

            <form onsubmit="book(event)">

                <label>Овог, нэр</label>

                <input id="fullname"
                       required
                       maxlength="80"
                       value="${safe(
                           currentAccount.displayName || user
                       )}">

                <label>Нас</label>

                <input id="age"
                       type="number"
                       min="0"
                       max="120"
                       required>

                <label>Холбогдох утас</label>

                <input id="phone"
                       type="tel"
                       pattern="[0-9]{8}"
                       maxlength="8"
                       value="${safe(currentAccount.phone)}"
                       required>

                <label>Өвчний зовиур</label>

                <textarea id="symptoms"
                          rows="4"
                          required
                          placeholder="Танд ямар зовиур байна вэ?"></textarea>

                <label>Зовиур эхэлсэн хугацаа</label>

                <input id="duration"
                       placeholder="Жишээ: 3 хоногийн өмнөөс"
                       required>

                <label>

                    Өмнө нь энэ зовиураар
                    эмчид үзүүлж байсан уу?

                </label>

                <select id="previous">

                    <option>Үгүй</option>

                    <option>Тийм</option>

                </select>

                <label>Нэмэлт мэдээлэл</label>

                <textarea id="extra" rows="3"></textarea>

                <p class="muted">

                    Сургалтын зориулалттай
                    зохиомол мэдээлэл ашиглана уу.

                </p>

                <button type="submit">

                    ✓ Цаг захиалах

                </button>

            </form>

        </section>

    `);

}


// ==========================================
// ЦАГ ЗАХИАЛАХ
// ==========================================

function book(e) {

    e.preventDefault();

    if (role !== 'patient') return;

    const bs = read();

    if (bs.some(b =>

        b.doctor === chosen &&

        b.day === day &&

        b.time === time &&

        b.status !== 'cancelled'

    )) {

        toast('Энэ цаг захиалагдсан байна.');

        schedule(chosen);

        return;

    }

    const group = specs.find(s =>

        s.slice(2).includes(chosen)

    );

    const b = {

        id: Date.now(),

        doctor: chosen,

        specialty: group?.[1] || '',

        day,
        time,
        user,

        patientKey: currentAccount.key,

        status: 'waiting',

        medicalNote: null,

        rating: 0

    };

    for (const k of [

        'fullname', 'age', 'phone',

        'symptoms', 'duration', 'previous', 'extra'

    ]) {

        b[k] = val(k);

    }

    if (!b.fullname || !b.symptoms || !b.duration) {

        toast('Шаардлагатай мэдээллээ бөглөнө үү.');

        return;

    }

    bs.push(b);

    saveBookings(bs);

    const doctor = accounts().find(a =>

        a.role === 'doctor' &&

        (a.profile || a.name) === chosen

    );

    if (doctor) {

        addNotification(

            doctor.key,

            'Шинэ цагийн захиалга',

            `${b.fullname} ${day}-ны ${time} цагт захиалга хийлээ.`

        );

    }

    set(`

        <section class="panel" style="text-align:center">

            <img src="heart.webp" width="100" alt="">

            <h1>🎉 Цаг амжилттай захиалагдлаа!</h1>

            <p>Эмч: ${safe(chosen)}</p>

            <p>Өдөр: ${day}</p>

            <p>Цаг: ${time}</p>

            <p>Танд эрүүл энхийг хүсье!</p>

            <button onclick="mine()">

                Миний захиалга

            </button>

            <button class="secondary"
                    onclick="home()">

                Нүүр

            </button>

        </section>

    `);

}


// ==========================================
// ҮЗЛЭГИЙН ТӨЛӨВ
// ==========================================

function statusBadge(status) {

    const labels = {

        waiting: 'Үзлэг хүлээгдэж байгаа',

        done: 'Үзлэг дууссан',

        cancelled: 'Цуцлагдсан'

    };

    const s = labels[status] ? status : 'waiting';

    return `

        <span class="status ${s}">

            ${labels[s]}

        </span>

    `;

}


// Өвчтөний өөрийн захиалга

function ownBookings() {

    if (role !== 'patient' || !currentAccount) return [];

    return read().filter(b =>

        b.patientKey

            ? b.patientKey === currentAccount.key

            : b.user === user

    );

}


// ==========================================
// МИНИЙ ЗАХИАЛГА
// ==========================================

function mine() {

    if (role !== 'patient') return;

    const bs = ownBookings().sort((a, b) =>

        (a.day + a.time).localeCompare(b.day + b.time)

    );

    set(`

        <section class="panel">

            <h2>📅 Миний захиалга</h2>

            ${bs.map(b => `

                <div class="record">

                    <h3>🩺 ${safe(b.doctor)} эмч</h3>

                    <p>${safe(b.day)} · ${safe(b.time)}</p>

                    ${statusBadge(b.status)}

                    <div class="actions">

                        ${!b.status || b.status === 'waiting' ? `

                            <button class="danger"
                                    onclick="cancel(${b.id})">

                                Цуцлах

                            </button>

                        ` : ''}

                        ${b.status === 'done' && b.medicalNote ? `

                            <button onclick="viewNote(${b.id})">

                                Эмчийн бичиг харах

                            </button>

                        ` : ''}

                    </div>

                </div>

            `).join('') || 'Одоогоор захиалга байхгүй.'}

            <br>

            <button onclick="categories()">

                Шинээр цаг захиалах

            </button>

        </section>

    `);

}


// ==========================================
// ЗАХИАЛГА ЦУЦЛАХ
// ==========================================

function cancel(id) {

    if (role !== 'patient') return;

    const own = ownBookings().find(b => b.id === id);

    if (

        !own ||

        own.status === 'done' ||

        own.status === 'cancelled'

    ) return;

    if (!confirm('Захиалгаа цуцлах уу?')) return;

    const bs = read();

    const b = bs.find(b => b.id === id);

    b.status = 'cancelled';

    saveBookings(bs);

    const doctor = accounts().find(a =>

        a.role === 'doctor' &&

        (a.profile || a.name) === b.doctor

    );

    if (doctor) {

        addNotification(

            doctor.key,

            'Захиалга цуцлагдлаа',

            `${b.fullname} цагийн захиалгаа цуцаллаа.`

        );

    }

    toast('Захиалга цуцлагдлаа.');

    mine();

}


// ==========================================
// ЭМЧИЙН НҮҮР ХУУДАС
// ==========================================

function doctorBookings() {

    if (role !== 'doctor') return [];

    return read().filter(b => b.doctor === user);

}


function dashboard() {

    if (role !== 'doctor') return;

    const bs = doctorBookings().sort((a, b) =>

        (a.day + a.time).localeCompare(b.day + b.time)

    );

    const waiting = bs.filter(b =>

        !b.status || b.status === 'waiting'

    ).length;

    const done = bs.filter(b =>

        b.status === 'done'

    ).length;

    const cancelled = bs.filter(b =>

        b.status === 'cancelled'

    ).length;

    const specialty = currentAccount.specialty ||

        specs.find(s => s.slice(2).includes(user))?.[1] || '';

    set(`

        <section class="hero">

            <div>

                <p class="tag">

                    🩺 Эмчийн удирдлагын хэсэг

                </p>

                <h1>

                    Сайн байна уу,
                    ${safe(currentAccount.displayName || user)} эмч!

                </h1>

                <p>

                    Мэргэжлийн чиглэл:
                    <b>${safe(specialty)}</b>

                </p>

                <p>

                    Танд нийт ${bs.length} захиалга байна.

                </p>

            </div>

            <img src="hero-doctor.webp" alt="Эмч">

        </section>


        <div class="grid">

            <div class="panel">

                <h2>👥 ${bs.length}</h2>

                Нийт захиалга

            </div>

            <div class="panel">

                <h2>⏳ ${waiting}</h2>

                Хүлээгдэж байгаа

            </div>

            <div class="panel">

                <h2>✅ ${done}</h2>

                Үзлэг дууссан

            </div>

            <div class="panel">

                <h2>❌ ${cancelled}</h2>

                Цуцлагдсан

            </div>

        </div>


        <section class="panel">

            <h2>📅 Үзлэгийн хуваарь</h2>

            <label>Төлөвөөр шүүх</label>

            <select id="filterStatus"
                    onchange="filterPatients()">

                <option value="all">Бүгд</option>

                <option value="waiting">

                    Хүлээгдэж байгаа

                </option>

                <option value="done">

                    Үзлэг дууссан

                </option>

                <option value="cancelled">

                    Цуцлагдсан

                </option>

            </select>

            <div id="patients"></div>

        </section>

        <img class="friends"
             src="friends.webp"
             alt="">

    `);

    filterPatients();

}


// ==========================================
// ӨВЧТӨНИЙ ЖАГСААЛТ ШҮҮХ
// ==========================================

function filterPatients() {

    if (role !== 'doctor') return;

    const filter = val('filterStatus');

    let bs = doctorBookings();

    if (filter !== 'all') {

        bs = bs.filter(b =>

            (b.status || 'waiting') === filter

        );

    }

    bs.sort((a, b) =>

        (a.day + a.time).localeCompare(b.day + b.time)

    );

    document.getElementById('patients').innerHTML =

        bs.map(b => `

            <div class="record">

                <p class="tag">

                    📅 ${safe(b.day)} · 🕒 ${safe(b.time)}

                </p>

                <h3>👤 ${safe(b.fullname)}</h3>

                <p>Нас: ${safe(b.age)}</p>

                ${statusBadge(b.status)}

                <div class="actions">

                    <button class="secondary"
                            onclick="detail(${b.id})">

                        📋 Анкет харах

                    </button>

                    ${b.status !== 'cancelled' ? `

                        <button onclick="writeNote(${b.id})">

                            ${b.medicalNote
                                ? '✏️ Үзлэгийн бичиг засах'
                                : '📝 Үзлэгийн бичиг бичих'}

                        </button>

                    ` : ''}

                </div>

            </div>

        `).join('') ||

        '<p>Одоогоор захиалга байхгүй байна.</p>';

}


// ==========================================
// ӨВЧТӨНИЙ АНКЕТ ХАРАХ
// ==========================================

function detail(id) {

    if (role !== 'doctor') return;

    const b = doctorBookings().find(b => b.id === id);

    if (!b) return;

    set(`

        <section class="panel">

            <button class="secondary"
                    onclick="dashboard()">

                ← Хуваарь

            </button>

            <h2 style="margin-top:25px">

                📋 Өвчтөний анкет

            </h2>

            <p class="tag">

                ${safe(b.day)} · ${safe(b.time)}

            </p>

            ${[

                ['Овог, нэр', 'fullname'],

                ['Нас', 'age'],

                ['Утас', 'phone'],

                ['Өвчний зовиур', 'symptoms'],

                ['Зовиурын хугацаа', 'duration'],

                ['Өмнө үзүүлсэн эсэх', 'previous'],

                ['Нэмэлт мэдээлэл', 'extra']

            ].map(([label, key]) => `

                <div class="note-section">

                    <h3>${label}</h3>

                    <p>${safe(b[key] || '—')}</p>

                </div>

            `).join('')}

            ${b.status !== 'cancelled' ? `

                <button onclick="writeNote(${id})">

                    📝 Үзлэгийн бичиг бичих

                </button>

            ` : ''}

        </section>

    `);

}


// ==========================================
// ШИНЭ: ЭМЧИЙН ҮЗЛЭГИЙН БИЧИГ
// ==========================================

function writeNote(id) {

    if (role !== 'doctor') return;

    const b = doctorBookings().find(b => b.id === id);

    if (!b || b.status === 'cancelled') return;

    const n = b.medicalNote || {};

    set(`

        <section class="medical-note">

            <button class="secondary"
                    onclick="dashboard()">

                ← Үзлэгийн хуваарь

            </button>

            <div class="note-header">

                <img src="heart.webp" alt="">

                <h2>Үзлэгийн тэмдэглэл</h2>

                <p>Эмч: ${safe(user)}</p>

                <p>Өвчтөн: ${safe(b.fullname)}</p>

                <p>Нас: ${safe(b.age)}</p>

            </div>

            <form onsubmit="saveNote(event,${id})">

                <label>Үзлэгийн дүгнэлт</label>

                <textarea id="conclusion"
                          rows="4"
                          required
                          placeholder="Үзлэгийн үр дүн бичих...">${safe(
                              n.conclusion
                          )}</textarea>


                <label>Онош</label>

                <input id="diagnosis"
                       required
                       value="${safe(n.diagnosis)}"
                       placeholder="Эмчийн тогтоосон онош">


                <label>Эмийн жор (шаардлагатай бол)</label>

                <textarea id="medicine"
                          rows="4"
                          placeholder="Эмийн нэр, тун, хэрэглэх заавар...">${safe(
                              n.medicine
                          )}</textarea>


                <label>Эмчийн зөвлөгөө</label>

                <textarea id="advice"
                          rows="4"
                          required
                          placeholder="Өвчтөнд өгөх зөвлөгөө...">${safe(
                              n.advice
                          )}</textarea>


                <label>Дахин үзүүлэх өдөр</label>

                <input id="followup"
                       type="date"
                       value="${safe(n.followup)}">


                <label>Үзлэгийн төлөв</label>

                <select id="visitStatus">

                    <option value="waiting"
                        ${b.status !== 'done'
                            ? 'selected' : ''}>

                        Ноорог — үзлэг үргэлжилж байгаа

                    </option>

                    <option value="done"
                        ${b.status === 'done'
                            ? 'selected' : ''}>

                        Үзлэг дууссан

                    </option>

                </select>

                <p class="muted">

                    Үзлэг дууссан гэж хадгалбал
                    өвчтөнд эмчийн бичиг харагдана.

                </p>

                <p class="muted">

                    Зөвхөн сургалтын жишээ мэдээлэл
                    ашиглана уу.

                </p>

                <br>

                <button type="submit">

                    💾 Үзлэгийн бичиг хадгалах

                </button>

            </form>

        </section>

    `);

}


// ==========================================
// ЭМЧИЙН БИЧГИЙГ ХАДГАЛАХ
// ==========================================

function saveNote(e, id) {

    e.preventDefault();

    if (role !== 'doctor') return;

    const bs = read();

    const b = bs.find(b =>

        b.id === id &&

        b.doctor === user &&

        b.status !== 'cancelled'

    );

    if (!b) return;

    if (!val('conclusion') ||
        !val('diagnosis') ||
        !val('advice')) {

        toast('Үзлэгийн мэдээллээ бүрэн бичнэ үү.');

        return;

    }

    const previousNote = b.medicalNote;

    const previousStatus = b.status;

    b.medicalNote = {

        conclusion: val('conclusion'),

        diagnosis: val('diagnosis'),

        medicine: val('medicine'),

        advice: val('advice'),

        followup: val('followup'),

        createdAt: previousNote?.createdAt ||
            new Date().toISOString(),

        updatedAt: new Date().toISOString()

    };

    b.status = val('visitStatus') === 'done'

        ? 'done'

        : 'waiting';

    saveBookings(bs);


    // Өвчтөнд мэдэгдэл илгээх

    if (b.status === 'done') {

        addNotification(

            b.patientKey || b.user.toLocaleLowerCase(),

            previousStatus === 'done'

                ? 'Үзлэгийн бичиг шинэчлэгдлээ'

                : 'Үзлэгийн бичиг бэлэн боллоо',

            `${user} эмч таны үзлэгийн дүгнэлт, онош болон зөвлөгөөг хадгаллаа.`,

            b.id

        );

    }

    toast('Үзлэгийн бичиг амжилттай хадгалагдлаа.');

    dashboard();

}


// ==========================================
// ШИНЭ: ӨВЧТӨНИЙ ҮЗЛЭГИЙН ТҮҮХ
// ==========================================

function history() {

    if (role !== 'patient') return;

    const bs = ownBookings().filter(b =>

        b.status === 'done' && b.medicalNote

    ).sort((a, b) =>

        (b.day + b.time).localeCompare(a.day + a.time)

    );

    set(`

        <section class="panel">

            <h2>📋 Миний үзлэгийн түүх</h2>

            <p class="muted">

                Өмнө үзүүлсэн эмчийн дүгнэлт,
                онош, зөвлөгөөгөө эндээс хараарай.

            </p>

            ${bs.map(b => `

                <div class="record">

                    <h3>

                        🩺 ${safe(b.specialty || b.doctor)}

                    </h3>

                    <p>Эмч: ${safe(b.doctor)}</p>

                    <p>Үзүүлсэн өдөр: ${safe(b.day)}</p>

                    ${statusBadge('done')}

                    <p>

                        <b>Онош:</b>

                        ${safe(b.medicalNote.diagnosis)}

                    </p>

                    ${b.medicalNote.followup ? `

                        <p>

                            Дахин үзүүлэх өдөр:

                            ${safe(b.medicalNote.followup)}

                        </p>

                    ` : ''}

                    <div class="actions">

                        <button onclick="viewNote(${b.id})">

                            Эмчийн бичиг харах

                        </button>

                        <button class="secondary"
                                onclick="rateDoctor(${b.id})">

                            ${b.rating
                                ? '⭐ Үнэлгээ засах'
                                : '⭐ Эмчийг үнэлэх'}

                        </button>

                    </div>

                </div>

            `).join('') ||

                '<p>Одоогоор дууссан үзлэг байхгүй байна.</p>'

            }

            <br>

            <button class="secondary"
                    onclick="home()">

                ← Нүүр

            </button>

        </section>

    `);

}


// ==========================================
// ЭМЧИЙН БИЧИГ ХАРАХ
// ==========================================

function viewNote(id) {

    if (role !== 'patient') return;

    const b = ownBookings().find(b =>

        b.id === id &&

        b.status === 'done' &&

        b.medicalNote

    );

    if (!b) return;

    const n = b.medicalNote;

    set(`

        <article class="medical-note">

            <div class="no-print">

                <button class="secondary"
                        onclick="history()">

                    ← Үзлэгийн түүх

                </button>

            </div>


            <div class="note-header">

                <img src="heart.webp" alt="">

                <h1>ЭНХ МЭНД</h1>

                <h2>Эмчийн үзлэгийн бичиг</h2>

                <p>Сургалтын жишээ — албан ёсны бичиг биш</p>

            </div>


            <p><b>Өвчтөн:</b> ${safe(b.fullname)}</p>

            <p><b>Нас:</b> ${safe(b.age)}</p>

            <p><b>Эмч:</b> ${safe(b.doctor)}</p>

            <p><b>Чиглэл:</b> ${safe(b.specialty || '—')}</p>

            <p><b>Үзлэгийн огноо:</b> ${safe(b.day)}</p>

            ${statusBadge('done')}


            <div class="note-section">

                <h3>Үзлэгийн дүгнэлт</h3>

                <p>${safe(n.conclusion)}</p>

            </div>

            <div class="note-section">

                <h3>Онош</h3>

                <p>${safe(n.diagnosis)}</p>

            </div>

            <div class="note-section prescription">

                <h3>💊 Эмийн жор</h3>

                <p>${safe(n.medicine || 'Жор бичээгүй.')}</p>

            </div>

            <div class="note-section">

                <h3>Эмчийн зөвлөгөө</h3>

                <p>${safe(n.advice)}</p>

            </div>

            <div class="note-section">

                <h3>Дахин үзүүлэх өдөр</h3>

                <p>${safe(n.followup || 'Товлоогүй')}</p>

            </div>

            <p class="muted">

                Шинэчилсэн:

                ${safe(
                    new Date(n.updatedAt)
                        .toLocaleString('mn-MN')
                )}

            </p>


            <div class="actions no-print">

                <button onclick="window.print()">

                    🖨 Хэвлэх / PDF хадгалах

                </button>

                <button class="secondary"
                        onclick="rateDoctor(${id})">

                    ⭐ Эмчийг үнэлэх

                </button>

            </div>

        </article>

    `);

}


// ==========================================
// ШИНЭ: ЭМИЙН ЖОРЫН ЖАГСААЛТ
// ==========================================

function prescriptions() {

    if (role !== 'patient') return;

    const bs = ownBookings().filter(b =>

        b.status === 'done' &&

        b.medicalNote?.medicine

    );

    set(`

        <section class="panel">

            <h2>💊 Миний эмийн жор</h2>

            ${bs.map(b => `

                <div class="record">

                    <h3>${safe(b.doctor)} эмч</h3>

                    <p>${safe(b.day)}</p>

                    <div class="note-section prescription">

                        <h3>Эмийн жор</h3>

                        <p>${safe(b.medicalNote.medicine)}</p>

                    </div>

                    <button onclick="viewNote(${b.id})">

                        Дэлгэрэнгүй харах

                    </button>

                </div>

            `).join('') ||

                '<p>Одоогоор эмчийн бичсэн жор байхгүй.</p>'

            }

            <br>

            <button class="secondary"
                    onclick="home()">

                ← Нүүр

            </button>

        </section>

    `);

}


// ==========================================
// ШИНЭ: МЭДЭГДЭЛ
// ==========================================

function addNotification(key, title, message, bookingId = null) {

    const ns = notifications();

    ns.unshift({

        id: crypto.randomUUID(),

        user: key,

        title,

        message,

        bookingId,

        date: new Date().toISOString(),

        read: false

    });

    saveData('enhNotifications', ns);

}


function showNotifications() {

    if (!currentAccount) return;

    const ns = notifications().filter(n =>

        n.user === currentAccount.key

    );

    set(`

        <section class="panel">

            <h2>🔔 Мэдэгдэл</h2>

            <button class="secondary"
                    onclick="markNotifications()">

                Бүгдийг уншсан болгох

            </button>

            <br><br>

            ${ns.map(n => `

                <div class="notification
                    ${n.read ? '' : 'unread'}">

                    <h3>${safe(n.title)}</h3>

                    <p>${safe(n.message)}</p>

                    <small>

                        ${safe(
                            new Date(n.date)
                                .toLocaleString('mn-MN')
                        )}

                    </small>

                    ${role === 'patient' &&
                        n.bookingId &&
                        ownBookings().some(b =>

                            b.id === n.bookingId &&

                            b.status === 'done' &&

                            b.medicalNote

                        ) ? `

                            <div class="actions">

                                <button onclick="viewNote(${n.bookingId})">

                                    Эмчийн бичиг харах

                                </button>

                            </div>

                        ` : ''}

                </div>

            `).join('') || '<p>Шинэ мэдэгдэл байхгүй.</p>'}

        </section>

    `);

}


function markNotifications() {

    if (!currentAccount) return;

    const ns = notifications();

    ns.forEach(n => {

        if (n.user === currentAccount.key) {

            n.read = true;

        }

    });

    saveData('enhNotifications', ns);

    renderNav();

    showNotifications();

}


// ==========================================
// ШИНЭ: ЭМЧИЙН ҮНЭЛГЭЭ
// ==========================================

function rateDoctor(id) {

    if (role !== 'patient') return;

    const b = ownBookings().find(b =>

        b.id === id && b.status === 'done'

    );

    if (!b) return;

    ratingValue = b.rating || 0;

    set(`

        <section class="panel login">

            <h2>⭐ Эмчийг үнэлэх</h2>

            <p>${safe(b.doctor)} эмч</p>

            <p>

                Үйлчилгээ танд хэр таалагдсан бэ?

            </p>

            <div class="stars" id="stars">

                ${[1, 2, 3, 4, 5].map(i => `

                    <button type="button"
                            aria-label="${i} од"
                            class="${i <= ratingValue
                                ? 'active' : ''}"
                            onclick="chooseRating(${i})">

                        ★

                    </button>

                `).join('')}

            </div>

            <p id="ratingText">

                ${ratingValue} / 5

            </p>

            <form onsubmit="saveRating(event,${id})">

                <label>Сэтгэгдэл (заавал биш)</label>

                <textarea id="review"
                          rows="4"
                          maxlength="500"
                          placeholder="Сэтгэгдлээ бичнэ үү...">${safe(
                              b.review
                          )}</textarea>

                <br><br>

                <button type="submit">

                    Үнэлгээ хадгалах

                </button>

                <button type="button"
                        class="secondary"
                        onclick="history()">

                    Буцах

                </button>

            </form>

        </section>

    `);

}


function chooseRating(value) {

    ratingValue = value;

    document.querySelectorAll('#stars button')
        .forEach((b, i) => {

            b.classList.toggle('active', i < value);

        });

    document.getElementById('ratingText').textContent =

        value + ' / 5';

}


function saveRating(e, id) {

    e.preventDefault();

    if (role !== 'patient') return;

    if (ratingValue < 1 || ratingValue > 5) {

        toast('Од сонгож үнэлгээ өгнө үү.');

        return;

    }

    const own = ownBookings().find(b =>

        b.id === id && b.status === 'done'

    );

    if (!own) return;

    const bs = read();

    const b = bs.find(b => b.id === id);

    b.rating = ratingValue;

    b.review = val('review');

    saveBookings(bs);

    toast('Үнэлгээ өгсөнд баярлалаа!');

    history();

}


// ==========================================
// ШИНЭ: ХУВИЙН МЭДЭЭЛЭЛ
// ==========================================

function profilePage() {

    if (!currentAccount) return;

    set(`

        <section class="panel login">

            <div class="profile-avatar">

                ${role === 'doctor' ? '🩺' : '👤'}

            </div>

            <h2 style="text-align:center">

                Миний бүртгэл

            </h2>

            <p class="tag">

                ${role === 'doctor' ? 'Эмч' : 'Өвчтөн'}

            </p>

            <form onsubmit="saveProfile(event)">

                <label>Нэвтрэх нэр</label>

                <input value="${safe(currentAccount.name)}"
                       readonly>

                <label>Харагдах нэр</label>

                <input id="displayName"
                       maxlength="80"
                       value="${safe(
                           currentAccount.displayName ||
                           currentAccount.name
                       )}"
                       required>

                <label>Утасны дугаар</label>

                <input id="profilePhone"
                       type="tel"
                       pattern="[0-9]{8}"
                       maxlength="8"
                       value="${safe(currentAccount.phone)}">

                <label>Имэйл хаяг</label>

                <input id="profileEmail"
                       type="email"
                       value="${safe(currentAccount.email)}">


                ${role === 'doctor' ? `

                    <label>Мэргэжлийн чиглэл</label>

                    <input value="${safe(
                        currentAccount.specialty
                    )}"
                           readonly>

                ` : ''}

                <br><br>

                <button type="submit">

                    💾 Мэдээлэл хадгалах

                </button>

            </form>

            <br>

            <button class="secondary"
                    onclick="passwordPage()">

                🔐 Нууц үг солих

            </button>

        </section>

    `);

}


function saveProfile(e) {

    e.preventDefault();

    if (!currentAccount) return;

    const all = accounts();

    const a = all.find(a =>

        a.key === currentAccount.key

    );

    if (!a) return;

    if (!val('displayName')) {

        toast('Нэрээ оруулна уу.');

        return;

    }

    a.displayName = val('displayName');

    a.phone = val('profilePhone');

    a.email = val('profileEmail');

    saveData('enhAccountsV3', all);

    currentAccount = a;

    toast('Хувийн мэдээлэл хадгалагдлаа.');

    profilePage();

}


// ==========================================
// НУУЦ ҮГ СОЛИХ
// ==========================================

function passwordPage() {

    if (!currentAccount) return;

    set(`

        <section class="panel login">

            <h2>🔐 Нууц үг солих</h2>

            <form onsubmit="changePassword(event)">

                <label>Одоогийн нууц үг</label>

                <input id="oldPassword"
                       type="password"
                       required>

                <label>Шинэ нууц үг</label>

                <input id="newPassword"
                       type="password"
                       minlength="4"
                       required>

                <label>Шинэ нууц үг давтах</label>

                <input id="repeatPassword"
                       type="password"
                       minlength="4"
                       required>

                <p class="error" id="passwordError"></p>

                <button type="submit">

                    Нууц үг шинэчлэх

                </button>

            </form>

            <br>

            <button class="secondary"
                    onclick="profilePage()">

                ← Буцах

            </button>

        </section>

    `);

}


async function changePassword(e) {

    e.preventDefault();

    if (!currentAccount) return;

    const old =
        document.getElementById('oldPassword').value;

    const next =
        document.getElementById('newPassword').value;

    const repeat =
        document.getElementById('repeatPassword').value;

    const err =
        document.getElementById('passwordError');

    try {

        if (

            await digest(old, currentAccount.salt)

                !== currentAccount.hash

        ) {

            err.textContent =
                'Одоогийн нууц үг буруу байна.';

            return;

        }

        if (next.length < 4 || next !== repeat) {

            err.textContent =
                'Шинэ нууц үгээ зөв давтаж оруулна уу.';

            return;

        }

        const all = accounts();

        const a = all.find(a =>

            a.key === currentAccount.key

        );

        if (!a) return;

        a.salt = crypto.randomUUID();

        a.hash = await digest(next, a.salt);

        saveData('enhAccountsV3', all);

        currentAccount = a;

        toast('Нууц үг амжилттай шинэчлэгдлээ.');

        profilePage();

    } catch (error) {

        err.textContent = error.message;

    }

}


// ==========================================
// ВЕБ САЙТЫГ ЭХЛҮҮЛЭХ
// ==========================================

start();

