// ========== تطبيق الرحيق المختوم – النسخة النهائية الكاملة ==========
// جميع الحقوق محفوظة – آمنة سلام الشكري 2026
// =====================================================================

// ---------- 1. إعداد Firebase ----------
let database;
try {
    firebase.initializeApp({
        databaseURL: "https://sealed-nectar-default-rtdb.asia-southeast1.firebasedatabase.app"
    });
    database = firebase.database();
    console.log("✅ Firebase connected");
} catch (e) {
    console.warn("⚠️ Firebase not available, proceeding without it");
    database = null;
}

// ---------- 2. بيانات التطبيق ----------
const appData = {
    currentUser: null,
    currentPage: 'groups',
    currentQuranPage: 1,
    testInProgress: false,
    testPaused: false,
    micPermission: false,
    speechSupported: 'webkitSpeechRecognition' in window || 'SpeechRecognition' in window,
    testData: {
        currentWordIndex: 0,
        totalWords: 0,
        correctWords: 0,
        incorrectWords: 0,
        startTime: null,
        words: [],
        pageText: '',
        pageNumber: 1,
        juzInfo: '',
        wordTimestamps: [],
        speakingRate: 0
    },
    joinedGroups: [],
    currentGroupChat: null,
    speechRecognition: null,
    isListening: false,
    correctionMode: 'moderate',
    testInterval: null,
    microphoneSensitivity: 5,
    groupsListener: null,
    chatListener: null
};

// ---------- 3. أسماء السور (للاستماع) ----------
const surahNames = [
    "الفاتحة", "البقرة", "آل عمران", "النساء", "المائدة", "الأنعام", "الأعراف", "الأنفال", "التوبة", "يونس",
    "هود", "يوسف", "الرعد", "إبراهيم", "الحجر", "النحل", "الإسراء", "الكهف", "مريم", "طه",
    "الأنبياء", "الحج", "المؤمنون", "النور", "الفرقان", "الشعراء", "النمل", "القصص", "العنكبوت", "الروم",
    "لقمان", "السجدة", "الأحزاب", "سبأ", "فاطر", "يس", "الصافات", "ص", "الزمر", "غافر",
    "فصلت", "الشورى", "الزخرف", "الدخان", "الجاثية", "الأحقاف", "محمد", "الفتح", "الحجرات", "ق",
    "الذاريات", "الطور", "النجم", "القمر", "الرحمن", "الواقعة", "الحديد", "المجادلة", "الحشر", "الممتحنة",
    "الصف", "الجمعة", "المنافقون", "التغابن", "الطلاق", "التحريم", "الملك", "القلم", "الحاقة", "المعارج",
    "نوح", "الجن", "المزمل", "المدثر", "القيامة", "الإنسان", "المرسلات", "النبأ", "النازعات", "عبس",
    "التكوير", "الانفطار", "المطففين", "الانشقاق", "البروج", "الطارق", "الأعلى", "الغاشية", "الفجر", "البلد",
    "الشمس", "الليل", "الضحى", "الشرح", "التين", "العلق", "القدر", "البينة", "الزلزلة", "العاديات",
    "القارعة", "التكاثر", "العصر", "الهمزة", "الفيل", "قريش", "الماعون", "الكوثر", "الكافرون", "النصر",
    "المسد", "الإخلاص", "الفلق", "الناس"
];

// ---------- 4. خريطة الصفحة -> السورة ----------
function pageToSurah(page) {
    if (page <= 1) return 1;
    if (page <= 2) return 2;
    if (page <= 50) return 2;
    if (page <= 77) return 3;
    if (page <= 106) return 4;
    if (page <= 128) return 5;
    if (page <= 151) return 6;
    if (page <= 177) return 7;
    if (page <= 187) return 8;
    if (page <= 208) return 9;
    if (page <= 221) return 10;
    if (page <= 235) return 11;
    if (page <= 249) return 12;
    if (page <= 255) return 13;
    if (page <= 262) return 14;
    if (page <= 267) return 15;
    if (page <= 282) return 16;
    if (page <= 293) return 17;
    if (page <= 305) return 18;
    if (page <= 312) return 19;
    if (page <= 322) return 20;
    if (page <= 332) return 21;
    if (page <= 342) return 22;
    if (page <= 350) return 23;
    if (page <= 359) return 24;
    if (page <= 367) return 25;
    if (page <= 377) return 26;
    if (page <= 385) return 27;
    if (page <= 396) return 28;
    if (page <= 404) return 29;
    if (page <= 411) return 30;
    if (page <= 415) return 31;
    if (page <= 418) return 32;
    if (page <= 428) return 33;
    if (page <= 434) return 34;
    if (page <= 440) return 35;
    if (page <= 446) return 36;
    if (page <= 453) return 37;
    if (page <= 458) return 38;
    if (page <= 467) return 39;
    if (page <= 477) return 40;
    if (page <= 482) return 41;
    if (page <= 489) return 42;
    if (page <= 495) return 43;
    if (page <= 499) return 44;
    if (page <= 502) return 45;
    if (page <= 506) return 46;
    if (page <= 511) return 47;
    if (page <= 515) return 48;
    if (page <= 518) return 49;
    if (page <= 520) return 50;
    if (page <= 523) return 51;
    if (page <= 525) return 52;
    if (page <= 528) return 53;
    if (page <= 531) return 54;
    if (page <= 534) return 55;
    if (page <= 537) return 56;
    if (page <= 542) return 57;
    if (page <= 545) return 58;
    if (page <= 549) return 59;
    if (page <= 551) return 60;
    if (page <= 553) return 61;
    if (page <= 554) return 62;
    if (page <= 556) return 63;
    if (page <= 558) return 64;
    if (page <= 560) return 65;
    if (page <= 562) return 66;
    if (page <= 564) return 67;
    if (page <= 566) return 68;
    if (page <= 568) return 69;
    if (page <= 570) return 70;
    if (page <= 572) return 71;
    if (page <= 573) return 72;
    if (page <= 575) return 73;
    if (page <= 576) return 74;
    if (page <= 577) return 75;
    if (page <= 578) return 76;
    if (page <= 579) return 77;
    if (page <= 580) return 78;
    if (page <= 581) return 79;
    if (page <= 582) return 80;
    if (page <= 583) return 81;
    if (page <= 584) return 82;
    if (page <= 585) return 83;
    if (page <= 586) return 84;
    if (page <= 587) return 85;
    if (page <= 588) return 86;
    if (page <= 589) return 87;
    if (page <= 590) return 88;
    if (page <= 591) return 89;
    if (page <= 592) return 90;
    if (page <= 593) return 91;
    if (page <= 594) return 92;
    if (page <= 595) return 93;
    if (page <= 596) return 94;
    if (page <= 597) return 95;
    if (page <= 598) return 96;
    if (page <= 599) return 97;
    if (page <= 600) return 98;
    if (page <= 601) return 99;
    if (page <= 602) return 100;
    if (page <= 603) return 101;
    return 114;
}

