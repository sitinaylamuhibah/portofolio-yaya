// ========== LOADER HIDE (TAMPIL 2.5 DETIK) ==========
var loaderShown = true;

setTimeout(function() {
    if (loaderShown) {
        var loader = document.querySelector(".loader");
        if (loader) {
            loader.style.opacity = "0";
            setTimeout(function() {
                loader.style.display = "none";
                loaderShown = false;
            }, 500);
        }
    }
}, 2500);

window.addEventListener("load", function() {
    setTimeout(function() {
        if (loaderShown) {
            var loader = document.querySelector(".loader");
            if (loader && loader.style.display !== "none") {
                loader.style.opacity = "0";
                setTimeout(function() {
                    loader.style.display = "none";
                    loaderShown = false;
                }, 500);
            }
        }
    }, 1500);
});

// ========== MULTI LANGUAGE SYSTEM ==========
var translations = {
    id: {
        navHome: "Beranda",
        navAbout: "Tentang",
        navSkills: "Keahlian",
        navProjects: "Proyek",
        navCertificates: "Sertifikat",
        navContact: "Kontak",
        welcomeText: "✨ SELAMAT DATANG DI PORTOFOLIO SAYA ✨",
        heroDesc: "Saya memiliki minat di bidang administrasi, digital marketing, serta memiliki pemahaman dasar dalam teknologi web.",
        contactMeBtn: "Hubungi Saya",
        downloadCvBtn: "Unduh CV",
        scrollText: "Gulir ke Bawah",
        aboutTitle: "Tentang Saya",
        aboutDesc1: "Saya memiliki minat di bidang administrasi dan digital marketing. Saya tertarik dalam pengelolaan data, media sosial, dan pemasaran digital.",
        aboutDesc2: "Selain itu, saya juga memiliki pengalaman dalam mempelajari teknologi web seperti HTML, CSS, JavaScript, Laravel, Github, VSCode dan PHP. Kemampuan ini membantu saya dalam memahami sistem digital dan mendukung pekerjaan berbasis teknologi.",
        countryText: "Indonesia",
        skillsTitle: "Keahlian Saya",
        skillsSub: "Kemampuan yang saya miliki",
        tabAdminBtn: "📂 Administrasi",
        tabDevBtn: "💻 Pengembangan",
        tabDesignBtn: "🎨 Desain",
        projectsTitle: "Portofolio Saya",
        projectsSub: "Beberapa project yang pernah saya buat",
        projectNoteDesc: "NoteFlow adalah website pencatatan dan tempat berbagi cerita sederhana yang memungkinkan pengguna menulis aktivitas, pengalaman, maupun cerita sehari-hari dengan tampilan yang mudah digunakan.",
        projectFoodDesc: "Nikmati sensasi pedas dan segar dari menu best seller seperti Ayam Geprek Sambal Naga dan Es Kopi Susu. Pakai kode PEDASMANIS20 (min. beli 2 item). Dijamin bikin nagih!",
        certTitle: "Sertifikat",
        certSub: "Sertifikat yang saya miliki",
        cert1: "Pengantar Literasi Keuangan",
        cert2: "Membuat Front-End Web Untuk Pemula",
        cert3: "Belajar Dasar Pemrograman JavaScript",
        cert4: "Pengenalan ke Logika Pemrograman",
        cert5: "Belajar Dasar Git dengan GitHub",
        cert6: "Dasar Pemrograman untuk Menjadi Pengembang Software",
        contactTitle: "Hubungi Saya",
        contactSub: "Silakan hubungi saya",
        getInTouch: "Hubungi Kami",
        countryContact: "Indonesia",
        btnWaText: "Kirim ke WhatsApp",
        btnEmailText: "Kirim ke Email",
        inputName: "Nama kamu",
        inputEmail: "Email kamu",
        inputMessage: "Pesan kamu",
        typing_array: ["Penggemar Digital Marketing 📊", "Ahli Administrasi 📂", "Pemula Web Developer 💻"],
        fill_alert: "⚠️ Harap isi Nama, Email, dan Pesan!",
        success_msg: "✅ Pesan berhasil dikirim! Nayla akan segera membalas. Terima kasih!"
    },
    en: {
        navHome: "Home",
        navAbout: "About",
        navSkills: "Skills",
        navProjects: "Projects",
        navCertificates: "Certificates",
        navContact: "Contact",
        welcomeText: "✨ WELCOME TO MY PORTFOLIO ✨",
        heroDesc: "I am interested in administration, digital marketing, and have a basic understanding of web technology.",
        contactMeBtn: "Contact Me",
        downloadCvBtn: "Download CV",
        scrollText: "Scroll Down",
        aboutTitle: "About Me",
        aboutDesc1: "I am interested in administration and digital marketing. I am interested in data management, social media, and digital marketing.",
        aboutDesc2: "Additionally, I have experience learning web technologies such as HTML, CSS, JavaScript, Laravel, Github, VSCode, and PHP. These skills help me understand digital systems and support tech-based work.",
        countryText: "Indonesia",
        skillsTitle: "My Skills",
        skillsSub: "My capabilities",
        tabAdminBtn: "📂 Administration",
        tabDevBtn: "💻 Development",
        tabDesignBtn: "🎨 Design",
        projectsTitle: "My Portfolio",
        projectsSub: "Some projects I've made",
        projectNoteDesc: "NoteFlow is a simple note-taking and story-sharing website that allows users to write their daily activities, experiences, or stories with an easy-to-use interface.",
        projectFoodDesc: "Enjoy the spicy and fresh sensation from best-selling menus such as Ayam Geprek Sambal Naga and Ice Coffee Milk. Use code PEDASMANIS20 (min. purchase 2 items). Guaranteed to be addictive!",
        certTitle: "Certificates",
        certSub: "My certificates",
        cert1: "Introduction To Financial Literacy",
        cert2: "Create Front-End Web for Beginners",
        cert3: "Learn Basic JavaScript Programming",
        cert4: "Introduction to Programming Logic",
        cert5: "Learn Git Basics with GitHub",
        cert6: "Basic Programming to Become a Software Developer",
        contactTitle: "Contact Me",
        contactSub: "Please contact me",
        getInTouch: "Get in Touch",
        countryContact: "Indonesia",
        btnWaText: "Send to WhatsApp",
        btnEmailText: "Send to Email",
        inputName: "Your Name",
        inputEmail: "Your Email",
        inputMessage: "Your Message",
        typing_array: ["Digital Marketing Enthusiast 📊", "Administration Expert 📂", "Web Developer Beginner 💻"],
        fill_alert: "⚠️ Please fill in Name, Email, and Message!",
        success_msg: "✅ Message sent successfully! Nayla will reply soon. Thank you!"
    }
};

