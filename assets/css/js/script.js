/**
 * Portfolio Interactive Scripts - Ahmad Paridi
 * Modern, Smooth Motion, EmailJS Integration & Micro-interactions
 */

document.addEventListener("DOMContentLoaded", function () {
    "use strict";

    // =========================================================================
    // 1. TYPED.JS INITIALIZATION
    // =========================================================================
    const typingElement = document.querySelector("#typing");

    if (typingElement && typeof Typed !== "undefined") {
        new Typed("#typing", {
            strings: [
                "Frontend Developer",
                "UI/UX Designer",
                "Web Developer"
            ],
            typeSpeed: 70,
            backSpeed: 40,
            backDelay: 1800,
            startDelay: 300,
            loop: true,
            smartBackspace: true
        });
    }

    // =========================================================================
    // 2. HEADER SCROLL & BACK TO TOP BUTTON
    // =========================================================================
    const header = document.querySelector("header");
    const floatingBackToTop = document.getElementById("floating-back-to-top");
    const footerBackToTop = document.getElementById("footer-back-to-top");

    function handleScrollState() {
        const scrollY = window.scrollY;

        // Sticky Header styling on scroll
        if (header) {
            if (scrollY > 40) {
                header.classList.add("header-scrolled");
            } else {
                header.classList.remove("header-scrolled");
            }
        }

        // Floating Back to Top Button visibility
        if (floatingBackToTop) {
            if (scrollY > 450) {
                floatingBackToTop.classList.add("show");
            } else {
                floatingBackToTop.classList.remove("show");
            }
        }
    }

    window.addEventListener("scroll", handleScrollState, { passive: true });
    handleScrollState(); // Initial check

    // Smooth scroll to top triggers
    function scrollToTop(e) {
        if (e) e.preventDefault();
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    }

    if (floatingBackToTop) {
        floatingBackToTop.addEventListener("click", scrollToTop);
    }
    if (footerBackToTop) {
        footerBackToTop.addEventListener("click", scrollToTop);
    }

    // =========================================================================
    // 3. RESPONSIVE MOBILE NAVIGATION DRAWER
    // =========================================================================
    const hamburgerBtn = document.getElementById("hamburger-btn");
    const navMenu = document.getElementById("nav-menu");
    const navLinks = document.querySelectorAll(".nav-link");

    function toggleMenu() {
        if (!hamburgerBtn || !navMenu) return;
        const isOpen = navMenu.classList.toggle("is-open");
        hamburgerBtn.classList.toggle("is-active", isOpen);
        hamburgerBtn.setAttribute("aria-expanded", isOpen ? "true" : "false");

        // Prevent body scroll when mobile menu is open
        if (isOpen) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "";
        }
    }

    function closeMenu() {
        if (!hamburgerBtn || !navMenu) return;
        navMenu.classList.remove("is-open");
        hamburgerBtn.classList.remove("is-active");
        hamburgerBtn.setAttribute("aria-expanded", "false");
        document.body.style.overflow = "";
    }

    if (hamburgerBtn && navMenu) {
        hamburgerBtn.addEventListener("click", toggleMenu);

        // Close menu when clicking nav links
        navLinks.forEach(link => {
            link.addEventListener("click", closeMenu);
        });

        // Close menu on click outside
        document.addEventListener("click", function (event) {
            if (
                navMenu.classList.contains("is-open") &&
                !navMenu.contains(event.target) &&
                !hamburgerBtn.contains(event.target)
            ) {
                closeMenu();
            }
        });

        // Close on Escape key
        document.addEventListener("keydown", function (event) {
            if (event.key === "Escape" && navMenu.classList.contains("is-open")) {
                closeMenu();
            }
        });
    }

    // =========================================================================
    // 4. ACTIVE NAVIGATION LINK ON SCROLL (IntersectionObserver)
    // =========================================================================
    const trackedSections = document.querySelectorAll("section[id]");

    if ("IntersectionObserver" in window && trackedSections.length > 0) {
        const observerOptions = {
            root: null,
            rootMargin: "-20% 0px -65% 0px",
            threshold: 0
        };

        const sectionObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const currentId = entry.target.getAttribute("id");
                    navLinks.forEach(link => {
                        const href = link.getAttribute("href");
                        if (href === `#${currentId}` || href === `index.html#${currentId}`) {
                            link.classList.add("active");
                        } else if (href.startsWith("#") || href.includes("index.html#")) {
                            link.classList.remove("active");
                        }
                    });
                }
            });
        }, observerOptions);

        trackedSections.forEach(section => {
            sectionObserver.observe(section);
        });
    }

    // =========================================================================
    // 5. SMOOTH SCROLLING FOR ANCHORS
    // =========================================================================
    document.querySelectorAll('a[href^="#"]').forEach(link => {
        link.addEventListener("click", function (event) {
            const targetId = this.getAttribute("href");
            if (!targetId || targetId === "#") return;

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                event.preventDefault();
                const headerOffset = 75;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: "smooth"
                });
            }
        });
    });

    // =========================================================================
    // 6. SCROLL REVEAL ANIMATIONS (IntersectionObserver)
    // =========================================================================
    const revealElements = document.querySelectorAll(".reveal-on-scroll");

    if ("IntersectionObserver" in window && revealElements.length > 0) {
        const revealObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("is-revealed");
                    observer.unobserve(entry.target);
                }
            });
        }, {
            root: null,
            threshold: 0.1,
            rootMargin: "0px 0px -40px 0px"
        });

        revealElements.forEach(el => revealObserver.observe(el));
    } else {
        // Fallback for browsers without IntersectionObserver
        revealElements.forEach(el => el.classList.add("is-revealed"));
    }

    // =========================================================================
    // 7. PROJECT DETAILS MODAL INTERACTION
    // =========================================================================
    const projectModal = document.getElementById("project-modal");
    const modalCloseBtn = document.getElementById("modal-close-btn");
    const modalImage = document.getElementById("modal-image");
    const modalCategory = document.getElementById("modal-category");
    const modalTitle = document.getElementById("modal-title");
    const modalDesc = document.getElementById("modal-desc");
    const modalTech = document.getElementById("modal-tech");
    const modalGithub = document.getElementById("modal-github");

    // Project data dictionary for instant details popup
    const projectDetailsData = {
        moneytrack: {
            title: "💰 MoneyTrack",
            category: "Web Application",
            image: "assets/css/images/moneytrack_project.png",
            desc: "Aplikasi manajemen keuangan berbasis web komprehensif yang dirancang untuk membantu pencatatan pemasukan, pengeluaran, pemantauan saldo harian/bulanan, visualisasi grafik analitik Chart.js, serta pembuatan laporan keuangan yang terstruktur.",
            tech: ["PHP", "MySQL", "JavaScript", "Chart.js", "Bootstrap", "CSS3"],
            github: "https://github.com/faridiajadeh-dotcom"
        },
        autocare: {
            title: "🚗 AutoCare",
            category: "Mobile Application",
            image: "assets/css/images/autocare_project.png",
            desc: "Aplikasi mobile modern untuk pemesanan servis kendaraan bermotor. Memungkinkan pengguna mengelola riwayat servis, jadwal booking bengkel, pemantauan status perbaikan secara berkala, dan integrasi database terpusat.",
            tech: ["React Native", "Expo", "Node.js", "Express.js", "MySQL"],
            github: "https://github.com/faridiajadeh-dotcom"
        },
        bacaruang: {
            title: "📚 BacaRuang",
            category: "Mobile Application",
            image: "assets/css/images/bacaruang_project.jpeg",
            desc: "Aplikasi perpustakaan digital interaktif yang menyajikan kemudahan eksplorasi buku, katalog digital, ringkasan dan detail buku, rak bacaan pengguna, serta pengalaman membaca yang nyaman langsung dari smartphone.",
            tech: ["React Native", "Expo Router", "Node.js", "MySQL", "REST API"],
            github: "https://github.com/faridiajadeh-dotcom"
        },
        attendance: {
            title: "📋 Employee Attendance",
            category: "Web Application",
            image: "assets/css/images/project2.png",
            desc: "Sistem absensi karyawan digital berbasis web dengan dashboard interaktif, pengelolaan master data pegawai, tracking kehadiran, serta pembuatan rekapitulasi presensi otomatis untuk efisiensi operasional manajemen.",
            tech: ["HTML5", "CSS3", "PHP", "MySQL", "JavaScript"],
            github: "https://github.com/faridiajadeh-dotcom"
        },

        sipadu: {
            title: "🏛️ SIPADU Kecamatan",
            category: "Web Application",
            image: "assets/css/images/sipadu.png",
            desc: "Sistem Pelayanan Administrasi Terpadu berbasis web yang dikembangkan untuk membantu digitalisasi pelayanan administrasi kecamatan. Aplikasi ini menggunakan pendekatan Object-Oriented Programming (OOP) dengan Django sebagai framework backend dan PostgreSQL sebagai database.",
            tech: ["Python", "Django", "PostgreSQL", "OOP"],
            github: "https://github.com/faridiajadeh-dotcom"
        },

        gesture: {
            title: "🤖 Hand Gesture Recognition",
            category: "Computer Vision & AI",
            image: "assets/css/images/project3.png",
            desc: "Aplikasi Computer Vision cerdas berbasis Python yang mampu mendeteksi dan mengidentifikasi gesture gerakan tangan secara real-time melalui kamera webcam menggunakan OpenCV dan MediaPipe, dilengkapi modul Text-to-Speech (TTS) untuk sintesis suara otomatis.",
            tech: ["Python", "OpenCV", "MediaPipe", "NumPy", "pyttsx3"],
            github: "https://github.com/faridiajadeh-dotcom"
        }
    };

    function openProjectModal(projectId) {
        const data = projectDetailsData[projectId];
        if (!data || !projectModal) return;

        if (modalImage) modalImage.src = data.image;
        if (modalCategory) modalCategory.textContent = data.category;
        if (modalTitle) modalTitle.textContent = data.title;
        if (modalDesc) modalDesc.textContent = data.desc;
        if (modalGithub) modalGithub.href = data.github;

        if (modalTech) {
            modalTech.innerHTML = "";
            data.tech.forEach(t => {
                const badge = document.createElement("span");
                badge.className = "tech-badge";
                badge.textContent = t;
                modalTech.appendChild(badge);
            });
        }

        projectModal.classList.add("active");
        document.body.style.overflow = "hidden";
    }

    function closeProjectModal() {
        if (!projectModal) return;
        projectModal.classList.remove("active");
        document.body.style.overflow = "";
    }

    document.querySelectorAll("[data-project-trigger]").forEach(btn => {
        btn.addEventListener("click", function (e) {
            e.preventDefault();
            const projectId = this.getAttribute("data-project-trigger");
            openProjectModal(projectId);
        });
    });

    if (modalCloseBtn) {
        modalCloseBtn.addEventListener("click", closeProjectModal);
    }

    if (projectModal) {
        projectModal.addEventListener("click", function (e) {
            if (e.target === projectModal) {
                closeProjectModal();
            }
        });

        document.addEventListener("keydown", function (e) {
            if (e.key === "Escape" && projectModal.classList.contains("active")) {
                closeProjectModal();
            }
        });
    }

    // =========================================================================
    // 8. CONTACT FORM - EMAILJS INTEGRATION
    // =========================================================================
    const contactForm = document.getElementById("contact-form");
    const formStatus = document.getElementById("form-status");
    const sendButton = document.getElementById("send-btn");

    // EXACT EMAILJS CONFIGURATION (PRESERVED)
    const EMAILJS_SERVICE_ID = "service_djr0giq";
    const EMAILJS_TEMPLATE_ID = "template_yfdoe85";
    const EMAILJS_PUBLIC_KEY = "VPQtqaPTVqgPnhz63";

    if (typeof emailjs !== "undefined") {
        emailjs.init({
            publicKey: EMAILJS_PUBLIC_KEY
        });
    }

    function updateFormStatus(type, message, iconClass) {
        if (!formStatus) return;

        formStatus.className = `form-status status-${type}`;
        formStatus.innerHTML = `<i class="${iconClass}"></i> <span>${message}</span>`;
        formStatus.style.display = "flex";
    }

    if (contactForm && sendButton && formStatus) {
        contactForm.addEventListener("submit", async function (event) {
            // Prevent page reload / navigation
            event.preventDefault();
            event.stopPropagation();

            const nama = contactForm.elements["name"] ? contactForm.elements["name"].value.trim() : "";
            const email = contactForm.elements["email"] ? contactForm.elements["email"].value.trim() : "";
            const subject = contactForm.elements["subject"] ? contactForm.elements["subject"].value.trim() : "";
            const pesan = contactForm.elements["message"] ? contactForm.elements["message"].value.trim() : "";

            // Validation
            if (!nama || !email || !subject || !pesan) {
                updateFormStatus("error", "Mohon lengkapi seluruh kolom formulir.", "fas fa-circle-exclamation");
                return;
            }

            // Anti-spam Honeypot check
            const honeypot = contactForm.querySelector('[name="_honey"]');
            if (honeypot && honeypot.value.trim() !== "") {
                return;
            }

            // Check EmailJS availability
            if (typeof emailjs === "undefined") {
                updateFormStatus(
                    "error",
                    "Layanan EmailJS belum termuat. Silakan periksa koneksi internet Anda.",
                    "fas fa-triangle-exclamation"
                );
                return;
            }

            // UI Loading state
            sendButton.disabled = true;
            const originalButtonHtml = sendButton.innerHTML;
            sendButton.innerHTML = `<i class="fas fa-spinner fa-spin"></i> <span>Mengirim...</span>`;
            updateFormStatus("loading", "Sedang mengirim pesan Anda...", "fas fa-spinner fa-spin");

            try {
                await emailjs.send(
                    EMAILJS_SERVICE_ID,
                    EMAILJS_TEMPLATE_ID,
                    {
                        from_name: nama,
                        from_email: email,
                        subject: subject,
                        message: pesan
                    }
                );

                updateFormStatus(
                    "success",
                    "Pesan berhasil dikirim! Terima kasih sudah menghubungi saya, saya akan segera merespons.",
                    "fas fa-circle-check"
                );

                contactForm.reset();

            } catch (error) {
                console.error("EmailJS Error:", error);
                updateFormStatus(
                    "error",
                    "Pesan gagal dikirim. Silakan hubungi langsung melalui email faridiajadeh@gmail.com.",
                    "fas fa-circle-xmark"
                );
            } finally {
                sendButton.disabled = false;
                sendButton.innerHTML = originalButtonHtml;
            }
        });
    }

    // =========================================================================
    // 9. HERO SECTION LIGHTNING ANIMATION EFFECT
    // =========================================================================
    function initHeroLightning() {
        const canvas = document.getElementById("lightning-canvas");
        const wrapper = document.getElementById("profile-card-wrapper");
        if (!canvas || !wrapper) return;

        // Respect user's motion preferences
        const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
        if (motionQuery && motionQuery.matches) return;

        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        let width = 0;
        let height = 0;
        let dpr = 1;
        const pad = 40; // padding around the profile card

        function resizeCanvas() {
            const rect = wrapper.getBoundingClientRect();
            dpr = Math.min(window.devicePixelRatio || 1, 2);
            width = rect.width + pad * 2;
            height = rect.height + pad * 2;

            canvas.width = Math.round(width * dpr);
            canvas.height = Math.round(height * dpr);
            canvas.style.width = width + "px";
            canvas.style.height = height + "px";

            ctx.setTransform(1, 0, 0, 1, 0, 0);
            ctx.scale(dpr, dpr);
        }

        resizeCanvas();
        window.addEventListener("resize", resizeCanvas, { passive: true });

        // Recursive lightning bolt generator (Midpoint displacement with fractal branching)
        function generateBolt(x1, y1, x2, y2, displacement, minDisp, branches) {
            function subdivide(p1, p2, disp) {
                const dx = p2.x - p1.x;
                const dy = p2.y - p1.y;
                const dist = Math.hypot(dx, dy);

                if (dist < 10 || disp < minDisp) {
                    return [p1, p2];
                }

                const midX = (p1.x + p2.x) / 2;
                const midY = (p1.y + p2.y) / 2;

                // Perpendicular vector for realistic electric jitter
                const normalX = -dy / dist;
                const normalY = dx / dist;

                const offset = (Math.random() - 0.5) * disp;
                const mid = {
                    x: midX + normalX * offset,
                    y: midY + normalY * offset
                };

                // Organic branching (35% probability on prominent nodes)
                if (branches && Math.random() < 0.38 && disp > 10) {
                    const branchSign = Math.random() > 0.5 ? 1 : -1;
                    const branchAngle = Math.atan2(dy, dx) + branchSign * (0.35 + Math.random() * 0.45);
                    const branchLen = dist * (0.3 + Math.random() * 0.35);
                    const bx = mid.x + Math.cos(branchAngle) * branchLen;
                    const by = mid.y + Math.sin(branchAngle) * branchLen;

                    branches.push(generateBolt(mid.x, mid.y, bx, by, disp * 0.5, 3, null));
                }

                const left = subdivide(p1, mid, disp * 0.55);
                const right = subdivide(mid, p2, disp * 0.55);
                return left.slice(0, -1).concat(right);
            }

            return {
                main: subdivide({ x: x1, y: y1 }, { x: x2, y: y2 }, displacement),
                branches: branches || []
            };
        }

        // Draw lightning path with layered neon glow (cyan bloom + electric white core)
        function renderPath(points, alpha, lineWidth) {
            if (!points || points.length < 2) return;

            ctx.save();
            ctx.beginPath();
            ctx.moveTo(points[0].x, points[0].y);
            for (let i = 1; i < points.length; i++) {
                ctx.lineTo(points[i].x, points[i].y);
            }

            // Layer 1: Outer electric blue / cyan glow bloom
            ctx.strokeStyle = `rgba(0, 212, 255, ${0.75 * alpha})`;
            ctx.lineWidth = lineWidth * 2.4;
            ctx.shadowColor = "#00D4FF";
            ctx.shadowBlur = 18;
            ctx.lineCap = "round";
            ctx.lineJoin = "round";
            ctx.stroke();

            // Layer 2: Inner hot-white core
            ctx.strokeStyle = `rgba(255, 255, 255, ${0.95 * alpha})`;
            ctx.lineWidth = lineWidth;
            ctx.shadowColor = "#E0F7FF";
            ctx.shadowBlur = 6;
            ctx.stroke();

            ctx.restore();
        }

        function drawBolt(bolt, alpha) {
            renderPath(bolt.main, alpha, 1.4);
            if (bolt.branches) {
                bolt.branches.forEach(b => {
                    renderPath(b.main, alpha * 0.7, 0.9);
                });
            }
        }

        // Generate strategic strike anchor points along card frame & corners
        function getStrikeAnchors() {
            const cardW = width - pad * 2;
            const cardH = height - pad * 2;
            const cornerR = 28;

            const corners = {
                tl: { x: pad + cornerR, y: pad },
                tr: { x: pad + cardW - cornerR, y: pad },
                rt: { x: pad + cardW, y: pad + cornerR },
                rb: { x: pad + cardW, y: pad + cardH - cornerR },
                br: { x: pad + cardW - cornerR, y: pad + cardH },
                bl: { x: pad + cornerR, y: pad + cardH },
                lb: { x: pad, y: pad + cardH - cornerR },
                lt: { x: pad, y: pad + cornerR }
            };

            const strikePatterns = [
                // Top edge arc across upper frame
                () => ({
                    start: { x: corners.tl.x + Math.random() * 30, y: pad + Math.random() * 4 },
                    end: { x: corners.tr.x - Math.random() * 40, y: pad + Math.random() * 6 },
                    disp: 25
                }),
                // Top-Right corner outward discharge
                () => ({
                    start: { x: corners.tr.x - 30, y: pad },
                    end: { x: pad + cardW + 15 + Math.random() * 18, y: pad - 15 - Math.random() * 15 },
                    disp: 30
                }),
                // Right edge perimeter arc
                () => ({
                    start: { x: pad + cardW, y: corners.rt.y + Math.random() * 40 },
                    end: { x: pad + cardW, y: corners.rb.y - Math.random() * 50 },
                    disp: 28
                }),
                // Bottom-Right corner arc
                () => ({
                    start: { x: pad + cardW, y: corners.rb.y - 30 },
                    end: { x: corners.br.x - 20, y: pad + cardH },
                    disp: 25
                }),
                // Top-Left corner outward discharge
                () => ({
                    start: { x: corners.tl.x + 20, y: pad },
                    end: { x: pad - 15 - Math.random() * 18, y: pad - 15 - Math.random() * 15 },
                    disp: 30
                }),
                // Left edge perimeter arc
                () => ({
                    start: { x: pad, y: corners.lt.y + Math.random() * 50 },
                    end: { x: pad, y: corners.lb.y - Math.random() * 50 },
                    disp: 26
                }),
                // Bottom-Left corner discharge into space
                () => ({
                    start: { x: corners.bl.x + 30, y: pad + cardH },
                    end: { x: pad - 15 - Math.random() * 15, y: pad + cardH + 15 + Math.random() * 12 },
                    disp: 28
                }),
                // Top-left shoulder bridge arc
                () => ({
                    start: { x: pad - 6, y: corners.lt.y + 12 },
                    end: { x: corners.tl.x + 65, y: pad - 6 },
                    disp: 26
                })
            ];

            const pattern = strikePatterns[Math.floor(Math.random() * strikePatterns.length)];
            return pattern();
        }

        let isStriking = false;

        function triggerStrike(isFollowUp) {
            if (isStriking) return;
            if (document.hidden) {
                scheduleNextStrike();
                return;
            }

            isStriking = true;

            const anchor = getStrikeAnchors();
            const branches = [];
            let currentBolt = generateBolt(
                anchor.start.x,
                anchor.start.y,
                anchor.end.x,
                anchor.end.y,
                anchor.disp,
                4,
                branches
            );

            // Activate screen glow and card illumination
            wrapper.classList.add("lightning-active");

            // Multi-flicker return strokes simulating authentic atmospheric lightning
            const flickerFrames = [
                { delay: 0, alpha: 1.0, regenerate: false },
                { delay: 35, alpha: 0.15, regenerate: false },
                { delay: 65, alpha: 0.9, regenerate: true },
                { delay: 110, alpha: 0.2, regenerate: false },
                { delay: 140, alpha: 0.55, regenerate: true },
                { delay: 190, alpha: 0.0, regenerate: false }
            ];

            flickerFrames.forEach(frame => {
                setTimeout(() => {
                    ctx.clearRect(0, 0, width, height);

                    if (frame.alpha > 0) {
                        if (frame.regenerate) {
                            const newBranches = [];
                            currentBolt = generateBolt(
                                anchor.start.x,
                                anchor.start.y,
                                anchor.end.x,
                                anchor.end.y,
                                anchor.disp * 0.85,
                                4,
                                newBranches
                            );
                        }
                        drawBolt(currentBolt, frame.alpha);
                    } else {
                        // End of strike sequence
                        wrapper.classList.remove("lightning-active");
                        isStriking = false;

                        // 26% probability of rapid secondary double strike
                        if (!isFollowUp && Math.random() < 0.26) {
                            setTimeout(() => {
                                triggerStrike(true);
                            }, 180 + Math.random() * 140);
                        } else {
                            scheduleNextStrike();
                        }
                    }
                }, frame.delay);
            });
        }

        function scheduleNextStrike() {
            // Natural dynamic interval between 2.6s and 5.2s
            const delay = Math.random() * 2600 + 2600;
            setTimeout(() => {
                triggerStrike(false);
            }, delay);
        }

        // Trigger first strike shortly after page load
        setTimeout(() => {
            triggerStrike(false);
        }, 1200);
    }

    // Initialize lightning animation
    initHeroLightning();

});