// ---------- 5. مشغل الصوت – محاكاة واقعية للصفحة ----------
function initAudioPlayers() {
    document.querySelectorAll('.btn-play').forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            const reciter = this.dataset.reciter;
            let pageInput, audioId, surahInfoId;
            if (reciter === 'husary') {
                pageInput = document.getElementById('page-husary');
                audioId = 'audio-husary';
                surahInfoId = 'surah-info-husary';
            } else if (reciter === 'minshawi') {
                pageInput = document.getElementById('page-minshawi');
                audioId = 'audio-minshawi';
                surahInfoId = 'surah-info-minshawi';
            } else if (reciter === 'abdulbasit') {
                pageInput = document.getElementById('page-abdulbasit');
                audioId = 'audio-abdulbasit';
                surahInfoId = 'surah-info-abdulbasit';
            }
            if (!pageInput) return;
            const page = Math.min(604, Math.max(1, parseInt(pageInput.value) || 1));
            pageInput.value = page;
            const surah = pageToSurah(page);
            const surahName = surahNames[surah - 1] || 'الفاتحة';
            document.getElementById(surahInfoId).textContent = `سورة ${surahName} (تبدأ من هذه الصفحة)`;

            let baseUrl = '';
            if (reciter === 'husary') baseUrl = 'https://download.quranicaudio.com/quran/mahmood_khaleel_al-husaree/';
            else if (reciter === 'minshawi') baseUrl = 'https://download.quranicaudio.com/quran/minshawy_murattal/';
            else if (reciter === 'abdulbasit') baseUrl = 'https://download.quranicaudio.com/quran/abdul_basit_murattal/';
            const surahNum = String(surah).padStart(3, '0');
            const audioEl = document.getElementById(audioId);
            if (!audioEl) return;
            audioEl.src = `${baseUrl}${surahNum}.mp3`;

            if (audioEl.paused) {
                document.querySelectorAll('audio').forEach(a => { if (a !== audioEl) a.pause(); });
                audioEl.play().catch(err => showNotification('❌ فشل تشغيل الصوت', 'error'));
                this.classList.add('playing');
                this.innerHTML = '<i class="fas fa-pause"></i>';
            } else {
                audioEl.pause();
                this.classList.remove('playing');
                this.innerHTML = '<i class="fas fa-play"></i>';
            }
            audioEl.onended = () => {
                this.classList.remove('playing');
                this.innerHTML = '<i class="fas fa-play"></i>';
            };
        });
    });
}

// ---------- 6. تحميل صفحات القرآن من API ----------
async function loadQuranPage(page) {
    if (!page || page < 1 || page > 604) {
        showNotification('رقم الصفحة من 1 إلى 604', 'warning');
        return false;
    }
    document.getElementById('page-loading').style.display = 'block';
    document.getElementById('quran-page-container').style.display = 'none';
    try {
        const res = await fetch(`https://api.alquran.cloud/v1/page/${page}/ar.quran-simple`);
        if (!res.ok) throw new Error();
        const data = await res.json();
        if (data.code === 200 && data.data?.ayahs) {
            let html = '';
            data.data.ayahs.forEach(ayah => {
                html += `<p class="quran-verse">${ayah.text} <span class="verse-number">${ayah.numberInSurah}</span></p>`;
            });
            const juz = Math.ceil(page / 20);
            const hizb = Math.ceil(page / 10);
            document.getElementById('quran-text').innerHTML = html;
            document.getElementById('page-number').textContent = `الصفحة ${page}`;
            document.getElementById('page-number-end').textContent = `الجزء ${juz} - الحزب ${hizb}`;
            document.getElementById('current-page').textContent = page;
            appData.currentQuranPage = page;
        }
    } catch (e) {
        document.getElementById('quran-text').innerHTML = '<p class="quran-verse">بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ <span class="verse-number">1</span></p>';
        document.getElementById('page-number-end').textContent = 'الجزء 1 - الحزب 1';
    }
    setTimeout(() => {
        document.getElementById('page-loading').style.display = 'none';
        document.getElementById('quran-page-container').style.display = 'block';
    }, 300);
    return true;
}