var currentLang = "id";
var typingTimeout = null;
var typingElement = document.querySelector(".typing");

function updateLanguage() {
    var ids = ["navHome","navAbout","navSkills","navProjects","navCertificates","navContact","welcomeText","heroDesc","scrollText","aboutTitle","aboutDesc1","aboutDesc2","countryText","skillsTitle","skillsSub","projectsTitle","projectsSub","projectNoteDesc","projectFoodDesc","certTitle","certSub","cert1","cert2","cert3","cert4","cert5","cert6","contactTitle","contactSub","getInTouch","countryContact","btnWaText","btnEmailText"];
    for (var i = 0; i < ids.length; i++) {
        var el = document.getElementById(ids[i]);
        if (el && translations[currentLang][ids[i]]) {
            el.textContent = translations[currentLang][ids[i]];
        }
    }
    var tabBtns = ["tabAdminBtn","tabDevBtn","tabDesignBtn"];
    for (var i = 0; i < tabBtns.length; i++) {
        var el = document.getElementById(tabBtns[i]);
        if (el && translations[currentLang][tabBtns[i]]) {
            el.innerHTML = translations[currentLang][tabBtns[i]];
        }
    }
    var contactBtn = document.querySelector(".btn-hero");
    if (contactBtn) {
        contactBtn.innerHTML = translations[currentLang].contactMeBtn + ' <i class="fas fa-arrow-right"></i>';
    }
    var downloadBtn = document.getElementById("downloadCvBtn");
    if (downloadBtn) {
        downloadBtn.innerHTML = translations[currentLang].downloadCvBtn + ' <i class="fas fa-download"></i>';
    }
    var inputName = document.getElementById("inputName");
    var inputEmail = document.getElementById("inputEmail");
    var inputMessage = document.getElementById("inputMessage");
    if (inputName) inputName.placeholder = translations[currentLang].inputName;
    if (inputEmail) inputEmail.placeholder = translations[currentLang].inputEmail;
    if (inputMessage) inputMessage.placeholder = translations[currentLang].inputMessage;
    restartTypingEffect();
}

