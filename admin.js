document.addEventListener('DOMContentLoaded', () => {
    // --- 1. UI SELECTORS ---
    const loginOverlay = document.getElementById('admin-login');
    const loginBtn = document.getElementById('admin-login-btn');
    const adminSidebar = document.getElementById('admin-sidebar');
    const adminWorkspace = document.querySelector('.admin-workspace');
    const togglePanelBtn = document.getElementById('admin-toggle-panel');
    const logoutBtn = document.getElementById('admin-logout');
    
    const menuItems = document.querySelectorAll('.admin-menu-item');
    const panels = document.querySelectorAll('.admin-panel');
    const toast = document.getElementById('admin-toast');

    // Dashboard Selectors
    const statProducts = document.getElementById('stat-products-count');
    const statMessages = document.getElementById('stat-messages-count');
    const statSections = document.getElementById('stat-sections-count');
    const dbMessagesTable = document.getElementById('dashboard-messages-table');

    // Live Editor Selectors
    const sitePreviewIframe = document.getElementById('site-preview-iframe');
    const getSitePreviewDoc = () => sitePreviewIframe ? (sitePreviewIframe.contentDocument || sitePreviewIframe.contentWindow.document) : null;
    
    const reloadPreviewIframe = () => {
        if (sitePreviewIframe) {
            const currentSrc = isEditMode ? 'index.html?edit=true' : 'index.html?edit=false';
            sitePreviewIframe.src = currentSrc + '&t=' + Date.now();
        }
    };
    
    let activeMediaTargetId = null;
    const toggleEditBtn = document.getElementById('editor-btn-toggle-edit');
    const saveEditBtn = document.getElementById('editor-btn-save');
    const resetEditBtn = document.getElementById('editor-btn-reset');
    const editorAddServiceBtn = document.getElementById('editor-add-service-btn');
    const editorAddSectionBtn = null; // replaced by editorAddModuleBtn (module library)
    const statusDot = document.getElementById('admin-status-dot');
    const statusText = document.getElementById('admin-status-text');

    // Product Manager Selectors
    const catalogGrid = document.getElementById('catalog-grid-container');
    const catalogAddBtn = document.getElementById('catalog-add-btn');
    const productModal = document.getElementById('product-modal');
    const productModalTitle = document.getElementById('product-modal-title');
    const closeProductModalBtn = document.getElementById('close-product-modal');
    const saveProductDetailsBtn = document.getElementById('save-product-details');
    const productTitleInput = document.getElementById('product-title');
    const productDescInput = document.getElementById('product-desc');
    const productImgInput = document.getElementById('product-img');
    const productEditIndexInput = document.getElementById('product-edit-index');

    // Messages Selectors
    const messagesTableBody = document.getElementById('messages-list-tbody');
    const clearAllMessagesBtn = document.getElementById('messages-clear-all-btn');
    const msgBadgeSidebar = document.getElementById('msg-badge-sidebar');

    // System Settings Selectors
    const exportBtn = document.getElementById('sys-export-btn');
    const importTrigger = document.getElementById('sys-import-trigger');
    const importFileInput = document.getElementById('sys-import-file');
    const resetBtn = document.getElementById('sys-reset-btn');

    // Image Modal Selectors
    const imageModal = document.getElementById('image-modal');
    const closeImageModal = document.getElementById('close-image-modal');
    const saveImageUrl = document.getElementById('save-image-url');
    const newImageUrlInput = document.getElementById('new-image-url');

    // Section Modal Selectors
    const sectionModal = document.getElementById('section-modal');
    const closeSectionModal = document.getElementById('close-section-modal');
    const saveSectionSettings = document.getElementById('save-section-settings');
    const sectionBgColorInput = document.getElementById('section-bg-color');
    const sectionBgImageInput = document.getElementById('section-bg-image');
    const sectionMoveUp = document.getElementById('section-move-up');
    const sectionMoveDown = document.getElementById('section-move-down');

    // Module picker
    const editorAddModuleBtn = document.getElementById('editor-add-module-btn');
    const modulePickerModal = document.getElementById('module-picker-modal');
    const closeModuleModal = document.getElementById('close-module-modal');

    // Editor state
    let isEditMode = false;
    let activeImageElement = null;
    let activeSection = null;

    // --- 2. 1:1 STATIC PUBLIC INDEX TEMPLATE (SKELETON) ---
    const indexContent = `
    <header>
        <nav id="navbar">
            <div class="container">
                <div class="logo">
                    <a href="#">Atlas <span id="nav-logo-span">Su Depoları</span></a>
                </div>
                <ul class="nav-links">
                    <li><a href="#hero">Anasayfa</a></li>
                    <li><a href="#about">Hakkımızda</a></li>
                    <li><a href="#services">Ürünlerimiz</a></li>
                    <li><a href="#why">Neden Atlas?</a></li>
                    <li><a href="#gallery">Projelerimiz</a></li>
                    <li><a href="#faq">S.S.S.</a></li>
                    <li><a href="#contact">İletişim</a></li>
                </ul>
                <div class="nav-cta">
                    <a href="#contact" class="btn" id="nav-cta-btn">Ücretsiz Teklif Al</a>
                </div>
            </div>
        </nav>
    </header>

    <main>
        <!-- Hero Section -->
        <section id="hero" class="hero-section">
            <div class="container">
                <div class="hero-content">
                    <h1 id="hero-title">Endüstriyel Su Depolamada <br><span>Mühendislik Standartları</span></h1>
                    <p id="hero-desc">Modüler su depolarından GRP kompozit sistemlere, yangın söndürme depolarından yüksek sismik dayanımlı mekanik tesisat ve hidrofor gruplarına kadar hijyenik çözümler üretiyoruz.</p>
                    <div class="hero-btns">
                        <a href="#services" class="btn btn-primary" id="hero-btn-1">Ürünleri Keşfet</a>
                        <a href="#contact" class="btn btn-secondary" id="hero-btn-2">Mühendisimizle Görüş</a>
                    </div>
                </div>
                <div class="hero-visual">
                    <div class="hero-badge">
                        <div class="number" id="hero-exp-num">25+</div>
                        <div class="text" id="hero-exp-txt">Yıllık Sektör<br>Deneyimi</div>
                    </div>
                    <div class="hero-img-container">
                        <img src="images/hero.png" alt="Modüler Paslanmaz Su Deposu" id="img-hero">
                    </div>
                </div>
            </div>
        </section>

        <!-- About Section -->
        <section id="about" class="about-section">
            <div class="container">
                <div class="about-wrapper">
                    <div class="about-img-container">
                        <img src="images/about.png" alt="Mühendislik Su Depoları Kurulumu" id="img-about">
                        <div class="about-experience-badge">
                            <span id="about-badge-num">1200+</span>
                            <p id="about-badge-txt">Tamamlanan Proje</p>
                        </div>
                    </div>
                    <div class="about-text">
                        <h2 id="about-title">Atlas Su Depoları & Mekanik</h2>
                        <p id="about-desc1">Atlas Su Depoları, endüstriyel su depolama ve mekanik tesisat alanında çeyrek asırlık mühendislik birikimiyle faaliyet göstermektedir. Projelerimizi sıradan birer ticari depo kurulumu olarak değil, yüksek sismik yüklere ve çevresel etkilere dayanıklı birer mühendislik yapısı olarak tasarlıyoruz.</p>
                        <p id="about-desc2">Kullandığımız tüm paslanmaz çelik, kompozit (GRP) ve galvaniz hammaddeler, uluslararası gıda tüzüklerine ve içme suyu hijyen standartlarına tam uyumlu ve sertifikalıdır. Sağlığınızı ve yatırımlarınızı en üst düzeyde koruyoruz.</p>
                        <ul class="features">
                            <li id="feat-1">Modüler & Kaynaksız Hızlı Cıvatalı Montaj</li>
                            <li id="feat-2">Sertifikalı Gıda Tüzüğüne Tam Uygunluk</li>
                            <li id="feat-3">Deprem ve Rüzgar Yükü Mukavemet Hesapları</li>
                            <li id="feat-4">İleri Seviye EPDM Contalı Sızdırmazlık</li>
                        </ul>
                    </div>
                </div>
            </div>
        </section>

        <!-- Products & Services Section -->
        <section id="services" class="services-section">
            <div class="container">
                <div class="section-header">
                    <h2 id="services-title">Ürün ve Hizmetlerimiz</h2>
                    <p id="services-desc">İhtiyacınıza en uygun, uzun ömürlü, dayanıklı ve güvenilir su deposu sistemlerimiz.</p>
                </div>
                <div class="services-grid">
                    <!-- Dynamic services will load here -->
                </div>
            </div>
        </section>

        <!-- Why Choose Us Section -->
        <section id="why" class="why-section">
            <div class="container">
                <div class="section-header">
                    <h2 id="why-title">Neden Atlas Su Depoları?</h2>
                    <p id="why-desc">Sektörde fark yaratan mühendislik vizyonumuz ve kalite politikamız.</p>
                </div>
                <div class="why-grid">
                    <div class="why-card">
                        <div class="why-icon" id="w1-i">🛠️</div>
                        <h3 id="w1-t">İleri Mühendislik Standartları</h3>
                        <p id="w1-d">Depolarımızın tamamı AWWA, EN ve AFAD sismik deprem yönetmeliklerine uygun olarak özel statik analiz yazılımları ile tasarlanır.</p>
                    </div>
                    <div class="why-card">
                        <div class="why-icon" id="w2-i">🛡️</div>
                        <h3 id="w2-t">10 Yıl Korozyon Garantisi</h3>
                        <p id="w2-d">Doğru periyodik bakım şartlarında, birinci sınıf paslanmaz çelik ve GRP depolarımıza korozyon ve sızdırmaya karşı 10 yıla varan garanti sunuyoruz.</p>
                    </div>
                    <div class="why-card">
                        <div class="why-icon" id="w3-i">⚡</div>
                        <h3 id="w3-t">Kaynak Gerekli Olmayan Montaj</h3>
                        <p id="w3-d">Parçalar halinde sevk edilen modüler paneller, dar geçiş noktalarından kolayca taşınarak yerinde kaynak yapmadan cıvatalarla sızdırmaz montajlanır.</p>
                    </div>
                    <div class="why-card">
                        <div class="why-icon" id="w4-i">📞</div>
                        <h3 id="w4-t">7/24 Kesintisiz Teknik Servis</h3>
                        <p id="w4-d">Kurulum sonrasında temizlik, yalıtım, yedek parça ve acil bakım ihtiyaçlarınızda uzman mühendis kadromuz ve mobil ekiplerimizle daima yanınızdayız.</p>
                    </div>
                </div>
            </div>
        </section>

        <!-- Projects / Gallery Section -->
        <section id="gallery" class="gallery-section">
            <div class="container">
                <div class="section-header">
                    <h2 id="gallery-title">Referans Projelerimiz</h2>
                    <p id="gallery-desc">Avsu Mekanik standartlarında başarıyla teslim ettiğimiz endüstriyel referanslarımızdan bazıları.</p>
                </div>
                <div class="gallery-grid">
                    <div class="gallery-item">
                        <img src="images/galvaniz.png" alt="Edirne Jandarma Komutanlığı Projesi" id="g1-img">
                        <div class="gallery-overlay">
                            <h4 id="g1-t">Edirne Jandarma Komutanlığı Projesi</h4>
                            <p id="g1-d">150 Ton Sıcak Daldırma Galvaniz Su Deposu Kurulumu</p>
                        </div>
                    </div>
                    <div class="gallery-item">
                        <img src="images/grp.png" alt="Aliağa Smart Güneş Enerjisi Projesi" id="g2-img">
                        <div class="gallery-overlay">
                            <h4 id="g2-t">Aliağa Smart Güneş Teknolojileri Projesi</h4>
                            <p id="g2-d">300 Ton GRP Modüler İçme Suyu Depolama Sistemi</p>
                        </div>
                    </div>
                    <div class="gallery-item">
                        <img src="images/paslanmaz.png" alt="Vakko Hotel Projesi" id="g3-img">
                        <div class="gallery-overlay">
                            <h4 id="g3-t">Vakko Hotel Projesi</h4>
                            <p id="g3-d">80 Ton AISI 316 Paslanmaz Modüler Depo ve Hidrofor Grubu</p>
                        </div>
                    </div>
                    <div class="gallery-item">
                        <img src="images/termoplastik.png" alt="Mehmet Genç Külliyesi Projesi" id="g4-img">
                        <div class="gallery-overlay">
                            <h4 id="g4-t">Marmara Üniversitesi Mehmet Genç Külliyesi</h4>
                            <p id="g4-d">Yangın İstasyonu Pompa Grupları ve Denge Tankı Entegrasyonu</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- FAQ Section -->
        <section id="faq" class="faq-section">
            <div class="container">
                <div class="section-header">
                    <h2 id="faq-title">Sıkça Sorulan Sorular</h2>
                    <p id="faq-desc">Modüler su depoları ve kurulum süreçleri hakkında bilmek istedikleriniz.</p>
                </div>
                <div class="faq-grid">
                    <div class="faq-item">
                        <h3 id="f1-q">Modüler su depolarının betonarme depolara göre avantajı nedir?</h3>
                        <p id="f1-a">Modüler depolar korozyona uğramaz, çatlama sızdırma yapmaz. İç yüzeyi pürüzsüz olduğu için yosun ve bakteri üretimine engel olur. Ayrıca demonte taşındığından binaya zarar vermeden dar koridorlardan geçirilip yerinde montaj yapılabilir.</p>
                    </div>
                    <div class="faq-item">
                        <h3 id="f2-q">GRP (Kompozit) su depoları sıcak havadan etkilenir mi?</h3>
                        <p id="f2-a">GRP panellerimiz yüksek basınç ve sıcaklık altında sıkıştırılarak üretilen kompozit malzemedir. UV stabilizatörlüdür, güneş ışığını geçirmedikleri için yosun oluşumu sıfırdır ve -40°C ile +50°C arasındaki sıcaklıklardan etkilenmezler.</p>
                    </div>
                    <div class="faq-item">
                        <h3 id="f3-q">Su deposu siparişinden sonra montaj ne kadar sürede tamamlanır?</h3>
                        <p id="f3-a">Deponun tonajına bağlı olarak değişmekle birlikte, 100 tona kadar olan depolar cıvatalı birleşim sayesinde genellikle 1 veya 2 iş günü içerisinde uzman ekiplerimiz tarafından kurularak test aşamasına geçilir.</p>
                    </div>
                    <div class="faq-item">
                        <h3 id="f4-q">Hangi depolar kullanım suyu deposu olarak kullanılabilir?</h3>
                        <p id="f4-a">304 ve 316 kalite paslanmaz çelik modüler su depoları, GRP (Cam Elyaf Takviyeli Kompozit) su depoları ve termoplastik kaplamalı modüler depolar, hijyenik ve gıdaya uygun yapıları sayesinde kullanım suyu deposu olarak güvenle kullanılabilir.</p>
                    </div>
                    <div class="faq-item">
                        <h3 id="f5-q">Hangi depoları kullanım suyu deposu olarak kullanamayız?</h3>
                        <p id="f5-a">Sıcak daldırma galvaniz ve pre-galvaniz modüler depolar ile koruyucu jelkot kaplaması bulunmayan polyester depolar kullanım suyu olarak kullanılmamalıdır. Bu depolar korozyon riski nedeniyle yangın suyu veya tarımsal sulama suyu için uygundur.</p>
                    </div>
                    <div class="faq-item">
                        <h3 id="f6-q">Su deposu temizliği ne sıklıkla yapılmalıdır?</h3>
                        <p id="f6-a">Sağlığınızı korumak ve OLASI bakteri/yosun oluşumunu engellemek amacıyla, su depolarının yılda en az bir kez profesyonel ekipler tarafından temizlenmesi ve dezenfekte edilmesi önerilmektedir.</p>
                    </div>
                </div>
            </div>
        </section>

        <!-- Contact Section -->
        <section id="contact" class="contact-section">
            <div class="container">
                <div class="contact-wrapper">
                    <div class="contact-info">
                        <div>
                            <h2 id="contact-title">Mühendislerimizle İletişime Geçin</h2>
                            <p id="contact-desc">Projenize özel fiyat teklifi almak, su deposu hacim hesabı yaptırmak veya teknik detayları görüşmek için hemen ulaşın.</p>
                        </div>
                        <div class="info-details">
                            <div class="info-item">
                                <span class="icon">📍</span>
                                <div>
                                    <h4 id="c-addr-t">Fabrika & Ofis Adresi</h4>
                                    <p id="contact-address">İOSB, Metal İş Sanayi Sitesi 15. Blok No:42, Başakşehir / İstanbul</p>
                                </div>
                            </div>
                            <div class="info-item">
                                <span class="icon">🕒</span>
                                <div>
                                    <h4 id="c-hours-t">Çalışma Saatleri</h4>
                                    <p id="contact-hours">Pazartesi - Cumartesi: 08:30 - 18:30 (Pazar Kapalı)</p>
                                </div>
                            </div>
                            <div class="info-item">
                                <span class="icon">📞</span>
                                <div>
                                    <h4 id="c-phone-t">Telefon Numarası</h4>
                                    <p id="contact-phone">+90 (212) 555 44 33</p>
                                </div>
                            </div>
                            <div class="info-item">
                                <span class="icon">📧</span>
                                <div>
                                    <h4 id="c-email-t">E-Posta Adresi</h4>
                                    <p id="contact-email">info@atlassudepolari.com</p>
                                </div>
                            </div>
                        </div>
                        <div class="social-links">
                            <a href="#" id="contact-ig">IG</a>
                            <a href="#" id="contact-ln">LN</a>
                            <a href="#" id="contact-yt">YT</a>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    </main>

    <footer>
        <div class="container">
            <div class="footer-content">
                <div class="footer-logo">
                    <a href="#">Atlas <span id="footer-logo-span">Su Depoları</span></a>
                </div>
                <p id="footer-copy">&copy; 2026 Atlas Su Depoları ve Mekanik Sistemler. Tüm Hakları Saklıdır.</p>
            </div>
            <div class="footer-bottom">
                <div class="footer-links">
                    <a href="#about" id="fl-about">Hakkımızda</a>
                    <a href="#services" id="fl-services">Ürünlerimiz</a>
                    <a href="#contact" id="fl-contact">İletişim</a>
                </div>
                <p style="font-size: 0.8rem; color: rgba(255,255,255,0.4);" id="footer-designed">Designed by Antigravity AI</p>
            </div>
        </div>
    </footer>
    `;

    // --- 3. DATABASE INITIAL CONFIGURATION ---
    const defaultDB = {
        users: [
            { id: 1, username: 'admin', password: 'atlas123', role: 'admin' }
        ],
        content: {
            "hero-title": "Endüstriyel Su Depolamada <br><span>Mühendislik Standartları</span>",
            "hero-desc": "Modüler su depolarından GRP kompozit sistemlerine, yangın söndürme depolarından yüksek sismik dayanımlı mekanik tesisat ve hidrofor gruplarına kadar hijyenik çözümler üretiyoruz.",
            "hero-exp-num": "25+",
            "hero-exp-txt": "Yıllık Sektör<br>Deneyimi",
            "img-hero": "images/hero.png",
            "img-about": "images/about.png",
            "about-badge-num": "1200+",
            "about-badge-txt": "Tamamlanan Proje",
            "about-title": "Atlas Su Depoları & Mekanik",
            "about-desc1": "Atlas Su Depoları, endüstriyel su depolama ve mekanik tesisat alanında çeyrek asırlık mühendislik birikimiyle faaliyet göstermektedir. Projelerimizi sıradan birer ticari depo kurulumu olarak değil, yüksek sismik yüklere ve çevresel etkilere dayanıklı birer mühendislik yapısı olarak tasarlıyoruz.",
            "about-desc2": "Kullandığımız tüm paslanmaz çelik, kompozit (GRP) ve galvaniz hammaddeler, uluslararası gıda tüzüklerine ve içme suyu hijyen standartlarına tam uyumlu ve sertifikalıdır. Sağlığınızı ve yatırımlarınızı en üst düzeyde koruyoruz.",
            "feat-1": "Modüler & Kaynaksız Hızlı Cıvatalı Montaj",
            "feat-2": "Sertifikalı Gıda Tüzüğüne Tam Uygunluk",
            "feat-3": "Deprem ve Rüzgar Yükü Mukavemet Hesapları",
            "feat-4": "İleri Seviye EPDM Contalı Sızdırmazlık",
            "services-title": "Ürün ve Hizmetlerimiz",
            "services-desc": "İhtiyacınıza en uygun, uzun ömürlü, dayanıklı ve güvenilir su deposu sistemlerimiz.",
            "why-title": "Neden Atlas Su Depoları?",
            "why-desc": "Sektörde fark yaratan mühendislik vizyonumuz ve kalite politikamız.",
            "w1-i": "🛠️",
            "w1-t": "İleri Mühendislik Standartları",
            "w1-d": "Depolarımızın tamamı AWWA, EN ve AFAD sismik deprem yönetmeliklerine uygun olarak özel statik analiz yazılımları ile tasarlanır.",
            "w2-i": "🛡️",
            "w2-t": "10 Yıl Korozyon Garantisi",
            "w2-d": "Doğru periyodik bakım şartlarında, birinci sınıf paslanmaz çelik ve GRP depolarımıza korozyon ve sızdırmaya karşı 10 yıla varan garanti sunuyoruz.",
            "w3-i": "⚡",
            "w3-t": "Kaynak Gerekli Olmayan Montaj",
            "w3-d": "Parçalar halinde sevk edilen modüler paneller, dar geçiş noktalarından kolayca taşınarak yerinde kaynak yapmadan cıvatalarla sızdırmaz montajlanır.",
            "w4-i": "📞",
            "w4-t": "7/24 Kesintisiz Teknik Servis",
            "w4-d": "Kurulum sonrasında temizlik, yalıtım, yedek parça ve acil bakım ihtiyaçlarınızda uzman mühendis kadromuz ve mobil ekiplerimizle daima yanınızdayız.",
            "gallery-title": "Referans Projelerimiz",
            "gallery-desc": "Atlas Su Depoları olarak başarıyla teslim ettiğimiz endüstriyel referans projelerimizden bazıları.",
            "g1-t": "Edirne Jandarma Komutanlığı Projesi",
            "g1-d": "150 Ton Sıcak Daldırma Galvaniz Su Deposu Kurulumu",
            "g2-t": "Aliağa Smart Güneş Teknolojileri Projesi",
            "g2-d": "300 Ton GRP Modüler İçme Suyu Depolama Sistemi",
            "g3-t": "Vakko Hotel Projesi",
            "g3-d": "80 Ton AISI 316 Paslanmaz Modüler Depo ve Hidrofor Grubu",
            "g4-t": "Marmara Üniversitesi Mehmet Genç Külliyesi",
            "g4-d": "Yangın İstasyonu Pompa Grupları ve Denge Tankı Entegrasyonu",
            "faq-title": "Sıkça Sorulan Sorular",
            "faq-desc": "Modüler su depoları ve kurulum süreçleri hakkında bilmek istedikleriniz.",
            "f1-q": "Modüler su depolarının betonarme depolara göre avantajı nedir?",
            "f1-a": "Modüler depolar korozyona uğramaz, çatlama sızdırma yapmaz. İç yüzeyi pürüzsüz olduğu için yosun ve bakteri üretimine engel olur. Ayrıca demonte taşındığından binaya zarar vermeden dar koridorlardan geçirilip yerinde montaj yapılabilir.",
            "f2-q": "GRP (Kompozit) su depoları sıcak havadan etkilenir mi?",
            "f2-a": "GRP panellerimiz yüksek basınç ve sıcaklık altında sıkıştırılarak üretilen kompozit malzemedir. UV stabilizatörlüdür, güneş ışığını geçirmedikleri için yosun oluşumu sıfırdır ve -40°C ile +50°C arasındaki sıcaklıklardan etkilenmezler.",
            "f3-q": "Su deposu siparişinden sonra montaj ne kadar sürede tamamlanır?",
            "f3-a": "Deponun tonajına bağlı olarak değişmekle birlikte, 100 tona kadar olan depolar cıvatalı birleşim sayesinde genellikle 1 veya 2 iş günü içerisinde uzman ekiplerimiz tarafından kurularak test aşamasına geçilir.",
            "f4-q": "Hangi depolar kullanım suyu deposu olarak kullanılabilir?",
            "f4-a": "304 ve 316 kalite paslanmaz çelik modüler su depoları, GRP (Cam Elyaf Takviyeli Kompozit) su depoları ve termoplastik kaplamalı modüler depolar, hijyenik ve gıdaya uygun yapıları sayesinde kullanım suyu deposu olarak güvenle kullanılabilir.",
            "f5-q": "Hangi depoları kullanım suyu deposu olarak kullanamayız?",
            "f5-a": "Sıcak daldırma galvaniz ve pre-galvaniz modüler depolar ile koruyucu jelkot kaplaması bulunmayan polyester depolar kullanım suyu olarak kullanılmamalıdır. Bu depolar korozyon riski nedeniyle yangın suyu veya tarımsal sulama suyu için uygundur.",
            "f6-q": "Su deposu temizliği ne sıklıkla yapılmalıdır?",
            "f6-a": "Sağlığınızı korumak ve OLASI bakteri/yosun oluşumunu engellemek amacıyla, su depolarının yılda en az bir kez profesyonel ekipler tarafından temizlenmesi ve dezenfekte edilmesi önerilmektedir.",
            "contact-title": "Mühendislerimizle İletişime Geçin",
            "contact-desc": "Projenize özel fiyat teklifi almak, su deposu hacim hesabı yaptırmak veya teknik detayları görüşmek için hemen ulaşın.",
            "c-addr-t": "Fabrika & Ofis Adresi",
            "contact-address": "İOSB, Metal İş Sanayi Sitesi 15. Blok No:42, Başakşehir / İstanbul",
            "c-hours-t": "Çalışma Saatleri",
            "contact-hours": "Pazartesi - Cumartesi: 08:30 - 18:30 (Pazar Kapalı)",
            "c-phone-t": "Telefon Numarası",
            "contact-phone": "+90 (212) 555 44 33",
            "c-email-t": "E-Posta Adresi",
            "contact-email": "info@atlassudepolari.com",
            "footer-copy": "&copy; 2026 Atlas Su Depoları ve Mekanik Sistemler. Tüm Hakları Saklıdır.",
            "footer-designed": "Designed by Antigravity AI"
        },
        services: [
            {
                title: "Prizmatik Paslanmaz Su Deposu",
                desc: "304 veya 316 kalite paslanmaz çelik modüler panellerden üretilen, kaynak gerektirmeyen, son derece hijyenik ve korozyona dayanıklı cıvatalı su depoları.",
                img: "images/paslanmaz.png"
            },
            {
                title: "GRP Modüler Su Deposu",
                desc: "Yüksek sıcaklık ve basınç altında preslenen cam elyaf takviyeli kompozit panellerden oluşan, UV ışını geçirmeyen, yosun tutmaz dayanıklı modüler su depoları.",
                img: "images/grp.png"
            },
            {
                title: "Prizmatik Galvaniz Modüler Su Deposu",
                desc: "Korozyona karşı sıcak daldırma galvaniz kaplamalı çelik panellerden üretilen, özellikle yangın suyu ve sulama suyu için ekonomik ve dayanıklı çözümler.",
                img: "images/galvaniz.png"
            },
            {
                title: "Termoplastik Modüler Su Deposu",
                desc: "Yüksek yoğunluklu polietilen (HDPE) panellerden cıvatalı birleşimle oluşturulan, kimyasal dayanımı yüksek, asitli ve korozif sıvılar için ideal depolama sistemleri.",
                img: "images/termoplastik.png"
            }
        ],
        messages: [],
        sections: [],
        posts: [],
        whyCards: [
            {
                icon: "🛠️",
                title: "İleri Mühendislik Standartları",
                desc: "Depolarımızın tamamı AWWA, EN ve AFAD sismik deprem yönetmeliklerine uygun olarak özel statik analiz yazılımları ile tasarlanır."
            },
            {
                icon: "🛡️",
                title: "10 Yıl Korozyon Garantisi",
                desc: "Doğru periyodik bakım şartlarında, birinci sınıf paslanmaz çelik ve GRP depolarımıza korozyon ve sızdırmaya karşı 10 yıla varan garanti sunuyoruz."
            },
            {
                icon: "⚡",
                title: "Kaynak Gerekli Olmayan Montaj",
                desc: "Parçalar halinde sevk edilen modüler paneller, dar geçiş noktalarından kolayca taşınarak yerinde kaynak yapmadan cıvatalarla sızdırmaz montajlanır."
            },
            {
                icon: "📞",
                title: "7/24 Kesintisiz Teknik Servis",
                desc: "Kurulum sonrasında temizlik, yalıtım, yedek parça ve acil bakım ihtiyaçlarınızda uzman mühendis kadromuz ve mobil ekiplerimizle daima yanınızdayız."
            },
            {
                icon: "🍃",
                title: "Hijyenik ve Gıda Uyumlu",
                desc: "Kullandığımız tüm paslanmaz çelik ve GRP hammaddeler, T.C. Sağlık Bakanlığı ve uluslararası gıda tüzükleri sertifikalıdır."
            },
            {
                icon: "💧",
                title: "Yüksek Dayanımlı EPDM Contalar",
                desc: "Paneller arasındaki sızdırmazlığı sağlamak amacıyla, kimyasallara ve yüksek sıcaklıklara dirençli özel tasarım EPDM kauçuk contalar kullanıyoruz."
            }
        ],
        settings: {
            site: { name: 'Atlas Su Depoları', tagline: 'Endüstriyel Su Depolamada Mühendislik Standartları', logoText: 'ATLAS', logoSpan: 'SU DEPOLARI', foundedYear: '1999', taxNumber: '', logoType: 'text', logoImg: '' },
            contact: { phone: '+90 (212) 555 44 33', phone2: '', email: 'info@atlassudepolari.com', address: 'İOSB, Metal İş Sanayi Sitesi 15. Blok No:42, Başakşehir / İstanbul', workingHours: 'Pazartesi - Cumartesi: 08:30 - 18:30 (Pazar Kapalı)', mapEmbed: '', mapAddress: '' },
            form: {
                submitBtnText: 'Teklif Talebi Gönder',
                fields: [
                    { label: 'Adınız Soyadınız', type: 'text', placeholder: 'Örn: Ahmet Yılmaz', required: true },
                    { label: 'E-Posta Adresiniz', type: 'email', placeholder: 'Örn: ahmet@firma.com', required: true },
                    { label: 'İlgilendiğiniz Ürün', type: 'select', options: [{ label: 'Modüler Paslanmaz Depo', value: 'paslanmaz' }, { label: 'GRP Kompozit Depo', value: 'grp' }, { label: 'Galvaniz Modüler Depo', value: 'galvaniz' }], required: true },
                    { label: 'Detaylı Mesajınız', type: 'textarea', placeholder: 'Talep detaylarınızı buraya yazınız...', required: true }
                ]
            },
            social: { instagram: '#', linkedin: '#', youtube: '#', facebook: '#', twitter: '#' },
            whatsapp: { number: '905325554433', agentName: 'Atlas Teknik Destek', message: 'Merhaba! Su deposu fiyat teklifi almak istiyorum.', hours: '08:00 - 20:00' },
            seo: { metaTitle: 'Atlas Su Depoları | Modüler Su Deposu, GRP & Mekanik Tesisat Çözümleri', metaDesc: 'Paslanmaz, GRP, Galvaniz modüler su depoları. 25 yıllık mühendislik deneyimi ile endüstriyel su depolama çözümleri.', keywords: 'su deposu, modüler su deposu, GRP depo, paslanmaz depo' },
            appearance: { primaryColor: '#0a2d54', secondaryColor: '#00b4d8', accentColor: '#e5c158' },
            media: [],
            menu: [
                { label: 'Anasayfa', href: 'index.html#hero' }, { label: 'Hakkımızda', href: 'index.html#about' },
                { label: 'Ürünlerimiz', href: 'index.html#services' }, { label: 'Neden Atlas?', href: 'index.html#why' },
                { label: 'Projelerimiz', href: 'index.html#gallery' }, { label: 'Blog', href: 'blog.html' },
                { label: 'S.S.S.', href: 'index.html#faq' }, { label: 'İletişim', href: 'index.html#contact' }
            ]
        }
    };

    let activeDB = null;

    const getDBFromLocalStorage = () => {
        const dbStr = localStorage.getItem('AtlasDB');
        if (!dbStr) { localStorage.setItem('AtlasDB', JSON.stringify(defaultDB)); return JSON.parse(JSON.stringify(defaultDB)); }
        try {
            const db = JSON.parse(dbStr);
            if (!db.users) db.users = JSON.parse(JSON.stringify(defaultDB.users));
            if (!db.whyCards) db.whyCards = defaultDB.whyCards;
            if (!db.posts) db.posts = defaultDB.posts;
            if (!db.settings) db.settings = defaultDB.settings;
            else {
                const ds = defaultDB.settings;
                ['site','contact','social','whatsapp','seo','appearance'].forEach(key => {
                    if (!db.settings[key]) db.settings[key] = ds[key];
                    else db.settings[key] = Object.assign({}, ds[key], db.settings[key]);
                });
                if (!db.settings.media) db.settings.media = [];
                if (!db.settings.menu) db.settings.menu = ds.menu;
            }
            return db;
        } catch(e) { return JSON.parse(JSON.stringify(defaultDB)); }
    };

    const loadDatabaseAsync = async () => {
        if (window.AtlasDatabase) {
            activeDB = await window.AtlasDatabase.getSiteData();
        }
        if (!activeDB) {
            activeDB = getDBFromLocalStorage();
        }
        if (activeDB && activeDB.sections) {
            activeDB.sections = activeDB.sections.filter(sec => sec.id !== 'map-section' && !(sec.cls || '').includes('map-section'));
        }
        saveDB(activeDB);
    };

    const getDB = () => {
        if (!activeDB) {
            activeDB = getDBFromLocalStorage();
        }
        return activeDB;
    };

    const saveDB = async (db) => {
        activeDB = db;
        localStorage.setItem('AtlasDB', JSON.stringify(db));
        if (window.AtlasDatabase) {
            await window.AtlasDatabase.saveSiteData(db);
        }
    };


    // --- 4. LOGIN SESS SYSTEM ---
    const initAdminApp = async () => {
        loginOverlay.style.display = 'none';
        adminSidebar.style.display = 'flex';
        adminWorkspace.style.display = 'block';
        togglePanelBtn.style.display = 'flex';
        
        await loadDatabaseAsync();

        if (sitePreviewIframe) {
            sitePreviewIframe.src = 'index.html?edit=false';
        }

        // Render contents onto preview, sync dashboard, sync catalog, sync tables
        refreshAllSystemStates();

        window.addEventListener('message', async (e) => {
            const msg = e.data;
            if (!msg) return;

            if (msg.type === 'SAVE_DATA') {
                const db = msg.data;
                saveDB(db);
                refreshAllSystemStates();
                showToast('✅ Değişiklikler başarıyla kaydedildi ve yayınlandı!');
                toggleEditMode(false);
            } else if (msg.type === 'OPEN_MEDIA_PICKER') {
                activeMediaTargetId = msg.targetId;
                openMediaPickerModal();
            } else if (msg.type === 'OPEN_BUTTON_MODAL') {
                const modal = document.getElementById('button-modal');
                if (modal) {
                    document.getElementById('btn-target-id').value = msg.targetId;
                    document.getElementById('btn-text').value = msg.text || '';
                    document.getElementById('btn-href').value = msg.href || '';
                    
                    const rgb2hex = (rgb) => {
                        if (!rgb || rgb === 'transparent') return '#ffffff';
                        const rgbArr = rgb.match(/^rgb\((\d+),\s*(\d+),\s*(\d+)\)$/);
                        if (!rgbArr) return rgb;
                        const hex = (x) => ("0" + parseInt(x).toString(16)).slice(-2);
                        return "#" + hex(rgbArr[1]) + hex(rgbArr[2]) + hex(rgbArr[3]);
                    };
                    
                    const bgHex = rgb2hex(msg.bgColor);
                    const textHex = rgb2hex(msg.textColor);
                    
                    document.getElementById('btn-bg-color-picker').value = bgHex.startsWith('#') && bgHex.length === 7 ? bgHex : '#00b4d8';
                    document.getElementById('btn-bg-color-hex').value = bgHex;
                    document.getElementById('btn-text-color-picker').value = textHex.startsWith('#') && textHex.length === 7 ? textHex : '#ffffff';
                    document.getElementById('btn-text-color-hex').value = textHex;
                    
                    document.getElementById('btn-font-size').value = msg.fontSize || '';
                    document.getElementById('btn-border-radius').value = msg.borderRadius || '';
                    
                    modal.style.display = 'flex';
                }
            } else if (msg.type === 'OPEN_SECTION_MODAL') {
                const modal = document.getElementById('section-modal');
                if (modal) {
                    window.activeSectionId = msg.targetId;
                    document.getElementById('section-bg-color').value = msg.bgColor || '';
                    document.getElementById('section-bg-image').value = msg.bgImage || '';
                    modal.style.display = 'flex';
                }
            } else if (msg.type === 'OPEN_LOGO_EDITOR') {
                const settingsMenuItem = document.querySelector('[data-target="panel-settings"]');
                if (settingsMenuItem) settingsMenuItem.click();
                const siteTabBtn = document.querySelector('[data-tab="tab-site"]');
                if (siteTabBtn) siteTabBtn.click();
                const logoSelect = document.getElementById('set-logo-type');
                if (logoSelect) {
                    logoSelect.scrollIntoView({ behavior: 'smooth', block: 'center' });
                    logoSelect.focus();
                    logoSelect.style.outline = '2px solid #00b4d8';
                    setTimeout(() => { logoSelect.style.outline = ''; }, 2000);
                }
                showToast('Logo ayarlarına yönlendirildi.');
            } else if (msg.type === 'OPEN_MAP_EDITOR') {
                const settingsMenuItem = document.querySelector('[data-target="panel-settings"]');
                if (settingsMenuItem) settingsMenuItem.click();
                const contactTabBtn = document.querySelector('[data-tab="tab-contact"]');
                if (contactTabBtn) contactTabBtn.click();
                const mapInput = document.getElementById('set-map-address');
                if (mapInput) {
                    mapInput.scrollIntoView({ behavior: 'smooth', block: 'center' });
                    mapInput.focus();
                    mapInput.style.outline = '2px solid #00b4d8';
                    setTimeout(() => { mapInput.style.outline = ''; }, 2000);
                }
                showToast('Harita ayarlarına yönlendirildi.');
            }
        });
    };

    const checkLoginStatus = () => {
        if (sessionStorage.getItem('AtlasAdminLoggedIn') === 'true') {
            initAdminApp();
            return true;
        }
        return false;
    };

    // Login Action
    loginBtn.addEventListener('click', () => {
        const u = document.getElementById('admin-user').value.trim();
        const p = document.getElementById('admin-pass').value.trim();
        const db = getDB();
        const foundUser = db.users?.find(user => user.username === u && user.password === p);
        if (foundUser) {
            sessionStorage.setItem('AtlasAdminLoggedIn', 'true');
            sessionStorage.setItem('AtlasAdminCurrentUser', JSON.stringify(foundUser));
            initAdminApp();
            showToast('Sistem Başlatıldı!');
        } else {
            alert('Hatalı giriş bilgileri!');
        }
    });

    logoutBtn.addEventListener('click', () => {
        if (confirm('Yönetim panelinden güvenli çıkış yapılsın mı?')) {
            sessionStorage.removeItem('AtlasAdminLoggedIn');
            location.reload();
        }
    });

    checkLoginStatus();

    // --- 5. PANEL TOGGLE NAVIGATION ---
    menuItems.forEach(item => {
        item.addEventListener('click', () => {
            menuItems.forEach(i => i.classList.remove('active'));
            item.classList.add('active');

            const targetPanelId = item.getAttribute('data-target');
            panels.forEach(p => {
                p.classList.remove('active');
                if (p.id === targetPanelId) {
                    p.classList.add('active');
                }
            });

            // If entering visual editor, make sure state is loaded
            if (targetPanelId === 'panel-editor') {
                reloadPreviewIframe();
            } else {
                // If leaving editor, make sure edit mode closes cleanly
                if (isEditMode) {
                    toggleEditMode(false);
                }
            }

            refreshAllSystemStates();
        });
    });

    // Collapse Sidebar
    togglePanelBtn.addEventListener('click', () => {
        adminSidebar.classList.toggle('collapsed');
        document.body.classList.toggle('collapsed');
    });

    // --- 6. NOTIFICATION SYSTEM ---
    const showToast = (msg) => {
        toast.textContent = msg;
        toast.style.display = 'block';
        setTimeout(() => {
            toast.style.display = 'none';
        }, 2500);
    };

    // --- 7. REFRESH GENERAL STATES & STATS ---
    function refreshAllSystemStates() {
        const db = getDB();
        
        // Stats
        statProducts.textContent = db.services ? db.services.length : 0;
        statMessages.textContent = db.messages ? db.messages.length : 0;
        
        // Count sections in database
        const sectionCount = db.sections ? db.sections.length : 0;
        statSections.textContent = sectionCount;

        // Sidebar Messages Badge
        if (db.messages && db.messages.length > 0) {
            msgBadgeSidebar.textContent = db.messages.length;
            msgBadgeSidebar.style.display = 'inline-block';
        } else {
            msgBadgeSidebar.style.display = 'none';
        }

        // Blog badge
        const blogBadge = document.getElementById('blog-badge-sidebar');
        if (blogBadge && db.posts && db.posts.length > 0) {
            blogBadge.textContent = db.posts.length;
            blogBadge.style.display = 'inline-block';
        } else if (blogBadge) {
            blogBadge.style.display = 'none';
        }

        // Render Lists & Modules
        renderDashboardMessagesTable();
        renderCatalogPanelGrid();
        renderMessagesPanelTable();
        renderUsersPanelTable();
    }

    // --- 8. DASHBOARD RECENT MESSAGES TABLE ---
    function renderDashboardMessagesTable() {
        const db = getDB();
        if (!db.messages || db.messages.length === 0) {
            dbMessagesTable.innerHTML = `
                <tr>
                    <td colspan="5" style="text-align: center; color: var(--admin-gray-text);">Henüz mesaj bulunmuyor.</td>
                </tr>`;
            return;
        }

        const recent = db.messages.slice(0, 5);
        dbMessagesTable.innerHTML = recent.map(m => `
            <tr class="message-row ${m.status === 'unread' ? 'unread' : ''}">
                <td>${m.date}</td>
                <td>${m.name}</td>
                <td>${m.email}</td>
                <td>${m.product === 'paslanmaz' ? 'Paslanmaz Depo' : m.product === 'grp' ? 'GRP Depo' : m.product === 'galvaniz' ? 'Galvaniz Depo' : 'Mekanik Tesisat'}</td>
                <td><span style="color: ${m.status === 'unread' ? 'var(--admin-warning)' : 'var(--admin-success)'};">${m.status === 'unread' ? '● Okunmadı' : '✓ Okundu'}</span></td>
            </tr>
        `).join('');
    }

    // --- 9. MESSAGES PANEL TABLE ---
    function renderMessagesPanelTable() {
        const db = getDB();
        if (!db.messages || db.messages.length === 0) {
            messagesTableBody.innerHTML = `
                <tr>
                    <td colspan="6" style="text-align: center; color: var(--admin-gray-text); padding: 3rem;">Henüz bir teklif talebi veya mesaj gelmedi.</td>
                </tr>`;
            return;
        }

        messagesTableBody.innerHTML = db.messages.map((m, index) => `
            <tr class="message-row ${m.status === 'unread' ? 'unread' : ''}" data-index="${index}">
                <td style="white-space: nowrap;">${m.date}</td>
                <td><strong>${m.name}</strong></td>
                <td><a href="mailto:${m.email}" style="color: var(--admin-primary); text-decoration: underline;">${m.email}</a></td>
                <td style="white-space: nowrap;">${m.product.toUpperCase()}</td>
                <td style="line-height: 1.5; max-width: 320px;">${m.message}</td>
                <td style="white-space: nowrap;">
                    <button class="admin-btn admin-btn-secondary read-msg-btn" style="padding: 5px 10px; font-size: 0.75rem; margin-right: 5px;">${m.status === 'unread' ? 'Okundu İşaretle' : 'Okunmadı Yap'}</button>
                    <button class="admin-btn admin-btn-danger delete-msg-btn" style="padding: 5px 10px; font-size: 0.75rem;">Sil</button>
                </td>
            </tr>
        `).join('');

        // Bind inner actions
        document.querySelectorAll('.read-msg-btn').forEach((btn, i) => {
            btn.addEventListener('click', () => {
                const db = getDB();
                db.messages[i].status = db.messages[i].status === 'unread' ? 'read' : 'unread';
                saveDB(db);
                refreshAllSystemStates();
                showToast('Mesaj durumu güncellendi.');
            });
        });

        document.querySelectorAll('.delete-msg-btn').forEach((btn, i) => {
            btn.addEventListener('click', () => {
                if (confirm('Bu mesajı kalıcı olarak silmek istediğinizden emin misiniz?')) {
                    const db = getDB();
                    db.messages.splice(i, 1);
                    saveDB(db);
                    refreshAllSystemStates();
                    showToast('Mesaj silindi.');
                }
            });
        });
    }

    // Clear all messages
    clearAllMessagesBtn.addEventListener('click', () => {
        if (confirm('Tüm gelen mesaj kutusunu temizlemek istediğinizden emin misiniz? Bu işlem geri alınamaz.')) {
            const db = getDB();
            db.messages = [];
            saveDB(db);
            refreshAllSystemStates();
            showToast('Tüm mesajlar temizlendi.');
        }
    });

    // --- 10. PRODUCT CATALOG PANEL GRID ---
    function renderCatalogPanelGrid() {
        const db = getDB();
        if (!db.services || db.services.length === 0) {
            catalogGrid.innerHTML = `<p style="color: var(--admin-gray-text); text-align: center; width: 100%; padding: 2rem;">Katalogda ürün bulunmamaktadır. Yeni ekle butonundan ekleyebilirsiniz.</p>`;
            return;
        }

        catalogGrid.innerHTML = db.services.map((p, index) => `
            <div class="product-admin-card">
                <div class="product-admin-img">
                    <img src="${p.img}" alt="${p.title}">
                </div>
                <div class="product-admin-info">
                    <div>
                        <h4>${p.title}</h4>
                        <p>${p.desc}</p>
                    </div>
                    <div class="product-card-actions">
                        <button class="admin-btn admin-btn-secondary edit-prod-btn" data-index="${index}">Düzenle</button>
                        <button class="admin-btn admin-btn-danger delete-prod-btn" data-index="${index}">Sil</button>
                    </div>
                </div>
            </div>
        `).join('');

        // Bind catalog click triggers
        document.querySelectorAll('.edit-prod-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const idx = parseInt(e.target.getAttribute('data-index'));
                openProductModal(idx);
            });
        });

        document.querySelectorAll('.delete-prod-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const idx = parseInt(e.target.getAttribute('data-index'));
                if (confirm('Bu ürünü katalogdan silmek istediğinize emin misiniz?')) {
                    const db = getDB();
                    db.services.splice(idx, 1);
                    saveDB(db);
                    refreshAllSystemStates();
                    showToast('Ürün katalogdan silindi.');
                }
            });
        });
    }

    // Modal triggers for products
    const openProductModal = (index = -1) => {
        const db = getDB();
        if (index > -1) {
            productModalTitle.textContent = "Ürünü Düzenle";
            productTitleInput.value = db.services[index].title;
            productDescInput.value = db.services[index].desc;
            productImgInput.value = db.services[index].img;
            productEditIndexInput.value = index;
            saveProductDetailsBtn.textContent = "Güncelle";
        } else {
            productModalTitle.textContent = "Yeni Ürün Ekle";
            productTitleInput.value = "";
            productDescInput.value = "";
            productImgInput.value = "";
            productEditIndexInput.value = "-1";
            saveProductDetailsBtn.textContent = "Kataloğa Ekle";
        }
        productModal.style.display = 'flex';
    };

    catalogAddBtn.addEventListener('click', () => openProductModal(-1));
    closeProductModalBtn.addEventListener('click', () => productModal.style.display = 'none');    // --- 11. DYNAMIC VISUAL EDITOR SYSTEM ---
    function renderVisualEditor() {
        const db = getDB();
        const sitePreview = getSitePreviewDoc();
        if (!sitePreview) return;
        
        // 1. Load custom layout structures (if any)
        if (db.sections && db.sections.length > 0) {
            const main = sitePreview.querySelector('main');
            if (main) {
                main.innerHTML = db.sections.map(sec => {
                    const style = `background-color: ${sec.bg}; background-image: ${sec.bgImg};`;
                    return `<section id="${sec.id}" style="${style}">${sec.html}</section>`;
                }).join('');
            }
        }

        // 2. Load normal values
        const content = db.content || {};
        Object.keys(content).forEach(id => {
            if (id === 'footer-designed') return;
            const el = sitePreview.querySelector(`#${id}`);
            if (el) {
                if (el.tagName === 'IMG') {
                    el.src = content[id];
                } else {
                    el.innerHTML = content[id];
                }
            }
        });

        // 3. WordPress-style settings loaders on preview
        if (db.settings) {
            const s = db.settings;

            // Logo
            if (s.site) {
                const logoText = s.site.logoText || 'Atlas';
                const logoSpan = s.site.logoSpan || 'Su Depoları';
                const logoType = s.site.logoType || 'text';
                const logoImg = s.site.logoImg || '';
                
                const logoHTML = logoType === 'image' && logoImg 
                    ? `<img src="${logoImg}" alt="${s.site.name || 'Logo'}" class="site-logo-img">`
                    : `${logoText} <span>${logoSpan}</span>`;
                
                const logoEl = sitePreview.querySelector('.logo a');
                if (logoEl) logoEl.innerHTML = logoHTML;
                
                const footerLogoEl = sitePreview.querySelector('.footer-logo a');
                if (footerLogoEl) footerLogoEl.innerHTML = logoHTML;

                const footerCopy = sitePreview.querySelector('#footer-copy');
                if (footerCopy) {
                    footerCopy.innerHTML = `&copy; ${new Date().getFullYear()} ${s.site.name || 'Atlas Su Depoları'}. Tüm Hakları Saklıdır.`;
                }

                // Global Font Family Load in preview iframe
                if (s.site.fontFamily) {
                    let dynamicFontStyle = sitePreview.getElementById('dynamic-font-style');
                    if (!dynamicFontStyle) {
                        dynamicFontStyle = sitePreview.createElement('style');
                        dynamicFontStyle.id = 'dynamic-font-style';
                        sitePreview.head.appendChild(dynamicFontStyle);
                    }
                    dynamicFontStyle.innerHTML = `
                        body, h1, h2, h3, h4, h5, h6, .logo a, .btn {
                            font-family: ${s.site.fontFamily} !important;
                        }
                    `;
                }

                // Footer Credit Load in preview iframe
                const footerDesignedEl = sitePreview.querySelector('#footer-designed');
                if (footerDesignedEl) {
                    footerDesignedEl.innerHTML = s.site.footerDesigned || 'Designed by Antigravity AI';
                }
            }

            // Navigation Menu
            if (s.menu && s.menu.length > 0) {
                const navLinks = sitePreview.querySelector('.nav-links');
                if (navLinks) {
                    navLinks.innerHTML = s.menu.map(item => `<li><a href="${item.href}">${item.label}</a></li>`).join('');
                }
                const footerLinks = sitePreview.querySelector('.footer-links');
                if (footerLinks) {
                    footerLinks.innerHTML = s.menu.map(item => `<a href="${item.href}">${item.label}</a>`).join('');
                }
            }

            // Contact Info
            if (s.contact) {
                const c = s.contact;
                const addr = sitePreview.querySelector('#contact-address');
                if (addr && c.address) addr.textContent = c.address;

                const phone = sitePreview.querySelector('#contact-phone');
                if (phone && c.phone) phone.textContent = c.phone;

                const email = sitePreview.querySelector('#contact-email');
                if (email && c.email) email.textContent = c.email;

                const hours = sitePreview.querySelector('#contact-hours');
                if (hours && c.workingHours) hours.textContent = c.workingHours;
            }
        }

        // 4. Load services grid
        const servicesGrid = sitePreview.querySelector('.services-grid');
        if (servicesGrid) {
            if (db.services && db.services.length > 0) {
                servicesGrid.innerHTML = db.services.map((s, index) => `
                    <div class="service-card" style="position: relative;">
                        ${isEditMode ? `<button class="admin-delete-service" data-index="${index}">&times;</button>` : ''}
                        <div class="service-img">
                            <img src="${s.img}" id="dyn-img-${index}">
                        </div>
                        <div class="service-info">
                            <h3 id="dyn-title-${index}">${s.title}</h3>
                            <p id="dyn-desc-${index}">${s.desc}</p>
                            <a href="#contact" class="service-link" style="pointer-events: none;">Teklif Al ➔</a>
                        </div>
                    </div>
                `).join('');
                
                // Bind service cards removal
                servicesGrid.querySelectorAll('.admin-delete-service').forEach(btn => {
                    btn.addEventListener('click', (e) => {
                        e.preventDefault(); e.stopPropagation();
                        const idx = parseInt(btn.getAttribute('data-index'));
                        const db = getDB();
                        if (confirm(`"${db.services[idx].title}" ürününü silmek istediğinize emin misiniz?`)) {
                            db.services.splice(idx, 1);
                            saveDB(db);
                            renderVisualEditor();
                            refreshAllSystemStates();
                            showToast('Ürün çıkarıldı.');
                        }
                    });
                });
            } else {
                servicesGrid.innerHTML = `<p style="grid-column: 1/-1; text-align: center; color: #666; padding: 2rem;">Katalogda ürün yok. Panelden ekleyin.</p>`;
            }
        }

        // 5. Load why-grid cards in preview
        const whyGrid = sitePreview.querySelector('.why-grid');
        if (whyGrid) {
            if (db.whyCards && db.whyCards.length > 0) {
                whyGrid.innerHTML = db.whyCards.map((w, index) => `
                    <div class="why-card" style="position: relative;">
                        <div class="why-icon" id="dyn-wicon-${index}">${w.icon}</div>
                        <h3 id="dyn-wtitle-${index}">${w.title}</h3>
                        <p id="dyn-wdesc-${index}">${w.desc}</p>
                    </div>
                `).join('');
            }
        }

        // Reattach outlines and control nodes if in edit mode
        if (isEditMode) {
            attachVisualEditorHooks();
        }
    }

    // Toggle Visual Edit Mode Actions
    const toggleEditMode = (forceState) => {
        isEditMode = forceState !== undefined ? forceState : !isEditMode;
        
        if (isEditMode) {
            toggleEditBtn.textContent = "Düzenlemeyi Durdur";
            toggleEditBtn.classList.remove('admin-btn-secondary');
            toggleEditBtn.classList.add('admin-btn-primary');
            statusDot.classList.add('active');
            statusText.textContent = "Düzenleme Aktif";

            reloadPreviewIframe();
            showToast('Canlı düzenleme moduna geçildi.');
        } else {
            toggleEditBtn.textContent = "Düzenlemeyi Başlat";
            toggleEditBtn.classList.remove('admin-btn-primary');
            toggleEditBtn.classList.add('admin-btn-secondary');
            statusDot.classList.remove('active');
            statusText.textContent = "Düzenleme Pasif";

            reloadPreviewIframe();
            showToast('Düzenleme modu kapatıldı.');
        }
    };

    toggleEditBtn.addEventListener('click', () => toggleEditMode());

    // Save All Live Edits back to Unified database
    saveEditBtn.addEventListener('click', () => {
        if (!isEditMode) {
            alert('Düzenleme aktif değil. Lütfen önce düzenlemeyi başlatın!');
            return;
        }
        if (sitePreviewIframe && sitePreviewIframe.contentWindow) {
            sitePreviewIframe.contentWindow.postMessage({ type: 'REQUEST_SAVE' }, '*');
        }
    });

    // Reset Live edits
    resetEditBtn.addEventListener('click', () => {
        if (confirm('Yayınlanmamış veya kaydedilmiş tüm sayfa değişikliklerinizi sıfırlamak istiyor musiniz?')) {
            localStorage.removeItem('AtlasDB');
            location.reload();
        }
    });

    // Quick add Product Card in Visual Editor
    editorAddServiceBtn.addEventListener('click', () => {
        if (!isEditMode) {
            alert('Lütfen önce Düzenlemeyi Başlatın!');
            return;
        }
        if (sitePreviewIframe && sitePreviewIframe.contentWindow) {
            sitePreviewIframe.contentWindow.postMessage({ type: 'ADD_PRODUCT' }, '*');
            showToast('Yeni ürün kartı eklendi.');
        }
    });

    // --- 12. MODULE LIBRARY SYSTEM ---
    const moduleTemplates = {
        'photo-text': () => `
            <div class="container" style="display:grid;grid-template-columns:1fr 1fr;gap:4rem;align-items:center;">
                <div style="border-radius:16px;overflow:hidden;box-shadow:0 20px 40px rgba(0,0,0,0.12);">
                    <img src="images/hero.png" alt="Görsel" style="width:100%;height:360px;object-fit:cover;display:block;">
                </div>
                <div>
                    <h2 style="font-size:2rem;margin-bottom:1rem;color:#0a2d54;">Başlık Buraya Yazın</h2>
                    <p style="color:#64748b;font-size:1.05rem;line-height:1.7;">Bu alana açıklama metninizi yazabilirsiniz. Çift tıklayarak düzenleyebilirsiniz.</p>
                </div>
            </div>`,
        'text-photo': () => `
            <div class="container" style="display:grid;grid-template-columns:1fr 1fr;gap:4rem;align-items:center;">
                <div>
                    <h2 style="font-size:2rem;margin-bottom:1rem;color:#0a2d54;">Başlık Buraya Yazın</h2>
                    <p style="color:#64748b;font-size:1.05rem;line-height:1.7;">Bu alana açıklama metninizi yazabilirsiniz. Çift tıklayarak düzenleyebilirsiniz.</p>
                </div>
                <div style="border-radius:16px;overflow:hidden;box-shadow:0 20px 40px rgba(0,0,0,0.12);">
                    <img src="images/about.png" alt="Görsel" style="width:100%;height:360px;object-fit:cover;display:block;">
                </div>
            </div>`,
        'full-text': () => `
            <div class="container" style="text-align:center;max-width:800px;margin:0 auto;">
                <h2 style="font-size:2.5rem;margin-bottom:1.5rem;color:#0a2d54;">Bölüm Başlığı</h2>
                <p style="color:#64748b;font-size:1.1rem;line-height:1.8;">Bu alana bölüm açıklama metninizi yazın. İstediğiniz kadar uzun tutabilirsiniz.</p>
            </div>`,
        'feature-cards': () => `
            <div class="container">
                <div style="text-align:center;margin-bottom:3rem;">
                    <h2 style="font-size:2.2rem;color:#0a2d54;">Özellikler Başlığı</h2>
                </div>
                <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:2rem;">
                    <div style="background:#f8fafc;border-radius:16px;padding:2rem;text-align:center;border:1px solid #e2e8f0;">
                        <div style="font-size:3rem;margin-bottom:1rem;">🔧</div>
                        <h3 style="color:#0a2d54;margin-bottom:0.8rem;">Özellik 1</h3>
                        <p style="color:#64748b;font-size:0.95rem;">Özellik açıklaması buraya gelecek.</p>
                    </div>
                    <div style="background:#f8fafc;border-radius:16px;padding:2rem;text-align:center;border:1px solid #e2e8f0;">
                        <div style="font-size:3rem;margin-bottom:1rem;">⚙️</div>
                        <h3 style="color:#0a2d54;margin-bottom:0.8rem;">Özellik 2</h3>
                        <p style="color:#64748b;font-size:0.95rem;">Özellik açıklaması buraya gelecek.</p>
                    </div>
                    <div style="background:#f8fafc;border-radius:16px;padding:2rem;text-align:center;border:1px solid #e2e8f0;">
                        <div style="font-size:3rem;margin-bottom:1rem;">✅</div>
                        <h3 style="color:#0a2d54;margin-bottom:0.8rem;">Özellik 3</h3>
                        <p style="color:#64748b;font-size:0.95rem;">Özellik açıklaması buraya gelecek.</p>
                    </div>
                </div>
            </div>`,
        'cta-banner': () => `
            <div class="container" style="text-align:center;">
                <h2 style="font-size:2.5rem;color:#ffffff;margin-bottom:1.2rem;">Hemen Teklif Alın</h2>
                <p style="color:rgba(255,255,255,0.8);font-size:1.1rem;margin-bottom:2rem;">Uzman mühendislerimiz en uygun çözümü sizin için hazırlayacak.</p>
                <a href="#contact" style="display:inline-block;background:#e5c158;color:#051a33;padding:1rem 3rem;border-radius:8px;font-weight:700;font-size:1.1rem;text-decoration:none;">Ücretsiz Teklif Al →</a>
            </div>`,
        'image-gallery': () => `
            <div class="container">
                <div style="text-align:center;margin-bottom:3rem;">
                    <h2 style="font-size:2.2rem;color:#0a2d54;">Proje Galerimiz</h2>
                </div>
                <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:1.5rem;">
                    <div style="border-radius:12px;overflow:hidden;height:260px;">
                        <img src="images/paslanmaz.png" alt="Proje 1" style="width:100%;height:100%;object-fit:cover;display:block;">
                    </div>
                    <div style="border-radius:12px;overflow:hidden;height:260px;">
                        <img src="images/grp.png" alt="Proje 2" style="width:100%;height:100%;object-fit:cover;display:block;">
                    </div>
                    <div style="border-radius:12px;overflow:hidden;height:260px;">
                        <img src="images/galvaniz.png" alt="Proje 3" style="width:100%;height:100%;object-fit:cover;display:block;">
                    </div>
                </div>
            </div>`,
        'stats-bar': () => `
            <div class="container">
                <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:2rem;text-align:center;">
                    <div>
                        <div style="font-size:3.5rem;font-weight:800;color:#00b4d8;font-family:'Outfit',sans-serif;">500+</div>
                        <div style="font-size:1rem;color:#64748b;font-weight:600;">Tamamlanan Proje</div>
                    </div>
                    <div>
                        <div style="font-size:3.5rem;font-weight:800;color:#00b4d8;font-family:'Outfit',sans-serif;">25+</div>
                        <div style="font-size:1rem;color:#64748b;font-weight:600;">Yıllık Deneyim</div>
                    </div>
                    <div>
                        <div style="font-size:3.5rem;font-weight:800;color:#00b4d8;font-family:'Outfit',sans-serif;">50+</div>
                        <div style="font-size:1rem;color:#64748b;font-weight:600;">Uzman Mühendis</div>
                    </div>
                    <div>
                        <div style="font-size:3.5rem;font-weight:800;color:#00b4d8;font-family:'Outfit',sans-serif;">%99</div>
                        <div style="font-size:1rem;color:#64748b;font-weight:600;">Müşteri Memnuniyeti</div>
                    </div>
                </div>
            </div>`,
        'two-col-text': () => `
            <div class="container">
                <div style="text-align:center;margin-bottom:3rem;">
                    <h2 style="font-size:2.2rem;color:#0a2d54;">İki Kolonlu İçerik</h2>
                </div>
                <div style="display:grid;grid-template-columns:1fr 1fr;gap:4rem;">
                    <div>
                        <h3 style="font-size:1.4rem;color:#0a2d54;margin-bottom:1rem;">Sol Sütun Başlığı</h3>
                        <p style="color:#64748b;line-height:1.7;">Sol sütun metin içeriği buraya gelecek. Çift tıklayarak düzenleyebilirsiniz.</p>
                    </div>
                    <div>
                        <h3 style="font-size:1.4rem;color:#0a2d54;margin-bottom:1rem;">Sağ Sütun Başlığı</h3>
                        <p style="color:#64748b;line-height:1.7;">Sağ sütun metin içeriği buraya gelecek. Çift tıklayarak düzenleyebilirsiniz.</p>
                    </div>
                </div>
            </div>`,
        'hero-banner': () => `
            <div style="text-align:center;padding:2rem 0;">
                <div class="container">
                    <h2 style="font-size:3rem;color:#ffffff;margin-bottom:1.5rem;font-weight:800;">Hero Başlığınızı Yazın</h2>
                    <p style="color:rgba(255,255,255,0.8);font-size:1.2rem;margin-bottom:2.5rem;">Alt açıklama metni buraya gelecek.</p>
                    <div style="display:flex;gap:1.5rem;justify-content:center;">
                        <a href="#contact" style="background:#00b4d8;color:white;padding:1rem 2.5rem;border-radius:8px;font-weight:700;text-decoration:none;">Başvur →</a>
                        <a href="#about" style="border:2px solid rgba(255,255,255,0.5);color:white;padding:1rem 2.5rem;border-radius:8px;font-weight:700;text-decoration:none;">Daha Fazla</a>
                    </div>
                </div>
            </div>`,
        'faq-accordion': () => `
            <div class="container" style="max-width:800px;margin:0 auto;">
                <div style="text-align:center;margin-bottom:3rem;">
                    <h2 style="font-size:2.2rem;color:#0a2d54;">Sıkça Sorulan Sorular</h2>
                    <p style="color:#64748b;">Merak edilen konular ve teknik detaylar</p>
                </div>
                <div class="premium-accordion">
                    <details style="background:#f8fafc;border-radius:12px;margin-bottom:1rem;border:1px solid #e2e8f0;padding:1rem 1.5rem;" open>
                        <summary style="font-weight:600;font-size:1.1rem;color:#0a2d54;cursor:pointer;list-style:none;display:flex;justify-content:space-between;align-items:center;">
                            <span>Modüler Su Deposunun Ömrü Ne Kadardır?</span>
                            <span style="font-size:1.2rem;color:#00b4d8;">▼</span>
                        </summary>
                        <p style="margin-top:1rem;color:#64748b;font-size:0.95rem;line-height:1.6;">Paslanmaz çelik modüler su depolarımız kullanılan malzeme kalitesi ve düzenli bakım ile 20-25 yılı aşkın süre güvenle kullanılabilir.</p>
                    </details>
                    <details style="background:#f8fafc;border-radius:12px;margin-bottom:1rem;border:1px solid #e2e8f0;padding:1rem 1.5rem;">
                        <summary style="font-weight:600;font-size:1.1rem;color:#0a2d54;cursor:pointer;list-style:none;display:flex;justify-content:space-between;align-items:center;">
                            <span>Montaj Süresi Ne Kadardır?</span>
                            <span style="font-size:1.2rem;color:#00b4d8;">▼</span>
                        </summary>
                        <p style="margin-top:1rem;color:#64748b;font-size:0.95rem;line-height:1.6;">Depo hacmine ve kurulum alanının durumuna bağlı olarak montaj işlemi genellikle 1 ile 3 iş günü arasında tamamlanarak teslim edilir.</p>
                    </details>
                    <details style="background:#f8fafc;border-radius:12px;margin-bottom:1rem;border:1px solid #e2e8f0;padding:1rem 1.5rem;">
                        <summary style="font-weight:600;font-size:1.1rem;color:#0a2d54;cursor:pointer;list-style:none;display:flex;justify-content:space-between;align-items:center;">
                            <span>Bakım ve Temizlik Nasıl Yapılır?</span>
                            <span style="font-size:1.2rem;color:#00b4d8;">▼</span>
                        </summary>
                        <p style="margin-top:1rem;color:#64748b;font-size:0.95rem;line-height:1.6;">Yılda en az bir defa profesyonel ekiplerimiz tarafından dezenfeksiyon ve iç yüzey temizliği yapılması su kalitesinin korunması açısından önerilir.</p>
                    </details>
                </div>
            </div>`,
        'process-steps': () => `
            <div class="container">
                <div style="text-align:center;margin-bottom:4rem;">
                    <h2 style="font-size:2.2rem;color:#0a2d54;">Nasıl Çalışıyoruz?</h2>
                    <p style="color:#64748b;">Siparişten teslimata profesyonel iş adımlarımız</p>
                </div>
                <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:2rem;position:relative;">
                    <div style="text-align:center;position:relative;">
                        <div style="width:70px;height:70px;background:#0a2d54;color:white;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:1.5rem;font-weight:700;margin:0 auto 1.5rem auto;box-shadow:0 10px 20px rgba(10,45,84,0.15);border:4px solid #ffffff;z-index:2;position:relative;">01</div>
                        <h3 style="color:#0a2d54;font-size:1.2rem;margin-bottom:0.8rem;">Keşif & Analiz</h3>
                        <p style="color:#64748b;font-size:0.9rem;">Mühendislerimiz yerinde keşif yaparak en uygun depo hacmini ve konumunu belirler.</p>
                    </div>
                    <div style="text-align:center;position:relative;">
                        <div style="width:70px;height:70px;background:#00b4d8;color:white;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:1.5rem;font-weight:700;margin:0 auto 1.5rem auto;box-shadow:0 10px 20px rgba(0,180,216,0.15);border:4px solid #ffffff;z-index:2;position:relative;">02</div>
                        <h3 style="color:#0a2d54;font-size:1.2rem;margin-bottom:0.8rem;">Tasarım & Planlama</h3>
                        <p style="color:#64748b;font-size:0.9rem;">Depo panelleri ve bağlantı elemanları CAD ortamında teknik çizimlerle tasarlanır.</p>
                    </div>
                    <div style="text-align:center;position:relative;">
                        <div style="width:70px;height:70px;background:#0a2d54;color:white;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:1.5rem;font-weight:700;margin:0 auto 1.5rem auto;box-shadow:0 10px 20px rgba(10,45,84,0.15);border:4px solid #ffffff;z-index:2;position:relative;">03</div>
                        <h3 style="color:#0a2d54;font-size:1.2rem;margin-bottom:0.8rem;">Üretim & Sevkiyat</h3>
                        <p style="color:#64748b;font-size:0.9rem;">Fabrikamızda yüksek standartlarda üretilen modüler paneller demonte olarak sevk edilir.</p>
                    </div>
                    <div style="text-align:center;position:relative;">
                        <div style="width:70px;height:70px;background:#e5c158;color:#0a2d54;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:1.5rem;font-weight:700;margin:0 auto 1.5rem auto;box-shadow:0 10px 20px rgba(229,193,88,0.15);border:4px solid #ffffff;z-index:2;position:relative;">04</div>
                        <h3 style="color:#0a2d54;font-size:1.2rem;margin-bottom:0.8rem;">Yerinde Kurulum</h3>
                        <p style="color:#64748b;font-size:0.9rem;">Sertifikalı montaj ekiplerimiz tarafından kurulum ve sızdırmazlık testleri yapılır.</p>
                    </div>
                </div>
            </div>`,
        'partners-carousel': () => `
            <div class="container">
                <div style="text-align:center;margin-bottom:2.5rem;">
                    <h3 style="font-size:1.5rem;color:#0a2d54;letter-spacing:1px;text-transform:uppercase;">Güvenilir Çözüm Ortaklarımız</h3>
                </div>
                <div style="display:flex;justify-content:space-around;align-items:center;gap:3rem;flex-wrap:wrap;opacity:0.75;filter:grayscale(100%);">
                    <div style="font-size:1.6rem;font-weight:800;color:#64748b;font-family:'Outfit',sans-serif;">🏢 ATLAS GRUP</div>
                    <div style="font-size:1.6rem;font-weight:800;color:#64748b;font-family:'Outfit',sans-serif;">🏗️ METROPOL İNŞAAT</div>
                    <div style="font-size:1.6rem;font-weight:800;color:#64748b;font-family:'Outfit',sans-serif;">🏭 ENERJİ TESİS</div>
                    <div style="font-size:1.6rem;font-weight:800;color:#64748b;font-family:'Outfit',sans-serif;">💧 HİDRO TEKNİK</div>
                    <div style="font-size:1.6rem;font-weight:800;color:#64748b;font-family:'Outfit',sans-serif;">🔬 TEKNO KİMYA</div>
                </div>
            </div>`,
        'pricing-tables': () => `
            <div class="container">
                <div style="text-align:center;margin-bottom:3.5rem;">
                    <h2 style="font-size:2.2rem;color:#0a2d54;">Depo Bakım & Kurulum Paketleri</h2>
                    <p style="color:#64748b;">Her ihtiyaca uygun periyodik mühendislik çözümleri</p>
                </div>
                <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:2rem;">
                    <div style="background:#ffffff;border-radius:16px;border:1px solid #e2e8f0;padding:2.5rem 2rem;text-align:center;box-shadow:0 10px 30px rgba(0,0,0,0.03);position:relative;">
                        <h3 style="color:#0a2d54;margin-bottom:0.5rem;font-size:1.3rem;">Standart Bakım</h3>
                        <div style="font-size:2.5rem;font-weight:800;color:#0a2d54;margin-bottom:1.5rem;font-family:'Outfit',sans-serif;">1.500 <span style="font-size:1rem;font-weight:500;">TL / Yılda</span></div>
                        <ul style="color:#64748b;font-size:0.95rem;line-height:2;margin-bottom:2rem;text-align:left;list-style:inside disc;">
                            <li>Yılda 1 Kez Periyodik Temizlik</li>
                            <li>İç Hijyen Kontrolü</li>
                            <li>Sızdırmazlık Testi</li>
                            <li>Filtre Değişimi Detayları</li>
                        </ul>
                        <a href="#contact" class="btn btn-secondary" style="display:block;width:100%;padding:0.7rem;text-align:center;">Teklif Al</a>
                    </div>
                    <div style="background:#0a2d54;border-radius:16px;border:1.5px solid #00b4d8;padding:2.5rem 2rem;text-align:center;box-shadow:0 20px 40px rgba(10,45,84,0.25);position:relative;transform:scale(1.05);z-index:2;">
                        <div style="position:absolute;top:-15px;left:50%;transform:translateX(-50%);background:#00b4d8;color:white;padding:3px 15px;border-radius:20px;font-size:0.75rem;font-weight:700;text-transform:uppercase;letter-spacing:1px;">Popüler Seçenek</div>
                        <h3 style="color:#ffffff;margin-bottom:0.5rem;font-size:1.3rem;">Profesyonel Bakım</h3>
                        <div style="font-size:2.5rem;font-weight:800;color:#ffffff;margin-bottom:1.5rem;font-family:'Outfit',sans-serif;">2.900 <span style="font-size:1rem;font-weight:500;color:rgba(255,255,255,0.7);">TL / Yılda</span></div>
                        <ul style="color:rgba(255,255,255,0.8);font-size:0.95rem;line-height:2;margin-bottom:2rem;text-align:left;list-style:inside disc;">
                            <li>Yılda 2 Kez Periyodik Temizlik</li>
                            <li>Kimyasal Analiz & Raporlama</li>
                            <li>Katodik Koruma Kontrolü</li>
                            <li>Vana & Armatür Revizyonu</li>
                            <li>7/24 Acil Destek Hattı</li>
                        </ul>
                        <a href="#contact" class="btn btn-accent" style="display:block;width:100%;padding:0.7rem;text-align:center;">Teklif Al</a>
                    </div>
                    <div style="background:#ffffff;border-radius:16px;border:1px solid #e2e8f0;padding:2.5rem 2rem;text-align:center;box-shadow:0 10px 30px rgba(0,0,0,0.03);position:relative;">
                        <h3 style="color:#0a2d54;margin-bottom:0.5rem;font-size:1.3rem;">Kurumsal Servis</h3>
                        <div style="font-size:2.5rem;font-weight:800;color:#0a2d54;margin-bottom:1.5rem;font-family:'Outfit',sans-serif;">Fiyat Sorun</div>
                        <ul style="color:#64748b;font-size:0.95rem;line-height:2;margin-bottom:2rem;text-align:left;list-style:inside disc;">
                            <li>Sınırsız Temizlik & Dezenfeksiyon</li>
                            <li>Mühendislik Raporu (ISO Uygun)</li>
                            <li>Tüm Yıpranan Parça Değişimleri</li>
                            <li>Anlık Hacim Takip Entegrasyonu</li>
                        </ul>
                        <a href="#contact" class="btn btn-secondary" style="display:block;width:100%;padding:0.7rem;text-align:center;">Teklif Al</a>
                    </div>
                </div>
            </div>`,
        'testimonials-grid': () => `
            <div class="container">
                <div style="text-align:center;margin-bottom:3.5rem;">
                    <h2 style="font-size:2.2rem;color:#0a2d54;">Müşterilerimiz Ne Diyor?</h2>
                    <p style="color:#64748b;">Atlas kalitesini deneyimleyen bazı referanslarımız</p>
                </div>
                <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:2rem;">
                    <div style="background:#f8fafc;border-radius:16px;padding:2rem;border:1px solid #e2e8f0;box-shadow:0 10px 20px rgba(0,0,0,0.02);">
                        <div style="color:#e5c158;font-size:1.2rem;margin-bottom:1rem;">★★★★★</div>
                        <p style="color:#64748b;font-style:italic;margin-bottom:1.5rem;">"Fabrikamızın modüler GRP su depoları kurulumunu tam zamanında ve sıfır hata ile teslim ettiler. Mühendislik yaklaşımları takdire şayan."</p>
                        <div style="display:flex;align-items:center;gap:10px;">
                            <div style="width:45px;height:45px;background:#0a2d54;border-radius:50%;color:white;display:flex;align-items:center;justify-content:center;font-weight:700;">MK</div>
                            <div>
                                <div style="font-weight:700;color:#0a2d54;font-size:0.95rem;">Murat Kaya</div>
                                <div style="color:#64748b;font-size:0.8rem;">Yönetim Kurulu Bşk, Kaya Gıda</div>
                            </div>
                        </div>
                    </div>
                    <div style="background:#f8fafc;border-radius:16px;padding:2rem;border:1px solid #e2e8f0;box-shadow:0 10px 20px rgba(0,0,0,0.02);">
                        <div style="color:#e5c158;font-size:1.2rem;margin-bottom:1rem;">★★★★★</div>
                        <p style="color:#64748b;font-style:italic;margin-bottom:1.5rem;">"Sitelerimiz için aldığımız 100 tonluk paslanmaz modüler su deposundan çok memnunuz. Hem hijyenik hem de çok dayanıklı."</p>
                        <div style="display:flex;align-items:center;gap:10px;">
                            <div style="width:45px;height:45px;background:#00b4d8;border-radius:50%;color:white;display:flex;align-items:center;justify-content:center;font-weight:700;">AY</div>
                            <div>
                                <div style="font-weight:700;color:#0a2d54;font-size:0.95rem;">Ahmet Yılmaz</div>
                                <div style="color:#64748b;font-size:0.8rem;">Proje Müdürü, Yılmaz İnşaat</div>
                            </div>
                        </div>
                    </div>
                    <div style="background:#f8fafc;border-radius:16px;padding:2rem;border:1px solid #e2e8f0;box-shadow:0 10px 20px rgba(0,0,0,0.02);">
                        <div style="color:#e5c158;font-size:1.2rem;margin-bottom:1rem;">★★★★★</div>
                        <p style="color:#64748b;font-style:italic;margin-bottom:1.5rem;">"Satış sonrası verdikleri periyodik temizlik ve teknik servis hizmeti tek kelimeyle harika. Güven veren bir mühendislik firması."</p>
                        <div style="display:flex;align-items:center;gap:10px;">
                            <div style="width:45px;height:45px;background:#e5c158;border-radius:50%;color:#0a2d54;display:flex;align-items:center;justify-content:center;font-weight:700;">EB</div>
                            <div>
                                <div style="font-weight:700;color:#0a2d54;font-size:0.95rem;">Elif Balcı</div>
                                <div style="color:#64748b;font-size:0.8rem;">Tesis Yöneticisi, Park Plaza</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>`
    };

    const moduleBgMap = {
        'photo-text': '#f8fafc', 'text-photo': '#ffffff', 'full-text': '#f8fafc',
        'feature-cards': '#ffffff', 'cta-banner': '#0a2d54', 'image-gallery': '#f8fafc',
        'stats-bar': '#ffffff', 'two-col-text': '#f8fafc', 'hero-banner': '#071527',
        'faq-accordion': '#ffffff', 'process-steps': '#f8fafc', 'partners-carousel': '#ffffff',
        'pricing-tables': '#f8fafc', 'testimonials-grid': '#ffffff'
    };

    function insertModule(type) {
        if (!isEditMode) { alert('Lütfen önce "Düzenlemeyi Başlat" butonuna basın!'); return; }
        if (!moduleTemplates[type]) return;

        const html = moduleTemplates[type]();
        const bg = moduleBgMap[type] || '#f8fafc';

        if (sitePreviewIframe && sitePreviewIframe.contentWindow) {
            sitePreviewIframe.contentWindow.postMessage({
                type: 'ADD_MODULE',
                html: html,
                bg: bg,
                moduleType: type
            }, '*');
            showToast('✅ Modül eklendi. İçeriği düzenleyin, ardından Yayınla\'ya basın.');
        }
    }

    // Open module picker modal
    editorAddModuleBtn.addEventListener('click', () => {
        if (!isEditMode) { alert('Lütfen önce "Düzenlemeyi Başlat" butonuna basın!'); return; }
        modulePickerModal.style.display = 'flex';
    });

    closeModuleModal.addEventListener('click', () => modulePickerModal.style.display = 'none');
    modulePickerModal.addEventListener('click', (e) => {
        if (e.target === modulePickerModal) modulePickerModal.style.display = 'none';
    });

    document.querySelectorAll('.module-card').forEach(card => {
        card.addEventListener('click', () => {
            const type = card.getAttribute('data-module');
            modulePickerModal.style.display = 'none';
            insertModule(type);
        });
    });


    // Visual Controls Injection helper - DIRECT event listeners (fixes delete bug)
    function attachVisualEditorHooks() {
        const sitePreview = getSitePreviewDoc();
        if (!sitePreview) return;
        // Clear old control toolbars first
        sitePreview.querySelectorAll('.admin-sec-controls').forEach(ctrl => ctrl.remove());

        const sections = sitePreview.querySelectorAll('main > section');
        sections.forEach(sec => {
            const controls = document.createElement('div');
            controls.className = 'admin-sec-controls';

            const settingsBtn = document.createElement('button');
            settingsBtn.className = 'admin-section-settings';
            settingsBtn.textContent = '⚙️ Bölüm Ayarları';

            const deleteBtn = document.createElement('button');
            deleteBtn.className = 'admin-section-delete-btn';
            deleteBtn.style.color = 'var(--admin-danger)';
            deleteBtn.textContent = '🗑️ Bölümü Sil';

            controls.appendChild(settingsBtn);
            controls.appendChild(deleteBtn);

            if (getComputedStyle(sec).position === 'static') {
                sec.style.position = 'relative';
            }
            sec.appendChild(controls);

            // Direct listener - NO event delegation needed
            deleteBtn.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                sec.remove();
                showToast('🗑️ Bölüm silindi. Değişiklikleri Yayınla ile kaydedin.');
            });

            settingsBtn.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                activeSection = sec;
                sectionBgColorInput.value = sec.style.backgroundColor || '';
                let bgImg = sec.style.backgroundImage || '';
                sectionBgImageInput.value = bgImg.replace(/url\(["']?|["']?\)/g, '');
                sectionModal.style.display = 'flex';
            });
        });
    }

    // --- 12. SYSTEM OPERATIONS & BACKUP ---
    // Backup export JSON (async - reads from IndexedDB)
    exportBtn.addEventListener('click', async () => {
        let db;
        try {
            if (window.AtlasDatabase) {
                db = await window.AtlasDatabase.getSiteData();
            }
        } catch(e) {}
        if (!db) db = getDB();
        const timestamp = new Date().toISOString().slice(0,10);
        const fileStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(db, null, 2));
        const dlNode = document.createElement('a');
        dlNode.setAttribute("href", fileStr);
        dlNode.setAttribute("download", `atlas_yedek_${timestamp}.json`);
        document.body.appendChild(dlNode);
        dlNode.click();
        dlNode.remove();
        showToast('✅ Veritabanı yedeği indirildi.');
    });

    // Trigger Import File Select
    importTrigger.addEventListener('click', () => importFileInput.click());
    
    importFileInput.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = async (event) => {
            try {
                const importedData = JSON.parse(event.target.result);
                if (importedData.content && importedData.services) {
                    if (!importedData.users) {
                        const currentDB = getDB();
                        importedData.users = currentDB.users || defaultDB.users;
                    }
                    saveDB(importedData);
                    showToast('✅ Veritabanı yedekten yüklendi! Yenileniyor...');
                    setTimeout(() => location.reload(), 1500);
                } else {
                    alert('Hatalı yedek dosyası yapısı! (content ve services alanları bulunamadı)');
                }
            } catch(err) {
                alert('Dosya okuma hatası! Lütfen geçerli bir JSON yedek dosyası seçin.');
            }
        };
        reader.readAsText(file);
    });

    // Reset database (clears both localStorage AND IndexedDB)
    resetBtn.addEventListener('click', async () => {
        if (confirm('DİKKAT: Veritabanındaki tüm ürünleri, makaleleri, mesajları ve tasarım değişikliklerini kalıcı olarak silip ilk ayarlara döneceksiniz. Bu işlem GERİ ALINAMAZ! Onaylıyor musunuz?')) {
            try {
                // Clear localStorage
                localStorage.removeItem('AtlasDB');
                sessionStorage.removeItem('AtlasAdminLoggedIn');
                // Clear IndexedDB
                if (window.AtlasDatabase) {
                    const freshDB = JSON.parse(JSON.stringify(defaultDB));
                    await window.AtlasDatabase.saveSiteData(freshDB);
                }
                activeDB = null;
                showToast('✅ Veritabanı sıfırlandı. Yenileniyor...');
                setTimeout(() => location.reload(), 1500);
            } catch(err) {
                alert('Sıfırlama sırasında hata: ' + err.message);
            }
        }
    });

    // ================================================================
    // --- 13. SETTINGS PANEL ---
    // ================================================================
    const settingsTabBtns = document.querySelectorAll('.settings-tab-btn');
    const settingsTabPanes = document.querySelectorAll('.settings-tab-pane');

    settingsTabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            settingsTabBtns.forEach(b => b.classList.remove('active'));
            settingsTabPanes.forEach(p => p.classList.remove('active'));
            btn.classList.add('active');
            document.getElementById(btn.dataset.tab).classList.add('active');
        });
    });

    function loadSettingsIntoForms() {
        const db = getDB();
        const s = db.settings;
        // Site
        document.getElementById('set-site-name').value = s.site.name || '';
        document.getElementById('set-site-tagline').value = s.site.tagline || '';
        document.getElementById('set-logo-type').value = s.site.logoType || 'text';
        document.getElementById('set-logo-img').value = s.site.logoImg || '';
        document.getElementById('set-logo-text').value = s.site.logoText || '';
        document.getElementById('set-logo-span').value = s.site.logoSpan || '';
        document.getElementById('set-founded').value = s.site.foundedYear || '';
        document.getElementById('set-tax').value = s.site.taxNumber || '';
        document.getElementById('set-site-font').value = s.site.fontFamily || "'Outfit', sans-serif";
        document.getElementById('set-footer-designed').value = s.site.footerDesigned || 'Designed by Antigravity AI';
        
        // Update visual previews
        updateLogoPreview();
        updateAdminMapPreview();
        // Contact
        document.getElementById('set-phone').value = s.contact.phone || '';
        document.getElementById('set-phone2').value = s.contact.phone2 || '';
        document.getElementById('set-email').value = s.contact.email || '';
        document.getElementById('set-hours').value = s.contact.workingHours || '';
        document.getElementById('set-address').value = s.contact.address || '';
        if (document.getElementById('set-map-address')) document.getElementById('set-map-address').value = s.contact.mapAddress || '';
        if (document.getElementById('set-map')) document.getElementById('set-map').value = s.contact.mapEmbed || '';
        // Social
        document.getElementById('set-instagram').value = s.social.instagram || '';
        document.getElementById('set-linkedin').value = s.social.linkedin || '';
        document.getElementById('set-youtube').value = s.social.youtube || '';
        document.getElementById('set-facebook').value = s.social.facebook || '';
        document.getElementById('set-twitter').value = s.social.twitter || '';
        // WhatsApp
        document.getElementById('set-wa-number').value = s.whatsapp.number || '';
        document.getElementById('set-wa-agent').value = s.whatsapp.agentName || '';
        document.getElementById('set-wa-hours').value = s.whatsapp.hours || '';
        document.getElementById('set-wa-message').value = s.whatsapp.message || '';
        // SEO
        document.getElementById('set-meta-title').value = s.seo.metaTitle || '';
        document.getElementById('set-meta-desc').value = s.seo.metaDesc || '';
        document.getElementById('set-keywords').value = s.seo.keywords || '';

        // Form settings loading
        if (!s.form) {
            s.form = {
                submitBtnText: 'Teklif Talebi Gönder',
                fields: [
                    { label: 'Adınız Soyadınız', type: 'text', placeholder: 'Örn: Ahmet Yılmaz', required: true },
                    { label: 'E-Posta Adresiniz', type: 'email', placeholder: 'Örn: ahmet@firma.com', required: true },
                    { label: 'İlgilendiğiniz Ürün', type: 'select', options: [{ label: 'Modüler Paslanmaz Depo', value: 'paslanmaz' }, { label: 'GRP Kompozit Depo', value: 'grp' }, { label: 'Galvaniz Modüler Depo', value: 'galvaniz' }], required: true },
                    { label: 'Detaylı Mesajınız', type: 'textarea', placeholder: 'Talep detaylarınızı buraya yazınız...', required: true }
                ]
            };
        }
        document.getElementById('set-form-submit-text').value = s.form.submitBtnText || 'Teklif Talebi Gönder';
        renderFormFieldsEditor(s.form.fields);
    }

    function renderFormFieldsEditor(fields) {
        const listContainer = document.getElementById('form-fields-list');
        listContainer.innerHTML = '';
        fields.forEach((field, index) => {
            const fieldDiv = document.createElement('div');
            fieldDiv.className = 'admin-card';
            fieldDiv.style.background = 'rgba(255,255,255,0.03)';
            fieldDiv.style.border = '1px solid rgba(255,255,255,0.1)';
            fieldDiv.style.padding = '1rem';
            fieldDiv.style.borderRadius = '8px';
            fieldDiv.style.display = 'flex';
            fieldDiv.style.flexDirection = 'column';
            fieldDiv.style.gap = '8px';
            fieldDiv.dataset.index = index;

            fieldDiv.innerHTML = `
                <div style="display:flex; justify-content:space-between; align-items:center;">
                    <strong style="color:var(--admin-text-primary);">Alan #${index + 1}</strong>
                    <div style="display:flex; gap:5px;">
                        <button class="admin-btn admin-btn-secondary field-move-up-btn" style="padding:2px 8px; font-size:0.8rem;">↑</button>
                        <button class="admin-btn admin-btn-secondary field-move-down-btn" style="padding:2px 8px; font-size:0.8rem;">↓</button>
                        <button class="admin-btn admin-btn-danger field-delete-btn" style="padding:2px 8px; font-size:0.8rem;">🗑️</button>
                    </div>
                </div>
                <div style="display:grid; grid-template-columns:1fr 1fr; gap:10px;">
                    <div class="form-group" style="margin:0;">
                        <label style="font-size:0.8rem;">Alan Etiketi</label>
                        <input type="text" class="field-label-input" value="${field.label}" style="padding:0.4rem;">
                    </div>
                    <div class="form-group" style="margin:0;">
                        <label style="font-size:0.8rem;">Alan Tipi</label>
                        <select class="field-type-select" style="padding:0.4rem;background:#1e293b;border:1px solid rgba(255,255,255,0.15);color:var(--admin-text-primary);border-radius:6px;">
                            <option value="text" ${field.type === 'text' ? 'selected' : ''}>Kısa Metin</option>
                            <option value="email" ${field.type === 'email' ? 'selected' : ''}>E-Posta</option>
                            <option value="tel" ${field.type === 'tel' ? 'selected' : ''}>Telefon</option>
                            <option value="textarea" ${field.type === 'textarea' ? 'selected' : ''}>Uzun Metin (Textarea)</option>
                            <option value="select" ${field.type === 'select' ? 'selected' : ''}>Seçim Listesi (Select)</option>
                        </select>
                    </div>
                </div>
                <div style="display:grid; grid-template-columns:1fr 1fr; gap:10px;">
                    <div class="form-group" style="margin:0;">
                        <label style="font-size:0.8rem;">İpucu / Placeholder</label>
                        <input type="text" class="field-placeholder-input" value="${field.placeholder || ''}" style="padding:0.4rem;">
                    </div>
                    <div class="form-group" style="margin:0; display:flex; align-items:center; gap:8px; padding-top:1.5rem;">
                        <input type="checkbox" class="field-required-checkbox" ${field.required ? 'checked' : ''} style="width:auto; margin:0;">
                        <label style="font-size:0.8rem; margin:0; cursor:pointer;">Zorunlu Alan</label>
                    </div>
                </div>
                <div class="field-options-container" style="display:${field.type === 'select' ? 'block' : 'none'}; border-top:1px dashed rgba(255,255,255,0.1); padding-top:8px; margin-top:8px;">
                    <label style="font-size:0.8rem;">Seçenekler (Her satıra bir adet 'Etiket:Değer' veya sadece 'Değer' yazın)</label>
                    <textarea class="field-options-textarea" rows="3" style="padding:0.4rem; font-family:monospace; font-size:0.85rem;">${(field.options || []).map(opt => `${opt.label}:${opt.value}`).join('\n')}</textarea>
                </div>
            `;

            listContainer.appendChild(fieldDiv);
        });
    }

    document.getElementById('save-settings-btn').addEventListener('click', async () => {
        const db = getDB();

        let mapEmbedVal = document.getElementById('set-map')?.value?.trim() || '';
        const addressQuery = document.getElementById('set-map-address')?.value?.trim() || '';
        
        if (mapEmbedVal) {
            // Extract src from iframe embed code if pasted directly
            if (mapEmbedVal.includes('<iframe')) {
                const match = mapEmbedVal.match(/src="([^"]+)"/);
                mapEmbedVal = match ? match[1] : mapEmbedVal;
            }
        } else if (addressQuery) {
            mapEmbedVal = `https://maps.google.com/maps?q=${encodeURIComponent(addressQuery)}&t=&z=13&ie=UTF8&iwloc=&output=embed`;
        }

        db.settings.site = {
            name: document.getElementById('set-site-name').value,
            tagline: document.getElementById('set-site-tagline').value,
            logoType: document.getElementById('set-logo-type').value,
            logoImg: document.getElementById('set-logo-img').value,
            logoText: document.getElementById('set-logo-text').value,
            logoSpan: document.getElementById('set-logo-span').value,
            foundedYear: document.getElementById('set-founded').value,
            taxNumber: document.getElementById('set-tax').value,
            fontFamily: document.getElementById('set-site-font').value,
            footerDesigned: document.getElementById('set-footer-designed').value
        };
        db.settings.contact = {
            phone: document.getElementById('set-phone').value,
            phone2: document.getElementById('set-phone2').value,
            email: document.getElementById('set-email').value,
            workingHours: document.getElementById('set-hours').value,
            address: document.getElementById('set-address').value,
            mapAddress: addressQuery,
            mapEmbed: mapEmbedVal
        };
        db.settings.social = {
            instagram: document.getElementById('set-instagram').value,
            linkedin: document.getElementById('set-linkedin').value,
            youtube: document.getElementById('set-youtube').value,
            facebook: document.getElementById('set-facebook').value,
            twitter: document.getElementById('set-twitter').value
        };
        db.settings.whatsapp = {
            number: document.getElementById('set-wa-number').value,
            agentName: document.getElementById('set-wa-agent').value,
            hours: document.getElementById('set-wa-hours').value,
            message: document.getElementById('set-wa-message').value
        };
        db.settings.seo = {
            metaTitle: document.getElementById('set-meta-title').value,
            metaDesc: document.getElementById('set-meta-desc').value,
            keywords: document.getElementById('set-keywords').value
        };

        db.settings.form = {
            submitBtnText: document.getElementById('set-form-submit-text').value,
            fields: serializeFormFields()
        };

        await saveDB(db);
        showToast('✅ Ayarlar kaydedildi! Ön yüz otomatik güncellenecek.');
        if (sitePreviewIframe) {
            const currentSrc = isEditMode ? 'index.html?edit=true' : 'index.html?edit=false';
            sitePreviewIframe.src = currentSrc + '&t=' + Date.now();
        }
    });

    function serializeFormFields() {
        const fields = [];
        const fieldCards = document.querySelectorAll('#form-fields-list > div');
        fieldCards.forEach(card => {
            const label = card.querySelector('.field-label-input').value;
            const type = card.querySelector('.field-type-select').value;
            const placeholder = card.querySelector('.field-placeholder-input').value;
            const required = card.querySelector('.field-required-checkbox').checked;
            
            let options = [];
            if (type === 'select') {
                const optTextarea = card.querySelector('.field-options-textarea');
                if (optTextarea) {
                    const optLines = optTextarea.value.split('\n');
                    optLines.forEach(line => {
                        const parts = line.split(':');
                        if (parts[0]) {
                            options.push({
                                label: parts[0].trim(),
                                value: (parts[1] || parts[0]).trim()
                            });
                        }
                    });
                }
            }
            fields.push({ label, type, placeholder, required, options });
        });
        return fields;
    }

    // Form Builder Event Listeners
    document.addEventListener('click', (e) => {
        if (e.target.id === 'form-add-field-btn') {
            const db = getDB();
            if (!db.settings.form) db.settings.form = { fields: [] };
            db.settings.form.fields = serializeFormFields();
            
            db.settings.form.fields.push({
                label: 'Yeni Alan',
                type: 'text',
                placeholder: '',
                required: false,
                options: []
            });
            renderFormFieldsEditor(db.settings.form.fields);
        }

        // Delete button
        const delBtn = e.target.closest('.field-delete-btn');
        if (delBtn) {
            const card = delBtn.closest('[data-index]');
            const index = parseInt(card.dataset.index);
            const db = getDB();
            db.settings.form.fields = serializeFormFields();
            db.settings.form.fields.splice(index, 1);
            renderFormFieldsEditor(db.settings.form.fields);
        }

        // Move up
        const upBtn = e.target.closest('.field-move-up-btn');
        if (upBtn) {
            const card = upBtn.closest('[data-index]');
            const index = parseInt(card.dataset.index);
            if (index > 0) {
                const db = getDB();
                db.settings.form.fields = serializeFormFields();
                const temp = db.settings.form.fields[index];
                db.settings.form.fields[index] = db.settings.form.fields[index - 1];
                db.settings.form.fields[index - 1] = temp;
                renderFormFieldsEditor(db.settings.form.fields);
            }
        }

        // Move down
        const downBtn = e.target.closest('.field-move-down-btn');
        if (downBtn) {
            const card = downBtn.closest('[data-index]');
            const index = parseInt(card.dataset.index);
            const db = getDB();
            db.settings.form.fields = serializeFormFields();
            if (index < db.settings.form.fields.length - 1) {
                const temp = db.settings.form.fields[index];
                db.settings.form.fields[index] = db.settings.form.fields[index + 1];
                db.settings.form.fields[index + 1] = temp;
                renderFormFieldsEditor(db.settings.form.fields);
            }
        }
    });

    document.addEventListener('change', (e) => {
        if (e.target.classList.contains('field-type-select')) {
            const card = e.target.closest('[data-index]');
            const optionsContainer = card.querySelector('.field-options-container');
            if (optionsContainer) {
                optionsContainer.style.display = e.target.value === 'select' ? 'block' : 'none';
            }
        }
    });

    // ================================================================
    // --- 14. MEDIA LIBRARY ---
    // ================================================================
    const mediaUploadZone = document.getElementById('media-upload-zone');
    const mediaFileInput = document.getElementById('media-file-input');
    const mediaGrid = document.getElementById('media-grid-container');
    const mediaCountLabel = document.getElementById('media-count-label');

    // Built-in images (always available)
    const builtinImages = [
        { name: 'hero.png', url: 'images/hero.png' },
        { name: 'about.png', url: 'images/about.png' },
        { name: 'paslanmaz.png', url: 'images/paslanmaz.png' },
        { name: 'grp.png', url: 'images/grp.png' },
        { name: 'galvaniz.png', url: 'images/galvaniz.png' },
        { name: 'termoplastik.png', url: 'images/termoplastik.png' }
    ];

    async function renderMediaGrid() {
        const builtinImages = [
            { name: 'hero.png', url: 'images/hero.png' },
            { name: 'about.png', url: 'images/about.png' },
            { name: 'paslanmaz.png', url: 'images/paslanmaz.png' },
            { name: 'grp.png', url: 'images/grp.png' },
            { name: 'galvaniz.png', url: 'images/galvaniz.png' },
            { name: 'termoplastik.png', url: 'images/termoplastik.png' }
        ];

        let uploaded = [];
        if (window.AtlasDatabase) {
            uploaded = await window.AtlasDatabase.getMediaFiles();
        }

        const all = [...builtinImages, ...uploaded];
        mediaCountLabel.textContent = `${all.length} görsel`;
        mediaGrid.innerHTML = all.map((item, idx) => {
            const isUploaded = idx >= builtinImages.length;
            const itemUrl = item.data || item.url;
            const itemId = item.id !== undefined ? item.id : '';
            return `<div class="media-item" data-url="${itemUrl}">
                <img src="${itemUrl}" alt="${item.name}" loading="lazy">
                <div class="media-name">${item.name}</div>
                <button class="media-copy-url" onclick="navigator.clipboard.writeText('${itemUrl}');this.textContent='✅ Kopyalandı!';setTimeout(()=>this.textContent='URL Kopyala',1500)">URL Kopyala</button>
                ${isUploaded ? `<button class="media-delete-db" data-id="${itemId}">✕</button>` : ''}
            </div>`;
        }).join('');

        // Bind delete buttons
        mediaGrid.querySelectorAll('.media-delete-db').forEach(btn => {
            btn.addEventListener('click', async (e) => {
                e.preventDefault(); e.stopPropagation();
                if (!confirm('Bu görseli veritabanından silmek istediğinize emin misiniz?')) return;
                const id = parseInt(btn.getAttribute('data-id'));
                if (window.AtlasDatabase) {
                    await window.AtlasDatabase.deleteMediaFile(id);
                    renderMediaGrid();
                    showToast('Görsel veritabanından silindi.');
                }
            });
        });

        // Bind image selection on click
        mediaGrid.querySelectorAll('.media-item').forEach(itemDiv => {
            itemDiv.addEventListener('click', (e) => {
                if (e.target.classList.contains('media-copy-url') || e.target.classList.contains('media-delete-db')) {
                    return;
                }
                const selectedUrl = itemDiv.getAttribute('data-url');
                if (activeMediaTargetId) {
                    const localInput = document.getElementById(activeMediaTargetId);
                    if (localInput) {
                        localInput.value = selectedUrl;
                        localInput.dispatchEvent(new Event('input', { bubbles: true }));
                        localInput.dispatchEvent(new Event('change', { bubbles: true }));
                        showToast('✅ Görsel seçildi.');
                    } else if (sitePreviewIframe) {
                        sitePreviewIframe.contentWindow.postMessage({
                            type: 'APPLY_IMAGE',
                            targetId: activeMediaTargetId,
                            url: selectedUrl
                        }, '*');
                        showToast('✅ Görsel önizlemeye uygulandı.');
                    }
                    activeMediaTargetId = null;
                } else {
                    navigator.clipboard.writeText(selectedUrl);
                    showToast('Görsel URL\'si kopyalandı.');
                }
            });
        });
    }

    mediaUploadZone.addEventListener('click', () => mediaFileInput.click());
    mediaFileInput.addEventListener('change', (e) => {
        const files = Array.from(e.target.files);
        let processed = 0;
        files.forEach(file => {
            if (file.size > 5 * 1024 * 1024) { showToast(`⚠️ ${file.name} 5MB sınırını aşıyor, atlandı.`); return; }
            const reader = new FileReader();
            reader.onload = async (ev) => {
                if (window.AtlasDatabase) {
                    await window.AtlasDatabase.uploadMediaFile(file.name, file.type, ev.target.result);
                }
                processed++;
                if (processed === files.length) {
                    renderMediaGrid();
                    showToast(`✅ ${processed} görsel veritabanına yüklendi.`);
                }
            };
            reader.readAsDataURL(file);
        });
        mediaFileInput.value = '';
    });

    const triggerMediaSelectionFor = (inputId) => {
        activeMediaTargetId = inputId;
        openMediaPickerModal();
    };

    document.getElementById('select-logo-img-btn')?.addEventListener('click', (e) => {
        e.preventDefault();
        triggerMediaSelectionFor('set-logo-img');
    });
    document.getElementById('select-blog-cover-btn')?.addEventListener('click', (e) => {
        e.preventDefault();
        triggerMediaSelectionFor('blog-cover');
    });
    document.getElementById('select-edit-image-btn')?.addEventListener('click', (e) => {
        e.preventDefault();
        triggerMediaSelectionFor('new-image-url');
    });
    document.getElementById('select-section-bg-btn')?.addEventListener('click', (e) => {
        e.preventDefault();
        triggerMediaSelectionFor('section-bg-image');
    });
    document.getElementById('select-product-img-btn')?.addEventListener('click', (e) => {
        e.preventDefault();
        triggerMediaSelectionFor('product-img');
    });

    function updateLogoPreview() {
        const logoUrlInput = document.getElementById('set-logo-img');
        if (!logoUrlInput) return;
        const logoUrl = logoUrlInput.value;
        const img = document.getElementById('logo-preview-img');
        const placeholder = document.getElementById('logo-preview-placeholder');
        if (img && placeholder) {
            if (logoUrl) {
                img.src = logoUrl;
                img.style.display = 'block';
                placeholder.style.display = 'none';
            } else {
                img.src = '';
                img.style.display = 'none';
                placeholder.style.display = 'block';
            }
        }
    }

    function updateAdminMapPreview() {
        const addressInput = document.getElementById('set-map-address');
        const embedInput = document.getElementById('set-map');
        if (!addressInput || !embedInput) return;
        const addressVal = addressInput.value;
        const embedVal = embedInput.value;
        const iframe = document.getElementById('admin-map-preview-iframe');
        const placeholder = document.getElementById('admin-map-preview-placeholder');
        
        if (!iframe || !placeholder) return;
        
        let src = '';
        if (embedVal) {
            if (embedVal.includes('<iframe')) {
                const match = embedVal.match(/src="([^"]+)"/);
                src = match ? match[1] : embedVal;
            } else {
                src = embedVal;
            }
        } else if (addressVal) {
            src = `https://maps.google.com/maps?q=${encodeURIComponent(addressVal)}&t=&z=13&ie=UTF8&iwloc=&output=embed`;
        }
        
        if (src) {
            iframe.src = src;
            iframe.style.display = 'block';
            placeholder.style.display = 'none';
        } else {
            iframe.src = '';
            iframe.style.display = 'none';
            placeholder.style.display = 'block';
        }
    }

    // Bind preview listeners
    document.getElementById('set-logo-img')?.addEventListener('input', updateLogoPreview);
    document.getElementById('set-logo-img')?.addEventListener('change', updateLogoPreview);
    document.getElementById('set-map-address')?.addEventListener('input', updateAdminMapPreview);
    document.getElementById('set-map-address')?.addEventListener('change', updateAdminMapPreview);
    document.getElementById('set-map')?.addEventListener('input', updateAdminMapPreview);
    document.getElementById('set-map')?.addEventListener('change', updateAdminMapPreview);

    // ================================================================
    // --- BUTTON & SECTION MODAL WIRING ---
    // ================================================================
    const btnBgPicker = document.getElementById('btn-bg-color-picker');
    const btnBgHex = document.getElementById('btn-bg-color-hex');
    const btnTextPicker = document.getElementById('btn-text-color-picker');
    const btnTextHex = document.getElementById('btn-text-color-hex');

    if (btnBgPicker && btnBgHex) {
        btnBgPicker.addEventListener('input', () => { btnBgHex.value = btnBgPicker.value; });
        btnBgHex.addEventListener('input', () => {
            if (/^#[0-9a-fA-F]{6}$/.test(btnBgHex.value)) { btnBgPicker.value = btnBgHex.value; }
        });
    }
    if (btnTextPicker && btnTextHex) {
        btnTextPicker.addEventListener('input', () => { btnTextHex.value = btnTextPicker.value; });
        btnTextHex.addEventListener('input', () => {
            if (/^#[0-9a-fA-F]{6}$/.test(btnTextHex.value)) { btnTextPicker.value = btnTextHex.value; }
        });
    }

    document.getElementById('close-button-modal')?.addEventListener('click', () => {
        document.getElementById('button-modal').style.display = 'none';
    });

    document.getElementById('save-button-settings')?.addEventListener('click', () => {
        const targetId = document.getElementById('btn-target-id').value;
        const text = document.getElementById('btn-text').value;
        const href = document.getElementById('btn-href').value;
        const bgColor = document.getElementById('btn-bg-color-hex').value;
        const textColor = document.getElementById('btn-text-color-hex').value;
        const fontSize = document.getElementById('btn-font-size').value;
        const borderRadius = document.getElementById('btn-border-radius').value;

        if (sitePreviewIframe) {
            sitePreviewIframe.contentWindow.postMessage({
                type: 'APPLY_BUTTON_SETTINGS',
                targetId, text, href, bgColor, textColor, fontSize, borderRadius
            }, '*');
        }
        document.getElementById('button-modal').style.display = 'none';
        showToast('✅ Buton ayarları önizlemeye uygulandı. Kaydet ve Yayınla ile kalıcı hale getirebilirsiniz.');
    });

    document.getElementById('btn-delete')?.addEventListener('click', () => {
        if (!confirm('Bu butonu silmek istediğinize emin misiniz?')) return;
        const targetId = document.getElementById('btn-target-id').value;
        if (sitePreviewIframe) {
            sitePreviewIframe.contentWindow.postMessage({
                type: 'DELETE_BUTTON',
                targetId
            }, '*');
        }
        document.getElementById('button-modal').style.display = 'none';
        showToast('🗑️ Buton silindi.');
    });

    document.getElementById('btn-add-sibling')?.addEventListener('click', () => {
        const targetId = document.getElementById('btn-target-id').value;
        if (sitePreviewIframe) {
            sitePreviewIframe.contentWindow.postMessage({
                type: 'ADD_SIBLING_BUTTON',
                targetId
            }, '*');
        }
        document.getElementById('button-modal').style.display = 'none';
        showToast('➕ Yeni buton eklendi.');
    });

    document.getElementById('close-section-modal')?.addEventListener('click', () => {
        document.getElementById('section-modal').style.display = 'none';
    });

    document.getElementById('save-section-settings')?.addEventListener('click', () => {
        const targetId = window.activeSectionId;
        const bgColor = document.getElementById('section-bg-color').value;
        const bgImage = document.getElementById('section-bg-image').value;

        if (sitePreviewIframe) {
            sitePreviewIframe.contentWindow.postMessage({
                type: 'APPLY_SECTION_SETTINGS',
                targetId, bgColor, bgImage
            }, '*');
        }
        document.getElementById('section-modal').style.display = 'none';
        showToast('✅ Bölüm görünümü güncellendi.');
    });

    document.getElementById('section-move-up')?.addEventListener('click', () => {
        const targetId = window.activeSectionId;
        if (sitePreviewIframe) {
            sitePreviewIframe.contentWindow.postMessage({
                type: 'MOVE_SECTION',
                targetId,
                direction: 'up'
            }, '*');
        }
        showToast('▲ Bölüm yukarı taşındı.');
    });

    document.getElementById('section-move-down')?.addEventListener('click', () => {
        const targetId = window.activeSectionId;
        if (sitePreviewIframe) {
            sitePreviewIframe.contentWindow.postMessage({
                type: 'MOVE_SECTION',
                targetId,
                direction: 'down'
            }, '*');
        }
        showToast('▼ Bölüm aşağı taşındı.');
    });

    // ================================================================
    // --- 15. APPEARANCE (COLOR PICKERS) ---
    // ================================================================
    const colorInputs = {
        primary: { picker: document.getElementById('app-primary-color'), hex: document.getElementById('app-primary-hex'), prev: document.getElementById('prev-primary') },
        secondary: { picker: document.getElementById('app-secondary-color'), hex: document.getElementById('app-secondary-hex'), prev: document.getElementById('prev-secondary') },
        accent: { picker: document.getElementById('app-accent-color'), hex: document.getElementById('app-accent-hex'), prev: document.getElementById('prev-accent') }
    };

    function loadAppearanceColors() {
        const db = getDB();
        const app = db.settings.appearance;
        colorInputs.primary.picker.value = app.primaryColor;
        colorInputs.primary.hex.value = app.primaryColor;
        colorInputs.primary.prev.style.background = app.primaryColor;
        colorInputs.secondary.picker.value = app.secondaryColor;
        colorInputs.secondary.hex.value = app.secondaryColor;
        colorInputs.secondary.prev.style.background = app.secondaryColor;
        colorInputs.accent.picker.value = app.accentColor;
        colorInputs.accent.hex.value = app.accentColor;
        colorInputs.accent.prev.style.background = app.accentColor;
    }

    Object.entries(colorInputs).forEach(([key, inputs]) => {
        inputs.picker.addEventListener('input', () => {
            inputs.hex.value = inputs.picker.value;
            inputs.prev.style.background = inputs.picker.value;
        });
        inputs.hex.addEventListener('input', () => {
            if (/^#[0-9a-fA-F]{6}$/.test(inputs.hex.value)) {
                inputs.picker.value = inputs.hex.value;
                inputs.prev.style.background = inputs.hex.value;
            }
        });
    });

    document.getElementById('save-appearance-btn').addEventListener('click', async () => {
        const db = getDB();
        db.settings.appearance = {
            primaryColor: colorInputs.primary.picker.value,
            secondaryColor: colorInputs.secondary.picker.value,
            accentColor: colorInputs.accent.picker.value
        };
        await saveDB(db);
        showToast('✅ Tema renkleri kaydedildi! Ön yüz güncellenecek.');
        reloadPreviewIframe();
    });

    // ================================================================
    // --- 16. MENU EDITOR ---
    // ================================================================
    function renderMenuEditor() {
        const db = getDB();
        const menuList = document.getElementById('menu-editor-list');
        menuList.innerHTML = (db.settings.menu || []).map((item, idx) => `
            <li class="menu-list-item" data-idx="${idx}">
                <span class="drag-handle">☰</span>
                <input type="text" class="menu-label-input" value="${item.label}" placeholder="Menü Adı" data-idx="${idx}">
                <input type="text" class="menu-href-input" value="${item.href}" placeholder="#section" data-idx="${idx}" style="max-width:140px;">
                <button class="menu-delete-btn" onclick="deleteMenuItem(${idx})">🗑️</button>
            </li>`).join('');
    }

    window.deleteMenuItem = function(idx) {
        const db = getDB();
        db.settings.menu.splice(idx, 1);
        saveDB(db);
        renderMenuEditor();
        showToast('Menü öğesi silindi.');
    };

    document.getElementById('menu-add-item-btn').addEventListener('click', () => {
        const db = getDB();
        db.settings.menu.push({ label: 'Yeni Öğe', href: '#' });
        saveDB(db);
        renderMenuEditor();
    });

    document.getElementById('save-menu-btn').addEventListener('click', async () => {
        const db = getDB();
        const labels = document.querySelectorAll('.menu-label-input');
        const hrefs = document.querySelectorAll('.menu-href-input');
        db.settings.menu = Array.from(labels).map((lbl, i) => ({
            label: lbl.value, href: hrefs[i].value
        }));
        await saveDB(db);
        showToast('✅ Menü kaydedildi! Ön yüze yansıyacak.');
        reloadPreviewIframe();
    });

    // Load all settings panels when switching to them
    menuItems.forEach(item => {
        item.addEventListener('click', () => {
            const target = item.dataset.target;
            if (target === 'panel-settings') loadSettingsIntoForms();
            if (target === 'panel-media') renderMediaGrid();
            if (target === 'panel-appearance') loadAppearanceColors();
            if (target === 'panel-menu') renderMenuEditor();
            if (target === 'panel-blog') renderBlogPanel();
            if (target === 'panel-why') renderWhyPanel();
        });
    });

    // ================================================================
    // --- 17. BLOG MANAGEMENT SYSTEM ---
    // ================================================================
    function slugify(text) {
        const map = { 'ç':'c','ş':'s','ı':'i','ğ':'g','ü':'u','ö':'o','Ç':'c','Ş':'s','İ':'i','Ğ':'g','Ü':'u','Ö':'o' };
        return text.toLowerCase().replace(/[\u00c0-\u024f]/g, c => map[c] || c).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
    }

    function renderBlogPanel() {
        const db = getDB();
        const posts = db.posts || [];
        const grid = document.getElementById('blog-posts-grid');
        const searchVal = (document.getElementById('blog-search')?.value || '').toLowerCase();
        const filterStatus = document.getElementById('blog-filter-status')?.value || 'all';
        
        const filtered = posts.filter(p => {
            const matchSearch = !searchVal || p.title.toLowerCase().includes(searchVal) || p.category.toLowerCase().includes(searchVal);
            const matchStatus = filterStatus === 'all' || p.status === filterStatus;
            return matchSearch && matchStatus;
        });

        if (filtered.length === 0) {
            grid.innerHTML = `<p style="color:var(--admin-gray-text);text-align:center;padding:2rem;">Henüz yayınlanmış makale yok. "+ Yeni Yazı Ekle" butonuna tıklayın.</p>`;
            return;
        }

        grid.innerHTML = filtered.map(p => `
            <div style="display:flex;align-items:center;gap:1rem;padding:1rem;background:rgba(255,255,255,0.04);border-radius:10px;border:1px solid rgba(255,255,255,0.08);">
                ${p.cover ? `<img src="${p.cover}" style="width:80px;height:56px;object-fit:cover;border-radius:6px;flex-shrink:0;">` : `<div style="width:80px;height:56px;background:#1e293b;border-radius:6px;display:flex;align-items:center;justify-content:center;font-size:1.5rem;flex-shrink:0;">📝</div>`}
                <div style="flex:1;min-width:0;">
                    <div style="font-weight:600;color:var(--admin-text-primary);margin-bottom:4px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${p.title}</div>
                    <div style="font-size:0.78rem;color:var(--admin-gray-text);">${p.category} &bull; ${new Date(p.date).toLocaleDateString('tr-TR')} &bull; <code style="font-size:0.72rem;">${p.slug}</code></div>
                </div>
                <div style="display:flex;align-items:center;gap:8px;flex-shrink:0;">
                    <span style="padding:3px 10px;border-radius:20px;font-size:0.75rem;font-weight:600;background:${p.status==='published'?'rgba(34,197,94,0.15)':'rgba(234,179,8,0.15)'};color:${p.status==='published'?'#4ade80':'#facc15'};">${p.status==='published'?'Yayınlandı':'Taslak'}</span>
                    <button class="admin-btn" style="padding:4px 12px;font-size:0.8rem;" onclick="openBlogModal('${p.id}')">Düzenle</button>
                    <button class="admin-btn admin-btn-danger" style="padding:4px 10px;font-size:0.8rem;" onclick="deleteBlogPost('${p.id}')">Sil</button>
                </div>
            </div>
        `).join('');
    }

    function openBlogModal(postId = null) {
        const modal = document.getElementById('blog-modal');
        const db = getDB();
        document.getElementById('blog-modal-title').textContent = postId ? 'Yazıyı Düzenle' : 'Yeni Yazı Ekle';
        document.getElementById('blog-edit-id').value = postId || '';
        
        if (postId) {
            const post = (db.posts || []).find(p => p.id === postId);
            if (post) {
                document.getElementById('blog-title').value = post.title;
                document.getElementById('blog-slug').value = post.slug;
                document.getElementById('blog-meta').value = post.meta || '';
                document.getElementById('blog-category').value = post.category;
                document.getElementById('blog-cover').value = post.cover || '';
                document.getElementById('blog-content').value = post.content;
                document.getElementById('blog-status').value = post.status;
            }
        } else {
            ['blog-title','blog-slug','blog-meta','blog-cover','blog-content'].forEach(id => document.getElementById(id).value = '');
            document.getElementById('blog-status').value = 'published';
        }
        modal.style.display = 'flex';
    }
    window.openBlogModal = openBlogModal;

    // Auto-generate slug from title
    document.getElementById('blog-title')?.addEventListener('input', function() {
        const slugEl = document.getElementById('blog-slug');
        if (!document.getElementById('blog-edit-id').value) {
            slugEl.value = slugify(this.value);
        }
    });

    document.getElementById('blog-add-btn')?.addEventListener('click', () => openBlogModal());
    document.getElementById('close-blog-modal')?.addEventListener('click', () => {
        document.getElementById('blog-modal').style.display = 'none';
    });

    document.getElementById('save-blog-post')?.addEventListener('click', () => {
        const title = document.getElementById('blog-title').value.trim();
        if (!title) { alert('Makale başlığı zorunludur!'); return; }
        const db = getDB();
        if (!db.posts) db.posts = [];
        const editId = document.getElementById('blog-edit-id').value;
        const postData = {
            id: editId || 'post-' + Date.now(),
            title,
            slug: document.getElementById('blog-slug').value.trim() || slugify(title),
            meta: document.getElementById('blog-meta').value.trim(),
            category: document.getElementById('blog-category').value,
            cover: document.getElementById('blog-cover').value.trim(),
            content: document.getElementById('blog-content').value,
            status: document.getElementById('blog-status').value,
            date: editId ? ((db.posts.find(p=>p.id===editId)||{}).date || new Date().toISOString()) : new Date().toISOString()
        };
        if (editId) {
            const idx = db.posts.findIndex(p => p.id === editId);
            if (idx > -1) db.posts[idx] = postData;
        } else {
            db.posts.unshift(postData);
        }
        saveDB(db);
        refreshAllSystemStates();
        renderBlogPanel();
        document.getElementById('blog-modal').style.display = 'none';
        showToast('✅ Makale kaydedildi!');
    });

    window.deleteBlogPost = function(postId) {
        if (!confirm('Bu makaleyi silmek istediğinize emin misiniz?')) return;
        const db = getDB();
        db.posts = (db.posts || []).filter(p => p.id !== postId);
        saveDB(db);
        refreshAllSystemStates();
        renderBlogPanel();
        showToast('Makale silindi.');
    };

    document.getElementById('blog-search')?.addEventListener('input', renderBlogPanel);
    document.getElementById('blog-filter-status')?.addEventListener('change', renderBlogPanel);

    // ================================================================
    // --- 18. WHY ATLAS CARDS MANAGEMENT ---
    // ================================================================
    function renderWhyPanel() {
        const db = getDB();
        const cards = db.whyCards || [];
        const grid = document.getElementById('why-cards-grid');
        if (!grid) return;

        if (cards.length === 0) {
            grid.innerHTML = `<p style="color:var(--admin-gray-text); text-align:center; grid-column: 1/-1; padding:2rem;">Henüz eklenmiş kart yok. "+ Yeni Kart Ekle" butonunu kullanın.</p>`;
            return;
        }

        grid.innerHTML = cards.map((w, idx) => `
            <div style="background:rgba(255,255,255,0.04); border-radius:10px; border:1px solid rgba(255,255,255,0.08); padding:1.2rem; display:flex; flex-direction:column; gap:0.5rem; justify-content:space-between;">
                <div>
                    <div style="font-size:1.8rem; margin-bottom:0.5rem;">${w.icon}</div>
                    <div style="font-weight:600; color:var(--admin-text-primary); margin-bottom:4px; font-size:1rem;">${w.title}</div>
                    <div style="font-size:0.82rem; color:var(--admin-gray-text); line-height:1.45;">${w.desc}</div>
                </div>
                <div style="display:flex; justify-content:flex-end; gap:8px; margin-top:1rem; border-top:1px solid rgba(255,255,255,0.06); padding-top:0.8rem;">
                    <button class="admin-btn" style="padding:4px 10px; font-size:0.78rem;" onclick="openWhyModal(${idx})">Düzenle</button>
                    <button class="admin-btn admin-btn-danger" style="padding:4px 8px; font-size:0.78rem;" onclick="deleteWhyCard(${idx})">Sil</button>
                </div>
            </div>
        `).join('');
    }

    function openWhyModal(idx = -1) {
        const modal = document.getElementById('why-card-modal');
        const db = getDB();
        document.getElementById('why-modal-title').textContent = idx > -1 ? 'Kartı Düzenle' : 'Yeni Kart Ekle';
        document.getElementById('why-edit-index').value = idx;

        if (idx > -1) {
            const card = db.whyCards[idx];
            if (card) {
                document.getElementById('why-card-icon').value = card.icon || '';
                document.getElementById('why-card-title').value = card.title || '';
                document.getElementById('why-card-desc').value = card.desc || '';
            }
        } else {
            document.getElementById('why-card-icon').value = '';
            document.getElementById('why-card-title').value = '';
            document.getElementById('why-card-desc').value = '';
        }
        modal.style.display = 'flex';
    }
    window.openWhyModal = openWhyModal;

    document.getElementById('why-add-btn')?.addEventListener('click', () => openWhyModal(-1));
    document.getElementById('close-why-modal')?.addEventListener('click', () => {
        document.getElementById('why-card-modal').style.display = 'none';
    });

    document.getElementById('save-why-card')?.addEventListener('click', async () => {
        const icon = document.getElementById('why-card-icon').value.trim();
        const title = document.getElementById('why-card-title').value.trim();
        const desc = document.getElementById('why-card-desc').value.trim();

        if (!icon || !title || !desc) {
            alert('Lütfen tüm alanları doldurun!');
            return;
        }

        const db = getDB();
        if (!db.whyCards) db.whyCards = [];

        const idx = parseInt(document.getElementById('why-edit-index').value);
        const cardData = { icon, title, desc };

        if (idx > -1) {
            db.whyCards[idx] = cardData;
        } else {
            db.whyCards.push(cardData);
        }

        await saveDB(db);
        refreshAllSystemStates();
        renderWhyPanel();
        document.getElementById('why-card-modal').style.display = 'none';
        showToast('✅ Kart başarıyla kaydedildi!');
        
        // Refresh site preview iframe if loaded
        reloadPreviewIframe();
    });

    window.deleteWhyCard = async function(idx) {
        if (!confirm('Bu kartı silmek istediğinize emin misiniz?')) return;
        const db = getDB();
        if (db.whyCards) {
            db.whyCards.splice(idx, 1);
            await saveDB(db);
            refreshAllSystemStates();
            renderWhyPanel();
            showToast('Kart silindi.');
            reloadPreviewIframe();
        }
    };

    // --- POPUP MEDIA PICKER CONTROLLER ---
    let selectedMediaItem = null;

    async function renderPickerMediaGrid(filterQuery = '') {
        const grid = document.getElementById('mp-media-grid');
        if (!grid) return;

        let all = [];
        const defaults = [
            { name: 'Paslanmaz Depo Görseli', url: 'images/paslanmaz.png' },
            { name: 'GRP Depo Görseli', url: 'images/grp.png' },
            { name: 'Galvaniz Depo Görseli', url: 'images/galvaniz.png' },
            { name: 'Termoplastik Depo Görseli', url: 'images/termoplastik.png' },
            { name: 'Hakkımızda Bölümü Görseli', url: 'images/about.png' },
            { name: 'Hero Giriş Görseli', url: 'images/hero.png' }
        ];
        all = [...defaults];

        let uploaded = [];
        if (window.AtlasDatabase) {
            uploaded = await window.AtlasDatabase.getMediaFiles();
        }
        all = [...all, ...uploaded];

        if (filterQuery) {
            all = all.filter(item => item.name.toLowerCase().includes(filterQuery.toLowerCase()));
        }

        grid.innerHTML = all.map((item, idx) => {
            const isUploaded = !!item.data;
            const itemUrl = isUploaded ? item.data : item.url;
            return `
                <div class="mp-media-item" data-idx="${idx}" style="cursor:pointer; border:1px solid rgba(255,255,255,0.1); border-radius:8px; overflow:hidden; background:#071220; position:relative; aspect-ratio:1; display:flex; flex-direction:column; justify-content:space-between; transition:0.2s; padding:5px;">
                    <div style="flex:1; display:flex; align-items:center; justify-content:center; overflow:hidden; padding:5px;">
                        <img src="${itemUrl}" style="max-width:100%; max-height:100%; object-fit:contain;">
                    </div>
                    <div style="background:rgba(0,0,0,0.6); padding:4px 6px; font-size:10px; color:white; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; border-top:1px solid rgba(255,255,255,0.05); text-align:center;">
                        ${item.name}
                    </div>
                </div>
            `;
        }).join('');

        // Bind clicks on picker items
        grid.querySelectorAll('.mp-media-item').forEach(itemDiv => {
            itemDiv.addEventListener('click', () => {
                grid.querySelectorAll('.mp-media-item').forEach(d => {
                    d.style.borderColor = 'rgba(255,255,255,0.1)';
                    d.style.boxShadow = 'none';
                });
                itemDiv.style.borderColor = '#00b4d8';
                itemDiv.style.boxShadow = '0 0 10px rgba(0, 180, 216, 0.4)';

                const idx = parseInt(itemDiv.getAttribute('data-idx'));
                const item = all[idx];
                selectedMediaItem = item;
                const isUploaded = !!item.data;
                const itemUrl = isUploaded ? item.data : item.url;

                document.getElementById('mp-details-empty').style.display = 'none';
                document.getElementById('mp-details-active').style.display = 'flex';
                document.getElementById('mp-preview-img').src = itemUrl;
                document.getElementById('mp-image-name').value = item.name;
                document.getElementById('mp-info-source').textContent = isUploaded ? 'Yüklendi (IndexedDB)' : 'Yerel Görsel (Varsayılan)';

                const saveBtn = document.getElementById('mp-save-details-btn');
                const delBtn = document.getElementById('mp-delete-btn');
                
                if (isUploaded) {
                    saveBtn.style.display = 'block';
                    delBtn.style.display = 'block';
                } else {
                    saveBtn.style.display = 'none';
                    delBtn.style.display = 'none';
                }
            });
        });
    }

    document.getElementById('close-media-picker-modal')?.addEventListener('click', () => {
        document.getElementById('media-picker-modal').style.display = 'none';
        selectedMediaItem = null;
    });

    document.getElementById('mp-select-use-btn')?.addEventListener('click', () => {
        if (!selectedMediaItem) { alert('Lütfen öncelikle soldan bir fotoğraf seçin!'); return; }
        const isUploaded = !!selectedMediaItem.data;
        const selectedUrl = isUploaded ? selectedMediaItem.data : selectedMediaItem.url;

        if (activeMediaTargetId) {
            const localInput = document.getElementById(activeMediaTargetId);
            if (localInput) {
                localInput.value = selectedUrl;
                localInput.dispatchEvent(new Event('input', { bubbles: true }));
                localInput.dispatchEvent(new Event('change', { bubbles: true }));
                showToast('✅ Görsel seçildi.');
            } else if (sitePreviewIframe) {
                sitePreviewIframe.contentWindow.postMessage({
                    type: 'APPLY_IMAGE',
                    targetId: activeMediaTargetId,
                    url: selectedUrl
                }, '*');
                showToast('✅ Görsel önizlemeye uygulandı.');
            }
            activeMediaTargetId = null;
        }

        document.getElementById('media-picker-modal').style.display = 'none';
        selectedMediaItem = null;
    });

    document.getElementById('mp-save-details-btn')?.addEventListener('click', async () => {
        if (!selectedMediaItem || !selectedMediaItem.data) return;
        const newName = document.getElementById('mp-image-name').value.trim();
        if (!newName) { alert('Lütfen geçerli bir isim girin!'); return; }

        if (window.AtlasDatabase) {
            await window.AtlasDatabase.updateMediaFile(selectedMediaItem.id, newName);
            showToast('✅ İsim güncellendi.');
            const searchQuery = document.getElementById('mp-search-input').value;
            await renderPickerMediaGrid(searchQuery);
            renderMediaGrid();
        }
    });

    document.getElementById('mp-delete-btn')?.addEventListener('click', async () => {
        if (!selectedMediaItem || !selectedMediaItem.data) return;
        if (confirm('Bu görseli kütüphaneden tamamen silmek istediğinize emin misiniz?')) {
            if (window.AtlasDatabase) {
                await window.AtlasDatabase.deleteMediaFile(selectedMediaItem.id);
                showToast('🗑️ Görsel silindi.');
                selectedMediaItem = null;
                document.getElementById('mp-details-active').style.display = 'none';
                document.getElementById('mp-details-empty').style.display = 'flex';
                const searchQuery = document.getElementById('mp-search-input').value;
                await renderPickerMediaGrid(searchQuery);
                renderMediaGrid();
            }
        }
    });

    document.getElementById('mp-search-input')?.addEventListener('input', (e) => {
        renderPickerMediaGrid(e.target.value);
    });

    const mpUploadZone = document.getElementById('mp-upload-zone');
    const mpFileInput = document.getElementById('mp-file-input');
    
    mpUploadZone?.addEventListener('click', () => mpFileInput?.click());

    mpFileInput?.addEventListener('change', (e) => {
        const files = Array.from(e.target.files);
        let processed = 0;
        files.forEach(file => {
            if (file.size > 5 * 1024 * 1024) { showToast(`⚠️ ${file.name} 5MB sınırını aşıyor, atlandı.`); return; }
            const reader = new FileReader();
            reader.onload = async (ev) => {
                if (window.AtlasDatabase) {
                    const record = await window.AtlasDatabase.uploadMediaFile(file.name, file.type, ev.target.result);
                    processed++;
                    if (processed === files.length) {
                        showToast('✅ Görsel yüklendi.');
                        const searchQuery = document.getElementById('mp-search-input').value;
                        await renderPickerMediaGrid(searchQuery);
                        renderMediaGrid();
                        
                        setTimeout(() => {
                            const grid = document.getElementById('mp-media-grid');
                            const items = grid.querySelectorAll('.mp-media-item');
                            if (items.length > 0) {
                                items[items.length - 1].click();
                            }
                        }, 200);
                    }
                }
            };
            reader.readAsDataURL(file);
        });
        mpFileInput.value = '';
    });

    mpUploadZone?.addEventListener('dragover', (e) => {
        e.preventDefault();
        mpUploadZone.style.borderColor = '#10b981';
        mpUploadZone.style.background = 'rgba(16,185,129,0.05)';
    });

    mpUploadZone?.addEventListener('dragleave', () => {
        mpUploadZone.style.borderColor = '#00b4d8';
        mpUploadZone.style.background = 'rgba(0,180,216,0.03)';
    });

    mpUploadZone?.addEventListener('drop', (e) => {
        e.preventDefault();
        mpUploadZone.style.borderColor = '#00b4d8';
        mpUploadZone.style.background = 'rgba(0,180,216,0.03)';

        const files = Array.from(e.dataTransfer.files);
        let processed = 0;
        files.forEach(file => {
            if (!file.type.startsWith('image/')) return;
            if (file.size > 5 * 1024 * 1024) { showToast(`⚠️ ${file.name} 5MB sınırını aşıyor, atlandı.`); return; }
            const reader = new FileReader();
            reader.onload = async (ev) => {
                if (window.AtlasDatabase) {
                    const record = await window.AtlasDatabase.uploadMediaFile(file.name, file.type, ev.target.result);
                    processed++;
                    if (processed === files.length) {
                        showToast('✅ Görsel yüklendi.');
                        const searchQuery = document.getElementById('mp-search-input').value;
                        await renderPickerMediaGrid(searchQuery);
                        renderMediaGrid();

                        setTimeout(() => {
                            const grid = document.getElementById('mp-media-grid');
                            const items = grid.querySelectorAll('.mp-media-item');
                            if (items.length > 0) {
                                items[items.length - 1].click();
                            }
                        }, 200);
                    }
                }
            };
            reader.readAsDataURL(file);
        });
    });

    function openMediaPickerModal() {
        const modal = document.getElementById('media-picker-modal');
        if (modal) {
            modal.style.display = 'flex';
            document.getElementById('mp-search-input').value = '';
            document.getElementById('mp-details-active').style.display = 'none';
            document.getElementById('mp-details-empty').style.display = 'flex';
            renderPickerMediaGrid();
        }
    }
    
    window.openMediaPickerModal = openMediaPickerModal;

    // ================================================================
    // --- 17. KULLANICI YÖNETİMİ (USERS CRUD) ---
    // ================================================================
    function sanitize(str) {
        return String(str)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');
    }

    const getCurrentUser = () => {
        try {
            return JSON.parse(sessionStorage.getItem('AtlasAdminCurrentUser'));
        } catch(e) {
            return null;
        }
    };

    function renderUsersPanelTable() {
        const db = getDB();
        const tbody = document.getElementById('users-list-tbody');
        if (!tbody) return;

        if (!db.users || db.users.length === 0) {
            tbody.innerHTML = `
                <tr>
                    <td colspan="3" style="text-align: center; color: var(--admin-gray-text);">Kayıtlı kullanıcı bulunmuyor.</td>
                </tr>`;
            return;
        }

        tbody.innerHTML = db.users.map(u => `
            <tr>
                <td style="font-weight: 600; color: var(--admin-white);">${sanitize(u.username)}</td>
                <td><span style="padding: 3px 8px; border-radius: 4px; font-size: 0.8rem; font-weight: 600; background: ${u.role === 'admin' ? 'rgba(59, 130, 246, 0.15)' : 'rgba(16, 185, 129, 0.15)'}; color: ${u.role === 'admin' ? 'var(--admin-primary)' : 'var(--admin-success)'}">${u.role === 'admin' ? 'Yönetici' : 'Editör'}</span></td>
                <td>
                    <button class="admin-btn admin-btn-secondary" style="padding: 4px 8px; font-size: 0.75rem;" onclick="editUser(${u.id})">Düzenle</button>
                    <button class="admin-btn admin-btn-danger" style="padding: 4px 8px; font-size: 0.75rem;" onclick="deleteUser(${u.id})">Sil</button>
                </td>
            </tr>
        `).join('');
    }

    const userModal = document.getElementById('user-modal');
    const closeUserModalBtn = document.getElementById('close-user-modal');
    const saveUserDetailsBtn = document.getElementById('save-user-details');
    const userAddBtn = document.getElementById('user-add-btn');

    const openUserModal = (user = null) => {
        if (!userModal) return;
        if (user) {
            document.getElementById('user-modal-title').textContent = 'Kullanıcı Bilgilerini Düzenle';
            document.getElementById('user-edit-id').value = user.id;
            document.getElementById('user-username').value = user.username;
            document.getElementById('user-password').value = user.password;
            document.getElementById('user-role').value = user.role || 'admin';
        } else {
            document.getElementById('user-modal-title').textContent = 'Yeni Kullanıcı Ekle';
            document.getElementById('user-edit-id').value = '';
            document.getElementById('user-username').value = '';
            document.getElementById('user-password').value = '';
            document.getElementById('user-role').value = 'admin';
        }
        userModal.style.display = 'flex';
    };

    const closeUserModal = () => {
        if (userModal) userModal.style.display = 'none';
    };

    if (userAddBtn) {
        userAddBtn.addEventListener('click', () => openUserModal());
    }

    if (closeUserModalBtn) {
        closeUserModalBtn.addEventListener('click', closeUserModal);
    }

    if (saveUserDetailsBtn) {
        saveUserDetailsBtn.addEventListener('click', async () => {
            const idVal = document.getElementById('user-edit-id').value;
            const usernameVal = document.getElementById('user-username').value.trim();
            const passwordVal = document.getElementById('user-password').value.trim();
            const roleVal = document.getElementById('user-role').value;

            if (!usernameVal || !passwordVal) {
                alert('Lütfen kullanıcı adı ve şifre alanlarını doldurun.');
                return;
            }

            const db = getDB();
            if (!db.users) db.users = [];

            // Check if username already exists (excluding the user being edited)
            const duplicate = db.users.find(u => u.username.toLowerCase() === usernameVal.toLowerCase() && String(u.id) !== String(idVal));
            if (duplicate) {
                alert('Bu kullanıcı adı zaten kullanılmaktadır. Lütfen farklı bir ad seçin.');
                return;
            }

            if (idVal) {
                // Update existing user
                const userIndex = db.users.findIndex(u => String(u.id) === String(idVal));
                if (userIndex !== -1) {
                    db.users[userIndex].username = usernameVal;
                    db.users[userIndex].password = passwordVal;
                    db.users[userIndex].role = roleVal;

                    // If updating currently logged-in user, update current session name/role too
                    const currentUser = getCurrentUser();
                    if (currentUser && String(currentUser.id) === String(idVal)) {
                        currentUser.username = usernameVal;
                        currentUser.role = roleVal;
                        sessionStorage.setItem('AtlasAdminCurrentUser', JSON.stringify(currentUser));
                    }
                }
            } else {
                // Add new user
                const newUser = {
                    id: Date.now(),
                    username: usernameVal,
                    password: passwordVal,
                    role: roleVal
                };
                db.users.push(newUser);
            }

            await saveDB(db);
            closeUserModal();
            refreshAllSystemStates();
            showToast('✅ Kullanıcı bilgileri başarıyla kaydedildi!');
        });
    }

    window.editUser = (id) => {
        const db = getDB();
        const user = db.users?.find(u => String(u.id) === String(id));
        if (user) {
            openUserModal(user);
        }
    };

    window.deleteUser = async (id) => {
        const db = getDB();
        const user = db.users?.find(u => String(u.id) === String(id));
        if (!user) return;

        const currentUser = getCurrentUser();
        if (currentUser && String(currentUser.id) === String(id)) {
            alert('Kendi hesabınızı silemezsiniz!');
            return;
        }

        if (db.users.length <= 1) {
            alert('Sistemde en az bir kullanıcı bulunmalıdır. Son kullanıcıyı silemezsiniz!');
            return;
        }

        if (confirm(`"${user.username}" adlı kullanıcıyı tamamen silmek istediğinize emin misiniz?`)) {
            db.users = db.users.filter(u => String(u.id) !== String(id));
            await saveDB(db);
            refreshAllSystemStates();
            showToast('🗑️ Kullanıcı başarıyla silindi!');
        }
    };
});