// ---------- 7. نظام تسجيل الدخول وإنشاء الحساب ----------
function initAuth() {
    const showRegister = document.getElementById('show-register');
    const showLogin = document.getElementById('show-login');
    const forgot = document.getElementById('forgot-password');
    if (showRegister) {
        showRegister.addEventListener('click', (e) => {
            e.preventDefault();
            document.getElementById('login-form').style.display = 'none';
            document.getElementById('register-form').style.display = 'block';
        });
    }
    if (showLogin) {
        showLogin.addEventListener('click', (e) => {
            e.preventDefault();
            document.getElementById('register-form').style.display = 'none';
            document.getElementById('login-form').style.display = 'block';
        });
    }
    if (forgot) {
        forgot.addEventListener('click', (e) => {
            e.preventDefault();
            showNotification('📧 تواصل مع الدعم: support@quranapp.com', 'info');
        });
    }

    const loginBtn = document.getElementById('login-btn');
    if (loginBtn) {
        loginBtn.addEventListener('click', (e) => {
            e.preventDefault();
            const username = document.getElementById('username').value.trim();
            const password = document.getElementById('password').value.trim();
            const remember = document.getElementById('remember').checked;
            if (!username || !password) {
                showNotification('❌ أدخل اسم المستخدم وكلمة المرور', 'warning');
                return;
            }
            const users = JSON.parse(localStorage.getItem('quranAppUsers') || '[]');
            let user = users.find(u => u.username === username && u.password === password);
            if (!user && username === 'demo' && password === '123456') {
                user = { id: 'demo', username: 'demo', password: '123456' };
            }
            if (user) {
                appData.currentUser = { id: user.id, name: user.username, level: 'مبتدئ' };
                if (remember) localStorage.setItem('quranAppUser', JSON.stringify(appData.currentUser));
                else sessionStorage.setItem('quranAppUser', JSON.stringify(appData.currentUser));

                document.getElementById('login-screen').style.display = 'none';
                const appScreen = document.getElementById('app-screen');
                appScreen.style.display = 'flex';
                appScreen.classList.add('active');
                document.getElementById('sidebar-username').textContent = user.username;

                loadGroupsFromFirebase();
                loadQuranPage(1);
                showNotification(`✅ مرحباً ${user.username}!`, 'success');
            } else {
                showNotification('❌ اسم مستخدم أو كلمة مرور غير صحيحة', 'error');
            }
        });
    }

    const registerBtn = document.getElementById('register-btn');
    if (registerBtn) {
        registerBtn.addEventListener('click', (e) => {
            e.preventDefault();
            const username = document.getElementById('reg-username').value.trim();
            const password = document.getElementById('reg-password').value.trim();
            const confirm = document.getElementById('reg-confirm').value.trim();
            if (!username || !password || !confirm) {
                showNotification('❌ املأ جميع الحقول', 'warning');
                return;
            }
            if (password !== confirm) {
                showNotification('❌ كلمة المرور غير متطابقة', 'error');
                return;
            }
            if (password.length < 6) {
                showNotification('❌ كلمة المرور 6 أحرف فأكثر', 'warning');
                return;
            }
            const users = JSON.parse(localStorage.getItem('quranAppUsers') || '[]');
            if (users.find(u => u.username === username)) {
                showNotification('❌ اسم المستخدم موجود', 'error');
                return;
            }
            users.push({ id: Date.now().toString(), username, password });
            localStorage.setItem('quranAppUsers', JSON.stringify(users));
            showNotification('✅ تم إنشاء الحساب! سجل دخولك الآن.', 'success');
            document.getElementById('register-form').style.display = 'none';
            document.getElementById('login-form').style.display = 'block';
            document.getElementById('reg-username').value = '';
            document.getElementById('reg-password').value = '';
            document.getElementById('reg-confirm').value = '';
        });
    }

    const saved = localStorage.getItem('quranAppUser') || sessionStorage.getItem('quranAppUser');
    if (saved) {
        try {
            const user = JSON.parse(saved);
            appData.currentUser = user;
            document.getElementById('login-screen').style.display = 'none';
            const appScreen = document.getElementById('app-screen');
            appScreen.style.display = 'flex';
            appScreen.classList.add('active');
            document.getElementById('sidebar-username').textContent = user.name;
            loadGroupsFromFirebase();
            loadQuranPage(1);
        } catch (e) {}
    }
}

// ---------- 8. المجموعات و Firebase ----------
function loadGroupsFromFirebase() {
    if (!database || !appData.currentUser) return;
    if (appData.groupsListener) appData.groupsListener.off();
    const groupsRef = database.ref('groups');
    appData.groupsListener = groupsRef.on('value', (snapshot) => {
        const data = snapshot.val() || {};
        const defaultGroups = ['الأجزاء الأولى', 'الأجزاء الوسطى', 'الأجزاء الأخيرة', 'مجموعة الأحكام'];
        let updates = {};
        defaultGroups.forEach(g => {
            if (!data[g]) {
                updates[g] = {
                    name: g,
                    description: getGroupDesc(g),
                    members: [],
                    messages: [{
                        id: 'welcome_' + Date.now(),
                        type: 'system',
                        text: `مرحباً بكم في مجموعة ${g}!`,
                        timestamp: new Date().toISOString()
                    }],
                    createdAt: new Date().toISOString(),
                    lastActivity: new Date().toISOString()
                };
            }
        });
        if (Object.keys(updates).length) groupsRef.update(updates);
        renderGroupsCards(data);
        updateJoinedGroupsList(data);
    });
}

function getGroupDesc(name) {
    const map = {
        'الأجزاء الأولى': 'لحفظة الأجزاء 1-10',
        'الأجزاء الوسطى': 'لحفظة الأجزاء 11-20',
        'الأجزاء الأخيرة': 'لحفظة الأجزاء 21-30',
        'مجموعة الأحكام': 'لمن يريد إتقان أحكام التلاوة'
    };
    return map[name] || name;
}

function renderGroupsCards(groupsData) {
    const container = document.getElementById('groups-container');
    if (!container) return;
    const groups = ['الأجزاء الأولى', 'الأجزاء الوسطى', 'الأجزاء الأخيرة', 'مجموعة الأحكام'];
    let html = '';
    groups.forEach(g => {
        const grp = groupsData[g] || { members: [], messages: [] };
        const members = (grp.members?.length || 0) + 5;
        const messages = grp.messages?.length || 0;
        html += `
            <div class="group-card" data-group="${g}">
                <div class="group-icon"><i class="fas fa-${g === 'الأجزاء الأولى' ? 'star' : g === 'الأجزاء الوسطى' ? 'adjust' : g === 'الأجزاء الأخيرة' ? 'moon' : 'gavel'}"></i></div>
                <h4>${g}</h4>
                <p class="group-desc">${getGroupDesc(g)}</p>
                <div class="group-stats">
                    <span><i class="fas fa-users"></i> ${members} عضو</span>
                    <span><i class="fas fa-comments"></i> ${messages} رسالة</span>
                </div>
                <button class="btn-join" data-group="${g}">انضم الآن</button>
            </div>
        `;
    });
    container.innerHTML = html;
    document.querySelectorAll('.btn-join').forEach(btn => {
        btn.addEventListener('click', (e) => { e.stopPropagation(); joinGroup(btn.dataset.group); });
    });
    document.querySelectorAll('.group-card').forEach(card => {
        card.addEventListener('click', (e) => {
            if (e.target.classList.contains('btn-join')) return;
            const group = card.dataset.group;
            if (appData.joinedGroups.some(g => g.name === group)) openGroupChat(group);
            else showNotification('انضم للمجموعة أولاً', 'info');
        });
    });
}