function restartTypingEffect() {
    if (!typingElement) return;
    if (typingTimeout) clearTimeout(typingTimeout);
    var texts = translations[currentLang].typing_array;
    var textIndex = 0;
    var charIndex = 0;
    var isDeleting = false;
    
    function typeEffect() {
        var currentText = texts[textIndex];
        if (isDeleting) {
            typingElement.textContent = currentText.substring(0, charIndex - 1);
            charIndex--;
        } else {
            typingElement.textContent = currentText.substring(0, charIndex + 1);
            charIndex++;
        }
        if (!isDeleting && charIndex === currentText.length) {
            isDeleting = true;
            typingTimeout = setTimeout(typeEffect, 2000);
            return;
        }
        if (isDeleting && charIndex === 0) {
            isDeleting = false;
            textIndex = (textIndex + 1) % texts.length;
            typingTimeout = setTimeout(typeEffect, 500);
            return;
        }
        var speed = isDeleting ? 50 : 100;
        typingTimeout = setTimeout(typeEffect, speed);
    }
    typingTimeout = setTimeout(typeEffect, 100);
}

var langBtns = document.querySelectorAll(".lang-btn");
for (var i = 0; i < langBtns.length; i++) {
    langBtns[i].addEventListener("click", function() {
        var lang = this.getAttribute("data-lang");
        if (!lang) return;
        currentLang = lang;
        for (var j = 0; j < langBtns.length; j++) {
            langBtns[j].classList.remove("active");
        }
        this.classList.add("active");
        updateLanguage();
        localStorage.setItem("nayla_lang", currentLang);
    });
}

var savedLang = localStorage.getItem("nayla_lang");
if (savedLang === "id" || savedLang === "en") {
    currentLang = savedLang;
    for (var i = 0; i < langBtns.length; i++) {
        if (langBtns[i].getAttribute("data-lang") === currentLang) {
            langBtns[i].classList.add("active");
        } else {
            langBtns[i].classList.remove("active");
        }
    }
}
updateLanguage();

// ========== HAMBURGER MENU ==========
var hamburger = document.getElementById("hamburger");
var menu = document.getElementById("menu");

function closeMenu() {
    menu.classList.remove("active");
    if (hamburger) {
        var spans = hamburger.querySelectorAll("span");
        for (var i = 0; i < spans.length; i++) {
            spans[i].style.transform = "none";
        }
        if (spans[1]) spans[1].style.opacity = "1";
    }
}

function openMenu() {
    menu.classList.add("active");
    if (hamburger) {
        var spans = hamburger.querySelectorAll("span");
        spans[0].style.transform = "rotate(45deg) translate(5px, 5px)";
        spans[1].style.opacity = "0";
        spans[2].style.transform = "rotate(-45deg) translate(7px, -6px)";
    }
}

if (hamburger) {
    hamburger.addEventListener("click", function() {
        if (menu.classList.contains("active")) {
            closeMenu();
        } else {
            openMenu();
        }
    });
}

var navLinks = document.querySelectorAll(".nav-link");
for (var i = 0; i < navLinks.length; i++) {
    navLinks[i].addEventListener("click", function() {
        closeMenu();
    });
}

window.addEventListener("resize", function() {
    if (window.innerWidth >= 769) {
        closeMenu();
    }
});

// ========== KIRIM KE WHATSAPP ==========
var sendWA = document.getElementById("sendWA");
if (sendWA) {
    sendWA.addEventListener("click", function() {
        var nama = document.getElementById("inputName").value.trim();
        var email = document.getElementById("inputEmail").value.trim();
        var pesan = document.getElementById("inputMessage").value.trim();
        if (nama === "" || pesan === "") {
            alert(translations[currentLang].fill_alert);
            return;
        }
        var text = "Halo Nayla!%0A%0A📝 Pesan dari Portfolio%0A%0A👤 Nama: " + nama + "%0A📧 Email: " + email + "%0A💬 Pesan: " + pesan;
        window.open("https://wa.me/6285853784113?text=" + text, "_blank");
        document.getElementById("inputName").value = "";
        document.getElementById("inputEmail").value = "";
        document.getElementById("inputMessage").value = "";
    });
}

