'use strict';
const APP_VERSION='1.0.0';
const I18N={
en:{
'tab.home':'Home','tab.contacts':'Contacts','tab.settings':'Settings','tab.profile':'Profile',
'who.subscriber':'Anonymous',
'home.create':'Create call','home.or':'or join with a link','home.joinPh':'Paste call link or ID','home.join':'Join','home.privacy':'How DIRECT handles privacy',
'contacts.title':'Contacts','contacts.searchPh':'Search in DIRECT','contacts.clearSearch':'Clear search','contacts.global':'Global DIRECT search','contacts.saved':'Saved contacts','contacts.empty':'No contacts yet. Find a nickname above, or call someone — they are added automatically.','contacts.login':'Log in on the Profile tab to search people and keep contacts.','contacts.add':'Add','contacts.added':'Saved','contacts.call':'Video call','contacts.audioCall':'Audio call','contacts.edit':'Edit contact','contacts.remove':'Remove contact','contacts.noResults':'Nothing found.',
'presence.online':'Online','presence.lastSeen':{f:'Last seen {time}',m:'Last seen {time}',n:'Last seen {time}'},'presence.never':'No visits yet',
'time.now':'just now','time.min':'{n} min ago','time.hour':'{n} h ago','time.day':'{n} d ago',
'card.call':'Call','card.audioCall':'Audio call','card.edit':'Edit contact','card.remove':'Remove contact','card.add':'Add to contacts','card.custom':'Your version','card.name':'Name in your contacts','card.nameHint':'Only you see this name and photo. Leave the field empty to use the profile name.','card.photoChoose':'Choose photo','card.editPhoto':'Edit photo','card.photoReset':'Use profile photo','card.save':'Save','card.cancel':'Cancel','card.saved':'Contact updated','card.history':'Call history','card.noHistory':'No calls yet.','card.profileName':'Profile name: {name}',
'card.profilePhoto':'Profile photo','card.profilePhotoSub':'How @{nick} looks to everyone','card.yourPhoto':'Your photo','card.viewPhoto':'View photo',
'card.expand':'Show square photo','card.collapse':'Show wide photo','card.pullHint':'Pull down for 1:1','card.expandHint':'Click the photo or scroll up','card.zoomIn':'Show full size','card.zoomOut':'Reduce photo',
'pv.close':'Close',
'ed.title':'Adjust photo','ed.hint':'Drag to move · pinch or scroll to zoom','ed.zoom':'Zoom','ed.rotate':'Rotation','ed.mirrorH':'Mirror','ed.mirrorV':'Flip','ed.grid':'Grid','ed.round':'Round','ed.reset':'Reset','ed.cancel':'Cancel','ed.apply':'Apply','ed.left':'Rotate left 90°','ed.right':'Rotate right 90°',
'confirm.removeTitle':'Remove contact?','confirm.removeText':'{name} will disappear from your list. Call history is kept and comes back if you add this contact again.','confirm.remove':'Remove','confirm.cancel':'Cancel',
'hist.completed':'Completed','hist.missed':'Missed','hist.declined':'Declined','hist.cancelled':'Cancelled',
'incoming.label':'Incoming DIRECT call','incoming.audioLabel':'Incoming audio call','incoming.accept':'Accept','incoming.decline':'Decline',
'bar.live':'Call in progress','bar.waiting':'Waiting for the other person','bar.calling':'Calling…','bar.joining':'Joining…','bar.direct':'DIRECT call','bar.return':'Return to call','bar.end':'End call',
'call.minimize':'Minimize call','call.minimized':'The call keeps running — tap the bar to return',
'hud.out':'OUT','hud.in':'IN','hud.auto':'AUTO ↓','hud.fps':'fps','hud.title':'Current video parameters',
'hud.scaleHint':'Adaptive downscale ÷{n}: the picture is sent {n}× smaller in width and height to keep the call smooth. It returns to full size as soon as the network allows. Tap for diagnostics.',
'traffic.total':'TOTAL','traffic.title':'Traffic used in this call',
'quick.audio':'Audio settings','quick.video':'Video parameters',
'prep.waitTitle':'Waiting for someone to join…','prep.waitSub':'Send your link. The call starts the moment it is opened.','prep.callTitle':'Calling {name}…','prep.callSub':'Ringing. {name} will see your call right away.','prep.joinTitle':'You are invited to a DIRECT call','prep.joinSub':'Room {id} · one-to-one, encrypted, unrecorded.','prep.back':'Back','prep.cancel':'Cancel','prep.copy':'Copy link','prep.copied':'Copied','prep.share':'Share','prep.inviteHint':'Anyone with this link can join — one guest only.','prep.joinCall':'Join call','prep.joinHint':'DIRECT will ask for camera and microphone access. Nothing is recorded.','prep.retry':'Retry','prep.offCam':'Camera is off','prep.offNoCam':'No camera — audio only','prep.offPreview':'Your preview appears after you join','prep.reconnectTitle':'Reconnecting…','prep.reconnectSub':'Restoring your seat in the room.',
'call.connecting':'Connecting…','call.connected':'Connected','call.reconnecting':'Reconnecting…','call.lostRetry':'Connection lost — retrying…','call.peerCamOff':'{name} · camera off','call.peerMicOff':'{name} · microphone off','call.unlock':'Tap to hear the other side','call.direct':'Direct','call.relay':'Relay',
'end.ok':'OK',
'end.local.t':'Call ended','end.local.s':'Nothing was recorded.','end.peer.t':'{name} left the call','end.peer.s':'The call is over. Nothing was recorded.','end.lost.t':'Connection lost','end.lost.s':'The connection could not be restored.','end.expired.t':'This call link expired','end.expired.s':'Create a new call.','end.superseded.t':'Opened in another tab','end.superseded.s':'The call continued elsewhere.','end.insecure.t':'HTTPS required','end.insecure.s':'Open DIRECT over HTTPS in Chrome.','end.unsupported.t':'Browser not supported','end.unsupported.s':'Please use Google Chrome for Android.','end.declined.t':'Call declined','end.declined.s':'{name} declined the call.','end.missed.t':'No answer','end.missed.s':'{name} did not answer.','end.unavailable.t':'Not available','end.unavailable.s':'{name} is offline or already in a call.','end.cancelled.t':'Call cancelled','end.cancelled.s':'Nothing was recorded.','end.duration':'Duration {d}',
'settings.title':'Settings','settings.language':'Language','settings.videoSection':'Video','settings.video':'Video quality','settings.audio':'Audio','settings.about':'About','settings.ec':'Echo cancellation','settings.ecSub':'Recommended on speakerphone','settings.ns':'Noise suppression','settings.nsSub':'Turn off for music','settings.agc':'Auto gain control','settings.agcSub':'Levels your voice','settings.languageNote':'Changes apply immediately across the whole app.','settings.audioOn':'{n} of 3 enabled','settings.codec':'Audio codec','settings.codecIdle':'Parameters appear during a call','settings.stereo':'stereo','settings.mono':'mono',
'about.lead':'DIRECT is for people who notice when a video call looks bad. Here you set the quality limits yourself, watch live what is actually being sent, and trust the app to balance the rest.','about.body':'When the connection tightens, a smart algorithm keeps the call going at its best: it protects the priority you chose — sharpness or smoothness — squeezing the most out of your network and your device, then restores quality the moment the line allows it.',
'about.highlights':'Why people use DIRECT',
'about.f1t':'Quality you actually control','about.f1s':'Resolution and frame-rate limits are yours to set — no hidden defaults deciding for you',
'about.f2t':'You see what is really sent','about.f2s':'Live readouts during the call: picture size, frame rate, bitrate, delay, loss and traffic',
'about.f3t':'Smart balancing','about.f3s':'The algorithm squeezes the most out of your connection and hardware, protecting the priority you chose',
'about.f4t':'Private by design','about.f4s':'Calls go directly between devices, nothing is recorded, and a guest only needs a link',
'q.priority':'Priority','q.resolution':'Maximum resolution','q.framerate':'Maximum frame rate','q.smooth':'Smooth','q.balanced':'Balanced','q.detail':'Sharp','q.res.auto':'Auto',
'q.autoSub':'Adapts up to 1080p','q.frameMs':'{ms} ms per frame','q.less':'Lower step','q.more':'Higher step',
'q.note.smooth':'Motion stays fluid. When the network weakens, resolution drops first and the frame rate is protected.','q.note.balanced':'A compromise between sharpness and fluidity, with a frame-rate safety floor.','q.note.detail':'The picture stays as sharp as possible. The frame rate may fall, but the safety floor still applies.',
'q.floorNote':'Safety floor: if the frame rate drops below a usable level, DIRECT lowers the resolution until motion recovers, then raises it again when the network improves.',
'toast.quality':'Quality updated',
'sheet.title':'Call settings','sheet.diag':'Diagnostics','sheet.diagNote':'Measured with getStats() once per second. “est.” marks an estimate.',
'profile.title':'Profile','profile.guestTitle':'Anonymous','profile.guestSub':'Not signed in','profile.guestNote':'Create an account to call people by nickname, keep contacts and see who is online.','profile.edit':'Edit profile','profile.editTitle':'Edit profile','profile.memberSince':'Member since','profile.gender':'Gender','profile.youOnline':'You are online','profile.stats.contacts':'Contacts','profile.stats.calls':'Calls','profile.stats.time':'Talk time','profile.choose':'Choose image','profile.editPhoto':'Edit photo','profile.remove':'Remove','profile.name':'Display name','profile.nick':'Nickname','profile.currentPass':'Current password','profile.newPass':'New password','profile.save':'Save changes','profile.logout':'Log out','profile.passHint':'Leave blank to keep the current password.',
'gender.label':'Gender','gender.f':'Female','gender.m':'Male','gender.n':'Not specified','gender.hint':'Used only to word messages about this person correctly.',
'auth.nick':'Nickname','auth.pass':'Password','auth.confirm':'Confirm password','auth.name':'Display name','auth.optional':'(optional)','auth.photo':'Add photo','auth.laterNote':'Name and photo are optional — you can add or change them any time in your profile.','auth.submitLogin':'Log in','auth.submitRegister':'Create account','auth.toRegister':'No account? Create one','auth.toLogin':'Have an account? Log in',
'toast.loggedIn':'Logged in','toast.registered':'Account created','toast.loggedOut':'Logged out','toast.profileSaved':'Profile updated','toast.contactAdded':'Contact added','toast.contactRemoved':'Contact removed','toast.camOn':'Camera enabled.','toast.camUnavail':'Camera unavailable — check permissions.','toast.noMic':'No microphone available.','toast.noCam':'No camera active.','toast.oneCam':'Only one camera found.','toast.camSwitchFail':'Could not switch camera.','toast.front':'Front camera','toast.rear':'Rear camera','toast.audioFail':'Could not apply the audio setting.','toast.copyFail':'Copy failed — long-press the link.','toast.peerDrop':'{name} lost connection — waiting…','toast.peerBack':'{name} is back.','toast.hostReconnect':'{name} is reconnecting — try again in a moment.','toast.sigReconnect':'Signalling reconnecting — the call continues.','toast.retryConn':'Retrying connection…','toast.noCamFound':'No camera — audio only.','toast.camBusy':'Camera is busy — audio only for now.','toast.camBlocked':'Camera blocked — audio only.','toast.micUnavail':'Microphone unavailable — video only.','toast.swapped':'Views swapped','toast.noPhoto':'No photo to show.',
'err.roomFull':'This call already has two people.','err.notFound':'This call does not exist or has ended.','err.rejected':'The server rejected the request.','err.server':'Cannot reach the DIRECT server.','err.denied':'DIRECT needs camera and microphone access. Allow them in Chrome site permissions, then retry.','err.insecure':'Open DIRECT over HTTPS.','err.noDevice':'No usable camera or microphone found.','err.badLink':'That does not look like a DIRECT link.','err.nickTaken':'Nickname is already taken.','err.badNick':'Nickname: 3–24 letters, digits, _ . -','err.badPass':'Password must be at least 6 characters.','err.passMatch':'Passwords do not match.','err.badLogin':'Wrong nickname or password.','err.currentPass':'Current password is incorrect.','err.storage':'Storage unavailable. Try later.','err.network':'Network error.','err.rate':'Too many requests.','err.noUser':'No user with that nickname.','err.self':'You cannot add yourself.','err.unavailable':'This person is offline or busy.','err.unauthorized':'Please log in.','err.gender':'Choose one of the options.','err.busySelf':'You are already in a call.','err.error':'Something went wrong.',
'err.imgFormat':'This format is not supported. Use JPG, PNG, WebP or AVIF.','err.imgDecode':'Could not read this image. Try another file.','err.imgSize':'This image cannot be compressed enough. Try a smaller photo.','err.avatar':'The server rejected the image. Try another one.',
'privacy.title':'Privacy','privacy.h1':'Direct means direct','privacy.p1':'Audio and video travel straight to the other device, DTLS-SRTP encrypted. Our server only introduces you.','privacy.h2':'What the other side can see','privacy.p2':'A direct connection reveals your IP address to the person you call. With a TURN relay the media stays encrypted.','privacy.h3':'What we keep','privacy.p3':'Accounts store a nickname, a hashed password, gender, an optional name and photo, contacts with your own names and photos, call history and the time of your last visit. Media is never recorded.','privacy.h4':'Your hardware','privacy.p4':'Camera and microphone are released the moment a call ends.',
'diag.resOut':'Video resolution · out','diag.resIn':'Video resolution · in','diag.fpsOut':'Frame rate · out','diag.fpsIn':'Frame rate · in','diag.vbrOut':'Video bitrate · out','diag.vbrIn':'Video bitrate · in','diag.abrOut':'Audio bitrate · out','diag.abrIn':'Audio bitrate · in','diag.rtt':'Round-trip time','diag.lossOut':'Packet loss · out','diag.lossIn':'Packet loss · in','diag.jitter':'Jitter · video in','diag.route':'Route','diag.cand':'Candidate pair','diag.codecOut':'Codec · out','diag.codecIn':'Codec · in','diag.limit':'Encoder limited by','diag.scale':'Adaptive downscale','diag.scaleSub':'picture ÷{n} in width and height to protect motion','diag.cap':'Capacity (est.)','diag.direct':'Direct P2P','diag.relay':'TURN relay','diag.peerReported':'peer-reported'
},
uk:{
'tab.home':'Головна','tab.contacts':'Контакти','tab.settings':'Налаштування','tab.profile':'Профіль',
'who.subscriber':'Анонім',
'home.create':'Створити дзвінок','home.or':'або увійти за посиланням','home.joinPh':'Вставте посилання або ID','home.join':'Увійти','home.privacy':'Як DIRECT захищає приватність',
'contacts.title':'Контакти','contacts.searchPh':'Пошук у DIRECT','contacts.clearSearch':'Очистити пошук','contacts.global':'Глобальний пошук DIRECT','contacts.saved':'Збережені контакти','contacts.empty':'Контактів поки немає. Знайдіть нікнейм вище або комусь подзвоніть — контакт додасться автоматично.','contacts.login':'Увійдіть на вкладці «Профіль», щоб шукати людей і зберігати контакти.','contacts.add':'Додати','contacts.added':'Збережено','contacts.call':'Відеовиклик','contacts.audioCall':'Аудіовиклик','contacts.edit':'Змінити контакт','contacts.remove':'Видалити контакт','contacts.noResults':'Нічого не знайдено.',
'presence.online':'У мережі','presence.lastSeen':{f:'Була в мережі {time}',m:'Був у мережі {time}',n:'Останній візит {time}'},'presence.never':'Ще не було візитів',
'time.now':'щойно','time.min':'{n} хв тому','time.hour':'{n} год тому','time.day':'{n} дн. тому',
'card.call':'Виклик','card.audioCall':'Аудіовиклик','card.edit':'Змінити контакт','card.remove':'Видалити контакт','card.add':'Додати в контакти','card.custom':'Ваша версія','card.name':'Ім’я у ваших контактах','card.nameHint':'Це ім’я та фото бачите лише ви. Порожнє поле — ім’я з профілю.','card.photoChoose':'Обрати фото','card.editPhoto':'Редагувати фото','card.photoReset':'Фото з профілю','card.save':'Зберегти','card.cancel':'Скасувати','card.saved':'Контакт оновлено','card.history':'Історія дзвінків','card.noHistory':'Дзвінків ще не було.','card.profileName':'Ім’я в профілі: {name}',
'card.profilePhoto':'Фото профілю','card.profilePhotoSub':'Так @{nick} бачать усі','card.yourPhoto':'Ваше фото','card.viewPhoto':'Переглянути фото',
'card.expand':'Показати фото 1:1','card.collapse':'Показати широке фото','card.pullHint':'Тягніть вниз — 1:1','card.expandHint':'Клікніть фото або прокрутіть вгору','card.zoomIn':'Показати повний розмір','card.zoomOut':'Зменшити фото',
'pv.close':'Закрити',
'ed.title':'Налаштування фото','ed.hint':'Тягніть, щоб рухати · щипок або колесо — масштаб','ed.zoom':'Масштаб','ed.rotate':'Поворот','ed.mirrorH':'Дзеркало','ed.mirrorV':'Відбити','ed.grid':'Сітка','ed.round':'Кругле','ed.reset':'Скинути','ed.cancel':'Скасувати','ed.apply':'Застосувати','ed.left':'Поворот −90°','ed.right':'Поворот +90°',
'confirm.removeTitle':'Видалити контакт?','confirm.removeText':'{name} зникне зі списку. Історію дзвінків буде збережено — вона повернеться, якщо додати цей контакт знову.','confirm.remove':'Видалити','confirm.cancel':'Скасувати',
'hist.completed':'Завершено','hist.missed':'Пропущено','hist.declined':'Відхилено','hist.cancelled':'Скасовано',
'incoming.label':'Вхідний дзвінок DIRECT','incoming.audioLabel':'Вхідний аудіодзвінок','incoming.accept':'Прийняти','incoming.decline':'Відхилити',
'bar.live':'Триває розмова','bar.waiting':'Очікуємо на абонента','bar.calling':'Виклик…','bar.joining':'Приєднання…','bar.direct':'Дзвінок DIRECT','bar.return':'Повернутися до дзвінка','bar.end':'Завершити дзвінок',
'call.minimize':'Згорнути дзвінок','call.minimized':'Розмова триває — торкніться смуги, щоб повернутися',
'hud.out':'ВИХ','hud.in':'ВХ','hud.auto':'АВТО ↓','hud.fps':'к/с','hud.title':'Поточні параметри відео',
'hud.scaleHint':'Адаптивне зменшення ÷{n}: картинка надсилається у {n} рази меншою за шириною й висотою, щоб зберегти плавність. Щойно мережа дозволить — розмір повернеться. Торкніться, щоб відкрити діагностику.',
'traffic.total':'ВСЬОГО','traffic.title':'Витрачений трафік за дзвінок',
'quick.audio':'Налаштування звуку','quick.video':'Параметри відео',
'prep.waitTitle':'Очікуємо на абонента…','prep.waitSub':'Надішліть посилання. Розмова почнеться, щойно його відкриють.','prep.callTitle':'Викликаємо: {name}','prep.callSub':'Іде виклик. {name} одразу побачить його.','prep.joinTitle':'Вас запрошено на дзвінок DIRECT','prep.joinSub':'Кімната {id} · один на один, шифровано, без запису.','prep.back':'Назад','prep.cancel':'Скасувати','prep.copy':'Копіювати','prep.copied':'Скопійовано','prep.share':'Поділитися','prep.inviteHint':'Будь-хто з посиланням може приєднатися — лише один гість.','prep.joinCall':'Увійти в дзвінок','prep.joinHint':'DIRECT запитає доступ до камери й мікрофона. Нічого не записується.','prep.retry':'Повторити','prep.offCam':'Камера вимкнена','prep.offNoCam':'Немає камери — лише аудіо','prep.offPreview':'Прев’ю з’явиться після входу','prep.reconnectTitle':'Перепідключення…','prep.reconnectSub':'Відновлюємо ваше місце в кімнаті.',
'call.connecting':'З’єднання…','call.connected':'З’єднано','call.reconnecting':'Перепідключення…','call.lostRetry':'З’єднання втрачено — повтор…','call.peerCamOff':'{name} — камера вимкнена','call.peerMicOff':'{name} — мікрофон вимкнено','call.unlock':'Торкніться, щоб чути співрозмовника','call.direct':'Пряме','call.relay':'Релей',
'end.ok':'OK',
'end.local.t':'Розмову завершено','end.local.s':'Нічого не записано.','end.peer.t':{f:'{name} завершила розмову',m:'{name} завершив розмову',n:'{name}: розмову завершено'},'end.peer.s':'Розмову завершено. Нічого не записано.','end.lost.t':'З’єднання втрачено','end.lost.s':'Не вдалося відновити з’єднання.','end.expired.t':'Посилання застаріло','end.expired.s':'Створіть новий дзвінок.','end.superseded.t':'Відкрито в іншій вкладці','end.superseded.s':'Розмову продовжено в іншому місці.','end.insecure.t':'Потрібен HTTPS','end.insecure.s':'Відкрийте DIRECT через HTTPS у Chrome.','end.unsupported.t':'Браузер не підтримується','end.unsupported.s':'Використайте Google Chrome для Android.','end.declined.t':'Виклик відхилено','end.declined.s':{f:'{name} відхилила дзвінок.',m:'{name} відхилив дзвінок.',n:'{name}: дзвінок відхилено.'},'end.missed.t':'Немає відповіді','end.missed.s':{f:'{name} не відповіла.',m:'{name} не відповів.',n:'{name}: немає відповіді.'},'end.unavailable.t':'Недоступно','end.unavailable.s':'{name} зараз офлайн або вже розмовляє.','end.cancelled.t':'Виклик скасовано','end.cancelled.s':'Нічого не записано.','end.duration':'Тривалість {d}',
'settings.title':'Налаштування','settings.language':'Мова','settings.videoSection':'Відео','settings.video':'Якість відео','settings.audio':'Аудіо','settings.about':'Про застосунок','settings.ec':'Придушення луни','settings.ecSub':'Рекомендовано на гучному зв’язку','settings.ns':'Придушення шуму','settings.nsSub':'Вимкніть для музики','settings.agc':'Автопідсилення','settings.agcSub':'Вирівнює гучність голосу','settings.languageNote':'Зміни застосовуються одразу в усьому застосунку.','settings.audioOn':'Увімкнено {n} з 3','settings.codec':'Аудіокодек','settings.codecIdle':'Параметри з’являться під час дзвінка','settings.stereo':'стерео','settings.mono':'моно',
'about.lead':'DIRECT — для людей, які помічають, коли відеодзвінок виглядає погано. Ви самі задаєте межі якості, наживо бачите, що реально передається, і можете довірити застосунку все інше.','about.body':'Коли з’єднання слабшає, розумний алгоритм утримує розмову на найкращому рівні: захищає обраний вами пріоритет — чіткість чи плавність, — витягуючи максимум із вашої мережі та пристрою, і повертає якість щойно лінія це дозволяє.',
'about.highlights':'Чому обирають DIRECT',
'about.f1t':'Якість, якою керуєте ви','about.f1s':'Ліміти роздільності й частоти кадрів задаєте ви — жодних прихованих налаштувань, які вирішують за вас',
'about.f2t':'Бачите, що реально передається','about.f2s':'Живі показники під час розмови: розмір картинки, частота кадрів, бітрейт, затримка, втрати й трафік',
'about.f3t':'Розумний баланс','about.f3s':'Алгоритм витискає максимум із вашого з’єднання та пристрою, захищаючи обраний вами пріоритет',
'about.f4t':'Приватність за замовчуванням','about.f4s':'Дзвінки йдуть напряму між пристроями, нічого не записується, а гостю достатньо посилання',
'q.priority':'Пріоритет','q.resolution':'Максимальна роздільність','q.framerate':'Максимальна частота кадрів','q.smooth':'Плавність','q.balanced':'Баланс','q.detail':'Чіткість','q.res.auto':'Авто',
'q.autoSub':'Підлаштовується до 1080p','q.frameMs':'{ms} мс на кадр','q.less':'Крок нижче','q.more':'Крок вище',
'q.note.smooth':'Рух лишається плавним. Коли мережа слабшає, першою падає роздільність, а частота кадрів захищається.','q.note.balanced':'Компроміс між чіткістю та плавністю, із запобіжною межею частоти кадрів.','q.note.detail':'Картинка максимально чітка. Частота кадрів може падати, але запобіжна межа все одно діє.',
'q.floorNote':'Запобіжна межа: якщо частота кадрів падає нижче придатного рівня, DIRECT знижує роздільність, доки рух не відновиться, і піднімає її назад, коли мережа покращиться.',
'toast.quality':'Якість оновлено',
'sheet.title':'Налаштування дзвінка','sheet.diag':'Діагностика','sheet.diagNote':'Вимірюється getStats() раз на секунду. «est.» — оцінка.',
'profile.title':'Профіль','profile.guestTitle':'Анонім','profile.guestSub':'Без входу в акаунт','profile.guestNote':'Створіть акаунт, щоб дзвонити за нікнеймом, зберігати контакти й бачити, хто в мережі.','profile.edit':'Редагувати профіль','profile.editTitle':'Редагування профілю','profile.memberSince':'У DIRECT з','profile.gender':'Стать','profile.youOnline':'Ви в мережі','profile.stats.contacts':'Контакти','profile.stats.calls':'Дзвінки','profile.stats.time':'Час розмов','profile.choose':'Обрати зображення','profile.editPhoto':'Редагувати фото','profile.remove':'Прибрати','profile.name':'Ім’я','profile.nick':'Нікнейм','profile.currentPass':'Поточний пароль','profile.newPass':'Новий пароль','profile.save':'Зберегти зміни','profile.logout':'Вийти','profile.passHint':'Лишіть порожнім, щоб не змінювати пароль.',
'gender.label':'Стать','gender.f':'Жіноча','gender.m':'Чоловіча','gender.n':'Не вказувати','gender.hint':'Потрібна лише для правильних формулювань у повідомленнях про людину.',
'auth.nick':'Нікнейм','auth.pass':'Пароль','auth.confirm':'Підтвердіть пароль','auth.name':'Ім’я','auth.optional':'(необов’язково)','auth.photo':'Додати фото','auth.laterNote':'Ім’я та фото необов’язкові — їх можна додати або змінити будь-коли у профілі.','auth.submitLogin':'Увійти','auth.submitRegister':'Створити акаунт','auth.toRegister':'Немає акаунта? Створіть','auth.toLogin':'Є акаунт? Увійдіть',
'toast.loggedIn':'Ви увійшли','toast.registered':'Акаунт створено','toast.loggedOut':'Ви вийшли','toast.profileSaved':'Профіль оновлено','toast.contactAdded':'Контакт додано','toast.contactRemoved':'Контакт видалено','toast.camOn':'Камеру ввімкнено.','toast.camUnavail':'Камера недоступна — перевірте дозволи.','toast.noMic':'Немає мікрофона.','toast.noCam':'Камера не активна.','toast.oneCam':'Лише одна камера.','toast.camSwitchFail':'Не вдалося перемкнути камеру.','toast.front':'Фронтальна камера','toast.rear':'Основна камера','toast.audioFail':'Не вдалося застосувати налаштування аудіо.','toast.copyFail':'Не вдалося скопіювати.','toast.peerDrop':'{name}: з’єднання перервано — очікуємо…','toast.peerBack':{f:'{name} повернулася.',m:'{name} повернувся.',n:'{name} знову на зв’язку.'},'toast.hostReconnect':'{name} перепідключається — спробуйте за мить.','toast.sigReconnect':'Сигналізація перепідключається — розмова триває.','toast.retryConn':'Повтор з’єднання…','toast.noCamFound':'Камеру не знайдено — лише аудіо.','toast.camBusy':'Камера зайнята — поки лише аудіо.','toast.camBlocked':'Камеру заблоковано — лише аудіо.','toast.micUnavail':'Мікрофон недоступний — лише відео.','toast.swapped':'Вікна поміняно','toast.noPhoto':'Немає фото для показу.',
'err.roomFull':'У дзвінку вже двоє.','err.notFound':'Дзвінок не існує або завершився.','err.rejected':'Сервер відхилив запит.','err.server':'Немає зв’язку з сервером DIRECT.','err.denied':'DIRECT потрібен доступ до камери й мікрофона. Дозвольте їх у налаштуваннях сайту Chrome й повторіть.','err.insecure':'Відкрийте DIRECT через HTTPS.','err.noDevice':'Не знайдено камери чи мікрофона.','err.badLink':'Це не схоже на посилання DIRECT.','err.nickTaken':'Нікнейм уже зайнятий.','err.badNick':'Нікнейм: 3–24 літери, цифри, _ . -','err.badPass':'Пароль має бути не менше 6 символів.','err.passMatch':'Паролі не збігаються.','err.badLogin':'Невірний нікнейм або пароль.','err.currentPass':'Поточний пароль невірний.','err.storage':'Сховище недоступне.','err.network':'Помилка мережі.','err.rate':'Забагато запитів.','err.noUser':'Немає користувача з таким нікнеймом.','err.self':'Не можна додати себе.','err.unavailable':'Людина офлайн або зайнята.','err.unauthorized':'Увійдіть в акаунт.','err.gender':'Оберіть один із варіантів.','err.busySelf':'Ви вже у дзвінку.','err.error':'Щось пішло не так.',
'err.imgFormat':'Цей формат не підтримується. Використайте JPG, PNG, WebP або AVIF.','err.imgDecode':'Не вдалося прочитати це зображення. Спробуйте інший файл.','err.imgSize':'Це зображення не вдається достатньо стиснути. Спробуйте менше фото.','err.avatar':'Сервер відхилив зображення. Спробуйте інше.',
'privacy.title':'Приватність','privacy.h1':'Пряме означає пряме','privacy.p1':'Аудіо й відео йдуть прямо на інший пристрій, шифровані DTLS-SRTP. Сервер лише знайомить вас.','privacy.h2':'Що бачить інший','privacy.p2':'Пряме з’єднання показує вашу IP-адресу співрозмовнику. З TURN-релеєм медіа лишається шифрованим.','privacy.h3':'Що ми зберігаємо','privacy.p3':'Акаунти зберігають нікнейм, хеш пароля, стать, необов’язкові ім’я та фото, контакти з вашими назвами й зображеннями, історію дзвінків і час останнього візиту. Медіа ніколи не записується.','privacy.h4':'Ваше обладнання','privacy.p4':'Камера й мікрофон вивільняються в момент завершення дзвінка.',
'diag.resOut':'Роздільність відео · вих','diag.resIn':'Роздільність відео · вх','diag.fpsOut':'Частота кадрів · вих','diag.fpsIn':'Частота кадрів · вх','diag.vbrOut':'Бітрейт відео · вих','diag.vbrIn':'Бітрейт відео · вх','diag.abrOut':'Бітрейт аудіо · вих','diag.abrIn':'Бітрейт аудіо · вх','diag.rtt':'Час туди-назад','diag.lossOut':'Втрата пакетів · вих','diag.lossIn':'Втрата пакетів · вх','diag.jitter':'Джитер · відео вх','diag.route':'Маршрут','diag.cand':'Пара кандидатів','diag.codecOut':'Кодек · вих','diag.codecIn':'Кодек · вх','diag.limit':'Обмеження кодера','diag.scale':'Адаптивне зменшення','diag.scaleSub':'картинка ÷{n} за шириною й висотою, щоб зберегти рух','diag.cap':'Пропускна здатність (оцінка)','diag.direct':'Пряме P2P','diag.relay':'TURN релей','diag.peerReported':'за даними співрозмовника'
}
};
function t(k,v){
let s=(I18N[S.lang]&&I18N[S.lang][k])??I18N.en[k]??k;
if(s&&typeof s==='object')s=s[(v&&v.g)||'n']||s.n||s.m||s.f;
if(v)for(const key in v)s=s.split('{'+key+'}').join(v[key]);
return s;
}
function applyLang(){
document.documentElement.lang=S.lang;
document.querySelectorAll('[data-i18n]').forEach(el=>{el.textContent=t(el.dataset.i18n);});
document.querySelectorAll('[data-i18n-ph]').forEach(el=>{el.placeholder=t(el.dataset.i18nPh);});
for(const b of $('seg-lang').querySelectorAll('.seg-btn'))b.classList.toggle('active',b.dataset.lang===S.lang);
$('profile-guest-note').textContent=t('profile.guestNote');
$('guest-title').textContent=t('profile.guestTitle');$('guest-sub').textContent=t('profile.guestSub');
$('contacts-auth').textContent=t('contacts.login');
$('contact-search-clear').setAttribute('aria-label',t('contacts.clearSearch'));
$('contact-search-clear').title=t('contacts.clearSearch');
$('callbar-return').setAttribute('aria-label',t('bar.return'));
$('callbar-end').setAttribute('aria-label',t('bar.end'));
$('btn-minimize').setAttribute('aria-label',t('call.minimize'));
$('btn-settings').setAttribute('aria-label',t('sheet.title'));
$('btn-quick-audio').setAttribute('aria-label',t('quick.audio'));
$('btn-quick-video').setAttribute('aria-label',t('quick.video'));
$('vid-hud').setAttribute('aria-label',t('hud.title'));
$('vh-out-label').textContent=t('hud.out');$('vh-in-label').textContent=t('hud.in');$('vh-auto-label').textContent=t('hud.auto');
$('traffic').setAttribute('aria-label',t('traffic.title'));
$('ended-traffic').setAttribute('aria-label',t('traffic.title'));
$('card-edit').setAttribute('aria-label',t('card.edit'));
$('card-remove').setAttribute('aria-label',t('card.remove'));
$('card-add').setAttribute('aria-label',t('card.add'));
$('card-call-audio').setAttribute('aria-label',t('card.audioCall'));
$('card-call-audio').title=t('card.audioCall');
$('card-close').setAttribute('aria-label',t('card.cancel'));
$('pv-close').setAttribute('aria-label',t('pv.close'));
$('card-photo-prev').setAttribute('aria-label',t('card.viewPhoto'));
if(S.incoming)$('incoming-label').textContent=t(S.incoming.video===false?'incoming.audioLabel':'incoming.label');
edLabels();updatePeerMuted();renderSettings();syncSearchClear();updateTrafficUI();updateScaleBadge();
fillAuthText();buildGenderUI();remountAll();
if(['waiting','joining','calling'].includes(S.phase))configurePrep(S.prepMode);
if(S.phase==='ended'&&S.endReason)renderEnd(S.endReason);
if(!screens.contacts.hidden)renderContacts();
if(S.card)renderCard();
paintCard(CA.p,false);
if(S.diag){S.diag.buildDom($('diag'));S.diag.render(S.lastView);}
updateVideoHud(S.lastView);updateProfileUI();updateCallbar();updateCaptureChips();
syncProfileSave();syncAuthSubmit();syncCardSave();
if(S.pop)positionPop();
}
function setLang(l){S.lang=l;store.set('direct-lang',l);applyLang();}
const RES_CAPS={
auto:{w:1920,h:1080,br:16000000},
'1080':{w:1920,h:1080,br:16000000},
'720':{w:1280,h:720,br:8000000},
'540':{w:960,h:540,br:5500000},
'480':{w:854,h:480,br:4000000},
'360':{w:640,h:360,br:2500000},
'270':{w:480,h:270,br:1400000},
'240':{w:426,h:240,br:1000000},
'180':{w:320,h:180,br:600000},
'144':{w:256,h:144,br:380000},
'120':{w:214,h:120,br:250000}
};
const RES_ORDER=['120','144','180','240','270','360','480','540','720','1080','auto'];
const FPS_ORDER=[1,2,3,4,5,6,8,10,12,15,20,24,30,48,60];
const PRIORITY={smooth:{deg:'maintain-framerate',hint:'motion',floor:20},balanced:{deg:'balanced',hint:'',floor:15},detail:{deg:'maintain-resolution',hint:'detail',floor:10}};
const SCALES=[1,1.5,2,3,4];
const capOf=()=>RES_CAPS[S.quality.res]||RES_CAPS.auto;
const prioOf=()=>PRIORITY[S.quality.priority]||PRIORITY.balanced;
const fmtBr=b=>b>=1000000?((b/1000000)%1?(b/1000000).toFixed(1):(b/1000000).toFixed(0))+' Mbps':Math.round(b/1000)+' kbps';
const resLabel=k=>k==='auto'?t('q.res.auto'):k+'p';
const fpsLabel=n=>n+' '+t('hud.fps');
const resSub=k=>{const c=RES_CAPS[k]||RES_CAPS.auto;return k==='auto'?t('q.autoSub'):c.w+'×'+c.h+' · ≤'+fmtBr(c.br);};
const fpsSub=n=>t('q.frameMs',{ms:Math.round(1000/n)});
function videoConstraints(facing,withFacing=true){
const c=capOf();
const v={width:{ideal:c.w},height:{ideal:c.h},frameRate:{ideal:S.quality.fps,max:S.quality.fps}};
if(withFacing)v.facingMode={ideal:facing};
return v;
}
function applyHint(tr){if(!tr)return;try{tr.contentHint=prioOf().hint;}catch{}}
function audioConstraints(p){return{echoCancellation:p.ec,noiseSuppression:p.ns,autoGainControl:p.agc,channelCount:{ideal:2}};}
async function acquireVideoTrack(facing){
const tries=[videoConstraints(facing),{width:{ideal:1280},height:{ideal:720},frameRate:{ideal:30},facingMode:{ideal:facing}},{facingMode:{ideal:facing}}];
let lastErr;
for(const video of tries){
try{const s=await navigator.mediaDevices.getUserMedia({video});const tr=s.getVideoTracks()[0];applyHint(tr);return tr;}
catch(err){lastErr=err;if(err.name==='OverconstrainedError')continue;
if(err.name==='NotReadableError'){await new Promise(r=>setTimeout(r,300));try{const s=await navigator.mediaDevices.getUserMedia({video});const tr=s.getVideoTracks()[0];applyHint(tr);return tr;}catch(e2){lastErr=e2;break;}}
break;}
}
throw lastErr??new Error('no-camera');
}
async function acquireAudioTrack(p){const s=await navigator.mediaDevices.getUserMedia({audio:audioConstraints(p)});return s.getAudioTracks()[0];}
async function getLocalMedia(facing,prefs){
if(!navigator.mediaDevices?.getUserMedia)throw Object.assign(new Error('insecure'),{code:'insecure'});
const audio=audioConstraints(prefs);
try{const stream=await navigator.mediaDevices.getUserMedia({audio,video:videoConstraints(facing)});stream.getVideoTracks().forEach(applyHint);return{stream,notice:null};}
catch(err){
if(err.name==='SecurityError')throw Object.assign(err,{code:'insecure'});
if(err.name==='NotAllowedError'||err.name==='NotFoundError'||err.name==='NotReadableError'){
try{const stream=await navigator.mediaDevices.getUserMedia({audio});const notice=err.name==='NotAllowedError'?'video-denied':err.name==='NotFoundError'?'no-camera':'camera-busy';return{stream,notice};}
catch(audioErr){try{const vt=await acquireVideoTrack(facing);return{stream:new MediaStream([vt]),notice:'no-mic'};}catch{const code=(err.name==='NotAllowedError'||audioErr.name==='NotAllowedError')?'denied':'no-device';throw Object.assign(new Error(code),{code});}}
}
let at=null;try{at=await acquireAudioTrack(prefs);}catch{}
try{const vt=await acquireVideoTrack(facing);return{stream:new MediaStream(at?[at,vt]:[vt]),notice:at?null:'no-mic'};}
catch{if(at)return{stream:new MediaStream([at]),notice:'no-camera'};throw Object.assign(new Error('no-device'),{code:'no-device'});}
}
}
function codecPriority(){return /Android/i.test(navigator.userAgent)?['video/h264','video/vp9','video/vp8','video/av1']:['video/vp9','video/h264','video/vp8','video/av1'];}
function preferredVideoCodecs(){const caps=RTCRtpSender.getCapabilities?.('video');if(!caps)return null;const order=codecPriority(),ranked=[],rest=[];for(const c of caps.codecs){const i=order.indexOf(c.mimeType.toLowerCase());(i>=0?ranked:rest).push({c,i});}ranked.sort((a,b)=>a.i-b.i);return[...ranked.map(x=>x.c),...rest.map(x=>x.c)];}
function tuneOpus(sdp){
const m=sdp.match(/a=rtpmap:(\d+) opus\/48000\/2/i);if(!m)return sdp;
const pt=m[1],lines=sdp.split('\r\n'),prefix='a=fmtp:'+pt+' ';let idx=lines.findIndex(l=>l.startsWith(prefix));const params=new Map();
if(idx>=0)for(const kv of lines[idx].slice(prefix.length).split(';')){const[k,v]=kv.split('=');if(k&&k.trim())params.set(k.trim(),v?.trim());}
params.set('maxaveragebitrate','128000');params.set('stereo','1');params.set('sprop-stereo','1');params.set('useinbandfec','1');
const line=prefix+[...params].map(([k,v])=>v===undefined?k:k+'='+v).join(';');
if(idx>=0)lines[idx]=line;else{const ri=lines.findIndex(l=>l.startsWith('a=rtpmap:'+pt+' '));lines.splice(ri+1,0,line);}
return lines.join('\r\n');
}
async function applyVideoEncoding(){
const s=S.session?.videoSender;if(!s)return;
try{
const p=s.getParameters();
if(!p.encodings||!p.encodings.length)p.encodings=[{}];
p.encodings[0].maxBitrate=capOf().br;
p.encodings[0].maxFramerate=S.quality.fps;
p.encodings[0].scaleResolutionDownBy=SCALES[S.scaleIdx];
p.degradationPreference=prioOf().deg;
await s.setParameters(p);
}catch{}
}
async function applyAudioEncoding(){
const s=S.session?.audioSender;if(!s)return;
try{const p=s.getParameters();if(!p.encodings||!p.encodings.length)p.encodings=[{}];p.encodings[0].maxBitrate=128000;await s.setParameters(p);}catch{}
}
async function applyQuality(){await applyVideoEncoding();await applyAudioEncoding();applyHint(videoTrack());}
async function applyCapture(){const tr=videoTrack();if(!tr)return;try{await tr.applyConstraints(videoConstraints(S.facing,false));}catch{}}
function describeVideo(tr){if(!tr)return null;const s=tr.getSettings();return{w:s.width??0,h:s.height??0,fps:Math.round(s.frameRate??0)};}
function describeAudio(tr){if(!tr)return null;const g=tr.getSettings();return{channels:g.channelCount??1,sampleRate:g.sampleRate??0};}
const A_DEFS=[['ec','settings.ec','settings.ecSub'],['ns','settings.ns','settings.nsSub'],['agc','settings.agc','settings.agcSub']];
const MOUNTS=[];
function mountControls(type,el,opts={}){if(!el)return;const m={type,el,opts};MOUNTS.push(m);renderMount(m);}
function buildQSlider(m,key,order,glabel){
const g=document.createElement('div');g.className='pop-group q-group';
const head=document.createElement('div');head.className='q-head';
const lab=document.createElement('div');lab.className='sub-label';
const val=document.createElement('div');val.className='q-val';
const main=document.createElement('b');main.className='q-val-main';
const sub=document.createElement('span');sub.className='q-val-sub';
val.append(main,sub);head.append(lab,val);
const row=document.createElement('div');row.className='q-row';
const mkStep=(glyph,tk)=>{
const b=document.createElement('button');b.type='button';b.className='q-step';b.textContent=glyph;
b.setAttribute('aria-label',t(tk));b.title=t(tk);return b;
};
const minus=mkStep('−','q.less'),plus=mkStep('+','q.more');
const track=document.createElement('div');track.className='q-track';
const fill=document.createElement('div');fill.className='q-fill';
const ticks=document.createElement('div');ticks.className='q-ticks';
for(let i=0;i<order.length;i++){
const s=document.createElement('i');
s.style.left=(order.length>1?i/(order.length-1)*100:0)+'%';
ticks.append(s);
}
const input=document.createElement('input');
input.type='range';input.min='0';input.max=String(order.length-1);input.step='1';input.value='0';
input.setAttribute('aria-label',t(glabel));
track.append(fill,ticks,input);
row.append(minus,track,plus);
const ends=document.createElement('div');ends.className='q-ends';
const e1=document.createElement('span'),e2=document.createElement('span');
ends.append(e1,e2);
g.append(head,row,ends);m.el.append(g);
const sl={order,input,fill,ticks,main,sub,lab,ends:[e1,e2],minus,plus,glabel};
m.sliders[key]=sl;
const commit=(idx,flush)=>{
const v=order[clamp(Math.round(idx),0,order.length-1)];
setQuality(key,key==='fps'?Number(v):String(v),flush);
};
input.addEventListener('input',()=>commit(Number(input.value),false));
input.addEventListener('change',()=>commit(Number(input.value),true));
minus.addEventListener('click',()=>commit(Number(input.value)-1,true));
plus.addEventListener('click',()=>commit(Number(input.value)+1,true));
return sl;
}
function syncQSlider(sl,key){
const order=sl.order,n=order.length;
const cur=key==='res'?String(S.quality.res):Number(S.quality.fps);
let idx=order.indexOf(cur);if(idx<0)idx=n-1;
if(document.activeElement!==sl.input)sl.input.value=String(idx);
const p=n>1?idx/(n-1):0;
sl.fill.style.width='calc(9px + (100% - 18px) * '+p+')';
const kids=sl.ticks.children;
for(let i=0;i<kids.length;i++)kids[i].classList.toggle('on',i<=idx);
const v=order[idx];
sl.lab.textContent=t(sl.glabel);
sl.main.textContent=key==='res'?resLabel(v):fpsLabel(v);
sl.sub.textContent=key==='res'?resSub(v):fpsSub(v);
sl.input.setAttribute('aria-valuetext',sl.main.textContent+' — '+sl.sub.textContent);
sl.minus.disabled=idx<=0;sl.plus.disabled=idx>=n-1;
sl.minus.setAttribute('aria-label',t('q.less'));sl.minus.title=t('q.less');
sl.plus.setAttribute('aria-label',t('q.more'));sl.plus.title=t('q.more');
sl.ends[0].textContent=key==='res'?resLabel(order[0]):fpsLabel(order[0]);
sl.ends[1].textContent=key==='res'?resLabel(order[n-1]):fpsLabel(order[n-1]);
}
function renderMount(m){
m.el.textContent='';
if(m.type==='quality'){
m.chips=[];m.note=null;m.sliders={};
const g=document.createElement('div');g.className='pop-group';
if(m.opts.labels!==false){const l=document.createElement('div');l.className='sub-label';l.textContent=t('q.priority');g.append(l);}
const row=document.createElement('div');row.className='chip-row';
for(const v of['smooth','balanced','detail']){
const b=document.createElement('button');b.type='button';b.className='chip';b.textContent=t('q.'+v);
b.onclick=()=>setQuality('priority',v,true);
row.append(b);m.chips.push({key:'priority',val:v,el:b});
}
g.append(row);m.el.append(g);
if(m.opts.notes!==false){m.note=document.createElement('p');m.note.className='group-note priority-note';m.el.append(m.note);}
buildQSlider(m,'res',RES_ORDER,'q.resolution');
buildQSlider(m,'fps',FPS_ORDER,'q.framerate');
if(m.opts.floor){m.floor=document.createElement('p');m.floor.className='group-note';m.el.append(m.floor);}
}else{
m.btns={};
for(const [k,tk,sk] of A_DEFS){
const row=document.createElement('div');row.className='toggle-row';
const box=document.createElement('div');
const tt=document.createElement('span');tt.className='t-title';tt.textContent=t(tk);box.append(tt);
if(m.opts.subs!==false){const ss=document.createElement('span');ss.className='t-sub';ss.textContent=t(sk);box.append(ss);}
const b=document.createElement('button');b.type='button';b.className='switch';b.setAttribute('role','switch');
b.setAttribute('aria-label',t(tk));b.innerHTML='<span class="knob"></span>';
b.onclick=()=>setAudioPref(k,!S.prefs[k]);
row.append(box,b);m.el.append(row);m.btns[k]=b;
}
m.codecLab=null;m.codecSub=null;
if(m.opts.notes!==false){
const card=document.createElement('div');card.className='codec-card';
const ico=document.createElement('span');ico.className='codec-ico';ico.innerHTML='<svg class="ic"><use href="#i-activity"/></svg>';
const tx=document.createElement('div');tx.className='codec-txt';
const lab=document.createElement('span');lab.className='codec-lab';
const name=document.createElement('span');name.className='codec-name';name.textContent='Opus';
const sub=document.createElement('span');sub.className='codec-sub';
tx.append(lab,name,sub);card.append(ico,tx);m.el.append(card);
m.codecLab=lab;m.codecSub=sub;
}
}
}
function remountAll(){for(const m of MOUNTS)renderMount(m);syncMounts();}
function audioNoteText(){
const a=describeAudio(audioTrack());
if(!a)return t('settings.codecIdle');
return t(a.channels===2?'settings.stereo':'settings.mono')+(a.sampleRate?' · '+Math.round(a.sampleRate/1000)+' kHz':'')+' · 128 kbps';
}
function syncMounts(){
for(const m of MOUNTS){
if(m.type==='quality'){
for(const c of m.chips)c.el.classList.toggle('active',c.val===String(S.quality[c.key]));
if(m.note)m.note.textContent=t('q.note.'+S.quality.priority);
if(m.floor)m.floor.textContent=t('q.floorNote');
for(const k in m.sliders)syncQSlider(m.sliders[k],k);
}else{
for(const [k] of A_DEFS)m.btns[k].setAttribute('aria-checked',String(!!S.prefs[k]));
if(m.codecLab)m.codecLab.textContent=t('settings.codec');
if(m.codecSub)m.codecSub.textContent=audioNoteText();
}
}
}
let capTimer=null,capPending=false;
async function applyCaptureNow(){await applyCapture();await applyQuality();updateCaptureChips();}
async function setQuality(key,val,flush=true){
const changed=S.quality[key]!==val;
if(changed){
S.quality[key]=val;store.set('direct-quality',JSON.stringify(S.quality));
if(key!=='priority')S.scaleIdx=0;
syncMounts();updateSettingsSummaries();updateCaptureChips();
}
if(key==='priority'){if(changed){await applyQuality();toast(t('toast.quality'));}return;}
if(changed)capPending=true;
clearTimeout(capTimer);capTimer=null;
if(flush){
if(capPending){capPending=false;await applyCaptureNow();toast(t('toast.quality'));}
}else{
capTimer=setTimeout(()=>{capTimer=null;if(capPending){capPending=false;applyCaptureNow().then(()=>toast(t('toast.quality')));}},260);
}
}
let scaleCoolAt=0,goodTicks=0;
function autoScale(v){
if(!S.session||S.phase!=='active'||!v)return;
const now=Date.now(),fps=v.out.fps,lim=v.out.limit,floor=prioOf().floor;
if(fps!=null&&fps<floor&&(lim==='bandwidth'||lim==='cpu')&&S.scaleIdx<SCALES.length-1&&now-scaleCoolAt>2500){
S.scaleIdx++;scaleCoolAt=now;goodTicks=0;applyVideoEncoding();updateCaptureChips();return;
}
if((lim==='none'||lim==null)&&fps!=null&&fps>=Math.min(S.quality.fps,floor+4)){
goodTicks++;
if(goodTicks>=8&&S.scaleIdx>0&&now-scaleCoolAt>4000){S.scaleIdx--;scaleCoolAt=now;goodTicks=0;applyVideoEncoding();updateCaptureChips();}
}else goodTicks=0;
}
class Signaling extends EventTarget{
constructor(){super();this.ws=null;this.session=null;this.backoff=500;this.closedByUser=false;this.queue=[];this.pingTimer=null;this.pongTimer=null;this.reconnectTimer=null;}
url(){return(location.protocol==='https:'?'wss://':'ws://')+location.host+'/ws';}
emit(type,detail){this.dispatchEvent(new CustomEvent(type,{detail}));}
connect(){return new Promise((resolve,reject)=>{
if(this.ws&&this.ws.readyState===WebSocket.OPEN)return resolve();
let settled=false,target=null,cleanup=null;
const finish=(fn,v)=>{if(settled)return;settled=true;clearTimeout(timer);if(cleanup){cleanup();cleanup=null;}fn(v);};
const ok=()=>finish(resolve);
const fail=err=>finish(reject,err instanceof Error?err:new Error('signaling-unreachable'));
const timer=setTimeout(()=>{fail(new Error('signaling-timeout'));try{if(target&&this.ws===target)target.close();}catch{}},10000);
if(this.ws&&this.ws.readyState===WebSocket.CONNECTING){
const w=this.ws;target=w;
const onOpen=()=>ok();
const onFail=()=>fail(new Error('signaling-unreachable'));
cleanup=()=>{w.removeEventListener('open',onOpen);w.removeEventListener('close',onFail);w.removeEventListener('error',onFail);};
w.addEventListener('open',onOpen);w.addEventListener('close',onFail);w.addEventListener('error',onFail);
return;}
this.closedByUser=false;let sock;try{sock=new WebSocket(this.url());}catch(err){return fail(err);}
this.ws=sock;target=sock;let opened=false;
sock.onopen=()=>{if(sock!==this.ws)return;opened=true;this.backoff=500;this.startHeartbeat();
if(S.auth?.token)sock.send(JSON.stringify({type:'auth',token:S.auth.token}));
if(this.session)sock.send(JSON.stringify({type:'resume',...this.session}));
const q=this.queue.splice(0);for(const m of q)sock.send(JSON.stringify(m));
this.emit('open');ok();};
sock.onmessage=ev=>{if(sock!==this.ws)return;let msg;try{msg=JSON.parse(ev.data);}catch{return;}if(!msg||typeof msg.type!=='string')return;if(msg.type==='pong'){clearTimeout(this.pongTimer);return;}this.emit(msg.type,msg);};
sock.onerror=()=>{try{sock.close();}catch{}};
sock.onclose=()=>{if(sock!==this.ws)return;this.stopHeartbeat();if(opened&&!this.closedByUser){this.emit('offline');this.scheduleReconnect();}else fail(new Error('signaling-unreachable'));};
});}
scheduleReconnect(){clearTimeout(this.reconnectTimer);const delay=this.backoff+Math.random()*300;this.backoff=Math.min(this.backoff*1.8,8000);this.reconnectTimer=setTimeout(()=>{this.connect().catch(()=>this.scheduleReconnect());},delay);}
kick(){if(this.closedByUser)return;if(!this.ws||this.ws.readyState===WebSocket.CLOSED){clearTimeout(this.reconnectTimer);this.connect().catch(()=>this.scheduleReconnect());}}
startHeartbeat(){this.stopHeartbeat();this.pingTimer=setInterval(()=>{if(!this.ws||this.ws.readyState!==WebSocket.OPEN)return;this.ws.send(JSON.stringify({type:'ping'}));clearTimeout(this.pongTimer);this.pongTimer=setTimeout(()=>{try{this.ws.close();}catch{}},10000);},20000);}
stopHeartbeat(){clearInterval(this.pingTimer);clearTimeout(this.pongTimer);}
send(obj){if(this.ws&&this.ws.readyState===WebSocket.OPEN)this.ws.send(JSON.stringify(obj));else if(['signal','restart-request','media-state','call','accept','decline'].includes(obj.type)){if(this.queue.length<60)this.queue.push(obj);}}
setSession(s){this.session=s;}clearSession(){this.session=null;this.queue.length=0;}
close(){this.closedByUser=true;clearTimeout(this.reconnectTimer);this.stopHeartbeat();try{this.ws?.close();}catch{}this.ws=null;}
}
class CallSession{
constructor({role,iceServers,localStream,onSignal,onRemote,onState,onRequestRestart,onDead}){
this.role=role;this.onSignal=onSignal;this.onRemote=onRemote;this.onState=onState;this.onRequestRestart=onRequestRestart;this.onDead=onDead;
this.closed=false;this.makingOffer=false;this.pendingCandidates=[];this.chain=Promise.resolve();this.restartAttempts=0;this.nextRestartAt=0;this.restartTimer=null;this.downSince=null;this.watchdog=null;this.everConnected=false;
const pc=this.pc=new RTCPeerConnection({iceServers,bundlePolicy:'max-bundle',rtcpMuxPolicy:'require',iceCandidatePoolSize:2});
for(const track of localStream.getTracks())pc.addTrack(track,localStream);
this.videoSender=pc.getSenders().find(s=>s.track?.kind==='video')??null;this.audioSender=pc.getSenders().find(s=>s.track?.kind==='audio')??null;
if(!this.videoSender)this.videoSender=pc.addTransceiver('video',{direction:'sendrecv'}).sender;
if(!this.audioSender)this.audioSender=pc.addTransceiver('audio',{direction:'sendrecv'}).sender;
try{const tc=pc.getTransceivers().find(x=>x.sender===this.videoSender);const codecs=preferredVideoCodecs();if(tc&&codecs)tc.setCodecPreferences(codecs);}catch{}
pc.onicecandidate=e=>{if(this.closed)return;if(e.candidate)this.onSignal({candidate:e.candidate.toJSON()});};
pc.ontrack=e=>{if(this.closed)return;this.onRemote(e.streams[0]??new MediaStream([e.track]));};
pc.onnegotiationneeded=()=>{this.negotiate();};
pc.oniceconnectionstatechange=()=>this.handleIceState();
pc.onconnectionstatechange=()=>{if(this.closed)return;if(pc.connectionState==='failed')this.scheduleRestart(0);};
}
async negotiate(){if(this.role!=='initiator'||this.makingOffer||this.closed)return;this.makingOffer=true;try{const offer=await this.pc.createOffer();await this.pc.setLocalDescription({type:'offer',sdp:tuneOpus(offer.sdp)});this.onSignal({description:this.pc.localDescription});}catch{}finally{this.makingOffer=false;}}
handleSignal(data){if(this.closed)return;if(data.description)this.chain=this.chain.then(()=>this.onDescription(data.description)).catch(()=>{});else if(data.candidate)this.addCandidate(data.candidate);}
async onDescription(desc){if(this.closed)return;
if(desc.type==='offer'){await this.pc.setRemoteDescription(desc);await this.flushCandidates();const a=await this.pc.createAnswer();await this.pc.setLocalDescription({type:'answer',sdp:tuneOpus(a.sdp)});this.onSignal({description:this.pc.localDescription});await applyQuality();}
else if(desc.type==='answer'){await this.pc.setRemoteDescription(desc);await this.flushCandidates();await applyQuality();}}
addCandidate(c){if(!this.pc.remoteDescription){this.pendingCandidates.push(c);return;}this.pc.addIceCandidate(c).catch(()=>{});}
async flushCandidates(){const q=this.pendingCandidates.splice(0);for(const c of q){try{await this.pc.addIceCandidate(c);}catch{}}}
handleIceState(){if(this.closed)return;const st=this.pc.iceConnectionState;this.onState(st);
if(st==='connected'||st==='completed'){this.everConnected=true;this.restartAttempts=0;this.downSince=null;clearTimeout(this.restartTimer);clearInterval(this.watchdog);this.watchdog=null;}
else if(st==='disconnected'){this.markDown();this.scheduleRestart(2500);}else if(st==='failed'){this.markDown();this.scheduleRestart(0);}}
markDown(){if(!this.downSince)this.downSince=Date.now();if(!this.watchdog)this.watchdog=setInterval(()=>{if(this.closed)return;if(this.downSince&&Date.now()-this.downSince>45000){clearInterval(this.watchdog);this.onDead();}},5000);}
scheduleRestart(delay){clearTimeout(this.restartTimer);const wait=Math.max(delay,this.nextRestartAt-Date.now(),0);this.restartTimer=setTimeout(()=>this.forceRestart(),wait);}
forceRestart(){if(this.closed)return;const st=this.pc.iceConnectionState;if(st==='connected'||st==='completed')return;this.nextRestartAt=Date.now()+Math.min(3000*2**this.restartAttempts,30000);this.restartAttempts++;if(this.role==='initiator'){try{this.pc.restartIce();}catch{this.negotiate();}}else this.onRequestRestart();}
close(){if(this.closed)return;this.closed=true;clearTimeout(this.restartTimer);clearInterval(this.watchdog);this.pc.onicecandidate=this.pc.ontrack=this.pc.onnegotiationneeded=this.pc.oniceconnectionstatechange=this.pc.onconnectionstatechange=null;try{this.pc.close();}catch{}}
}
const DIAG_ROWS=[['res-out','diag.resOut'],['res-in','diag.resIn'],['fps-out','diag.fpsOut'],['fps-in','diag.fpsIn'],['vbr-out','diag.vbrOut'],['vbr-in','diag.vbrIn'],['abr-out','diag.abrOut'],['abr-in','diag.abrIn'],['rtt','diag.rtt'],['loss-out','diag.lossOut'],['loss-in','diag.lossIn'],['jitter','diag.jitter'],['route','diag.route'],['cand','diag.cand'],['codec-out','diag.codecOut'],['codec-in','diag.codecIn'],['limit','diag.limit'],['scale','diag.scale'],['cap','diag.cap']];
const fmtKbps=k=>k==null?'—':(k>=1000?(k/1000).toFixed(1)+' Mbps':Math.round(k)+' kbps');
class Diagnostics{
constructor(session,onUpdate){this.session=session;this.onUpdate=onUpdate;this.prev=new Map();this.timer=null;this.lastView=null;this.cells=new Map();}
buildDom(c){c.textContent='';for(const[key,label]of DIAG_ROWS){const dt=document.createElement('dt');dt.textContent=t(label);const dd=document.createElement('dd');const v=document.createElement('span');v.textContent='—';const sub=document.createElement('span');sub.className='d-sub';sub.hidden=true;dd.append(v,sub);c.append(dt,dd);this.cells.set(key,{dd,v,sub});}}
start(){this.stop();this.tick();this.timer=setInterval(()=>this.tick(),1000);}
stop(){clearInterval(this.timer);this.timer=null;this.prev.clear();}
delta(k,v,ts){const p=this.prev.get(k);this.prev.set(k,{v,ts});if(!p||ts<=p.ts||v<p.v)return null;return{dv:v-p.v,dt:ts-p.ts};}
async tick(){
if(this.session.closed)return;let rep;try{rep=await this.session.pc.getStats();}catch{return;}
const by={};rep.forEach(s=>{(by[s.type]??=[]).push(s);});
const pick=(ty,kind,mk)=>{const l=(by[ty]??[]).filter(s=>(s.kind??s.mediaType)===kind);return l.find(s=>s[mk]!==undefined)??l.sort((a,b)=>(b.bytesSent??b.bytesReceived??0)-(a.bytesSent??a.bytesReceived??0))[0];};
const vO=pick('outbound-rtp','video','framesEncoded'),vI=pick('inbound-rtp','video','framesDecoded'),aO=pick('outbound-rtp','audio','bytesSent'),aI=pick('inbound-rtp','audio','bytesReceived');
const rI=(by['remote-inbound-rtp']??[]).find(s=>(s.kind??s.mediaType)==='video');
const cn=s=>{const c=s?.codecId?rep.get(s.codecId):null;return c?c.mimeType.split('/')[1].toUpperCase():null;};
let pair=null;const tr=(by.transport??[])[0];if(tr?.selectedCandidatePairId)pair=rep.get(tr.selectedCandidatePairId);if(!pair)pair=(by['candidate-pair']??[]).find(p=>p.nominated&&p.state==='succeeded');
const cd=id=>id?(rep.get(id)??null):null;const lc=cd(pair?.localCandidateId),rc=cd(pair?.remoteCandidateId);
const lt=lc?.candidateType,rt=rc?.candidateType,relay=lt==='relay'||rt==='relay';
const fpsOf=(s,fk,k)=>{if(!s)return null;if(s.framesPerSecond!=null)return Math.round(s.framesPerSecond);const d=this.delta(k,s[fk]??0,s.timestamp);return d?Math.round(1000*d.dv/d.dt):null;};
let lossIn=null;if(vI){const lo=this.delta('lil',vI.packetsLost??0,vI.timestamp),re=this.delta('lir',vI.packetsReceived??0,vI.timestamp);if(lo&&re&&lo.dv+re.dv>0)lossIn=100*lo.dv/(lo.dv+re.dv);}
const dVO=vO?this.delta('vo',vO.bytesSent??0,vO.timestamp):null;
const dVI=vI?this.delta('vi',vI.bytesReceived??0,vI.timestamp):null;
const dAO=aO?this.delta('ao',aO.bytesSent??0,aO.timestamp):null;
const dAI=aI?this.delta('ai',aI.bytesReceived??0,aI.timestamp):null;
const kb=d=>d?(8*d.dv)/d.dt:null;
let addOut=0,addIn=0;
if(tr&&Number.isFinite(tr.bytesSent)&&Number.isFinite(tr.bytesReceived)){
const ds=this.delta('tts',tr.bytesSent,tr.timestamp);if(ds)addOut=ds.dv;
const dr=this.delta('ttr',tr.bytesReceived,tr.timestamp);if(dr)addIn=dr.dv;
}else{addOut=(dVO?.dv||0)+(dAO?.dv||0);addIn=(dVI?.dv||0)+(dAI?.dv||0);}
if(addOut>0)S.traffic.out+=addOut;
if(addIn>0)S.traffic.in+=addIn;
const view={out:{w:vO?.frameWidth??null,h:vO?.frameHeight??null,fps:fpsOf(vO,'frames encoded','fe'),kbps:kb(dVO),codec:cn(vO),encoder:vO?.encoderImplementation??null,limit:vO?.qualityLimitationReason??null,loss:rI?.fractionLost!=null?rI.fractionLost*100:null},
in:{w:vI?.frameWidth??null,h:vI?.frameHeight??null,fps:fpsOf(vI,'framesReceived','fr'),kbps:kb(dVI),codec:cn(vI),jitter:vI?.jitter!=null?vI.jitter*1000:null,loss:lossIn},
audio:{out:kb(dAO),in:kb(dAI)},
rtt:pair?.currentRoundTripTime!=null?pair.currentRoundTripTime*1000:(rI?.roundTripTime!=null?rI.roundTripTime*1000:null),
route:{type:pair?(relay?'relay':'direct'):null,localType:lt??null,remoteType:rt??null,proto:lc?.protocol??null,localAddr:lc?(lc.address??lc.ip??'?')+':'+(lc.port??'?'):null,remoteAddr:rc?(rc.address??rc.ip??'?')+':'+(rc.port??'?'):null},
cap:pair?.availableOutgoingBitrate!=null?pair.availableOutgoingBitrate/1000:null};
this.lastView=view;this.onUpdate(view);
}
set(k,txt,cls='',sub=''){const c=this.cells.get(k);if(!c)return;c.v.textContent=txt??'—';c.dd.className=cls;c.sub.textContent=sub;c.sub.hidden=!sub;}
render(v){if(!v)return;const o=v.out,i=v.in,a=v.audio,rtt=v.rtt,route=v.route,cap=v.cap;
const res=s=>s.w&&s.h?s.w+'×'+s.h:'—',fps=x=>x!=null?x+' '+t('hud.fps'):'—',pct=x=>x!=null?x.toFixed(1)+' %':'—';
const lc=x=>x==null?'':x<2?'good':x<8?'warn':'bad',rc=x=>x==null?'':x<150?'good':x<400?'warn':'bad';
this.set('res-out',res(o));this.set('res-in',res(i));this.set('fps-out',fps(o.fps));this.set('fps-in',fps(i.fps));
this.set('vbr-out',fmtKbps(o.kbps));this.set('vbr-in',fmtKbps(i.kbps));this.set('abr-out',fmtKbps(a.out));this.set('abr-in',fmtKbps(a.in));
this.set('rtt',rtt!=null?Math.round(rtt)+' ms':'—',rc(rtt));this.set('loss-out',pct(o.loss),lc(o.loss),o.loss!=null?t('diag.peerReported'):'');this.set('loss-in',pct(i.loss),lc(i.loss));
this.set('jitter',i.jitter!=null?i.jitter.toFixed(1)+' ms':'—');
this.set('route',route.type==='direct'?t('diag.direct'):route.type==='relay'?t('diag.relay'):'—',route.type==='direct'?'good':route.type==='relay'?'warn':'');
this.set('cand',route.localType?route.localType+' ↔ '+route.remoteType+' · '+(route.proto??'?'):'—','',route.localAddr?route.localAddr+' ↔ '+route.remoteAddr:'');
this.set('codec-out',o.codec??'—','',o.encoder??'');this.set('codec-in',i.codec??'—');
this.set('limit',o.limit??'—',o.limit==='none'?'good':o.limit==='cpu'?'bad':o.limit?'warn':'');
const sc=SCALES[S.scaleIdx];
this.set('scale',S.scaleIdx>0?'÷'+sc:'—',S.scaleIdx>0?'warn':'',S.scaleIdx>0?t('diag.scaleSub',{n:sc}):'');
this.set('cap',cap!=null?fmtKbps(cap):'—','info');}
}
const $=id=>document.getElementById(id);
const clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
const ID_RE=/^[A-Za-z0-9_-]{8,24}$/;
const LIVE_PHASES=['waiting','calling','joining','active'];
const TAB_ORDER=['home','contacts','settings','profile'];
const SETTINGS_KEYS={language:'settings.language',video:'settings.videoSection',audio:'settings.audio',about:'settings.about'};
const ABOUT_FEATURES=[['sliders','about.f1t','about.f1s'],['activity','about.f2t','about.f2s'],['aperture','about.f3t','about.f3s'],['shield','about.f4t','about.f4s']];
const S={lang:'en',screen:'home',phase:'idle',prepMode:'waiting',endReason:null,endVars:null,roomId:null,role:null,token:null,iceServers:[],
stream:null,remoteStream:null,swapped:false,facing:'user',micOn:true,camOn:true,multiCam:true,callVideo:true,
quality:{priority:'balanced',res:'auto',fps:30},scaleIdx:0,
prefs:{ec:true,ns:true,agc:true},peerMic:true,peerCam:true,
session:null,diag:null,lastView:null,callStart:0,waitStart:0,clockInt:null,connectTimeout:null,connectAttempts:0,wakeLock:null,layer:null,pop:null,popBack:null,
busy:false,flipBusy:false,audioBusy:false,retryAction:null,offlineToasted:false,pipNX:1,pipNY:1,
traffic:{in:0,out:0},lastTraffic:null,
auth:null,authMode:'login',pendingAvatar:null,pendingAvatarThumb:null,profileFull:null,regAvatar:null,regAvatarThumb:null,regGender:null,profileGender:null,stats:null,
profileBaseAvatar:'',profileBaseName:'',profileBaseNick:'',profileBaseGender:'n',
contacts:[],global:[],query:'',searchTimer:null,history:{},presence:{},presenceInt:null,
card:null,cardDraft:null,cardEditing:false,settingsSection:null,
peer:null,incoming:null,incomingBack:null,tab:'home',returnTab:'home'};
const store={get(k){try{return localStorage.getItem(k);}catch{return null;}},set(k,v){try{localStorage.setItem(k,v);}catch{}},del(k){try{localStorage.removeItem(k);}catch{}}};
const sess={get(){try{return JSON.parse(sessionStorage.getItem('direct-session')??'null');}catch{return null;}},set(v){try{sessionStorage.setItem('direct-session',JSON.stringify(v));}catch{}},clear(){try{sessionStorage.removeItem('direct-session');}catch{}}};
const signaling=new Signaling();
const screens={home:$('screen-home'),contacts:$('screen-contacts'),settings:$('screen-settings'),profile:$('screen-profile'),prep:$('screen-prep'),call:$('screen-call'),ended:$('screen-ended')};
const isLive=()=>LIVE_PHASES.includes(S.phase);
const cleanURL=()=>location.pathname+location.search;
const backStack=[];let backGuard=false,backSkip=0,backTimer=null;
function backApply(){
backTimer=null;
const need=backStack.length>0||S.screen!=='home';
if(need&&!backGuard){
backGuard=true;
const url=cleanURL()+((S.roomId&&isLive())?'#'+S.roomId:'');
try{history.pushState({direct:1},'',url);}catch{}
}
else if(!need&&backGuard){backGuard=false;backSkip++;try{history.back();}catch{backSkip--;}}
}
function backSync(){clearTimeout(backTimer);backTimer=setTimeout(backApply,0);}
function backOpen(fn){const tok={fn};backStack.push(tok);backSync();return tok;}
function backClose(tok){if(!tok)return;const i=backStack.indexOf(tok);if(i>=0)backStack.splice(i,1);backSync();}
window.addEventListener('popstate',()=>{
if(backSkip>0){backSkip--;return;}
backGuard=false;
const tok=backStack.pop();
if(tok){try{tok.fn();}catch{}backSync();return;}
if(S.screen==='settings'&&S.settingsSection){closeSettingsSection();backSync();return;}
if(S.screen!=='home'){showScreen('home');backSync();}
});
function showScreen(name,dir){
S.screen=name;
for(const[k,el]of Object.entries(screens))el.hidden=k!==name;
document.body.classList.toggle('in-call',name==='call');
if(TAB_ORDER.includes(name)){S.tab=name;for(const b of document.querySelectorAll('.tab'))b.classList.toggle('active',b.dataset.tab===name);}
if(name!=='call')closePop();
updateCallbar();syncPresenceLoop();backSync();
if(dir){
const el=screens[name];
if(el){el.classList.remove('swipe-next','swipe-prev');void el.offsetWidth;el.classList.add(dir>0?'swipe-next':'swipe-prev');setTimeout(()=>el.classList.remove('swipe-next','swipe-prev'),340);}
}
if(name==='call')requestAnimationFrame(syncCallLayout);
}
function gotoTab(name,dir){
if(!TAB_ORDER.includes(name))return;
if(S.screen===name){if(name==='settings'&&S.settingsSection)closeSettingsSection();return;}
if(S.settingsSection)closeSettingsSection();
showScreen(name,dir);
if(name==='contacts'&&S.auth){loadContacts();refreshPresence();}
if(name==='profile'){updateProfileUI();if(S.auth){loadStats();ensureProfileFull();}}
}
function syncSearchClear(){
const inp=$('contact-search'),b=$('contact-search-clear');
if(!inp||!b)return;
b.hidden=!inp.value.length;
}
function clearSearch(){
const inp=$('contact-search');
clearTimeout(S.searchTimer);
inp.value='';S.query='';S.global=[];
syncSearchClear();renderContacts();inp.focus();
}
function renderAbout(){
$('about-version').textContent='v'+APP_VERSION;
$('about-lead').textContent=t('about.lead');
$('about-body').textContent=t('about.body');
const fb=$('about-features');fb.textContent='';
for(const [ic,tk,sk] of ABOUT_FEATURES){
const row=document.createElement('div');row.className='about-feat';
const fi=document.createElement('span');fi.className='fi';fi.innerHTML='<svg class="ic"><use href="#i-'+ic+'"/></svg>';
const fx=document.createElement('div');fx.className='fx';
const ft=document.createElement('span');ft.className='ft';ft.textContent=t(tk);
const fs=document.createElement('span');fs.className='fs';fs.textContent=t(sk);
fx.append(ft,fs);row.append(fi,fx);fb.append(row);
}
}
function updateSettingsSummaries(){
const lang=$('settings-language-sub'),vid=$('settings-video-sub'),aud=$('settings-audio-sub'),ab=$('settings-about-sub');
if(lang)lang.textContent=S.lang==='uk'?'Українська':'English';
if(vid)vid.textContent=t('q.'+S.quality.priority)+' · '+resLabel(String(S.quality.res))+' · '+fpsLabel(Number(S.quality.fps));
if(aud){const n=['ec','ns','agc'].filter(k=>S.prefs[k]).length;aud.textContent=t('settings.audioOn',{n});}
if(ab)ab.textContent='v'+APP_VERSION;
const note=$('settings-language-note');if(note)note.textContent=t('settings.languageNote');
}
function renderSettings(){
const list=$('settings-list-view'),detail=$('settings-detail-view');
if(!list||!detail)return;
const sec=S.settingsSection;
list.hidden=!!sec;detail.hidden=!sec;
if(sec){
$('settings-detail-title').textContent=t(SETTINGS_KEYS[sec]||('settings.'+sec));
for(const k of['language','video','audio','about']){const el=$('settings-'+k);if(el)el.hidden=k!==sec;}
syncMounts();
if(sec==='about')renderAbout();
}
updateSettingsSummaries();
}
function openSettingsSection(sec){
if(!['language','video','audio','about'].includes(sec))return;
S.settingsSection=sec;renderSettings();backSync();
}
function closeSettingsSection(){
if(!S.settingsSection)return;
S.settingsSection=null;renderSettings();backSync();
}
function toast(text,kind='info'){
const box=$('toasts');
while(box.children.length>=3)box.firstChild.remove();
const el=document.createElement('div');el.className='toast '+kind;el.textContent=text;
box.append(el);
requestAnimationFrame(()=>{requestAnimationFrame(()=>el.classList.add('in'));});
setTimeout(()=>{
el.classList.add('out');
setTimeout(()=>el.remove(),640);
},2600);
}
const setIcon=(b,n)=>b.querySelector('use')?.setAttribute('href','#i-'+n);
function openLayer(sheet,scrim){closeImageEditor(false);closePhotoViewer();closePop();closeLayer(true);S.layer={sheet,scrim,back:null};sheet.hidden=false;scrim.hidden=false;S.layer.back=backOpen(()=>closeLayer(true));requestAnimationFrame(()=>{sheet.classList.add('show');scrim.classList.add('show');});showCallUi();}
function closeLayer(instant=false){
if(!S.layer)return;const{sheet,scrim,back}=S.layer;S.layer=null;backClose(back);
sheet.classList.remove('show');scrim.classList.remove('show');
if(sheet===$('contact-card')){S.card=null;S.cardEditing=false;S.cardDraft=null;CA.p=0;}
if(instant){sheet.hidden=true;scrim.hidden=true;}else setTimeout(()=>{sheet.hidden=true;scrim.hidden=true;},300);
showCallUi();syncPresenceLoop();
}
let confirmResolve=null,confirmBack=null;
function askConfirm(title,text,ok){
$('confirm-title').textContent=title;$('confirm-text').textContent=text;$('confirm-ok').textContent=ok;$('confirm-cancel').textContent=t('confirm.cancel');
$('confirm-scrim').hidden=false;$('confirm-modal').hidden=false;
confirmBack=backOpen(()=>closeConfirm(false));
return new Promise(r=>{confirmResolve=r;});
}
function closeConfirm(v){$('confirm-scrim').hidden=true;$('confirm-modal').hidden=true;backClose(confirmBack);confirmBack=null;if(confirmResolve){const r=confirmResolve;confirmResolve=null;r(v);}}
function showCallUi(){screens.call.classList.remove('idle');}
function toggleCallUi(){if(S.pop){closePop();return;}screens.call.classList.toggle('idle');}
function positionPop(){
if(!S.pop)return;
const pop=S.pop==='audio'?$('pop-audio'):$('pop-video');
const btn=S.pop==='audio'?$('btn-quick-audio'):$('btn-quick-video');
const r=btn.getBoundingClientRect();
pop.style.top=(r.bottom+8)+'px';
pop.style.right=Math.max(10,window.innerWidth-r.right)+'px';
const h=pop.offsetHeight;
const maxTop=window.innerHeight-h-12;
if(r.bottom+8>maxTop)pop.style.top=Math.max(10,maxTop)+'px';
}
function openPop(which){
if(S.pop===which){closePop();return;}
closePop();
S.pop=which;
$('pop-scrim').hidden=false;
const pop=which==='audio'?$('pop-audio'):$('pop-video');
pop.hidden=false;
S.popBack=backOpen(closePop);
syncMounts();positionPop();
$('btn-quick-audio').classList.toggle('accent',which==='audio');
$('btn-quick-video').classList.toggle('accent',which==='video');
$('btn-quick-audio').setAttribute('aria-expanded',String(which==='audio'));
$('btn-quick-video').setAttribute('aria-expanded',String(which==='video'));
}
function closePop(){
if(!S.pop){$('pop-scrim').hidden=true;$('pop-audio').hidden=true;$('pop-video').hidden=true;return;}
S.pop=null;backClose(S.popBack);S.popBack=null;
$('pop-scrim').hidden=true;$('pop-audio').hidden=true;$('pop-video').hidden=true;
$('btn-quick-audio').classList.remove('accent');$('btn-quick-video').classList.remove('accent');
$('btn-quick-audio').setAttribute('aria-expanded','false');
$('btn-quick-video').setAttribute('aria-expanded','false');
}
const PHOTO_RE=/^data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+/=]+$/;
const safePhoto=p=>(typeof p==='string'&&PHOTO_RE.test(p))?p:'';
function displayName(u){if(!u)return t('who.subscriber');return u.alias||u.name||u.nickname||t('who.subscriber');}
function displayPhoto(u){return u?safePhoto(u.photo||u.avatar||''):'';}
function initialOf(u){return (displayName(u)||'?').charAt(0).toUpperCase();}
function withAlias(u){if(!u)return null;const c=S.contacts.find(x=>x.user.id===u.id);return {...u,alias:c?.alias||u.alias||'',photo:c?.photo||u.photo||''};}
const peerName=()=>S.peer?displayName(S.peer):t('who.subscriber');
const peerG=()=>S.peer?(S.peer.gender||'n'):'m';
const peerVars=()=>({name:peerName(),g:peerG()});
function fmtAgo(ts){
if(!ts)return t('presence.never');
const d=Date.now()-ts;
if(d<60000)return t('time.now');
if(d<3600000)return t('time.min',{n:Math.floor(d/60000)});
if(d<86400000)return t('time.hour',{n:Math.floor(d/3600000)});
if(d<7*86400000)return t('time.day',{n:Math.floor(d/86400000)});
return new Date(ts).toLocaleDateString(S.lang==='uk'?'uk-UA':'en-GB',{day:'2-digit',month:'short',year:'numeric'});
}
function presenceOf(u){return u?.presence||S.presence[u?.id]||null;}
function presenceText(u){
const p=presenceOf(u);
if(p?.online)return {on:true,text:t('presence.online')};
if(!p||!p.lastSeen)return {on:false,text:t('presence.never')};
return {on:false,text:t('presence.lastSeen',{time:fmtAgo(p.lastSeen),g:u?.gender||'n'})};
}
function paintPresence(el,u){if(!el)return;const p=presenceText(u);el.classList.toggle('on',p.on);el.lastElementChild.textContent=p.text;}
function syncPresenceLoop(){
const need=S.auth&&(S.screen==='contacts'||S.card);
if(!need){clearInterval(S.presenceInt);S.presenceInt=null;return;}
if(S.presenceInt)return;
S.presenceInt=setInterval(refreshPresence,15000);
}
async function refreshPresence(){
if(!S.auth)return;
const ids=[...new Set([...S.contacts.map(c=>c.user.id),...S.global.map(u=>u.id),...(S.card?[S.card.id]:[])])].slice(0,60);
if(!ids.length)return;
try{
const j=await api('/api/presence',{method:'POST',body:{ids}});
S.presence={...S.presence,...j.presence};
for(const c of S.contacts)c.presence=S.presence[c.user.id]||c.presence;
for(const u of S.global)u.presence=S.presence[u.id]||u.presence;
if(!screens.contacts.hidden)renderContacts();
if(S.card)paintPresence($('card-pres'),cardDisplay());
}catch{}
}
const PV={open:false,back:null};
function openPhotoViewer(src,title,sub){
const p=safePhoto(src);
if(!p){toast(t('toast.noPhoto'),'warn');return;}
PV.open=true;
$('pv-img').src=p;
$('pv-t1').textContent=title||'';
$('pv-t2').textContent=sub||'';
$('photo-viewer').hidden=false;
PV.back=backOpen(closePhotoViewer);
}
function closePhotoViewer(){
if(!PV.open)return;
PV.open=false;$('photo-viewer').hidden=true;$('pv-img').removeAttribute('src');
backClose(PV.back);PV.back=null;
}
function vidRes(s){return s&&s.w&&s.h?s.w+'×'+s.h:null;}
function vidFps(s){return s&&s.fps!=null?s.fps+' '+t('hud.fps'):null;}
function vidLine(s){const r=vidRes(s),f=vidFps(s);if(r&&f)return r+' · '+f;return r||f||'—';}
function updateVideoHud(v){
$('vh-out').textContent=vidLine(v?.out);
$('vh-in').textContent=vidLine(v?.in);
}
function updateTrafficUI(){
const i=S.traffic.in,o=S.traffic.out;
const set=(id,v)=>{const el=$(id);if(el)el.textContent=fmtBytes(v);};
set('tf-total',i+o);set('tf-in',i);set('tf-out',o);
}
function renderEndTraffic(){
const box=$('ended-traffic');if(!box)return;
const tr=S.lastTraffic||{in:0,out:0},tot=tr.in+tr.out;
box.hidden=!(tot>0);
if(tot>0){
$('et-total').textContent=fmtBytes(tot);
$('et-in').textContent=fmtBytes(tr.in);
$('et-out').textContent=fmtBytes(tr.out);
}
}
function updateScaleBadge(){
const on=S.scaleIdx>0,el=$('vh-scale');
el.hidden=!on;
if(on){
const n=SCALES[S.scaleIdx],hint=t('hud.scaleHint',{n});
$('vh-scale-val').textContent='÷'+n;
el.title=hint;el.setAttribute('aria-label',hint);
}
}
function tickClocks(){
if(S.callStart)$('call-timer').textContent=fmtDur(Date.now()-S.callStart);
const base=S.callStart||S.waitStart;
$('callbar-time').textContent=base?fmtDur(Date.now()-base):'00:00';
}
function ensureClock(){if(S.clockInt)return;S.clockInt=setInterval(tickClocks,1000);tickClocks();}
function stopClock(){clearInterval(S.clockInt);S.clockInt=null;}
const iceUp=()=>!!S.session&&['connected','completed'].includes(S.session.pc.iceConnectionState);
function updateCallbar(){
const show=isLive()&&!['call','prep'].includes(S.screen);
const bar=$('callbar');
bar.hidden=!show;
document.body.classList.toggle('has-callbar',show);
if(!show)return;
const useSelf=!S.remoteStream;
const v=$('callbar-video'),src=useSelf?S.stream:S.remoteStream;
if(v.srcObject!==src){v.srcObject=src||null;if(src)v.play().catch(()=>{});}
v.classList.toggle('mirrored',useSelf&&S.facing==='user');
$('callbar-off').hidden=!(useSelf?(!S.camOn||!videoTrack()):!S.peerCam);
const up=iceUp();
bar.classList.toggle('ringing',S.phase!=='active'||!up);
$('callbar-dot').className='dot '+(S.phase==='active'&&up?'ok':'warn');
$('callbar-label').textContent=
S.phase==='active'?(up?t('bar.live'):t('call.reconnecting'))
:S.phase==='calling'?t('bar.calling')
:S.phase==='joining'?t('bar.joining')
:t('bar.waiting');
$('callbar-name').textContent=S.peer?displayName(S.peer):t('bar.direct');
tickClocks();
}
function returnToCall(){
if(S.phase==='active'){showScreen('call');requestAnimationFrame(syncCallLayout);showCallUi();applyVideoRouting();ensureRemotePlayback();updatePlaceholder();}
else if(isLive()){showScreen('prep');configurePrep(S.prepMode||'waiting');}
}
function minimizeCall(){if(S.phase!=='active')return;closePop();closeLayer(true);showScreen(S.tab||'home');toast(t('call.minimized'));}
function guardBusy(){if(isLive()){toast(t('err.busySelf'),'warn');returnToCall();return true;}return false;}
async function api(p,{method='GET',body}={}){
const h={'Content-Type':'application/json'};if(S.auth?.token)h.Authorization='Bearer '+S.auth.token;
let r;try{r=await fetch(p,{method,headers:h,body:body?JSON.stringify(body):undefined});}catch{throw{code:'network'};}
let j=null;try{j=await r.json();}catch{}
if(!r.ok){if(r.status===401)clearAuth();throw{code:j?.error||'error'};}
return j;
}
const errText=c=>t('err.'+c)||t('err.error');
const avatarHTML=u=>{const p=displayPhoto(u);return p?'<img src="'+p+'" alt="">':initialOf(u);};
function clearAuth(){S.auth=null;S.profileFull=null;store.del('direct-auth');S.contacts=[];S.global=[];S.stats=null;S.presence={};signaling.close();updateProfileUI();syncPresenceLoop();}
function setAuth(token,user){S.auth={token,user};S.profileFull=null;store.set('direct-auth',token);S.profileGender=user.gender||'n';updateProfileUI();keepAlive();ensureProfileFull();}
function keepAlive(){if(S.auth)signaling.connect().catch(()=>{});else signaling.close();}
async function loadAuth(){
const tok=store.get('direct-auth');if(!tok)return;
S.auth={token:tok,user:null};
try{const j=await api('/api/me');S.auth.user=j.user;S.profileGender=j.user.gender||'n';}catch{clearAuth();return;}
updateProfileUI();keepAlive();
}
function buildGenderUI(){
for(const [id,get,set] of [['auth-gender',()=>S.regGender,v=>{S.regGender=v;}],['profile-gender',()=>S.profileGender,v=>{S.profileGender=v;}]]){
const box=$(id);if(!box)continue;box.textContent='';
for(const g of['f','m','n']){
const b=document.createElement('button');b.type='button';b.className='chip'+(get()===g?' active':'');b.textContent=t('gender.'+g);
b.onclick=()=>{set(g);buildGenderUI();syncAuthSubmit();syncProfileSave();};box.append(b);
}
}
}
function fmtTotal(ms){
const m=Math.floor(ms/60000);
if(m<60)return m+(S.lang==='uk'?' хв':'m');
return Math.floor(m/60)+(S.lang==='uk'?' год':'h')+' '+(m%60)+(S.lang==='uk'?' хв':'m');
}
function profileDirty(){
const u=S.auth?.user;if(!u)return false;
if(S.pendingAvatar!==null&&S.pendingAvatar!==S.profileBaseAvatar)return true;
if($('profile-name').value.trim()!==S.profileBaseName)return true;
if($('profile-nick').value.trim()!==S.profileBaseNick)return true;
if((S.profileGender||'n')!==S.profileBaseGender)return true;
if($('profile-newpass').value)return true;
return false;
}
function syncProfileSave(){const b=$('profile-submit');if(!b)return;b.disabled=!profileDirty()||b.classList.contains('loading');}
function authValid(){
const nick=$('auth-nick').value.trim(),pass=$('auth-pass').value;
if(!nick||!pass)return false;
if(S.authMode==='register'){if(pass!==$('auth-confirm').value)return false;if(!S.regGender)return false;}
return true;
}
function syncAuthSubmit(){const b=$('auth-submit');if(!b)return;b.disabled=!authValid()||b.classList.contains('loading');}
function cardDirty(){
if(!S.card?.saved||!S.cardDraft)return false;
return $('card-name-input').value.trim()!==(S.card.alias||'')||(S.cardDraft.photo||'')!==(S.card.photoOrig||'');
}
function syncCardSave(){const b=$('card-save');if(!b)return;b.disabled=!cardDirty()||b.classList.contains('loading');}
function updateProfileUI(){
const u=S.auth?.user;
$('profile-guest').hidden=!!u;$('profile-user').hidden=!u;
$('contacts-auth').hidden=!!u;$('contacts-body').hidden=!u;
if(u){
const fullU=S.profileFull?{...u,avatar:S.profileFull}:u;
$('prof-avatar').innerHTML=avatarHTML(fullU);
$('prof-name').textContent=u.name||u.nickname;
$('prof-nick').textContent='@'+u.nickname;
$('prof-pres').classList.add('on');$('prof-pres').lastElementChild.textContent=t('profile.youOnline');
$('prof-gender').textContent=t('gender.'+(u.gender||'n'));
const st=S.stats;
$('stat-contacts').textContent=st?st.contacts:S.contacts.length;
$('stat-calls').textContent=st?st.calls:'—';
$('stat-time').textContent=st?fmtTotal(st.ms):'—';
$('prof-since').textContent=st?.since?new Date(st.since).toLocaleDateString(S.lang==='uk'?'uk-UA':'en-GB',{day:'2-digit',month:'long',year:'numeric'}):'—';
const pa=S.pendingAvatar!==null?safePhoto(S.pendingAvatar):null;
$('profile-avatar').innerHTML=pa?'<img src="'+pa+'" alt="">':(S.pendingAvatar!==null?initialOf(u):avatarHTML(fullU));
$('btn-avatar-edit').disabled=!(S.pendingAvatar!==null?safePhoto(S.pendingAvatar):safePhoto(S.profileFull||u.avatar));
}
buildGenderUI();syncProfileSave();
}
async function ensureProfileFull(){
const u=S.auth?.user;if(!u)return '';
if(S.pendingAvatar!==null)return safePhoto(S.pendingAvatar);
if(S.profileFull)return S.profileFull;
try{const j=await api('/api/users/'+u.id+'/avatar');if(S.auth?.user?.id!==u.id)return '';S.profileFull=safePhoto(j.avatar);updateProfileUI();}catch{}
return S.profileFull||safePhoto(u.avatar);
}
async function loadStats(){if(!S.auth)return;try{S.stats=await api('/api/stats');}catch{S.stats=null;}updateProfileUI();}
function openEdit(){
const u=S.auth?.user;if(!u)return;
S.pendingAvatar=null;S.pendingAvatarThumb=null;S.profileGender=u.gender||'n';
S.profileBaseAvatar=safePhoto(u.avatar);S.profileBaseName=u.name||'';S.profileBaseNick=u.nickname;S.profileBaseGender=u.gender||'n';
$('profile-name').value=u.name||'';$('profile-nick').value=u.nickname;
$('profile-curpass').value='';$('profile-newpass').value='';$('profile-error').hidden=true;
updateProfileUI();syncProfileSave();openLayer($('edit-sheet'),$('edit-scrim'));
}
function openAuth(mode){
S.authMode=mode;fillAuthText();
$('auth-nick').value='';$('auth-pass').value='';$('auth-confirm').value='';$('auth-name').value='';
$('auth-error').hidden=true;resetRegExtras();syncAuthSubmit();
openLayer($('auth-sheet'),$('auth-scrim'));
}
function fillAuthText(){
const reg=S.authMode==='register';
$('auth-title').textContent=t(reg?'auth.submitRegister':'auth.submitLogin');
$('auth-submit').textContent=t(reg?'auth.submitRegister':'auth.submitLogin');
$('auth-toggle').textContent=t(reg?'auth.toLogin':'auth.toRegister');
$('auth-confirm-wrap').hidden=!reg;$('auth-extra').hidden=!reg;
syncAuthSubmit();
}
function resetRegExtras(){S.regAvatar=null;S.regAvatarThumb=null;S.regGender=null;$('auth-avatar').innerHTML='<svg class="ic"><use href="#i-user"/></svg>';$('btn-auth-avatar-clear').hidden=true;buildGenderUI();syncAuthSubmit();}
const IMG_LIMIT=190000;
const IMG_BAD_TYPE=/^image\/(heic|heif|heic-sequence|heif-sequence|tiff|x-tiff|svg\+xml)$/i;
const IMG_BAD_EXT=/\.(heic|heif|tif|tiff|svg)$/i;
const ED_STEPS=[[512,.85],[448,.82],[384,.78],[320,.75],[256,.72],[192,.7]];
const ROT_BAND=7,ROT_RAW=187;
const rotRawToDeg=r=>Math.abs(r)<=ROT_BAND?0:(r>0?r-ROT_BAND:r+ROT_BAND);
const rotDegToRaw=d=>d===0?0:(d>0?d+ROT_BAND:d-ROT_BAND);
async function decodeImage(file){
if(typeof createImageBitmap==='function'){
try{return await createImageBitmap(file,{imageOrientation:'from-image'});}catch{}
try{return await createImageBitmap(file);}catch{}
}
return await new Promise((res,rej)=>{
const url=URL.createObjectURL(file),img=new Image();
img.onload=()=>{URL.revokeObjectURL(url);res(img);};
img.onerror=()=>{URL.revokeObjectURL(url);rej(new Error('decode'));};
img.src=url;
});
}
const ED={open:false,img:null,W:0,H:0,V:0,zoom:1,angle:0,mx:1,my:1,tx:0,ty:0,size:512,grid:true,round:true,cb:null,back:null,raf:0,ptrs:new Map(),drag:null,pinch:null};
function edCover(){
const c=Math.abs(Math.cos(ED.angle)),s=Math.abs(Math.sin(ED.angle));
return ED.V*(c+s)/Math.min(ED.W,ED.H);
}
function edScale(){return ED.zoom*edCover();}
function edClampOffset(){
const a=ED.angle,c=Math.cos(a),sn=Math.sin(a),sc=edScale();
const e=ED.V/2*(Math.abs(c)+Math.abs(sn));
const ax=Math.max(0,sc*ED.W/2-e),ay=Math.max(0,sc*ED.H/2-e);
let u=ED.tx*c+ED.ty*sn,v=-ED.tx*sn+ED.ty*c;
u=clamp(u,-ax,ax);v=clamp(v,-ay,ay);
ED.tx=u*c-v*sn;ED.ty=u*sn+v*c;
}
function edDraw(){
ED.raf=0;
const cv=$('ed-canvas');if(!cv||!ED.img||!ED.V)return;
const dpr=Math.min(2,window.devicePixelRatio||1),V=ED.V,px=Math.round(V*dpr);
if(cv.width!==px){cv.width=px;cv.height=px;}
const ctx=cv.getContext('2d');if(!ctx)return;
edClampOffset();
const sc=edScale();
ctx.setTransform(dpr,0,0,dpr,0,0);
ctx.clearRect(0,0,V,V);
ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';
ctx.save();
ctx.translate(V/2+ED.tx,V/2+ED.ty);
ctx.rotate(ED.angle);
ctx.scale(sc*ED.mx,sc*ED.my);
ctx.drawImage(ED.img,-ED.W/2,-ED.H/2,ED.W,ED.H);
ctx.restore();
}
function edQueue(){if(!ED.raf)ED.raf=requestAnimationFrame(edDraw);}
function edLayout(){
const st=$('ed-stage');if(!st||!ED.open)return;
const V=Math.max(150,Math.min(st.clientWidth-28,st.clientHeight-28,560));
const old=ED.V;ED.V=V;
if(old&&old!==V){ED.tx*=V/old;ED.ty*=V/old;}
const f=$('ed-frame');f.style.width=V+'px';f.style.height=V+'px';
edQueue();
}
function edSync(){
$('ed-zoom').value=String(Math.round(ED.zoom*100));
$('ed-zoom-val').textContent=Math.round(ED.zoom*100)+'%';
const deg=Math.round(ED.angle*180/Math.PI);
$('ed-rot').value=String(rotDegToRaw(deg));
$('ed-rot-val').textContent=deg+'°';
const tog=(id,on)=>{const b=$(id);b.classList.toggle('active',on);b.setAttribute('aria-pressed',String(on));};
tog('ed-mirror-h',ED.mx<0);tog('ed-mirror-v',ED.my<0);tog('ed-grid-btn',ED.grid);tog('ed-round-btn',ED.round);
$('ed-grid').hidden=!ED.grid;$('ed-round').hidden=!ED.round;
edQueue();
}
function edLabels(){
$('ed-title').textContent=t('ed.title');
$('ed-hint').textContent=t('ed.hint');
$('ed-lab-zoom').textContent=t('ed.zoom');
$('ed-lab-rot').textContent=t('ed.rotate');
$('ed-zoom').setAttribute('aria-label',t('ed.zoom'));
$('ed-rot').setAttribute('aria-label',t('ed.rotate'));
$('ed-mh-l').textContent=t('ed.mirrorH');
$('ed-mv-l').textContent=t('ed.mirrorV');
$('ed-grid-l').textContent=t('ed.grid');
$('ed-round-l').textContent=t('ed.round');
$('ed-reset-l').textContent=t('ed.reset');
$('ed-left').setAttribute('aria-label',t('ed.left'));$('ed-left').title=t('ed.left');
$('ed-right').setAttribute('aria-label',t('ed.right'));$('ed-right').title=t('ed.right');
$('ed-mirror-h').setAttribute('aria-label',t('ed.mirrorH'));
$('ed-mirror-v').setAttribute('aria-label',t('ed.mirrorV'));
$('ed-grid-btn').setAttribute('aria-label',t('ed.grid'));
$('ed-round-btn').setAttribute('aria-label',t('ed.round'));
$('ed-reset').setAttribute('aria-label',t('ed.reset'));
$('ed-cancel').textContent=t('ed.cancel');
$('ed-apply-l').textContent=t('ed.apply');
$('ed-close').setAttribute('aria-label',t('ed.cancel'));
}
function edReset(){ED.zoom=1;ED.angle=0;ED.mx=1;ED.my=1;ED.tx=0;ED.ty=0;edSync();}
function edRotate(deg){
let a=ED.angle+deg*Math.PI/180;
while(a>Math.PI)a-=2*Math.PI;
while(a<-Math.PI)a+=2*Math.PI;
ED.angle=a;edSync();
}
function edRenderTo(ctx,size){
const k=size/ED.V,sc=edScale();
ctx.setTransform(1,0,0,1,0,0);
ctx.fillStyle='#0A0F16';ctx.fillRect(0,0,size,size);
ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';
ctx.translate(size/2+ED.tx*k,size/2+ED.ty*k);
ctx.rotate(ED.angle);
ctx.scale(sc*ED.mx*k,sc*ED.my*k);
ctx.drawImage(ED.img,-ED.W/2,-ED.H/2,ED.W,ED.H);
}
function edExport(){
if(!ED.img||!ED.V)return null;
edClampOffset();
const c=document.createElement('canvas'),ctx=c.getContext('2d');
if(!ctx)return null;
for(const [size,q] of ED_STEPS){
if(size>ED.size)continue;
c.width=size;c.height=size;
edRenderTo(ctx,size);
let data=null;try{data=c.toDataURL('image/jpeg',q);}catch{data=null;}
if(data&&data.startsWith('data:image/jpeg')&&data.length<=IMG_LIMIT)return data;
}
return null;
}
function edExportThumb(){
if(!ED.img||!ED.V)return '';
edClampOffset();
const c=document.createElement('canvas'),ctx=c.getContext('2d');
if(!ctx)return '';
c.width=96;c.height=96;
edRenderTo(ctx,96);
try{const d=c.toDataURL('image/jpeg',0.7);return d.startsWith('data:image/jpeg')?d:'';}catch{return '';}
}
function edTeardown(){
ED.open=false;$('img-editor').hidden=true;document.body.classList.remove('ed-open');
if(ED.raf){cancelAnimationFrame(ED.raf);ED.raf=0;}
try{ED.img?.close?.();}catch{}
ED.img=null;ED.cb=null;ED.ptrs.clear();ED.drag=null;ED.pinch=null;
backClose(ED.back);ED.back=null;
$('ed-frame').classList.remove('dragging');
}
function closeImageEditor(apply){
if(!ED.open)return;
if(apply){
const data=edExport();
if(!data){toast(t('err.imgSize'),'bad');return;}
const thumb=edExportThumb();
const cb=ED.cb;edTeardown();if(cb)cb(data,thumb);
}else edTeardown();
}
function startImageEditor(img,cb){
const w=img.naturalWidth||img.width,h=img.naturalHeight||img.height;
if(!w||!h){try{img.close?.();}catch{}toast(t('err.imgDecode'),'bad');return;}
closeImageEditor(false);
ED.img=img;ED.W=w;ED.H=h;ED.cb=cb;ED.V=0;
ED.zoom=1;ED.angle=0;ED.mx=1;ED.my=1;ED.tx=0;ED.ty=0;
ED.grid=true;ED.round=true;
ED.open=true;
$('img-editor').hidden=false;document.body.classList.add('ed-open');
ED.back=backOpen(()=>closeImageEditor(false));
edLabels();edLayout();edSync();
requestAnimationFrame(()=>{edLayout();edSync();});
}
async function readImage(file,cb){
if(!file)return;
if(IMG_BAD_TYPE.test(file.type||'')||IMG_BAD_EXT.test(file.name||'')){toast(t('err.imgFormat'),'bad');return;}
let bmp;
try{bmp=await decodeImage(file);}catch{toast(t('err.imgDecode'),'bad');return;}
startImageEditor(bmp,cb);
}
async function editImageData(data,cb){
if(!safePhoto(data)){toast(t('err.imgDecode'),'bad');return;}
let img;
try{img=await new Promise((res,rej)=>{const i=new Image();i.onload=()=>res(i);i.onerror=()=>rej(new Error('decode'));i.src=data;});}
catch{toast(t('err.imgDecode'),'bad');return;}
startImageEditor(img,cb);
}
{
const frame=$('ed-frame');
frame.addEventListener('pointerdown',e=>{
if(!ED.open)return;
e.preventDefault();
frame.setPointerCapture(e.pointerId);
ED.ptrs.set(e.pointerId,{x:e.clientX,y:e.clientY});
if(ED.ptrs.size===1){ED.drag={x:e.clientX,y:e.clientY,tx:ED.tx,ty:ED.ty};frame.classList.add('dragging');}
else if(ED.ptrs.size===2){const[a,b]=[...ED.ptrs.values()];ED.pinch={d:Math.hypot(a.x-b.x,a.y-b.y),z:ED.zoom};ED.drag=null;}
});
frame.addEventListener('pointermove',e=>{
if(!ED.ptrs.has(e.pointerId))return;
ED.ptrs.set(e.pointerId,{x:e.clientX,y:e.clientY});
if(ED.ptrs.size>=2&&ED.pinch){
const[a,b]=[...ED.ptrs.values()],d=Math.hypot(a.x-b.x,a.y-b.y);
if(ED.pinch.d>0){ED.zoom=clamp(ED.pinch.z*d/ED.pinch.d,1,4);edSync();}
return;
}
if(ED.drag){ED.tx=ED.drag.tx+(e.clientX-ED.drag.x);ED.ty=ED.drag.ty+(e.clientY-ED.drag.y);edQueue();}
});
const edUp=e=>{
ED.ptrs.delete(e.pointerId);
if(ED.ptrs.size<2)ED.pinch=null;
if(!ED.ptrs.size){ED.drag=null;frame.classList.remove('dragging');}
else{const p=[...ED.ptrs.values()][0];ED.drag={x:p.x,y:p.y,tx:ED.tx,ty:ED.ty};}
};
frame.addEventListener('pointerup',edUp);
frame.addEventListener('pointercancel',edUp);
frame.addEventListener('wheel',e=>{if(!ED.open)return;e.preventDefault();ED.zoom=clamp(ED.zoom*Math.exp(-e.deltaY*0.0016),1,4);edSync();},{passive:false});
frame.addEventListener('dblclick',()=>{if(ED.open)edReset();});
$('ed-zoom').addEventListener('input',e=>{ED.zoom=clamp(Number(e.target.value)/100,1,4);edSync();});
$('ed-rot').addEventListener('input',e=>{ED.angle=rotRawToDeg(Number(e.target.value))*Math.PI/180;edSync();});
$('ed-left').addEventListener('click',()=>edRotate(-90));
$('ed-right').addEventListener('click',()=>edRotate(90));
$('ed-mirror-h').addEventListener('click',()=>{ED.mx=-ED.mx;edSync();});
$('ed-mirror-v').addEventListener('click',()=>{ED.my=-ED.my;edSync();});
$('ed-grid-btn').addEventListener('click',()=>{ED.grid=!ED.grid;edSync();});
$('ed-round-btn').addEventListener('click',()=>{ED.round=!ED.round;edSync();});
$('ed-reset').addEventListener('click',edReset);
$('ed-close').addEventListener('click',()=>closeImageEditor(false));
$('ed-cancel').addEventListener('click',()=>closeImageEditor(false));
$('ed-apply').addEventListener('click',()=>closeImageEditor(true));
$('img-editor').addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.tagName!=='BUTTON'){e.preventDefault();closeImageEditor(true);}});
$('pv-close').addEventListener('click',closePhotoViewer);
$('pv-stage').addEventListener('click',e=>{if(e.target===$('pv-stage'))closePhotoViewer();});
}
async function submitAuth(e){
e.preventDefault();const err=$('auth-error');err.hidden=true;
if(!authValid())return;
const reg=S.authMode==='register';
const nick=$('auth-nick').value.trim(),pass=$('auth-pass').value;
const body={nickname:nick,password:pass};
if(reg){body.name=$('auth-name').value.trim();body.gender=S.regGender;if(S.regAvatar){body.avatar=S.regAvatar;body.avatarThumb=S.regAvatarThumb||'';}}
const btn=$('auth-submit');btn.classList.add('loading');btn.disabled=true;
try{const j=await api('/api/'+(reg?'register':'login'),{method:'POST',body});
setAuth(j.token,j.user);toast(t(reg?'toast.registered':'toast.loggedIn'));
closeLayer();loadContacts();loadStats();showScreen('profile');}
catch(e2){err.textContent=errText(e2.code);err.hidden=false;}finally{btn.classList.remove('loading');syncAuthSubmit();}
}
async function doLogout(){
if(isLive())endCall('local');
try{await api('/api/logout',{method:'POST'});}catch{}
clearAuth();toast(t('toast.loggedOut'));showScreen('profile');
}
async function saveProfile(e){
e.preventDefault();const err=$('profile-error');err.hidden=true;
if(!profileDirty())return;
const body={name:$('profile-name').value.trim(),nickname:$('profile-nick').value.trim(),gender:S.profileGender||'n'};
const np=$('profile-newpass').value;if(np){body.password=np;body.currentPassword=$('profile-curpass').value;}
if(S.pendingAvatar!==null){body.avatar=S.pendingAvatar;body.avatarThumb=S.pendingAvatarThumb||'';}
const btn=$('profile-submit');btn.classList.add('loading');btn.disabled=true;
try{const j=await api('/api/me',{method:'PATCH',body});S.auth.user=j.user;S.profileGender=j.user.gender;S.pendingAvatar=null;S.pendingAvatarThumb=null;S.profileFull=null;
updateProfileUI();closeLayer();toast(t('toast.profileSaved'));loadContacts();ensureProfileFull();}
catch(e2){err.textContent=errText(e2.code);err.hidden=false;}finally{btn.classList.remove('loading');syncProfileSave();}
}
async function loadContacts(){if(!S.auth)return;try{const j=await api('/api/contacts');S.contacts=j.contacts||[];for(const c of S.contacts)S.presence[c.user.id]=c.presence;}catch{S.contacts=[];}if(!screens.contacts.hidden)renderContacts();updateProfileUI();}
const viewOf=c=>({...c.user,alias:c.alias||'',photo:c.photo||'',presence:c.presence});
function iconBtn(cls,icon,label,fn){
const b=document.createElement('button');b.className='btn '+cls;b.innerHTML='<svg class="ic"><use href="#i-'+icon+'"/></svg>';
b.title=label;b.setAttribute('aria-label',label);b.onclick=fn;return b;
}
function personRow(u,actions,onOpen){
const head=document.createElement('button');head.className='contact-head';head.type='button';
head.setAttribute('aria-label',displayName(u));
const av=document.createElement('span');av.className='avatar';av.innerHTML=avatarHTML(u);
const grow=document.createElement('div');grow.className='grow';
const n=document.createElement('div');n.className='nick';n.textContent=displayName(u);
const s=document.createElement('div');s.className='sub';s.textContent='@'+u.nickname;
const pres=document.createElement('div');pres.className='pres';pres.innerHTML='<span class="pd"></span><span></span>';
paintPresence(pres,u);
grow.append(n,s,pres);
const chev=document.createElement('svg');chev.setAttribute('class','ic chev');chev.innerHTML='<use href="#i-chev"/>';
head.append(av,grow,chev);head.onclick=onOpen;
const wrap=document.createElement('div');wrap.className='contact';wrap.append(head);
if(actions)wrap.append(actions);
return wrap;
}
function renderContacts(){
const box=$('contacts-list');box.textContent='';
if(!S.auth)return;
if(!S.contacts.length){const e=document.createElement('div');e.className='empty';e.textContent=t('contacts.empty');box.append(e);}
for(const c of S.contacts){
const u=viewOf(c);
const btns=document.createElement('div');btns.className='contact-btns';
btns.append(
iconBtn('btn-primary','video',t('contacts.call'),()=>callUser(u,{video:true})),
iconBtn('btn-primary','phone',t('contacts.audioCall'),()=>callUser(u,{video:false})),
iconBtn('btn-soft','edit',t('contacts.edit'),()=>openCard(u,true)),
iconBtn('btn-danger','trash',t('contacts.remove'),()=>removeContact(u))
);
box.append(personRow(u,btns,()=>openCard(u)));
}
const gb=$('global-block'),gl=$('global-list');gl.textContent='';
if(S.query.trim().length>=2){
gb.hidden=false;
if(!S.global.length){const e=document.createElement('div');e.className='empty';e.textContent=t('contacts.noResults');gl.append(e);}
for(const raw of S.global){
const u=withAlias(raw);u.presence=raw.presence||S.presence[raw.id];
const btns=document.createElement('div');btns.className='contact-btns';
const add=u.saved?iconBtn('btn-soft','check',t('contacts.added'),()=>{}):iconBtn('btn-soft','plus',t('contacts.add'),()=>addContact(u.nickname));
if(u.saved)add.disabled=true;
btns.append(
iconBtn('btn-primary','video',t('contacts.call'),()=>callUser(u,{video:true})),
iconBtn('btn-primary','phone',t('contacts.audioCall'),()=>callUser(u,{video:false})),
add);
gl.append(personRow(u,btns,()=>openCard(u)));
}
}else gb.hidden=true;
}
async function runGlobal(){
const q=S.query.trim();
if(q.length<2){S.global=[];renderContacts();return;}
try{const j=await api('/api/search?q='+encodeURIComponent(q));S.global=j.users||[];for(const u of S.global)S.presence[u.id]=u.presence;}catch{S.global=[];}
if(!screens.contacts.hidden)renderContacts();
}
async function addContact(nick){try{await api('/api/contacts',{method:'POST',body:{nickname:nick}});toast(t('toast.contactAdded'));await loadContacts();runGlobal();if(S.card)renderCard();}catch(e){toast(errText(e.code),'bad');}}
async function removeContact(u){
const ok=await askConfirm(t('confirm.removeTitle'),t('confirm.removeText',{name:displayName(u)}),t('confirm.remove'));
if(!ok)return;
try{await api('/api/contacts/'+u.id,{method:'DELETE'});toast(t('toast.contactRemoved'));closeLayer();await loadContacts();runGlobal();}
catch(e){toast(errText(e.code),'bad');}
}
const CA={p:0,hintDone:store.get('direct-card-hint')==='1'};
const WIDE_MQ=window.matchMedia('(min-width:900px)');
const isWideCard=()=>WIDE_MQ.matches;
function cardMetrics(){
const hero=$('card-hero');
const W=hero.clientWidth||window.innerWidth;
if(isWideCard()){
const pad=22,CW=Math.min(W,1100),off=Math.round((W-CW)/2);
const s0=Math.round(clamp(window.innerHeight*0.30,190,300));
const s1=Math.round(Math.max(s0+80,Math.min(window.innerHeight*0.66,CW-pad*2,680)));
return{wide:true,W,pad,off,CW,s0,s1};
}
const H0=Math.round(clamp(window.innerHeight*0.33,170,260));
const H1=Math.round(Math.max(H0+40,Math.min(W,window.innerHeight*0.62)));
return{wide:false,W,H0,H1};
}
function paintCard(p,animate=true){
const card=$('contact-card');if(!card||card.hidden)return;
CA.p=clamp(p,0,1);
const m=cardMetrics(),hero=$('card-hero'),shot=$('card-shot'),text=$('card-hero-text'),bg=$('card-hero-bg');
hero.classList.toggle('dragging',!animate);
const sq=CA.p>0.5;
if(m.wide){
const{pad,off,CW,s0,s1}=m,Sz=s0+(s1-s0)*CA.p;
hero.style.height=(Sz+pad*2).toFixed(1)+'px';
shot.style.left=(off+pad)+'px';shot.style.top=pad+'px';
shot.style.width=Sz.toFixed(1)+'px';shot.style.height=Sz.toFixed(1)+'px';shot.style.transform='none';
shot.classList.toggle('zoomed',sq);
$('card-shot-scrim').style.opacity=String(CA.p);
$('card-shot-cue').style.opacity=String(Math.max(0,1-CA.p*1.6));
bg.style.opacity='0';
const gap=26,lC=off+pad+s0+gap,lE=off+pad+20;
const wC=Math.min(Math.max(200,CW-(pad+s0+gap)-pad),560),wE=s1-40;
text.style.right='auto';text.style.bottom='auto';text.style.margin='0';text.style.maxWidth='none';
text.style.width=(wC+(wE-wC)*CA.p).toFixed(1)+'px';
const th=text.offsetHeight||88;
const tC=Math.max(pad,pad+(s0-th)/2),tE=pad+s1-th-20;
text.style.left=(lC+(lE-lC)*CA.p).toFixed(1)+'px';
text.style.top=(tC+(tE-tC)*CA.p).toFixed(1)+'px';
}else{
const{W,H0,H1}=m;
hero.style.height=(H0+(H1-H0)*CA.p).toFixed(1)+'px';
shot.style.left='';shot.style.top='';shot.style.transform='';shot.style.height='';
shot.style.width=(W+(H1-W)*CA.p).toFixed(1)+'px';
shot.classList.remove('zoomed');
$('card-shot-scrim').style.opacity='0';
$('card-shot-cue').style.opacity='0';
bg.style.opacity=String(CA.p);
text.style.left='';text.style.top='';text.style.width='';text.style.right='';text.style.bottom='';text.style.margin='';text.style.maxWidth='';
}
setIcon($('card-aspect'),sq?'shrink':'expand');
$('card-aspect').setAttribute('aria-label',t(m.wide?(sq?'card.zoomOut':'card.zoomIn'):(sq?'card.collapse':'card.expand')));
shot.setAttribute('aria-label',t(sq?'card.zoomOut':'card.zoomIn'));
$('card-pull-text').textContent=t(m.wide?'card.expandHint':'card.pullHint');
setIcon($('card-pull-hint'),m.wide?'expand':'minimize');
$('card-pull-hint').hidden=sq||CA.hintDone;
}
function snapCard(to){
CA.p=to>0.5?1:0;
if(CA.p===1&&!CA.hintDone){CA.hintDone=true;store.set('direct-card-hint','1');}
paintCard(CA.p,true);
}
function openCard(u,edit=false){
const c=S.contacts.find(x=>x.user.id===u.id);
S.card={id:u.id,nickname:u.nickname,baseName:u.name||'',basePhoto:u.avatar||'',gender:u.gender||'n',
alias:c?.alias||u.alias||'',photo:c?.photo||u.photo||'',saved:!!c,presence:u.presence||S.presence[u.id],
baseFull:null,photoFull:null,photoOrig:null,fullLoaded:false};
S.cardEditing=false;S.cardDraft=null;CA.p=0;
renderCard();openLayer($('contact-card'),$('card-scrim'));
requestAnimationFrame(()=>paintCard(0,false));
loadCardHistory();refreshPresence();loadCardFull();
if(edit&&S.card.saved)startCardEdit();
}
async function loadCardFull(){
const c=S.card;if(!c||c.fullLoaded)return;c.fullLoaded=true;
try{
const j=await api('/api/users/'+c.id+'/avatar');
if(S.card?.id!==c.id)return;
S.card.baseFull=safePhoto(j.avatar);
S.card.photoOrig=c.photo?safePhoto(j.photo):'';
S.card.photoFull=S.card.photoOrig;
renderCard();
}catch{c.fullLoaded=false;}
}
function cardDisplay(){const c=S.card;return {alias:c.alias,name:c.baseName,nickname:c.nickname,photo:c.photoFull||c.photo,avatar:c.baseFull||c.basePhoto,gender:c.gender,presence:c.presence,id:c.id};}
function syncOrigCard(){
const c=S.card;if(!c)return;
const base=safePhoto(c.baseFull||c.basePhoto);
const custom=!!(c.photo||(S.cardEditing&&S.cardDraft?.photo));
$('card-orig').hidden=!(base&&custom);
if(base){
$('card-orig-th').innerHTML='<img src="'+base+'" alt="">';
$('card-orig-t1').textContent=t('card.profilePhoto');
$('card-orig-t2').textContent=t('card.profilePhotoSub',{nick:c.nickname});
}
}
function renderCard(){
const c=S.card;if(!c)return;
const d=cardDisplay(),name=displayName(d),photo=displayPhoto(d);
$('card-photo').hidden=!photo;$('card-fallback').hidden=!!photo;
if(photo)$('card-photo').src=photo;else $('card-initial').textContent=initialOf(d);
$('card-hero-bg').style.backgroundImage=photo?'url("'+photo+'")':'none';
$('card-name').textContent=name;
$('card-nick').textContent='@'+c.nickname+(c.alias&&c.baseName?' · '+t('card.profileName',{name:c.baseName}):'');
paintPresence($('card-pres'),d);
$('card-badge').hidden=!(c.alias||c.photo);
$('card-edit').hidden=!c.saved;$('card-remove').hidden=!c.saved;$('card-add').hidden=c.saved;
$('card-edit-block').hidden=!S.cardEditing;
syncOrigCard();
renderCardHistory();syncCardSave();
if(!$('contact-card').hidden)paintCard(CA.p,false);
}
async function startCardEdit(){
if(!S.card?.saved)return;
await loadCardFull();
if(!S.card?.saved)return;
S.cardEditing=true;S.cardDraft={name:S.card.alias,photo:S.card.photoOrig||'',photoThumb:(S.card.photo&&S.card.photo.length<=15000)?S.card.photo:''};
$('card-name-input').value=S.card.alias;
$('card-name-input').placeholder=S.card.baseName||S.card.nickname;
$('card-error').hidden=true;
renderCardDraft();renderCard();syncCardSave();
}
function renderCardDraft(){
const p=safePhoto(S.cardDraft?.photo||S.card.baseFull||S.card.basePhoto);
$('card-photo-prev').innerHTML=p?'<img src="'+p+'" alt="">':initialOf(cardDisplay());
$('card-photo-reset').hidden=!S.cardDraft?.photo;
$('card-photo-edit').disabled=!p;
syncOrigCard();
syncCardSave();
}
async function saveCard(){
if(!S.card?.saved||!cardDirty())return;
const btn=$('card-save');btn.classList.add('loading');btn.disabled=true;$('card-error').hidden=true;
const draftPhoto=S.cardDraft?.photo||'',draftThumb=S.cardDraft?.photoThumb||'';
try{
await api('/api/contacts/'+S.card.id,{method:'PATCH',body:{name:$('card-name-input').value.trim(),photo:draftPhoto,photoThumb:draftThumb}});
await loadContacts();
const c=S.contacts.find(x=>x.user.id===S.card.id);
S.card.alias=c?.alias||'';S.card.photo=c?.photo||'';
S.card.photoFull=draftPhoto;S.card.photoOrig=draftPhoto;
S.cardEditing=false;S.cardDraft=null;
renderCard();runGlobal();toast(t('card.saved'));
}catch(e){$('card-error').textContent=errText(e.code);$('card-error').hidden=false;}
finally{btn.classList.remove('loading');syncCardSave();}
}
async function loadCardHistory(){
const id=S.card?.id;if(!id)return;
const box=$('card-history');box.textContent='';
const l=document.createElement('div');l.className='hist-row hist-note';l.textContent='…';box.append(l);
try{const j=await api('/api/history/'+id);S.history[id]=j.history||[];}catch{S.history[id]=[];}
if(S.card?.id===id)renderCardHistory();
}
function renderCardHistory(){
const box=$('card-history');if(!box||!S.card)return;box.textContent='';
const entries=S.history[S.card.id];
if(!entries){const l=document.createElement('div');l.className='hist-row hist-note';l.textContent='…';box.append(l);return;}
if(!entries.length){const e=document.createElement('div');e.className='empty';e.textContent=t('card.noHistory');box.append(e);return;}
for(const e of entries.slice(0,20)){
const st=['completed','missed','declined','cancelled'].includes(e.status)?e.status:'cancelled';
const r=document.createElement('div');r.className='hist-row st-'+st;
const media=document.createElement('span');media.className='hist-media';
media.innerHTML='<svg class="ic"><use href="#i-'+(e.video===false?'phone':'video')+'"/></svg>';
media.title=e.video===false?t('contacts.audioCall'):t('contacts.call');
const arrow=document.createElement('span');arrow.className='hist-arrow';arrow.textContent=e.dir==='in'?'↙':'↗';
const stx=document.createElement('span');stx.className='hist-st';stx.textContent=t('hist.'+st);
const when=document.createElement('span');when.className='hist-when';when.textContent=new Date(e.at).toLocaleString(S.lang==='uk'?'uk-UA':'en-GB',{day:'2-digit',month:'short',hour:'2-digit',minute:'2-digit'});
const dur=document.createElement('span');dur.className='hist-dur';dur.textContent=e.duration?fmtDur(e.duration):'';
r.append(media,arrow,stx,when,dur);box.append(r);
}
}
{
const hero=$('card-hero');let d=null;
hero.addEventListener('pointerdown',e=>{
if(isWideCard())return;
if(e.target.closest('.card-top-btns'))return;
hero.setPointerCapture(e.pointerId);
const m=cardMetrics();
d={y:e.clientY,p:CA.p,span:Math.max(1,m.H1-m.H0),t:performance.now(),moved:false};
hero.classList.add('dragging');
});
hero.addEventListener('pointermove',e=>{
if(!d)return;
const dy=e.clientY-d.y;
if(Math.abs(dy)>4)d.moved=true;
paintCard(d.p+dy/d.span,false);
});
const cardUp=e=>{
if(!d)return;
const dy=e.clientY-d.y,dt=Math.max(1,performance.now()-d.t),v=dy/dt;
hero.classList.remove('dragging');
if(!d.moved)snapCard(CA.p>0.5?0:1);
else snapCard(v>0.45?1:v<-0.45?0:(CA.p>0.4?1:0));
d=null;
};
hero.addEventListener('pointerup',cardUp);
hero.addEventListener('pointercancel',()=>{if(d){hero.classList.remove('dragging');snapCard(CA.p>0.4?1:0);d=null;}});
$('card-aspect').addEventListener('click',()=>snapCard(CA.p>0.5?0:1));
$('card-shot').addEventListener('click',e=>{
if(isWideCard()||e.detail===0){e.preventDefault();snapCard(CA.p>0.5?0:1);}
});
$('contact-card').addEventListener('wheel',e=>{
if(!isWideCard()||$('contact-card').hidden)return;
const body=$('contact-card').querySelector('.card-scroll');
const atTop=(body?.scrollTop||0)<=0;
if(e.deltaY<0&&CA.p<0.5&&atTop){e.preventDefault();snapCard(1);}
else if(e.deltaY>0&&CA.p>0.5&&atTop){e.preventDefault();snapCard(0);}
},{passive:false});
WIDE_MQ.addEventListener?.('change',()=>{if(!$('contact-card').hidden)paintCard(CA.p,false);});
$('card-orig').addEventListener('click',()=>{if(S.card)openPhotoViewer(S.card.baseFull||S.card.basePhoto,t('card.profilePhoto'),'@'+S.card.nickname);});
$('card-photo-prev').addEventListener('click',()=>{
if(!S.card)return;
const own=safePhoto(S.cardDraft?.photo);
if(own)openPhotoViewer(own,t('card.yourPhoto'),'@'+S.card.nickname);
else openPhotoViewer(S.card.baseFull||S.card.basePhoto,t('card.profilePhoto'),'@'+S.card.nickname);
});
$('card-photo-edit').addEventListener('click',()=>{
if(!S.card)return;
const src=safePhoto(S.cardDraft?.photo)||safePhoto(S.card.baseFull||S.card.basePhoto);
if(!src)return;
editImageData(src,(data,thumb)=>{if(!S.cardDraft)S.cardDraft={name:$('card-name-input').value,photo:'',photoThumb:''};S.cardDraft.photo=data;S.cardDraft.photoThumb=thumb||'';renderCardDraft();});
});
}
const videoTrack=()=>S.stream?.getVideoTracks()[0]??null;
const audioTrack=()=>S.stream?.getAudioTracks()[0]??null;
const remoteEl=()=>S.swapped?$('local-video'):$('remote-video');
function applyVideoRouting(){
const big=$('remote-video'),small=$('local-video');
const bs=S.swapped?S.stream:S.remoteStream,ss=S.swapped?S.remoteStream:S.stream;
if(big.srcObject!==bs)big.srcObject=bs||null;
if(small.srcObject!==ss)small.srcObject=ss||null;
big.muted=S.swapped;small.muted=!S.swapped;
big.classList.toggle('self',S.swapped);
big.classList.toggle('mirrored',S.swapped&&S.facing==='user');
small.classList.toggle('mirrored',!S.swapped&&S.facing==='user');
big.play().catch(()=>{});small.play().catch(()=>{});
pipLayout();
}
function toggleSwap(){
if(S.phase!=='active')return;
S.swapped=!S.swapped;
applyVideoRouting();updatePlaceholder();updateMediaButtons();ensureRemotePlayback();
toast(t('toast.swapped'));
}
function attachLocal(){
const pv=$('prep-video');pv.srcObject=S.stream;pv.play().catch(()=>{});
updateMirroring();applyVideoRouting();updateMediaButtons();updateCaptureChips();updateCallbar();pipLayout();
}
function updateMirroring(){
$('prep-video').classList.toggle('mirrored',S.facing==='user');
$('local-video').classList.toggle('mirrored',!S.swapped&&S.facing==='user');
$('remote-video').classList.toggle('mirrored',S.swapped&&S.facing==='user');
}
function stopMedia(){
if(S.stream)for(const tr of S.stream.getTracks())tr.stop();
S.stream=null;S.remoteStream=null;S.swapped=false;
for(const v of[$('prep-video'),$('local-video'),$('remote-video'),$('callbar-video')])v.srcObject=null;
syncMounts();
}
async function ensureMedia(){
const{stream,notice}=await getLocalMedia(S.facing,S.prefs);S.stream=stream;S.micOn=!!audioTrack();S.camOn=!!videoTrack();
applyHint(videoTrack());attachLocal();checkCameraCount();
const n={'no-camera':['toast.noCamFound','warn'],'camera-busy':['toast.camBusy','warn'],'video-denied':['toast.camBlocked','warn'],'no-mic':['toast.micUnavail','warn']};
if(notice&&n[notice])toast(t(n[notice][0]),n[notice][1]);
}
function applyInitialCamera(){
const v=videoTrack();
if(S.callVideo===false){if(v)v.enabled=false;S.camOn=false;}
else{if(v)v.enabled=true;S.camOn=!!v;}
updateMediaButtons();updatePlaceholder();sendMediaState();
}
async function checkCameraCount(){try{const d=await navigator.mediaDevices.enumerateDevices();S.multiCam=d.filter(x=>x.kind==='videoinput').length>1;}catch{S.multiCam=true;}updateMediaButtons();}
function updateMediaButtons(){
const hasA=!!audioTrack(),hasV=!!videoTrack();
for(const[b,on,has,oi,fi]of[[$('btn-mic'),S.micOn,hasA,'mic','mic-off'],[$('prep-mic'),S.micOn,hasA,'mic','mic-off'],[$('btn-cam'),S.camOn,hasV,'video','video-off'],[$('prep-cam'),S.camOn,hasV,'video','video-off']]){
setIcon(b,on&&has?oi:fi);b.classList.toggle('off',has&&!on);b.classList.toggle('dim',!has);}
for(const b of[$('btn-flip'),$('prep-flip')])b.classList.toggle('dim',!S.multiCam||!hasV);
const selfOff=!S.camOn||!hasV;
$('pip-off').hidden=!(S.swapped?!S.peerCam:selfOff);
$('prep-off').hidden=!selfOff;
$('prep-off-text').textContent=hasV?t('prep.offCam'):t('prep.offNoCam');
sendMediaState();updatePeerMuted();updateCallbar();
}
function updatePeerMuted(){
const el=$('peer-muted');if(!el)return;
const show=S.phase==='active'&&!S.peerMic;
el.hidden=!show;
if(show)$('peer-muted-text').textContent=t('call.peerMicOff',peerVars());
layoutCallStack();
}
function layoutCallStack(){
const cb=$('call-bottom'),pm=$('peer-muted'),un=$('btn-unlock');
if(!cb||!pm||!un)return;
const base=cb.offsetHeight+10;
pm.style.bottom=base+'px';
un.style.bottom=(base+(pm.hidden?0:pm.offsetHeight+8))+'px';
}
function syncCallLayout(){layoutCallStack();pipLayout();updateTrafficUI();}
function updateCaptureChips(){
const d=describeVideo(videoTrack()),chip=$('prep-capture');
chip.hidden=!d;if(d)chip.textContent=d.w+'×'+d.h+' · '+d.fps+t('hud.fps');
updateScaleBadge();syncMounts();
}
function sendMediaState(){if(S.phase==='active')signaling.send({type:'media-state',mic:S.micOn&&!!audioTrack(),cam:S.camOn&&!!videoTrack()});}
const pipEl=$('pip'),pipPos={x:0,y:0};
function pipAspect(){
const v=$('local-video');
let w=v.videoWidth||0,h=v.videoHeight||0;
if(!w||!h){
const st=S.swapped?S.remoteStream:S.stream;
const s=st?.getVideoTracks?.()[0]?.getSettings?.()||{};
w=s.width||0;h=s.height||0;
}
if(!w||!h)return 3/4;
return w/h;
}
function pipShape(){
const ar=pipAspect();
const short=Math.min(window.innerWidth,window.innerHeight);
let L=window.innerWidth>=900?160:128;
if(window.innerHeight<=520&&window.innerWidth>window.innerHeight)L=100;
L=Math.round(clamp(L,88,Math.max(88,short*0.44)));
let w,h;
if(ar>=1){w=L;h=Math.round(L/ar);}else{h=L;w=Math.round(L*ar);}
pipEl.style.width=Math.max(56,w)+'px';
pipEl.style.height=Math.max(56,h)+'px';
}
function pipBounds(){
const r=screens.call.getBoundingClientRect(),w=pipEl.offsetWidth,h=pipEl.offsetHeight,m=12;
const pm=$('peer-muted'),un=$('btn-unlock');
let stack=$('call-bottom').offsetHeight+10;
if(!pm.hidden)stack+=pm.offsetHeight+8;
if(!un.hidden)stack+=un.offsetHeight+8;
const minY=$('call-top').offsetHeight+8;
return{minX:m,maxX:Math.max(m,r.width-w-m),minY,maxY:Math.max(minY,r.height-stack-h-8)};
}
function pipApply(x,y){pipPos.x=x;pipPos.y=y;pipEl.style.transform='translate3d('+x+'px,'+y+'px,0)';}
function pipPlace(nx=S.pipNX,ny=S.pipNY){
if(screens.call.hidden)return;
const b=pipBounds();
pipApply(b.minX+(b.maxX-b.minX)*clamp(nx,0,1),b.minY+(b.maxY-b.minY)*clamp(ny,0,1));
}
function pipLayout(){pipShape();pipPlace();}
function pipRemember(){
const b=pipBounds();
S.pipNX=b.maxX>b.minX?clamp((pipPos.x-b.minX)/(b.maxX-b.minX),0,1):1;
S.pipNY=b.maxY>b.minY?clamp((pipPos.y-b.minY)/(b.maxY-b.minY),0,1):1;
store.set('direct-pip',JSON.stringify({nx:S.pipNX,ny:S.pipNY}));
}
{let drag=null;
pipEl.addEventListener('pointerdown',e=>{
e.preventDefault();e.stopPropagation();
pipEl.setPointerCapture(e.pointerId);
drag={sx:e.clientX,sy:e.clientY,ox:pipPos.x,oy:pipPos.y,moved:false};
pipEl.classList.add('dragging');
});
pipEl.addEventListener('pointermove',e=>{
if(!drag)return;
const dx=e.clientX-drag.sx,dy=e.clientY-drag.sy;
if(Math.abs(dx)+Math.abs(dy)>6)drag.moved=true;
const b=pipBounds();
pipApply(clamp(drag.ox+dx,b.minX,b.maxX),clamp(drag.oy+dy,b.minY,b.maxY));
});
const end=()=>{
if(!drag)return;
pipEl.classList.remove('dragging');
if(drag.moved)pipRemember();
else{pipPlace();toggleSwap();}
drag=null;
};
pipEl.addEventListener('pointerup',end);
pipEl.addEventListener('pointercancel',()=>{if(drag){pipEl.classList.remove('dragging');pipRemember();drag=null;}});
pipEl.addEventListener('click',e=>e.stopPropagation());}
for(const ev of['loadedmetadata','resize'])$('local-video').addEventListener(ev,()=>{if(!screens.call.hidden)pipLayout();});
window.addEventListener('resize',()=>{
if(!screens.call.hidden)syncCallLayout();
if(!$('contact-card').hidden)paintCard(CA.p,false);
if(ED.open)edLayout();
closePop();
});
const fmtDur=ms=>{const s=Math.floor(ms/1000),h=Math.floor(s/3600),m=Math.floor((s%3600)/60),sec=s%60;const mm=String(m).padStart(2,'0'),ss=String(sec).padStart(2,'0');return h?h+':'+mm+':'+ss:mm+':'+ss;};
function fmtBytes(n){
if(!Number.isFinite(n)||n<=0)return '0 B';
const u=['B','kB','MB','GB','TB'];let i=0,v=n;
while(v>=1000&&i<u.length-1){v/=1000;i++;}
const s=i===0?String(Math.round(v)):v>=100?v.toFixed(0):v>=10?v.toFixed(1):v.toFixed(2);
return s+' '+u[i];
}
async function grabWakeLock(){try{S.wakeLock=await navigator.wakeLock?.request('screen');}catch{S.wakeLock=null;}}
function releaseWakeLock(){try{S.wakeLock?.release();}catch{}S.wakeLock=null;}
function updatePlaceholder(){
const ph=$('remote-placeholder'),ok=iceUp();
const selfOff=!S.camOn||!videoTrack();
const camOff=S.swapped?selfOff:!S.peerCam;
if(!ok){ph.classList.remove('gone');$('placeholder-ring').hidden=false;$('placeholder-cam').hidden=true;$('placeholder-text').textContent=t('call.connecting');}
else if(camOff){ph.classList.remove('gone');$('placeholder-ring').hidden=true;$('placeholder-cam').hidden=false;$('placeholder-text').textContent=S.swapped?t('prep.offCam'):t('call.peerCamOff',peerVars());}
else ph.classList.add('gone');
}
function ensureRemotePlayback(){
remoteEl().play().then(()=>{$('btn-unlock').hidden=true;layoutCallStack();pipPlace();})
.catch(()=>{if(S.phase==='active'&&S.screen==='call')$('btn-unlock').hidden=false;layoutCallStack();pipPlace();});
}
$('btn-unlock').addEventListener('click',ensureRemotePlayback);
for(const id of['remote-video','local-video'])$(id).addEventListener('playing',()=>{if(!remoteEl().paused){$('btn-unlock').hidden=true;layoutCallStack();pipPlace();}});
function setStatus(k,txt){$('status-dot').className='dot '+k;$('status-text').textContent=txt;}
function renderStats(v){S.lastView=v;
updateVideoHud(v);updateTrafficUI();
if(iceUp()){
const route=v.route.type==='relay'?t('call.relay'):t('call.direct');
setStatus('ok',t('call.connected')+' · '+route);
}
autoScale(v);
if(S.layer?.sheet===$('sheet'))S.diag?.render(v);}
function startCall(role){
S.phase='active';S.role=role;S.peerMic=true;S.peerCam=S.callVideo!==false;S.scaleIdx=0;goodTicks=0;scaleCoolAt=0;hideIncoming();
$('remote-placeholder').classList.remove('gone');$('btn-unlock').hidden=true;$('call-timer').textContent='00:00';
setStatus('warn',t('call.connecting'));updateVideoHud(null);updateScaleBadge();updateTrafficUI();
showScreen('call');showCallUi();requestAnimationFrame(syncCallLayout);ensureClock();
S.session=new CallSession({role,iceServers:S.iceServers,localStream:S.stream,
onSignal:d=>signaling.send({type:'signal',data:d}),
onRemote:st=>{S.remoteStream=st;applyVideoRouting();ensureRemotePlayback();updatePlaceholder();updateMediaButtons();updateCallbar();},
onState:st=>{
if(st==='connected'||st==='completed'){
if(!S.callStart){S.callStart=Date.now();ensureClock();grabWakeLock();}
clearTimeout(S.connectTimeout);S.connectAttempts=0;
const route=S.lastView?.route?.type==='relay'?t('call.relay'):t('call.direct');
setStatus('ok',t('call.connected')+' · '+route);
sendMediaState();if(S.lastView)renderStats(S.lastView);
}
else if(st==='disconnected'||st==='failed')setStatus(st==='failed'?'bad':'warn',st==='failed'?t('call.lostRetry'):t('call.reconnecting'));
else if(st==='checking')setStatus('warn',t('call.connecting'));
updatePlaceholder();updateCallbar();},
onRequestRestart:()=>signaling.send({type:'restart-request'}),onDead:()=>endCall('lost')});
S.diag=new Diagnostics(S.session,renderStats);S.diag.buildDom($('diag'));S.diag.start();
clearTimeout(S.connectTimeout);
S.connectTimeout=setTimeout(()=>{if(S.phase!=='active'||S.session?.everConnected)return;if(++S.connectAttempts>=3)return endCall('lost');toast(t('toast.retryConn'),'warn');rebuildCall();},20000);
applyVideoRouting();updateMediaButtons();updateCaptureChips();updateCallbar();requestAnimationFrame(syncCallLayout);
}
function rebuildCall(){clearTimeout(S.connectTimeout);S.session?.close();S.diag?.stop();S.lastView=null;updateVideoHud(null);startCall(S.role);}
const END_KEYS={local:['end.local.t','end.local.s','end'],'peer-left':['end.peer.t','end.peer.s','end'],lost:['end.lost.t','end.lost.s','alert'],expired:['end.expired.t','end.expired.s','alert'],superseded:['end.superseded.t','end.superseded.s','alert'],insecure:['end.insecure.t','end.insecure.s','shield'],unsupported:['end.unsupported.t','end.unsupported.s','alert'],declined:['end.declined.t','end.declined.s','end'],missed:['end.missed.t','end.missed.s','end'],unavailable:['end.unavailable.t','end.unavailable.s','alert'],cancelled:['end.cancelled.t','end.cancelled.s','end']};
let lastDuration=0;
function renderEnd(reason){
const[tk,sk,ic]=END_KEYS[reason]||END_KEYS.local;const v=S.endVars||{name:t('who.subscriber'),g:'m'};
$('ended-title').textContent=t(tk,v);$('ended-sub').textContent=t(sk,v);
$('ended-icon').setAttribute('href','#i-'+(ic==='shield'?'shield':ic==='alert'?'alert':'end'));
const d=$('ended-duration');d.hidden=!lastDuration;if(lastDuration)d.textContent=t('end.duration',{d:fmtDur(lastDuration)});
renderEndTraffic();
$('btn-ok').hidden=reason==='insecure'||reason==='unsupported';
}
function endCall(reason){
if(S.phase==='ended')return;
S.endVars=peerVars();
lastDuration=S.callStart?Date.now()-S.callStart:0;
S.lastTraffic={in:S.traffic.in,out:S.traffic.out};
S.phase='ended';S.endReason=reason;
clearTimeout(S.connectTimeout);stopClock();closePop();closePhotoViewer();
S.diag?.stop();S.diag=null;S.session?.close();S.session=null;releaseWakeLock();closeLayer(true);hideIncoming();
$('btn-unlock').hidden=true;updatePeerMuted();
if(S.roomId)signaling.send({type:'leave'});
signaling.clearSession();sess.clear();stopMedia();
if(!S.auth)signaling.close();
history.replaceState(null,'',cleanURL());
S.roomId=null;S.token=null;S.role=null;S.iceServers=[];S.callStart=0;S.waitStart=0;S.lastView=null;S.connectAttempts=0;S.facing='user';S.retryAction=null;S.peer=null;S.scaleIdx=0;S.busy=false;S.callVideo=true;S.peerMic=true;S.peerCam=true;
S.traffic={in:0,out:0};updateTrafficUI();
updateVideoHud(null);updateScaleBadge();renderEnd(reason);showScreen('ended');
if(S.auth)setTimeout(()=>{loadContacts();loadStats();S.history={};},800);
}
function closeEnded(){
const tab=S.returnTab||S.tab||'home';
S.phase='idle';S.endReason=null;
showScreen(tab);
if(S.auth){if(tab==='contacts'){loadContacts();refreshPresence();}if(tab==='profile')loadStats();}
}
function configurePrep(mode){
S.prepMode=mode;
const waiting=mode==='waiting',calling=mode==='calling';
$('prep-title').textContent=calling?t('prep.callTitle',peerVars()):waiting?t('prep.waitTitle'):t('prep.joinTitle');
$('prep-sub').textContent=calling?t('prep.callSub',peerVars()):waiting?t('prep.waitSub'):t('prep.joinSub',{id:S.roomId??''});
$('prep-back-label').textContent=(waiting||calling)?t('prep.cancel'):t('prep.back');
$('invite-block').hidden=!waiting;$('join-block').hidden=waiting||calling;$('prep-rings').hidden=!(waiting||calling);$('prep-error').hidden=true;
if(waiting){$('invite-url').textContent=location.origin+'/#'+S.roomId;$('btn-share').hidden=!navigator.share;$('invite-actions').classList.toggle('single',!navigator.share);}
if(mode==='join'&&!S.stream){$('prep-off').hidden=false;$('prep-off-text').textContent=t('prep.offPreview');$('prep-capture').hidden=true;}
if(!S.waitStart)S.waitStart=Date.now();
ensureClock();updateMediaButtons();updateCallbar();
}
function showPrepError(text,{retry=true}={}){$('prep-error').hidden=false;$('prep-error-text').textContent=text;$('btn-retry').hidden=!retry;$('join-block').hidden=true;$('invite-block').hidden=true;}
const mediaErrorText=e=>e.code==='denied'?t('err.denied'):e.code==='insecure'?t('err.insecure'):t('err.noDevice');
function beginPhase(phase,mode){
if(!isLive()){S.returnTab=S.tab||'home';S.traffic={in:0,out:0};S.lastTraffic=null;updateTrafficUI();}
S.phase=phase;S.prepMode=mode;
if(!S.waitStart)S.waitStart=Date.now();
ensureClock();updateCallbar();
}
async function createFlow(){
if(S.busy||guardBusy())return;S.busy=true;$('btn-create').classList.add('loading');
S.callVideo=true;
beginPhase('waiting','waiting');
try{if(!S.stream)await ensureMedia();applyInitialCamera();await signaling.connect();signaling.send({type:'create'});}
catch(err){showScreen('prep');configurePrep('waiting');S.retryAction=createFlow;showPrepError(err.code?mediaErrorText(err):t('err.server'));}
finally{S.busy=false;$('btn-create').classList.remove('loading');}
}
async function callUser(user,opts={}){
if(S.busy||!S.auth||guardBusy())return;S.busy=true;S.peer=withAlias(user);closeLayer(true);
S.callVideo=opts.video!==false;
beginPhase('calling','calling');
try{if(!S.stream)await ensureMedia();applyInitialCamera();await signaling.connect();showScreen('prep');configurePrep('calling');signaling.send({type:'call',to:user.id,video:S.callVideo});}
catch(err){showScreen('prep');configurePrep('calling');S.retryAction=()=>callUser(user,opts);showPrepError(err.code?mediaErrorText(err):t('err.server'));}
finally{S.busy=false;}
}
async function joinFlow(){
if(S.busy||!S.roomId)return;S.busy=true;$('btn-join-call').classList.add('loading');
S.callVideo=true;
beginPhase('joining','join');
try{if(!S.stream)await ensureMedia();applyInitialCamera();await signaling.connect();signaling.send({type:'join',id:S.roomId});}
catch(err){S.retryAction=joinFlow;showPrepError(err.code?mediaErrorText(err):t('err.server'));}
finally{S.busy=false;$('btn-join-call').classList.remove('loading');}
}
function showJoinScreen(id){if(!isLive())S.returnTab=S.tab||'home';S.phase='joining';S.roomId=id;showScreen('prep');configurePrep('join');backSync();}
async function resumeBoot(stored){
S.returnTab=S.tab||'home';
S.traffic={in:0,out:0};S.lastTraffic=null;updateTrafficUI();
S.phase='joining';S.roomId=stored.id;showScreen('prep');configurePrep('join');
$('prep-title').textContent=t('prep.reconnectTitle');$('prep-sub').textContent=t('prep.reconnectSub');$('join-block').hidden=true;$('prep-rings').hidden=false;
try{if(!S.stream)await ensureMedia();signaling.setSession(stored);await signaling.connect();}
catch(err){signaling.clearSession();sess.clear();S.retryAction=()=>resumeBoot(stored);showPrepError(err.code?mediaErrorText(err):t('err.server'));}
}
function cancelPrep(){
const wasCalling=S.phase==='calling';
if(S.roomId||wasCalling)signaling.send({type:'leave'});
clearTimeout(S.connectTimeout);
signaling.clearSession();sess.clear();stopMedia();if(!S.auth)signaling.close();
stopClock();S.waitStart=0;
const peer=S.peer;
S.lastTraffic={in:S.traffic.in,out:S.traffic.out};
S.phase='idle';S.roomId=null;S.token=null;S.role=null;S.retryAction=null;S.peer=null;S.busy=false;S.callVideo=true;
S.traffic={in:0,out:0};updateTrafficUI();
history.replaceState(null,'',cleanURL());
if(wasCalling){S.endVars={name:peer?displayName(peer):t('who.subscriber'),g:peer?.gender||'m'};lastDuration=0;S.phase='ended';S.endReason='cancelled';renderEnd('cancelled');showScreen('ended');}
else showScreen(S.returnTab||S.tab||'home');
}
function showIncoming(d){
S.incoming={...d,video:d.video!==false};S.peer=withAlias(d.from);
$('incoming-avatar').innerHTML=avatarHTML(S.peer);
$('incoming-who').textContent=displayName(S.peer);
$('incoming-label').textContent=t(S.incoming.video===false?'incoming.audioLabel':'incoming.label');
setIcon($('btn-accept'),S.incoming.video===false?'phone':'video');
$('incoming').hidden=false;
backClose(S.incomingBack);S.incomingBack=backOpen(declineIncoming);
}
function hideIncoming(){S.incoming=null;$('incoming').hidden=true;backClose(S.incomingBack);S.incomingBack=null;}
async function acceptIncoming(){
if(!S.incoming)return;const id=S.incoming.id;const btn=$('btn-accept');btn.classList.add('loading');
S.callVideo=S.incoming.video!==false;
beginPhase('joining','join');
try{if(!S.stream)await ensureMedia();applyInitialCamera();await signaling.connect();signaling.send({type:'accept',id});hideIncoming();}
catch(err){toast(err.code?mediaErrorText(err):t('err.server'),'bad');S.phase='idle';stopMedia();updateCallbar();}
finally{btn.classList.remove('loading');}
}
function declineIncoming(){if(!S.incoming)return;signaling.send({type:'decline',id:S.incoming.id});hideIncoming();S.peer=null;}
signaling.addEventListener('created',e=>{
const d=e.detail;S.roomId=d.id;S.token=d.token;S.role='initiator';S.iceServers=d.iceServers;
signaling.setSession({id:d.id,token:d.token});sess.set({id:d.id,token:d.token});
if(d.direct){S.phase='calling';S.peer=withAlias(d.callee);showScreen('prep');configurePrep('calling');}
else{S.phase='waiting';showScreen('prep');configurePrep('waiting');}
backSync();
});
signaling.addEventListener('joined',e=>{const d=e.detail;S.roomId=d.id;S.token=d.token;S.iceServers=d.iceServers;signaling.setSession({id:d.id,token:d.token});sess.set({id:d.id,token:d.token});startCall('responder');});
signaling.addEventListener('peer-joined',()=>{if(S.phase==='waiting'||S.phase==='calling')startCall('initiator');});
signaling.addEventListener('incoming',e=>{if(isLive()){signaling.send({type:'decline',id:e.detail.id});return;}showIncoming(e.detail);});
signaling.addEventListener('incoming-cancel',()=>{hideIncoming();if(!isLive())S.peer=null;});
signaling.addEventListener('declined',()=>endCall('declined'));
signaling.addEventListener('call-timeout',()=>endCall('missed'));
signaling.addEventListener('call-failed',e=>{
hideIncoming();const c=e.detail.code;
if(['unavailable','noUser','self'].includes(c))endCall('unavailable');
else if(c==='not-found'||c==='room-full')endCall('cancelled');
else{toast(errText(c),'bad');if(!isLive()){stopMedia();updateCallbar();}}
});
signaling.addEventListener('resumed',e=>{const{role,peerPresent,iceServers}=e.detail;S.role=role;S.iceServers=iceServers;const st=sess.get();if(st)signaling.setSession(st);
if(S.phase==='active'){const cs=S.session?.pc.connectionState;if(!S.session||cs==='closed'||cs==='failed')rebuildCall();else sendMediaState();}
else if(peerPresent)startCall(role);
else if(role==='initiator'){S.phase='waiting';showScreen('prep');configurePrep('waiting');}
else{sess.clear();signaling.clearSession();showJoinScreen(S.roomId);toast(t('toast.hostReconnect',peerVars()),'warn');}});
signaling.addEventListener('resume-failed',()=>{const was=S.phase==='active';signaling.clearSession();sess.clear();if(was)endCall('lost');else{const id=S.roomId;stopMedia();if(id)showJoinScreen(id);else showScreen('home');}});
signaling.addEventListener('signal',e=>{S.session?.handleSignal(e.detail.data);});
signaling.addEventListener('restart-request',()=>{if(S.role==='initiator')S.session?.forceRestart();});
signaling.addEventListener('media-state',e=>{S.peerMic=e.detail.mic;S.peerCam=e.detail.cam;updatePlaceholder();updateMediaButtons();updateCallbar();if(S.lastView)renderStats(S.lastView);});
signaling.addEventListener('peer-disconnected',()=>{if(S.phase==='active')toast(t('toast.peerDrop',peerVars()),'warn');});
signaling.addEventListener('peer-reconnected',()=>{if(S.phase!=='active')return;toast(t('toast.peerBack',peerVars()),'info');const cs=S.session?.pc.connectionState;if(!S.session||cs==='closed'||cs==='failed'||(cs==='connecting'&&!S.session.everConnected))rebuildCall();else sendMediaState();});
signaling.addEventListener('peer-left',()=>{if(isLive())endCall('peer-left');});
signaling.addEventListener('room-expired',()=>endCall('expired'));
signaling.addEventListener('superseded',()=>endCall('superseded'));
signaling.addEventListener('presence',e=>{
const d=e.detail;S.presence[d.id]={online:d.online,lastSeen:d.lastSeen};
for(const c of S.contacts)if(c.user.id===d.id)c.presence=S.presence[d.id];
for(const u of S.global)if(u.id===d.id)u.presence=S.presence[d.id];
if(!screens.contacts.hidden)renderContacts();
if(S.card?.id===d.id){S.card.presence=S.presence[d.id];paintPresence($('card-pres'),cardDisplay());}
});
signaling.addEventListener('error',e=>{const c=e.detail.code;if(['joining','waiting','calling'].includes(S.phase)){S.retryAction=null;showPrepError(c==='room-full'?t('err.roomFull'):c==='not-found'?t('err.notFound'):t('err.rejected'),{retry:c!=='room-full'&&c!=='not-found'});}});
signaling.addEventListener('offline',()=>{if(S.phase==='active'&&!S.offlineToasted){S.offlineToasted=true;toast(t('toast.sigReconnect'),'warn');}});
signaling.addEventListener('open',()=>{S.offlineToasted=false;});
signaling.addEventListener('auth-failed',()=>clearAuth());
function toggleMic(){const a=audioTrack();if(!a)return toast(t('toast.noMic'),'warn');S.micOn=!S.micOn;a.enabled=S.micOn;updateMediaButtons();if(S.lastView)renderStats(S.lastView);}
async function toggleCam(){const v=videoTrack();if(!v){try{const vt=await acquireVideoTrack(S.facing);S.stream.addTrack(vt);await S.session?.videoSender.replaceTrack(vt);S.camOn=true;attachLocal();checkCameraCount();toast(t('toast.camOn'));}catch{toast(t('toast.camUnavail'),'bad');}return;}S.camOn=!S.camOn;v.enabled=S.camOn;updateMediaButtons();updatePlaceholder();}
async function flipCamera(){
if(S.flipBusy)return;if(!videoTrack())return toast(t('toast.noCam'),'warn');if(!S.multiCam)return toast(t('toast.oneCam'),'warn');
S.flipBusy=true;const old=videoTrack(),of=S.facing,nx=of==='user'?'environment':'user';
try{await S.session?.videoSender.replaceTrack(null);S.stream.removeTrack(old);old.stop();let vt;
try{vt=await acquireVideoTrack(nx);S.facing=nx;}catch{vt=await acquireVideoTrack(of);toast(t('toast.camSwitchFail'),'bad');}
vt.enabled=S.camOn;applyHint(vt);
S.stream.addTrack(vt);await S.session?.videoSender.replaceTrack(vt);attachLocal();
if(S.facing!==of)toast(t(S.facing==='user'?'toast.front':'toast.rear'));
}catch{S.camOn=false;toast(t('toast.camSwitchFail'),'bad');updatePlaceholder();}finally{S.flipBusy=false;updateMediaButtons();}
}
async function setAudioPref(key,value){
S.prefs[key]=value;store.set('direct-audio',JSON.stringify(S.prefs));
closePop();syncMounts();updateSettingsSummaries();
if(S.audioBusy||!audioTrack())return;S.audioBusy=true;
try{const old=audioTrack(),at=await acquireAudioTrack(S.prefs);at.enabled=S.micOn;await S.session?.audioSender.replaceTrack(at);S.stream.removeTrack(old);old.stop();S.stream.addTrack(at);attachLocal();}
catch{toast(t('toast.audioFail'),'bad');}finally{S.audioBusy=false;}
}
function openCallSettings(){openLayer($('sheet'),$('sheet-scrim'));S.diag?.render(S.lastView);updateCaptureChips();}
for(const b of document.querySelectorAll('.tab'))b.addEventListener('click',()=>gotoTab(b.dataset.tab));
for(const b of document.querySelectorAll('.settings-row'))b.addEventListener('click',()=>openSettingsSection(b.dataset.section));
$('settings-back').addEventListener('click',closeSettingsSection);
$('vh-scale').addEventListener('click',e=>{e.stopPropagation();openCallSettings();});
$('btn-create').addEventListener('click',createFlow);
$('btn-privacy-home').addEventListener('click',()=>openLayer($('privacy-sheet'),$('privacy-scrim')));
for(const b of $('seg-lang').querySelectorAll('.seg-btn'))b.addEventListener('click',()=>setLang(b.dataset.lang));
$('contact-search').addEventListener('input',e=>{S.query=e.target.value;syncSearchClear();clearTimeout(S.searchTimer);S.searchTimer=setTimeout(runGlobal,320);if(S.query.trim().length<2){S.global=[];renderContacts();}});
$('contact-search').addEventListener('keydown',e=>{if(e.key==='Escape'&&e.target.value){e.stopPropagation();clearSearch();}});
$('contact-search-clear').addEventListener('click',clearSearch);
$('btn-open-login').addEventListener('click',()=>openAuth('login'));
$('btn-open-register').addEventListener('click',()=>openAuth('register'));
$('btn-edit-profile').addEventListener('click',openEdit);
$('edit-close').addEventListener('click',()=>closeLayer());
$('edit-handle').addEventListener('click',()=>closeLayer());
$('edit-scrim').addEventListener('click',()=>closeLayer());
$('auth-close').addEventListener('click',()=>closeLayer());
$('auth-handle').addEventListener('click',()=>closeLayer());
$('auth-scrim').addEventListener('click',()=>closeLayer());
$('form-auth').addEventListener('submit',submitAuth);
$('auth-toggle').addEventListener('click',()=>{S.authMode=S.authMode==='login'?'register':'login';fillAuthText();$('auth-error').hidden=true;syncAuthSubmit();});
for(const id of['auth-nick','auth-pass','auth-confirm'])$(id).addEventListener('input',syncAuthSubmit);
$('btn-auth-avatar').addEventListener('click',()=>$('auth-avatar-file').click());
$('auth-avatar-file').addEventListener('change',e=>{const f=e.target.files[0];e.target.value='';readImage(f,(data,thumb)=>{S.regAvatar=data;S.regAvatarThumb=thumb||'';$('auth-avatar').innerHTML='<img src="'+data+'" alt="">';$('btn-auth-avatar-clear').hidden=false;});});
$('btn-auth-avatar-clear').addEventListener('click',()=>{S.regAvatar=null;S.regAvatarThumb=null;$('auth-avatar').innerHTML='<svg class="ic"><use href="#i-user"/></svg>';$('btn-auth-avatar-clear').hidden=true;});
$('form-profile').addEventListener('submit',saveProfile);
for(const id of['profile-name','profile-nick','profile-curpass','profile-newpass'])$(id).addEventListener('input',syncProfileSave);
$('btn-avatar-choose').addEventListener('click',()=>$('avatar-file').click());
$('avatar-file').addEventListener('change',e=>{const f=e.target.files[0];e.target.value='';readImage(f,(data,thumb)=>{S.pendingAvatar=data;S.pendingAvatarThumb=thumb||'';updateProfileUI();});});
$('btn-avatar-edit').addEventListener('click',async()=>{const data=await ensureProfileFull();if(!data)return;editImageData(data,(d,thumb)=>{S.pendingAvatar=d;S.pendingAvatarThumb=thumb||'';updateProfileUI();});});
$('btn-avatar-remove').addEventListener('click',()=>{S.pendingAvatar='';S.pendingAvatarThumb='';updateProfileUI();});
$('btn-logout').addEventListener('click',doLogout);
$('btn-accept').addEventListener('click',acceptIncoming);
$('btn-decline').addEventListener('click',declineIncoming);
$('confirm-ok').addEventListener('click',()=>closeConfirm(true));
$('confirm-cancel').addEventListener('click',()=>closeConfirm(false));
$('confirm-scrim').addEventListener('click',()=>closeConfirm(false));
$('card-close').addEventListener('click',()=>closeLayer());
$('card-scrim').addEventListener('click',()=>closeLayer());
$('card-call').addEventListener('click',()=>{const c=S.card;if(!c)return;callUser({id:c.id,nickname:c.nickname,name:c.baseName,avatar:c.basePhoto,gender:c.gender,alias:c.alias,photo:c.photo,presence:c.presence},{video:true});});
$('card-call-audio').addEventListener('click',()=>{const c=S.card;if(!c)return;callUser({id:c.id,nickname:c.nickname,name:c.baseName,avatar:c.basePhoto,gender:c.gender,alias:c.alias,photo:c.photo,presence:c.presence},{video:false});});
$('card-edit').addEventListener('click',startCardEdit);
$('card-remove').addEventListener('click',()=>{if(S.card)removeContact(cardDisplay());});
$('card-add').addEventListener('click',()=>{if(S.card)addContact(S.card.nickname);});
$('card-cancel').addEventListener('click',()=>{S.cardEditing=false;S.cardDraft=null;renderCard();});
$('card-save').addEventListener('click',saveCard);
$('card-name-input').addEventListener('input',syncCardSave);
$('card-photo-choose').addEventListener('click',()=>$('card-photo-file').click());
$('card-photo-file').addEventListener('change',e=>{const f=e.target.files[0];e.target.value='';readImage(f,(data,thumb)=>{if(!S.cardDraft)S.cardDraft={name:$('card-name-input').value,photo:'',photoThumb:''};S.cardDraft.photo=data;S.cardDraft.photoThumb=thumb||'';renderCardDraft();});});
$('card-photo-reset').addEventListener('click',()=>{if(S.cardDraft){S.cardDraft.photo='';S.cardDraft.photoThumb='';}renderCardDraft();});
$('callbar-return').addEventListener('click',returnToCall);
$('callbar-end').addEventListener('click',()=>{if(S.phase==='active')endCall('local');else cancelPrep();});
$('btn-minimize').addEventListener('click',minimizeCall);
$('btn-prep-back').addEventListener('click',cancelPrep);
$('btn-retry').addEventListener('click',()=>{if(S.retryAction){$('prep-error').hidden=true;S.retryAction();}});
$('btn-join-call').addEventListener('click',joinFlow);
$('btn-ok').addEventListener('click',closeEnded);
$('btn-end').addEventListener('click',()=>endCall('local'));
for(const b of[$('btn-mic'),$('prep-mic')])b.addEventListener('click',toggleMic);
for(const b of[$('btn-cam'),$('prep-cam')])b.addEventListener('click',toggleCam);
for(const b of[$('btn-flip'),$('prep-flip')])b.addEventListener('click',flipCamera);
$('btn-settings').addEventListener('click',openCallSettings);
$('tap-zone').addEventListener('click',toggleCallUi);
$('btn-quick-audio').addEventListener('click',e=>{e.stopPropagation();openPop('audio');});
$('btn-quick-video').addEventListener('click',e=>{e.stopPropagation();openPop('video');});
$('pop-scrim').addEventListener('click',e=>{e.stopPropagation();closePop();});
for(const id of['pop-audio','pop-video'])$(id).addEventListener('click',e=>e.stopPropagation());
$('btn-sheet-close').addEventListener('click',()=>closeLayer());
$('sheet-handle').addEventListener('click',()=>closeLayer());
$('sheet-scrim').addEventListener('click',()=>closeLayer());
$('btn-privacy-close').addEventListener('click',()=>closeLayer());
$('privacy-handle').addEventListener('click',()=>closeLayer());
$('privacy-scrim').addEventListener('click',()=>closeLayer());
document.addEventListener('keydown',e=>{
if(e.key!=='Escape')return;
if(PV.open)closePhotoViewer();
else if(ED.open)closeImageEditor(false);
else if(confirmResolve)closeConfirm(false);
else if(S.pop)closePop();
else if(S.screen==='settings'&&S.settingsSection)closeSettingsSection();
else closeLayer();
});
$('btn-fit').addEventListener('click',()=>{const f=$('remote-video').classList.toggle('fill');setIcon($('btn-fit'),f?'shrink':'expand');});
$('form-join').addEventListener('submit',e=>{
e.preventDefault();
if(guardBusy())return;
const raw=$('input-join').value.trim();let id=raw;
if(raw.includes('#'))id=raw.slice(raw.lastIndexOf('#')+1);else if(/^https?:\/\//i.test(raw)){try{id=new URL(raw).hash.slice(1);}catch{id='';}}
id=id.split(/[/?\s]/)[0];
if(!ID_RE.test(id)){$('join-error').hidden=false;$('join-error').textContent=t('err.badLink');$('input-join').classList.remove('shake');void $('input-join').offsetWidth;$('input-join').classList.add('shake');return;}
$('join-error').hidden=true;$('input-join').value='';showJoinScreen(id);
});
$('btn-copy').addEventListener('click',async()=>{
const url=location.origin+'/#'+S.roomId;let ok=false;
try{await navigator.clipboard.writeText(url);ok=true;}catch{const ta=document.createElement('textarea');ta.value=url;ta.style.position='fixed';ta.style.opacity='0';document.body.append(ta);ta.select();try{ok=document.execCommand('copy');}catch{ok=false;}ta.remove();}
if(ok){setIcon($('btn-copy'),'check');$('copy-label').textContent=t('prep.copied');setTimeout(()=>{setIcon($('btn-copy'),'copy');$('copy-label').textContent=t('prep.copy');},1600);}
else toast(t('toast.copyFail'),'warn');
});
$('btn-share').addEventListener('click',async()=>{try{await navigator.share({title:'DIRECT call',url:location.origin+'/#'+S.roomId});}catch(err){if(err?.name!=='AbortError')$('btn-copy').click();}});
{let sw=null;
const busyUI=()=>S.layer||S.pop||ED.open||PV.open||confirmResolve||!$('incoming').hidden;
document.addEventListener('touchstart',e=>{
sw=null;
if(!TAB_ORDER.includes(S.screen)||busyUI()||e.touches.length!==1)return;
const t0=e.target;
if(!(t0 instanceof Element))return;
if(t0.closest('input,textarea,select,[contenteditable="true"]'))return;
const host=screens[S.screen];
if(!host||!host.contains(t0))return;
sw={x:e.touches[0].clientX,y:e.touches[0].clientY,t:performance.now()};
},{passive:true});
document.addEventListener('touchmove',e=>{
if(!sw)return;
if(e.touches.length!==1){sw=null;return;}
const dx=e.touches[0].clientX-sw.x,dy=e.touches[0].clientY-sw.y;
if(Math.abs(dy)>12&&Math.abs(dy)>Math.abs(dx))sw=null;
},{passive:true});
document.addEventListener('touchcancel',()=>{sw=null;},{passive:true});
document.addEventListener('touchend',e=>{
if(!sw)return;
const t0=e.changedTouches[0];if(!t0){sw=null;return;}
const dx=t0.clientX-sw.x,dy=t0.clientY-sw.y,dt=performance.now()-sw.t;
sw=null;
if(dt>700||Math.abs(dx)<56||Math.abs(dx)<Math.abs(dy)*1.5)return;
const dir=dx<0?1:-1;
const i=TAB_ORDER.indexOf(S.tab),j=i+dir;
if(i<0||j<0||j>=TAB_ORDER.length)return;
gotoTab(TAB_ORDER[j],dir);
},{passive:true});}
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'){if(S.phase==='active'){grabWakeLock();showCallUi();}if(S.auth){signaling.kick();refreshPresence();}updateCallbar();if(!screens.call.hidden)syncCallLayout();if(!$('contact-card').hidden)paintCard(CA.p,false);if(ED.open)edLayout();}});
window.addEventListener('pagehide',()=>{stopMedia();releaseWakeLock();signaling.close();});
window.addEventListener('hashchange',()=>{
const id=location.hash.slice(1);
if(!id||S.phase!=='idle'||id===S.roomId||!ID_RE.test(id))return;
history.replaceState(null,'',cleanURL());
showJoinScreen(id);
});
async function boot(){
S.lang=store.get('direct-lang')==='uk'?'uk':'en';
try{const q=JSON.parse(store.get('direct-quality')??'null');
if(q&&typeof q==='object'){
if(PRIORITY[q.priority])S.quality.priority=q.priority;
if(RES_CAPS[q.res])S.quality.res=String(q.res);
if(FPS_ORDER.includes(Number(q.fps)))S.quality.fps=Number(q.fps);
}}catch{}
try{const p=JSON.parse(store.get('direct-audio')??'null');if(p&&typeof p==='object')S.prefs={ec:p.ec!==false,ns:p.ns!==false,agc:p.agc!==false};}catch{}
try{const pp=JSON.parse(store.get('direct-pip')??'null');
if(pp&&typeof pp==='object'){
const nx=Number(pp.nx),ny=Number(pp.ny);
if(Number.isFinite(nx))S.pipNX=clamp(nx,0,1);
if(Number.isFinite(ny))S.pipNY=clamp(ny,0,1);
}}catch{}
mountControls('quality',$('set-video-mount'),{floor:true});
mountControls('audio',$('set-audio-mount'));
mountControls('quality',$('sheet-video-mount'),{floor:true});
mountControls('audio',$('sheet-audio-mount'));
mountControls('quality',$('pop-video-body'),{notes:false});
mountControls('audio',$('pop-audio-body'),{subs:false,notes:false});
applyLang();resetRegExtras();updateVideoHud(null);updateScaleBadge();pipShape();renderSettings();syncSearchClear();updateTrafficUI();
await loadAuth();
if(!window.isSecureContext||!navigator.mediaDevices?.getUserMedia){S.phase='ended';S.endReason='insecure';S.endVars={name:t('who.subscriber'),g:'m'};lastDuration=0;S.lastTraffic=null;renderEnd('insecure');showScreen('ended');return;}
if(!window.RTCPeerConnection||!window.WebSocket){S.phase='ended';S.endReason='unsupported';S.endVars={name:t('who.subscriber'),g:'m'};lastDuration=0;S.lastTraffic=null;renderEnd('unsupported');showScreen('ended');return;}
const id=location.hash.slice(1),stored=sess.get();
if(id)history.replaceState(null,'',cleanURL());
if(stored&&ID_RE.test(stored.id)&&stored.id===id)resumeBoot(stored);
else if(ID_RE.test(id)){sess.clear();showJoinScreen(id);}
else showScreen('home');
if(S.auth){loadContacts();loadStats();}
}
boot();