function joinGroup(groupName) {
    if (!appData.currentUser) return showNotification('سجل الدخول أولاً', 'warning');
    if (!database) {
        showNotification('قاعدة البيانات غير متصلة', 'error');
        return;
    }
    const groupRef = database.ref(`groups/${groupName}`);
    groupRef.once('value').then(snap => {
        const group = snap.val() || {};
        const members = group.members || [];
        if (members.some(m => m.id === appData.currentUser.id)) {
            showNotification('أنت منضم بالفعل', 'info');
            openGroupChat(groupName);
            return;
        }
        members.push({ id: appData.currentUser.id, name: appData.currentUser.name, joinDate: new Date().toISOString() });
        const messages = group.messages || [];
        messages.push({ id: 'msg_' + Date.now(), type: 'system', text: `انضم ${appData.currentUser.name} إلى المجموعة`, timestamp: new Date().toISOString() });
        groupRef.set({ ...group, members, messages, lastActivity: new Date().toISOString() });
        if (!appData.joinedGroups.some(g => g.name === groupName)) {
            appData.joinedGroups.push({ name: groupName, joinDate: new Date().toISOString() });
            localStorage.setItem('quranAppJoinedGroups', JSON.stringify(appData.joinedGroups));
        }
        showNotification(`✅ تم الانضمام إلى ${groupName}`, 'success');
        openGroupChat(groupName);
    });
}

function leaveGroup(groupName) {
    if (!confirm(`مغادرة ${groupName}؟`)) return;
    if (!database) return;
    const groupRef = database.ref(`groups/${groupName}`);
    groupRef.once('value').then(snap => {
        const group = snap.val() || {};
        group.members = (group.members || []).filter(m => m.id !== appData.currentUser.id);
        group.messages = group.messages || [];
        group.messages.push({ id: 'msg_' + Date.now(), type: 'system', text: `غادر ${appData.currentUser.name} المجموعة`, timestamp: new Date().toISOString() });
        groupRef.set(group);
        appData.joinedGroups = appData.joinedGroups.filter(g => g.name !== groupName);
        localStorage.setItem('quranAppJoinedGroups', JSON.stringify(appData.joinedGroups));
        if (appData.currentGroupChat === groupName) closeGroupChat();
        showNotification(`غادرت ${groupName}`, 'success');
    });
}

function updateJoinedGroupsList(groupsData) {
    const container = document.getElementById('groups-list');
    if (!container) return;
    container.innerHTML = '';
    if (appData.joinedGroups.length === 0) {
        container.innerHTML = '<p style="color: var(--gray-500); padding: 20px; text-align: center;">لم تنضم لأي مجموعة بعد</p>';
        return;
    }
    appData.joinedGroups.forEach(g => {
        const grp = groupsData?.[g.name];
        if (!grp) return;
        const item = document.createElement('div');
        item.className = 'group-item';
        item.innerHTML = `
            <div class="group-info">
                <h5>${g.name}</h5>
                <p>${grp.description || getGroupDesc(g.name)}</p>
            </div>
            <div>
                <button class="btn-chat" data-group="${g.name}"><i class="fas fa-comments"></i> دردشة</button>
                <button class="btn-leave" data-group="${g.name}"><i class="fas fa-sign-out-alt"></i> مغادرة</button>
            </div>
        `;
        container.appendChild(item);
    });
    document.querySelectorAll('.btn-chat').forEach(btn => {
        btn.addEventListener('click', (e) => { e.stopPropagation(); openGroupChat(btn.dataset.group); });
    });
    document.querySelectorAll('.btn-leave').forEach(btn => {
        btn.addEventListener('click', (e) => { e.stopPropagation(); leaveGroup(btn.dataset.group); });
    });
}

// ---------- 9. الدردشة الجماعية (مع اسم المرسل) ----------
function openGroupChat(groupName) {
    if (!appData.currentUser) return showNotification('سجل الدخول أولاً', 'warning');
    if (!database) return showNotification('قاعدة البيانات غير متصلة', 'error');
    if (appData.chatListener) appData.chatListener.off();
    appData.currentGroupChat = groupName;
    document.getElementById('chat-group-title').textContent = groupName;
    document.getElementById('chat-modal').classList.add('active');
    document.body.style.overflow = 'hidden';

    database.ref(`groups/${groupName}/messages`).once('value').then(snap => {
        const msgs = snap.val() || {};
        const msgsArray = Object.values(msgs).sort((a,b) => (a.timestamp || '').localeCompare(b.timestamp || ''));
        const container = document.getElementById('chat-messages');
        container.innerHTML = '';
        msgsArray.forEach(msg => addMessageToChat(msg));
        setTimeout(() => container.scrollTop = container.scrollHeight, 100);
    });

    database.ref(`groups/${groupName}`).once('value').then(snap => {
        const group = snap.val() || {};
        const total = (group.members?.length || 0) + 5;
        const online = Math.floor(total * 0.7);
        document.getElementById('chat-online-count').textContent = `${online} من ${total} متصل`;
    });

    appData.chatListener = database.ref(`groups/${groupName}/messages`).on('child_added', (snap) => {
        if (appData.currentGroupChat === groupName) {
            const msg = snap.val();
            const container = document.getElementById('chat-messages');
            if (!container.querySelector(`[data-message-id="${msg.id}"]`)) {
                addMessageToChat(msg);
                setTimeout(() => container.scrollTop = container.scrollHeight, 50);
            }
        }
    });

    document.getElementById('chat-input').focus();
}

function addMessageToChat(msg) {
    const container = document.getElementById('chat-messages');
    const div = document.createElement('div');
    div.setAttribute('data-message-id', msg.id || '');
    if (msg.type === 'system') {
        div.className = 'system-message';
        div.textContent = msg.text;
    } else {
        const isSent = msg.senderId === appData.currentUser?.id;
        div.className = `chat-message ${isSent ? 'sent' : 'received'}`;
        div.innerHTML = `
            <span class="message-sender">${msg.senderName || 'مستخدم'}</span>
            <div class="message-bubble">${msg.text}</div>
            <span class="message-time">${formatTime(msg.timestamp)}</span>
        `;
    }
    container.appendChild(div);
}

