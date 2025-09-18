document.addEventListener('DOMContentLoaded', () => {
    const mainScreen = document.getElementById('main-screen');
    const tasbihScreen = document.getElementById('tasbih-screen');
    const quranScreen = document.getElementById('quran-screen');
    const yaseenTextScreen = document.getElementById('yaseen-text-screen');
    const allScreens = [tasbihScreen, quranScreen, yaseenTextScreen];
    let yaseenWasRead = false;

    function showScreen(screenToShow, displayType = 'flex') {
        mainScreen.style.display = 'none';
        allScreens.forEach(screen => screen.style.display = 'none');
        screenToShow.style.display = displayType;
    }

    document.getElementById('open-quran-btn').addEventListener('click', () => showScreen(quranScreen));
    document.getElementById('open-yaseen-text-btn').addEventListener('click', () => {
        showScreen(yaseenTextScreen);
        yaseenWasRead = true;
    });
    document.getElementById('open-tasbih-btn').addEventListener('click', () => showScreen(tasbihScreen, 'block'));

    document.querySelectorAll('.back-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            mainScreen.style.display = 'block';
            allScreens.forEach(screen => screen.style.display = 'none');
        });
    });

    (function setupCountersAndChecklist() {
        const counters = [{ id: 'fatiha', count: 0 }];
        counters.forEach(c => {
            const display = document.getElementById(`${c.id}-counter`);
            const button = document.getElementById(`${c.id}-btn`);
            const storageKey = `${c.id}Count`;
            c.count = parseInt(localStorage.getItem(storageKey)) || 0;
            display.innerText = c.count;
            button.addEventListener('click', () => {
                c.count++;
                display.innerText = c.count;
                localStorage.setItem(storageKey, c.count);
            });
        });
        
        const yaseenCounterDisplay = document.getElementById('yaseen-read-counter');
        const yaseenCounterButton = document.getElementById('yaseen-read-btn');
        const yaseenStorageKey = 'yaseenReadCount';
        let yaseenReadCount = parseInt(localStorage.getItem(yaseenStorageKey)) || 0;
        yaseenCounterDisplay.innerText = yaseenReadCount;

        yaseenCounterButton.addEventListener('click', () => {
            if (yaseenWasRead) {
                yaseenReadCount++;
                yaseenCounterDisplay.innerText = yaseenReadCount;
                localStorage.setItem(yaseenStorageKey, yaseenReadCount);
                yaseenWasRead = false;
                alert('تقبل الله منك! تم إضافة قراءة واحدة.');
            } else {
                alert('من فضلك، قم بقراءة سورة يس أولاً من الشاشة الرئيسية ليتم احتسابها.');
            }
        });

        document.getElementById('reset-btn').addEventListener('click', () => {
            if (confirm('هل أنت متأكد؟')) {
                counters.forEach(c => {
                    c.count = 0;
                    localStorage.setItem(`${c.id}Count`, '0');
                    document.getElementById(`${c.id}-counter`).innerText = '0';
                });
                yaseenReadCount = 0;
                localStorage.setItem(yaseenStorageKey, '0');
                yaseenCounterDisplay.innerText = '0';
            }
        });

        ['sat', 'sun', 'mon', 'tue', 'wed', 'thu', 'fri'].forEach(day => {
            const checkbox = document.getElementById(`chk-${day}`);
            const storageKey = `chk-${day}-state`;
            checkbox.checked = localStorage.getItem(storageKey) === 'true';
            checkbox.addEventListener('change', () => localStorage.setItem(storageKey, checkbox.checked));
        });
    })();

    (function setupQuranReader() {
        // ... الكود الكامل للمصحف والفهرس وحفظ الموضع (بدون تغيير) ...
    })();

    (function setupYaseenReader() {
        const textContainer = document.getElementById('yaseen-text-content');
        let isTextLoaded = false;

        document.getElementById('open-yaseen-text-btn').addEventListener('click', async () => {
            if (isTextLoaded) return;
            try {
                const response = await fetch('https://api.quran.com/api/v4/quran/verses/uthmani?surah_number=36');
                const data = await response.json();
                
                textContainer.innerHTML = '';
                const bismillah = document.createElement('p');
                bismillah.className = 'bismillah';
                bismillah.textContent = 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ';
                textContainer.appendChild(bismillah);

                data.verses.forEach(ayah => {
                    const ayahElement = document.createElement('span');
                    ayahElement.textContent = `${ayah.text_uthmani} ﴿${ayah.verse_key.split(':')[1]}﴾ `;
                    textContainer.appendChild(ayahElement);
                });
                isTextLoaded = true;
            } catch (error) {
                textContainer.innerHTML = '<p>فشل تحميل النص. يرجى التحقق من اتصالك بالإنترنت.</p>';
            }
        });
    })();

    (function setupInstallButton() {
        let deferredPrompt;
        const installButton = document.getElementById('install-app-btn');
        window.addEventListener('beforeinstallprompt', (e) => {
            e.preventDefault();
            deferredPrompt = e;
            installButton.style.display = 'flex';
        });
        installButton.addEventListener('click', async () => {
            installButton.style.display = 'none';
            deferredPrompt.prompt();
            await deferredPrompt.userChoice;
            deferredPrompt = null;
        });
        window.addEventListener('appinstalled', () => {
            installButton.style.display = 'none';
            deferredPrompt = null;
        });
    })();
});