// ========== KIRIM EMAIL ==========
var sendEmailBtn = document.getElementById("sendEmailBtn");
if (sendEmailBtn) {
    sendEmailBtn.addEventListener("click", function() {
        var nama = document.getElementById("inputName").value.trim();
        var email = document.getElementById("inputEmail").value.trim();
        var pesan = document.getElementById("inputMessage").value.trim();
        if (nama === "" || email === "" || pesan === "") {
            alert(translations[currentLang].fill_alert);
            return;
        }
        var subject = encodeURIComponent("Pesan dari " + nama + " - Portfolio Nayla");
        var body = encodeURIComponent("Nama: " + nama + "\nEmail: " + email + "\n\nPesan:\n" + pesan);
        window.location.href = "mailto:naylasmkn1ciomas@gmail.com?subject=" + subject + "&body=" + body;
        alert(translations[currentLang].success_msg);
        document.getElementById("inputName").value = "";
        document.getElementById("inputEmail").value = "";
        document.getElementById("inputMessage").value = "";
    });
}

// ========== NAVBAR SCROLL ==========
window.addEventListener("scroll", function() {
    var navbar = document.querySelector(".navbar");
    if (navbar) {
        if (window.scrollY > 50) {
            navbar.classList.add("scrolled");
        } else {
            navbar.classList.remove("scrolled");
        }
    }
});

// ========== BUTTON CONTACT ==========
var contactBtn = document.querySelector(".btn-hero");
if (contactBtn) {
    contactBtn.addEventListener("click", function() {
        var contactSection = document.querySelector("#contact");
        if (contactSection) {
            contactSection.scrollIntoView({ behavior: "smooth" });
        }
    });
}

var scrollIndicator = document.querySelector(".scroll-indicator");
if (scrollIndicator) {
    scrollIndicator.addEventListener("click", function() {
        var aboutSection = document.querySelector("#about");
        if (aboutSection) {
            aboutSection.scrollIntoView({ behavior: "smooth" });
        }
    });
}

// ========== TAB SKILL ==========
var tabs = document.querySelectorAll(".tab-btn");
for (var i = 0; i < tabs.length; i++) {
    tabs[i].addEventListener("click", function() {
        for (var j = 0; j < tabs.length; j++) {
            tabs[j].classList.remove("active");
        }
        this.classList.add("active");
        var contents = document.querySelectorAll(".skill-content");
        for (var j = 0; j < contents.length; j++) {
            contents[j].classList.remove("active");
        }
        var targetId = this.getAttribute("data-tab");
        var targetContent = document.getElementById(targetId);
        if (targetContent) {
            targetContent.classList.add("active");
        }
    });
}

// ========== SCROLL REVEAL ==========
var fadeElements = document.querySelectorAll(".fade-up");
function checkFadeUp() {
    for (var i = 0; i < fadeElements.length; i++) {
        var rect = fadeElements[i].getBoundingClientRect();
        if (rect.top < window.innerHeight - 100) {
            fadeElements[i].classList.add("show");
        }
    }
}
window.addEventListener("scroll", checkFadeUp);
window.addEventListener("load", checkFadeUp);

// ========== NAVBAR ACTIVE LINK ==========
var sections = document.querySelectorAll("section");
var navLinks2 = document.querySelectorAll(".nav-link");
function updateActiveLink() {
    var current = "";
    var scrollPosition = window.scrollY + 150;
    for (var i = 0; i < sections.length; i++) {
        var sectionTop = sections[i].offsetTop;
        var sectionHeight = sections[i].offsetHeight;
        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
            current = sections[i].getAttribute("id");
        }
    }
    for (var i = 0; i < navLinks2.length; i++) {
        navLinks2[i].classList.remove("active");
        if (navLinks2[i].getAttribute("href") === "#" + current) {
            navLinks2[i].classList.add("active");
        }
    }
}
window.addEventListener("scroll", updateActiveLink);
window.addEventListener("load", updateActiveLink);

// ========== SMOOTH SCROLL ==========
var anchors = document.querySelectorAll('a[href^="#"]');
for (var i = 0; i < anchors.length; i++) {
    anchors[i].addEventListener("click", function(e) {
        var targetId = this.getAttribute("href");
        if (targetId === "#") return;
        var target = document.querySelector(targetId);
        if (target) {
            e.preventDefault();
            target.scrollIntoView({ behavior: "smooth" });
        }
    });
}

// ========== ANIMASI CARD ==========
var allCards = document.querySelectorAll(".card, .cert-card, .skill-card");
function revealCards() {
    for (var i = 0; i < allCards.length; i++) {
        var rect = allCards[i].getBoundingClientRect();
        if (rect.top < window.innerHeight - 50) {
            allCards[i].style.opacity = "1";
            allCards[i].style.transform = "translateY(0)";
        }
    }
}
for (var i = 0; i < allCards.length; i++) {
    allCards[i].style.opacity = "0";
    allCards[i].style.transform = "translateY(30px)";
    allCards[i].style.transition = "opacity 0.6s ease, transform 0.6s ease";
}
window.addEventListener("scroll", revealCards);
window.addEventListener("load", revealCards);