function sendGroupMessage() {
    const input = document.getElementById('chat-input');
    const text = input.value.trim();
    if (!text || !appData.currentGroupChat || !appData.currentUser || !database) return;
    const msg = {
        id: 'msg_' + Date.now() + '_' + Math.random().toString(36).substr(2, 6),
        type: 'user',
        text: text,
        senderId: appData.currentUser.id,
        senderName: appData.currentUser.name,
        timestamp: new Date().toISOString()
    };
    database.ref(`groups/${appData.currentGroupChat}/messages`).push().set(msg);
    database.ref(`groups/${appData.currentGroupChat}`).update({ lastActivity: new Date().toISOString() });
    input.value = '';
}

function closeGroupChat() {
    document.getElementById('chat-modal').classList.remove('active');
    document.body.style.overflow = 'auto';
    if (appData.chatListener) appData.chatListener.off();
    appData.currentGroupChat = null;
}

function formatTime(iso) {
    const d = new Date(iso);
    const diff = Math.floor((Date.now() - d) / 60000);
    if (diff < 1) return 'الآن';
    if (diff < 60) return `منذ ${diff} دقيقة`;
    return d.toLocaleTimeString('ar-EG', { hour: '2-digit', minute: '2-digit' });
}

// ---------- 10. التعرف الصوتي ----------
function initSpeechRecognition() {
    if (!appData.speechSupported) {
        showNotification('❌ متصفحك لا يدعم التعرف الصوتي', 'error');
        return;
    }
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    appData.speechRecognition = new SpeechRecognition();
    appData.speechRecognition.lang = 'ar';
    appData.speechRecognition.continuous = true;
    appData.speechRecognition.interimResults = false;
    appData.speechRecognition.maxAlternatives = 2;

    appData.speechRecognition.onstart = () => {
        appData.isListening = true;
        document.getElementById('listening-indicator').style.display = 'inline-flex';
        document.getElementById('test-status').textContent = '🎤 استمع...';
    };
    appData.speechRecognition.onresult = (event) => {
        if (!appData.testInProgress || appData.testPaused) return;
        for (let i = event.resultIndex; i < event.results.length; i++) {
            if (event.results[i].isFinal) {
                const spoken = event.results[i][0].transcript.trim();
                if (spoken) processSpokenText(spoken);
            }
        }
    };
    appData.speechRecognition.onerror = (e) => {
        if (e.error === 'not-allowed') {
            showNotification('❌ إذن الميكروفون مرفوض', 'error');
            appData.micPermission = false;
            document.getElementById('start-test-btn').disabled = true;
        }
    };
    appData.speechRecognition.onend = () => {
        appData.isListening = false;
        document.getElementById('listening-indicator').style.display = 'none';
        if (appData.testInProgress && !appData.testPaused && appData.micPermission) {
            try { appData.speechRecognition.start(); } catch (e) {}
        }
    };
}

async function requestMicrophonePermission() {
    if (!appData.speechSupported) {
        showNotification('❌ التعرف الصوتي غير مدعوم', 'error');
        return false;
    }
    try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        stream.getTracks().forEach(t => t.stop());
        appData.micPermission = true;
        showNotification('✅ الميكروفون جاهز', 'success');
        document.getElementById('start-test-btn').disabled = false;
        return true;
    } catch (err) {
        showNotification('❌ لا يمكن الوصول للميكروفون', 'error');
        appData.micPermission = false;
        return false;
    }
}

// ---------- 11. منطق اختبار الحفظ ----------
function alignSpokenWithExpected(spoken, expectedWords, startIndex) {
    const spokenWords = spoken.split(' ').filter(w => w.trim() !== '');
    if (spokenWords.length === 0) return 0;
    let matched = 0;
    for (let i = 0; i < spokenWords.length; i++) {
        if (startIndex + i >= expectedWords.length) break;
        const expected = expectedWords[startIndex + i].text;
        const similarity = calculateSimilarity(spokenWords[i], expected);
        if (similarity >= getThreshold()) matched++;
        else break;
    }
    return matched;
}

function calculateSimilarity(s1, s2) {
    const normalize = (s) => {
        return s
            .replace(/[ًٌٍَُِّْ]/g, '')
            .replace(/[إأآا]/g, 'ا')
            .replace(/[ؤئء]/g, 'ء')
            .replace(/[ة]/g, 'ه')
            .replace(/[ى]/g, 'ي')
            .replace(/\s+/g, ' ')
            .trim();
    };
    const a = normalize(s1), b = normalize(s2);
    if (a === b) return 1.0;
    if (a.includes(b) || b.includes(a)) return 0.8;
    let matches = 0;
    for (let i = 0; i < Math.min(a.length, b.length); i++) {
        if (a[i] === b[i]) matches++;
    }
    return matches / Math.max(a.length, b.length);
}

function getThreshold() {
    const mode = document.getElementById('correction-mode').value;
    return { strict: 0.7, moderate: 0.55, lenient: 0.4 }[mode] || 0.55;
}

function processSpokenText(spoken) {
    const startIdx = appData.testData.currentWordIndex;
    if (startIdx >= appData.testData.totalWords) return;
    const expectedWords = appData.testData.words;
    const numMatched = alignSpokenWithExpected(spoken, expectedWords, startIdx);
    if (numMatched > 0) {
        const spokenWords = spoken.split(' ').filter(w => w.trim() !== '');
        for (let i = 0; i < numMatched; i++) {
            const idx = startIdx + i;
            const wordData = expectedWords[idx];
            if (!wordData.isRevealed) {
                const spokenWord = spokenWords[i] || wordData.text;
                const similarity = calculateSimilarity(spokenWord, wordData.text);
                revealWord(idx, true, spokenWord, similarity);
            }
        }
        appData.testData.currentWordIndex += numMatched;
        updateNextCurrentWord();
    } else {
        showNotification('🗣️ لم نتمكن من مطابقة القراءة، حاول مجدداً', 'warning');
    }
    updateTestStatistics();
    if (appData.testData.currentWordIndex >= appData.testData.totalWords) {
        setTimeout(() => finishTest(false), 800);
    }
}

function revealWord(index, isCorrect, spoken, similarity = 1) {
    const el = document.querySelector(`[data-word-index="${index}"]`);
    const word = appData.testData.words[index];
    if (!el || !word || word.isRevealed) return;
    word.isRevealed = true;
    word.isCorrect = isCorrect;
    word.userSpoken = spoken;
    if (isCorrect) {
        appData.testData.correctWords++;
        el.classList.add('correct');
        el.classList.remove('current');
        el.style.opacity = '1';
        document.getElementById('current-word-display').textContent = word.text;
        document.getElementById('current-accuracy').textContent = Math.round(similarity * 100) + '%';
    } else {
        appData.testData.incorrectWords++;
        el.classList.add('incorrect');
        el.classList.remove('current');
        el.style.opacity = '1';
        document.getElementById('current-word-display').textContent = word.text + ' ❌';
        document.getElementById('current-accuracy').textContent = Math.round(similarity * 100) + '%';
        showNotification(`❌ النطق: "${spoken}"`, 'error');
    }
    updateProgressBar();
    calculateSpeakingRate();
}

function updateNextCurrentWord() {
    if (appData.testData.currentWordIndex < appData.testData.totalWords) {
        const nextEl = document.querySelector(`[data-word-index="${appData.testData.currentWordIndex}"]`);
        document.querySelectorAll('.word-highlight.current').forEach(el => el.classList.remove('current'));
        if (nextEl) {
            nextEl.classList.add('current');
            nextEl.style.opacity = '0.4';
        }
    }
}

function updateProgressBar() {
    const p = ((appData.testData.correctWords + appData.testData.incorrectWords) / appData.testData.totalWords) * 100;
    document.getElementById('overall-progress').style.width = p + '%';
    document.getElementById('progress-text').textContent = Math.round(p) + '%';
}

function calculateSpeakingRate() {
    if (appData.testData.wordTimestamps.length < 2) return;
    const first = appData.testData.wordTimestamps[0].time;
    const last = appData.testData.wordTimestamps[appData.testData.wordTimestamps.length - 1].time;
    const sec = (last - first) / 1000;
    appData.testData.speakingRate = sec > 0 ? Math.round((appData.testData.wordTimestamps.length / sec) * 60) : 0;
}

function startTest() {
    if (!appData.testData.pageText) return showNotification('حمّل صفحة أولاً', 'warning');
    if (!appData.micPermission) {
        requestMicrophonePermission().then(granted => { if (granted) startTest(); });
        return;
    }
    appData.testInProgress = true;
    appData.testPaused = false;
    appData.testData.startTime = new Date();
    appData.testData.currentWordIndex = 0;
    appData.testData.correctWords = 0;
    appData.testData.incorrectWords = 0;
    appData.testData.wordTimestamps = [];
    document.getElementById('start-test-btn').disabled = true;
    document.getElementById('pause-test-btn').disabled = false;
    document.getElementById('stop-test-btn').disabled = false;
    document.getElementById('test-stats').style.display = 'block';
    document.getElementById('test-status').textContent = '🎤 قيد التشغيل...';
    document.querySelectorAll('.word-highlight').forEach(el => {
        el.style.opacity = '0';
        el.classList.remove('correct', 'incorrect', 'current');
    });
    const firstEl = document.querySelector('[data-word-index="0"]');
    if (firstEl) {
        firstEl.classList.add('current');
        firstEl.style.opacity = '0.4';
    }
    if (appData.speechSupported && appData.speechRecognition) {
        try { appData.speechRecognition.start(); } catch (e) {}
    }
    startTestTimer();
    showNotification('🚀 ابدأ القراءة...', 'success');
}

function pauseTest() {
    if (!appData.testInProgress) return;
    appData.testPaused = !appData.testPaused;
    if (appData.testPaused) {
        document.getElementById('pause-test-btn').innerHTML = '<i class="fas fa-play"></i> استئناف';
        document.getElementById('test-status').textContent = '⏸ متوقف مؤقتاً';
        if (appData.speechRecognition && appData.isListening) appData.speechRecognition.stop();
    } else {
        document.getElementById('pause-test-btn').innerHTML = '<i class="fas fa-pause"></i> إيقاف مؤقت';
        document.getElementById('test-status').textContent = '🎤 قيد التشغيل...';
        if (appData.speechSupported && appData.speechRecognition && appData.micPermission) {
            try { appData.speechRecognition.start(); } catch (e) {}
        }
    }
}

function stopTest() { if (appData.testInProgress) finishTest(true); }

function finishTest(stopped) {
    appData.testInProgress = false;
    appData.testPaused = false;
    if (appData.speechRecognition && appData.isListening) appData.speechRecognition.stop();
    if (appData.testInterval) clearInterval(appData.testInterval);
    document.getElementById('start-test-btn').disabled = false;
    document.getElementById('pause-test-btn').disabled = true;
    document.getElementById('stop-test-btn').disabled = true;
    document.getElementById('listening-indicator').style.display = 'none';
    document.getElementById('test-status').textContent = stopped ? '🛑 تم الإيقاف' : '🏁 تم الانتهاء';
    showNotification(stopped ? 'تم إيقاف الاختبار' : 'أحسنت! 🎉', stopped ? 'info' : 'success');
    showDetailedFeedback();
}

function resetTestUI() {
    appData.testData.currentWordIndex = 0;
    appData.testData.correctWords = 0;
    appData.testData.incorrectWords = 0;
    appData.testData.startTime = null;
    appData.testData.wordTimestamps = [];
    appData.testData.speakingRate = 0;
    document.getElementById('test-status').textContent = '⚪ جاهز';
    document.getElementById('current-word-display').textContent = '---';
    document.getElementById('current-accuracy').textContent = '0%';
    document.getElementById('overall-progress').style.width = '0%';
    document.getElementById('progress-text').textContent = '0%';
    document.getElementById('listening-indicator').style.display = 'none';
    document.getElementById('start-test-btn').disabled = !appData.micPermission;
    document.getElementById('pause-test-btn').disabled = true;
    document.getElementById('stop-test-btn').disabled = true;
    document.getElementById('test-stats').style.display = 'none';
    document.querySelectorAll('.word-highlight').forEach(el => {
        el.style.opacity = '0';
        el.classList.remove('correct', 'incorrect', 'current');
    });
    const firstEl = document.querySelector('[data-word-index="0"]');
    if (firstEl) {
        firstEl.classList.add('current');
        firstEl.style.opacity = '0.4';
    }
    appData.testInProgress = false;
    appData.testPaused = false;
}

function startTestTimer() {
    if (appData.testInterval) clearInterval(appData.testInterval);
    appData.testInterval = setInterval(() => {
        if (appData.testInProgress && !appData.testPaused) updateTestStatistics();
    }, 1000);
}