// ========== LOGO CLICK ==========
var logo = document.querySelector(".logo");
if (logo) {
    logo.addEventListener("click", function() {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });
}

// ========== PARTICLES ==========
function createParticles() {
    var heroBg = document.querySelector(".hero-bg");
    if (!heroBg) return;
    var oldParticles = heroBg.querySelectorAll(".particle");
    for (var i = 0; i < oldParticles.length; i++) {
        oldParticles[i].remove();
    }
    for (var i = 0; i < 40; i++) {
        var particle = document.createElement("div");
        particle.classList.add("particle");
        var size = Math.random() * 3 + 2;
        var opacity = Math.random() * 0.5 + 0.2;
        var topPos = Math.random() * 100;
        var leftPos = Math.random() * 100;
        var duration = 5 + Math.random() * 10;
        var delay = Math.random() * 5;
        particle.style.cssText = "position:absolute; width:" + size + "px; height:" + size + "px; background:rgba(58,160,255," + opacity + "); border-radius:50%; top:" + topPos + "%; left:" + leftPos + "%; pointer-events:none; animation:floatParticle " + duration + "s linear infinite; animation-delay:" + delay + "s;";
        heroBg.appendChild(particle);
    }
}
window.addEventListener("load", function() {
    setTimeout(createParticles, 500);
});

// ========== FIX TYPING MOBILE ==========
function fixTypingOnMobile() {
    if (!typingElement) return;
    if (window.innerWidth <= 768) {
        typingElement.style.whiteSpace = "normal";
        typingElement.style.borderRight = "none";
        typingElement.style.display = "block";
    } else {
        typingElement.style.whiteSpace = "nowrap";
        typingElement.style.borderRight = "2px solid #3aa0ff";
        typingElement.style.display = "inline-block";
    }
}
window.addEventListener("resize", fixTypingOnMobile);
fixTypingOnMobile();

// ========== SECTION ANIMATION ==========
var sectionObserver = new IntersectionObserver(function(entries) {
    for (var i = 0; i < entries.length; i++) {
        if (entries[i].isIntersecting) {
            entries[i].target.style.opacity = "1";
            entries[i].target.style.transform = "translateY(0)";
            sectionObserver.unobserve(entries[i].target);
        }
    }
}, { threshold: 0.1 });

var allSections = document.querySelectorAll("section");
for (var i = 0; i < allSections.length; i++) {
    allSections[i].style.opacity = "0";
    allSections[i].style.transform = "translateY(20px)";
    allSections[i].style.transition = "all 0.5s ease";
    sectionObserver.observe(allSections[i]);
}

// ========== ANIMASI KLIK PADA SERTIFIKAT ==========
var certCards = document.querySelectorAll(".cert-card");
for (var i = 0; i < certCards.length; i++) {
    certCards[i].addEventListener("click", function(e) {
        this.classList.add("clicked");
        setTimeout(function(el) {
            el.classList.remove("clicked");
        }, 300, this);
        console.log("📄 Membuka sertifikat...");
    });
}

function createRipple(event, element) {
    var ripple = document.createElement("span");
    ripple.classList.add("ripple");
    var rect = element.getBoundingClientRect();
    var size = Math.max(rect.width, rect.height);
    ripple.style.width = ripple.style.height = size + "px";
    ripple.style.left = (event.clientX - rect.left - size / 2) + "px";
    ripple.style.top = (event.clientY - rect.top - size / 2) + "px";
    element.appendChild(ripple);
    setTimeout(function() { ripple.remove(); }, 500);
}

for (var i = 0; i < certCards.length; i++) {
    certCards[i].addEventListener("click", function(e) {
        createRipple(e, this);
    });
}

// ========== CEK RESPONSIVE DI HP ==========
function checkResponsive() {
    if (window.innerWidth <= 768) {
        document.body.classList.add("mobile-view");
    } else {
        document.body.classList.remove("mobile-view");
    }
    console.log("📱 Lebar layar: " + window.innerWidth + "px - " + (window.innerWidth <= 768 ? "Mode HP" : "Mode Desktop"));
}

window.addEventListener("load", checkResponsive);
window.addEventListener("resize", checkResponsive);
checkResponsive();

console.log("✅ Portfolio Nayla - Ready!");
console.log("🌍 Current language: " + currentLang);