function updateTestStatistics() {
    if (!appData.testData.startTime) return;
    const elapsed = Math.floor((Date.now() - appData.testData.startTime) / 1000);
    const mins = Math.floor(elapsed / 60), secs = elapsed % 60;
    const total = appData.testData.correctWords + appData.testData.incorrectWords;
    const acc = total > 0 ? Math.round((appData.testData.correctWords / total) * 100) : 0;
    document.getElementById('accuracy-stat').textContent = acc + '%';
    document.getElementById('correct-words').textContent = appData.testData.correctWords + '/' + total;
    document.getElementById('incorrect-words').textContent = appData.testData.incorrectWords;
    document.getElementById('time-elapsed').textContent = `${mins.toString().padStart(2,'0')}:${secs.toString().padStart(2,'0')}`;
    document.getElementById('reading-speed').textContent = appData.testData.speakingRate + ' ك/د';
    document.getElementById('current-accuracy').textContent = acc + '%';
    let level = 'مبتدئ';
    if (acc >= 80) level = 'متميز';
    else if (acc >= 60) level = 'جيد جداً';
    else if (acc >= 40) level = 'جيد';
    else if (acc >= 20) level = 'مقبول';
    document.getElementById('performance-level').textContent = level;
}

function showDetailedFeedback() {
    const total = appData.testData.correctWords + appData.testData.incorrectWords;
    const acc = total > 0 ? Math.round((appData.testData.correctWords / total) * 100) : 0;
    let feedback = '';
    if (acc >= 70) feedback = '<strong>🌟 حفظ ممتاز</strong><br>أنت في الطريق الصحيح.';
    else if (acc >= 50) feedback = '<strong>📘 أداء جيد</strong><br>راجع الكلمات الخاطئة.';
    else if (acc >= 30) feedback = '<strong>📖 يحتاج مراجعة</strong><br>كرر قراءة الصفحة.';
    else feedback = '<strong>🔄 مزيد من التدريب</strong><br>استمع ثم حاول مجدداً.';
    document.getElementById('detailed-feedback').innerHTML = feedback;
}

// ---------- 12. تحميل صفحة الاختبار ----------
async function loadTestPage() {
    const page = parseInt(document.getElementById('page-input-test').value);
    if (!page || page < 1 || page > 604) return showNotification('أدخل رقم صفحة صحيح', 'warning');
    const btn = document.getElementById('load-page-btn');
    btn.disabled = true;
    btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> جاري...';
    try {
        await loadQuranPage(page);
        const verses = document.querySelectorAll('.quran-verse');
        let full = '';
        verses.forEach(v => {
            let txt = v.textContent.replace(/[٠-٩]/g, '').replace(/\d+/g, '').trim();
            full += txt + ' ';
        });
        full = full.replace(/\s+/g, ' ').trim();
        appData.testData.pageText = full;
        appData.testData.pageNumber = page;
        appData.testData.juzInfo = document.getElementById('page-number-end').textContent;
        document.getElementById('test-page-number').textContent = `الصفحة ${page}`;
        document.getElementById('test-juz-info').textContent = appData.testData.juzInfo;
        prepareTestText(full);
        showNotification(`✅ تم تحميل الصفحة ${page}`, 'success');
        document.getElementById('start-test-btn').disabled = !appData.micPermission;
        resetTestUI();
    } catch (e) {
        showNotification('❌ فشل التحميل', 'error');
    } finally {
        btn.disabled = false;
        btn.innerHTML = 'تحميل';
    }
}

function prepareTestText(text) {
    const container = document.getElementById('test-text-container');
    container.innerHTML = '';
    const words = text.split(' ').filter(w => w.trim() !== '');
    appData.testData.words = words.map((w,i) => ({ text: w, index: i, isRevealed: false, isCorrect: null, timestamp: null }));
    appData.testData.totalWords = words.length;
    appData.testData.currentWordIndex = 0;
    words.forEach((w,i) => {
        const span = document.createElement('span');
        span.className = 'word-highlight';
        span.dataset.wordIndex = i;
        span.textContent = w;
        span.style.opacity = '0';
        container.appendChild(span);
        container.appendChild(document.createTextNode(' '));
    });
    const firstEl = document.querySelector('[data-word-index="0"]');
    if (firstEl) {
        firstEl.classList.add('current');
        firstEl.style.opacity = '0.4';
    }
}

// ---------- 13. المساعد الذكي ----------
function initAI() {
    const sendBtn = document.getElementById('ai-send-btn');
    const input = document.getElementById('ai-input');
    const container = document.getElementById('ai-messages');
    sendBtn.addEventListener('click', () => {
        const text = input.value.trim();
        if (!text) return;
        const userMsg = document.createElement('div');
        userMsg.className = 'message user';
        userMsg.innerHTML = `<div class="bubble">${text}</div><span class="time">الآن</span>`;
        container.appendChild(userMsg);
        container.scrollTop = container.scrollHeight;
        input.value = '';
        setTimeout(() => {
            const replies = [
                '🎯 خصص 15 دقيقة يومياً للحفظ.',
                '📖 استمع للآية قبل الحفظ.',
                '🔄 راجع المحفوظ أولاً بأول.',
                '🤲 الدعاء يسهل الحفظ.',
                '✍️ كتابة الآيات تثبت الحفظ.',
                '🎙️ سجل صوتك واستمع إليه.'
            ];
            const reply = replies[Math.floor(Math.random() * replies.length)];
            const assistantMsg = document.createElement('div');
            assistantMsg.className = 'message assistant';
            assistantMsg.innerHTML = `<div class="bubble">${reply}</div><span class="time">الآن</span>`;
            container.appendChild(assistantMsg);
            container.scrollTop = container.scrollHeight;
        }, 600);
    });
    input.addEventListener('keypress', (e) => { if (e.key === 'Enter') sendBtn.click(); });
}

// ---------- 14. الإعدادات ----------
function initSettings() {
    const changeNameBtn = document.getElementById('change-name-btn');
    if (changeNameBtn) {
        changeNameBtn.addEventListener('click', () => {
            if (!appData.currentUser) return;
            const newName = prompt('الاسم الجديد:', appData.currentUser.name);
            if (newName && newName.trim()) {
                appData.currentUser.name = newName.trim();
                document.getElementById('sidebar-username').textContent = newName.trim();
                localStorage.setItem('quranAppUser', JSON.stringify(appData.currentUser));
                showNotification('✅ تم تغيير الاسم', 'success');
            }
        });
    }
    const micSensitivity = document.getElementById('microphone-sensitivity');
    if (micSensitivity) {
        micSensitivity.addEventListener('input', (e) => {
            appData.microphoneSensitivity = e.target.value;
            localStorage.setItem('quranAppMicSensitivity', e.target.value);
        });
        const saved = localStorage.getItem('quranAppMicSensitivity');
        if (saved) {
            appData.microphoneSensitivity = parseInt(saved);
            micSensitivity.value = saved;
        }
    }
}

// ---------- 15. القائمة الجانبية ----------
function initSidebar() {
    const menuToggle = document.getElementById('menu-toggle');
    const closeSidebar = document.getElementById('close-sidebar');
    const overlay = document.getElementById('sidebar-overlay');
    const sidebar = document.getElementById('sidebar');
    const logoutBtn = document.getElementById('logout-btn');

    if (menuToggle) {
        menuToggle.addEventListener('click', () => {
            if (!appData.currentUser) return;
            sidebar.classList.add('active');
            overlay.classList.add('active');
        });
    }
    if (closeSidebar) {
        closeSidebar.addEventListener('click', () => {
            sidebar.classList.remove('active');
            overlay.classList.remove('active');
        });
    }
    if (overlay) {
        overlay.addEventListener('click', () => {
            sidebar.classList.remove('active');
            overlay.classList.remove('active');
        });
    }

    document.querySelectorAll('.nav-item').forEach(item => {
        item.addEventListener('click', function(e) {
            e.preventDefault();
            if (!appData.currentUser) return;
            const page = this.dataset.page;
            document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
            const targetPage = document.getElementById(page + '-page');
            if (targetPage) targetPage.classList.add('active');
            document.querySelectorAll('.nav-item').forEach(i => i.classList.remove('active'));
            this.classList.add('active');
            const titleEl = document.querySelector('.app-title');
            if (titleEl) titleEl.textContent = this.innerText.trim();
            sidebar.classList.remove('active');
            overlay.classList.remove('active');
        });
    });

    if (logoutBtn) {
        logoutBtn.addEventListener('click', () => {
            if (!appData.currentUser) return;
            if (confirm('تسجيل الخروج؟')) {
                localStorage.removeItem('quranAppUser');
                sessionStorage.removeItem('quranAppUser');
                appData.currentUser = null;
                if (appData.groupsListener) appData.groupsListener.off();
                document.getElementById('app-screen').style.display = 'none';
                document.getElementById('app-screen').classList.remove('active');
                document.getElementById('login-screen').style.display = 'flex';
                showNotification('تم تسجيل الخروج', 'success');
            }
        });
    }
}

// ---------- 16. الإشعارات ----------
function showNotification(msg, type = 'info') {
    const area = document.getElementById('notification-area');
    const notif = document.createElement('div');
    notif.className = `notification ${type}`;
    notif.innerHTML = `<i class="fas ${type==='success'?'fa-check-circle':type==='error'?'fa-exclamation-circle':type==='warning'?'fa-exclamation-triangle':'fa-info-circle'}"></i>
                       <p>${msg}</p>
                       <button class="notification-close"><i class="fas fa-times"></i></button>`;
    area.appendChild(notif);
    notif.querySelector('.notification-close').addEventListener('click', () => notif.remove());
    setTimeout(() => notif.remove(), 4000);
}

// ---------- 17. تهيئة الأحداث ----------
function initEvents() {
    document.getElementById('prev-page').addEventListener('click', () => {
        if (!appData.currentUser) return;
        if (appData.currentQuranPage > 1) loadQuranPage(appData.currentQuranPage - 1);
    });
    document.getElementById('next-page').addEventListener('click', () => {
        if (!appData.currentUser) return;
        if (appData.currentQuranPage < 604) loadQuranPage(appData.currentQuranPage + 1);
    });
    document.getElementById('jump-btn').addEventListener('click', () => {
        if (!appData.currentUser) return;
        const p = parseInt(document.getElementById('jump-to-page').value);
        if (p && p >=1 && p<=604) loadQuranPage(p);
        else showNotification('رقم غير صحيح', 'warning');
    });
    document.getElementById('jump-to-page').addEventListener('keypress', (e) => {
        if (e.key === 'Enter' && appData.currentUser) document.getElementById('jump-btn').click();
    });

    document.getElementById('load-page-btn').addEventListener('click', () => { if (appData.currentUser) loadTestPage(); });
    document.getElementById('page-input-test').addEventListener('keypress', (e) => { if (e.key === 'Enter' && appData.currentUser) loadTestPage(); });
    document.getElementById('request-mic-btn').addEventListener('click', () => { if (appData.currentUser) requestMicrophonePermission(); });
    document.getElementById('start-test-btn').addEventListener('click', () => { if (appData.currentUser) startTest(); });
    document.getElementById('pause-test-btn').addEventListener('click', () => { if (appData.currentUser) pauseTest(); });
    document.getElementById('stop-test-btn').addEventListener('click', () => { if (appData.currentUser) stopTest(); });
    document.getElementById('reset-test-btn').addEventListener('click', () => { if (appData.currentUser) resetTestUI(); });
    document.getElementById('correction-mode').addEventListener('change', (e) => { appData.correctionMode = e.target.value; });

    document.getElementById('chat-send').addEventListener('click', () => { if (appData.currentUser) sendGroupMessage(); });
    document.getElementById('chat-input').addEventListener('keypress', (e) => { if (e.key === 'Enter' && appData.currentUser) sendGroupMessage(); });
    document.getElementById('close-chat').addEventListener('click', closeGroupChat);
}

// ---------- 18. بدء التطبيق ----------
window.onload = function() {
    initAuth();
    initSidebar();
    initAudioPlayers();
    initAI();
    initSettings();
    initEvents();
    initSpeechRecognition();
    const savedJoined = localStorage.getItem('quranAppJoinedGroups');
    if (savedJoined) {
        try { appData.joinedGroups = JSON.parse(savedJoined); } catch(e) {}
    }
};