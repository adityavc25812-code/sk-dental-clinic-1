/**
 * SK Dental Clinic Website - Interactive Functionality
 * Author: Antigravity AI
 */

document.addEventListener('DOMContentLoaded', () => {

    /* ==========================================
       1. LIVE CLINIC OPEN/CLOSED STATUS INDICATOR
       ========================================== */
    function updateClinicStatus() {
        const statusDotHeader = document.getElementById('status-dot');
        const statusTextHeader = document.getElementById('status-text');
        const statusDotFooter = document.getElementById('footer-status-dot');
        const statusTextFooter = document.getElementById('footer-status-text');

        if (!statusDotHeader || !statusTextHeader) return;

        // Current Indian Local Time (or system local time)
        const now = new Date();
        const day = now.getDay(); // 0: Sunday, 1: Monday, ..., 6: Saturday
        const hour = now.getHours();
        const minute = now.getMinutes();

        // Clinic Hours: Monday (1) to Saturday (6) from 9:00 AM to 7:00 PM (09:00 to 19:00)
        let isOpen = false;

        if (day >= 1 && day <= 6) {
            const timeInMinutes = hour * 60 + minute;
            const openTimeInMinutes = 9 * 60; // 9:00 AM
            const closeTimeInMinutes = 19 * 60; // 7:00 PM
            
            if (timeInMinutes >= openTimeInMinutes && timeInMinutes < closeTimeInMinutes) {
                isOpen = true;
            }
        }

        if (isOpen) {
            // Header Indicator
            statusDotHeader.className = 'status-dot green';
            statusTextHeader.textContent = 'Open Now';
            // Footer Indicator
            if (statusDotFooter) statusDotFooter.className = 'status-dot green';
            if (statusTextFooter) statusTextFooter.textContent = 'Clinic is Open Now';
        } else {
            // Header Indicator
            statusDotHeader.className = 'status-dot red';
            statusTextHeader.textContent = 'Closed Now';
            // Footer Indicator
            if (statusDotFooter) statusDotFooter.className = 'status-dot red';
            if (statusTextFooter) {
                if (day === 0) {
                    statusTextFooter.textContent = 'Closed Today (Sunday)';
                } else {
                    statusTextFooter.textContent = 'Clinic is Closed Now';
                }
            }
        }
    }

    // Run immediately and update every minute
    updateClinicStatus();
    setInterval(updateClinicStatus, 60000);


    /* ==========================================
       2. NAVIGATION HEADER BEHAVIORS
       ========================================== */
    const header = document.getElementById('site-header');
    const mobileNavToggle = document.getElementById('mobile-nav-toggle');
    const mainNav = document.getElementById('main-nav');
    const navLinks = document.querySelectorAll('.nav-link');

    // Scroll shrinkage
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
        highlightActiveLink();
    });

    // Mobile Hamburger Toggle
    if (mobileNavToggle && mainNav) {
        mobileNavToggle.addEventListener('click', () => {
            mainNav.classList.toggle('active');
            mobileNavToggle.classList.toggle('open');
            // Toggle hamburger icon animation
            const spans = mobileNavToggle.querySelectorAll('span');
            if (mobileNavToggle.classList.contains('open')) {
                spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
                spans[1].style.opacity = '0';
                spans[2].style.transform = 'rotate(-45deg) translate(6px, -6px)';
            } else {
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            }
        });
    }

    // Close mobile nav when link is clicked
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (mainNav.classList.contains('active')) {
                mainNav.classList.remove('active');
                mobileNavToggle.classList.remove('open');
                const spans = mobileNavToggle.querySelectorAll('span');
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            }
        });
    });

    // Active Section Highlight on scroll
    const sections = document.querySelectorAll('section');
    function highlightActiveLink() {
        let scrollPos = window.scrollY + 120; // offset for sticky header

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');

            if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }


    /* ==========================================
       3. SERVICES DETAIL MODALS
       ========================================== */
    const serviceCards = document.querySelectorAll('.service-card');
    const serviceModal = document.getElementById('service-modal');
    const modalClose = document.querySelector('.modal-close');
    const modalOverlay = document.querySelector('.modal-overlay');
    const modalBodyContent = document.getElementById('modal-body-content');

    const serviceData = {
        preventive: {
            title: "Preventive Care",
            tag: "Protect & Maintain",
            description: "Good oral health begins with prevention. Our dental team performs gentle scaling, digital dental diagnostic imaging, and precise cleanings to safeguard your teeth and gums from long-term disease.",
            listTitle: "What is included:",
            list: [
                "Comprehensive visual and digital checkups",
                "Advanced ultrasonic scaling & polishing (teeth cleaning)",
                "Fluoride treatments for decay protection",
                "Fissure sealants for kids and teenagers",
                "Early gum health check and pocket measurements"
            ]
        },
        cosmetic: {
            title: "Cosmetic & Smile Makeover",
            tag: "Artistry & Confidence",
            description: "Unhappy with your smile aesthetics? We provide tailored cosmetic procedures to correct alignment, shade, spacing, and chipping.",
            listTitle: "Popular options:",
            list: [
                "Advanced laser teeth whitening (in-office & take-home kits)",
                "Custom porcelain and composite veneers",
                "Tooth-colored composite bonding",
                "Gum contouring for gummy smiles",
                "Full smile design modeling"
            ]
        },
        implants: {
            title: "Dental Implants",
            tag: "Permanent Restoration",
            description: "Missing teeth can impact chewing, speech, and jaw structure. Dental implants act as artificial roots, fully anchoring custom crowns that look, feel, and function like real teeth.",
            listTitle: "Advantages of our MDS Implant service:",
            list: [
                "Highly biocompatible titanium/zirconium posts",
                "Fully guided digital implant placement (minimum discomfort)",
                "Single-day implants & full-mouth arches (All-on-4 / All-on-6)",
                "Bone grafting and sinus lifts where necessary",
                "Decades-long durability with appropriate care"
            ]
        },
        orthodontics: {
            title: "Orthodontics & Aligners",
            tag: "Precision Alignment",
            description: "Correct crooked, crowded, or gapped teeth at any age. We offer modern ceramic/metal braces alongside cutting-edge clear aligners (Invisalign) for discreet adjustments.",
            listTitle: "Treatment options:",
            list: [
                "Clear, removable invisible aligners (Invisalign)",
                "Self-ligating and aesthetic ceramic braces",
                "Traditional steel orthodontic braces",
                "Retainers and minor space maintainers",
                "Digital 3D smile path mapping before starting"
            ]
        },
        pediatric: {
            title: "Pediatric Dentistry",
            tag: "Gentle Kids Care",
            description: "Kids deserve friendly dental encounters to avoid lifetime anxiety. Our specialized team creates a light-hearted, stress-free atmosphere to monitor and treat early development.",
            listTitle: "Children's services:",
            list: [
                "Anxiety-free clinical space & kids-first approach",
                "Mild milk tooth restorations & root canal (pulpectomy)",
                "Fluoride protective varnishes & teeth sealants",
                "Habit correction guides (thumb sucking, tongue thrusting)",
                "Kids dental emergency support"
            ]
        },
        emergency: {
            title: "Emergency Care",
            tag: "Immediate Relief",
            description: "Severe dental pain or physical accidents require instant clinical attention. We offer same-day priority appointments to resolve infections, trauma, and alleviate acute pain.",
            listTitle: "Emergency treatments:",
            list: [
                "Immediate toothache relief & root canal initiation",
                "Restoring cracked, broken, or knocked-out teeth",
                "Management of dental abscess or facial swelling",
                "Wisdom tooth pain emergency treatment",
                "Loose crown or bridge repairs"
            ]
        }
    };

    function openModal(serviceKey) {
        const data = serviceData[serviceKey];
        if (!data) return;

        let listHTML = '';
        data.list.forEach(item => {
            listHTML += `<li>${item}</li>`;
        });

        modalBodyContent.innerHTML = `
            <span class="section-tag">${data.tag}</span>
            <h3>${data.title}</h3>
            <p>${data.description}</p>
            <h4 class="modal-list-title">${data.listTitle}</h4>
            <ul class="modal-list">
                ${listHTML}
            </ul>
            <a href="#booking" class="btn btn-primary btn-sm modal-cta-btn">Book appointment for this</a>
        `;

        serviceModal.classList.add('active');
        serviceModal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';

        // Set up click on modal CTA to close modal
        const modalCta = modalBodyContent.querySelector('.modal-cta-btn');
        if (modalCta) {
            modalCta.addEventListener('click', () => {
                closeModal();
                // If pre-filling is needed
                const serviceRadio = document.querySelector(`input[name="booking-service"][value="${serviceKey}"]`);
                if (serviceRadio) {
                    serviceRadio.checked = true;
                }
            });
        }
    }

    function closeModal() {
        serviceModal.classList.remove('active');
        serviceModal.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = 'auto';
    }

    serviceCards.forEach(card => {
        const learnBtn = card.querySelector('.learn-more-btn');
        const serviceKey = card.getAttribute('data-service');
        
        // Open modal on clicking card content or button
        card.addEventListener('click', (e) => {
            // Prevent triggering modal if clicking links inside (e.g. if we have other actions)
            if (e.target.tagName !== 'A') {
                openModal(serviceKey);
            }
        });
    });

    if (modalClose) modalClose.addEventListener('click', closeModal);
    if (modalOverlay) modalOverlay.addEventListener('click', closeModal);

    // Esc Key closes modal
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && serviceModal.classList.contains('active')) {
            closeModal();
        }
    });


    /* ==========================================
       4. INTERACTIVE SMILE ASSESSMENT QUIZ
       ========================================== */
    const quizState = {
        currentStep: 1,
        totalSteps: 3,
        answers: {}
    };

    const quizBox = document.getElementById('quiz-box');
    const quizProgressBar = document.getElementById('quiz-progress-bar');
    const quizStepCounter = document.getElementById('quiz-step-counter');
    const quizSteps = document.querySelectorAll('.quiz-step');
    
    // Back navigation buttons
    const prevBtn2 = document.getElementById('quiz-prev-2');
    const prevBtn3 = document.getElementById('quiz-prev-3');
    const restartQuizBtn = document.getElementById('quiz-restart');
    const quizBookShortcutBtn = document.getElementById('quiz-book-shortcut');

    let recommendedServiceKey = 'preventive'; // Default recommendation

    function selectQuizOption(step, answerValue) {
        quizState.answers[step] = answerValue;
        
        if (step < quizState.totalSteps) {
            goToQuizStep(step + 1);
        } else {
            calculateAndShowResult();
        }
    }

    function goToQuizStep(step) {
        quizState.currentStep = step;
        
        // Update DOM
        quizSteps.forEach(el => el.classList.remove('active'));
        
        if (step <= quizState.totalSteps) {
            document.getElementById(`quiz-step-${step}`).classList.add('active');
            quizStepCounter.textContent = `Step ${step} of ${quizState.totalSteps}`;
            // Update progress bar
            const percent = ((step - 1) / quizState.totalSteps) * 100 + 10;
            quizProgressBar.style.width = `${percent}%`;
        } else {
            // Result screen
            document.getElementById('quiz-result').classList.add('active');
            quizStepCounter.textContent = `Completed`;
            quizProgressBar.style.width = `100%`;
        }
    }

    // Attach click handlers to option buttons
    const quizOptionButtons = document.querySelectorAll('.quiz-option-btn');
    quizOptionButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const parentStepId = btn.closest('.quiz-step').id;
            const stepNum = parseInt(parentStepId.replace('quiz-step-', ''));
            const answer = btn.getAttribute('data-answer');
            selectQuizOption(stepNum, answer);
        });
    });

    if (prevBtn2) prevBtn2.addEventListener('click', () => goToQuizStep(1));
    if (prevBtn3) prevBtn3.addEventListener('click', () => goToQuizStep(2));
    if (restartQuizBtn) {
        restartQuizBtn.addEventListener('click', () => {
            quizState.answers = {};
            goToQuizStep(1);
        });
    }

    function calculateAndShowResult() {
        const concern = quizState.answers[1];
        const lastCheckup = quizState.answers[2];
        const painState = quizState.answers[3];

        let resultTitle = "";
        let resultText = "";
        let recKey = "preventive";

        // Logic routing
        if (painState === 'sharp' || concern === 'pain') {
            recKey = 'emergency';
            resultTitle = "Urgent Dental Assessment Recommended";
            resultText = "Our analysis suggests you need quick clinical support to check and treat root canal issues, infection, or structural damage. We highly recommend booking an emergency diagnostic checkup today.";
        } else if (concern === 'whitening') {
            recKey = 'cosmetic';
            resultTitle = "Cosmetic Smile Refresh Plan";
            resultText = "Your primary interest lies in improving smile brightness. Dr. SK recommends our advanced laser whitening treatment or premium porcelain veneers for direct transformation.";
        } else if (concern === 'aligning') {
            recKey = 'orthodontics';
            resultTitle = "Orthodontic & Clear Aligner Consultation";
            resultText = "Based on your alignment goals, clear invisible aligners (Invisalign) or self-ligating braces would be ideal to reshape your teeth spacing and bite profile comfortably.";
        } else if (concern === 'implants') {
            recKey = 'implants';
            resultTitle = "Dental Implant Restoration Review";
            resultText = "Replacing missing teeth keeps surrounding bone structure healthy. Dr. SK suggests evaluating digital guided dental implants for a strong, lifelong restored smile.";
        } else {
            // General scaling & checkup
            recKey = 'preventive';
            resultTitle = "Preventive Care & Hygiene Tracker";
            if (lastCheckup === 'none' || lastCheckup === 'long') {
                resultText = "It has been over a year since your last scaling checkup. Plaque buildup can affect gum stability. We recommend a dental scaling, polish, and decay evaluation.";
            } else {
                resultText = "Great job maintaining routine dental checkups! We suggest keeping up with your 6-month hygiene visits for professional tartar cleaning.";
            }
        }

        recommendedServiceKey = recKey;

        // Render recommended card content
        const serviceInfo = serviceData[recKey];
        const recCardContainer = document.getElementById('quiz-recommended-service');
        if (recCardContainer && serviceInfo) {
            recCardContainer.innerHTML = `
                <h4>🏥 Recommended Treatment: ${serviceInfo.title}</h4>
                <p>${serviceInfo.description}</p>
            `;
        }

        const resTitleEl = document.getElementById('quiz-result-title');
        const resTextEl = document.getElementById('quiz-result-text');
        if (resTitleEl) resTitleEl.textContent = resultTitle;
        if (resTextEl) resTextEl.textContent = resultText;

        goToQuizStep(4); // Trigger result pane
    }

    // Quiz Book Button Shortcut
    if (quizBookShortcutBtn) {
        quizBookShortcutBtn.addEventListener('click', () => {
            const serviceRadio = document.querySelector(`input[name="booking-service"][value="${recommendedServiceKey}"]`);
            if (serviceRadio) {
                serviceRadio.checked = true;
            }
            // Update booking wizard UI to show selected service in active state
            updateBookingWizardServiceUI();
            
            // Scroll to Booking Form
            const bookingSection = document.getElementById('booking');
            if (bookingSection) {
                bookingSection.scrollIntoView({ behavior: 'smooth' });
            }
        });
    }

    function updateBookingWizardServiceUI() {
        // Just trigger standard visual update of radio selects
        const checkedInput = document.querySelector('input[name="booking-service"]:checked');
        if (checkedInput) {
            // Nothing special needed as native checked state styling is handled in CSS, 
            // but we can ensure we move wizard step to date step (optional)
        }
    }


    /* ==========================================
       5. MULTI-STEP APPOINTMENT BOOKING WIZARD
       ========================================== */
    const bookingForm = document.getElementById('appointment-form');
    const wizardPanes = document.querySelectorAll('.wizard-pane');
    const wizardNodes = document.querySelectorAll('.wizard-step-node');
    const wizardTitle = document.getElementById('wizard-step-title');
    const successPane = document.getElementById('wizard-success');

    // Controls
    const btnNext1 = document.getElementById('wizard-next-1');
    const btnNext2 = document.getElementById('wizard-next-2');
    const btnPrev2 = document.getElementById('wizard-prev-2-btn');
    const btnPrev3 = document.getElementById('wizard-prev-3-btn');
    const btnResetWizard = document.getElementById('wizard-reset-btn');

    let currentWizardStep = 1;

    // Set minimum date picker to tomorrow
    const dateInput = document.getElementById('booking-date');
    if (dateInput) {
        const tomorrow = new Date();
        tomorrow.setDate(tomorrow.getDate() + 1);
        const yyyy = tomorrow.getFullYear();
        const mm = String(tomorrow.getMonth() + 1).padStart(2, '0');
        const dd = String(tomorrow.getDate()).padStart(2, '0');
        dateInput.min = `${yyyy}-${mm}-${dd}`;
        dateInput.value = `${yyyy}-${mm}-${dd}`; // default
    }

    function showWizardStep(step) {
        currentWizardStep = step;
        
        // Hide all panes
        wizardPanes.forEach(pane => pane.classList.remove('active'));
        successPane.classList.remove('active');
        
        // Active panel
        document.getElementById(`wizard-pane-${step}`).classList.add('active');
        
        // Update Header Nodes
        wizardNodes.forEach((node, idx) => {
            const nodeNum = idx + 1;
            node.className = 'wizard-step-node';
            if (nodeNum === step) {
                node.classList.add('active');
            } else if (nodeNum < step) {
                node.classList.add('completed');
                node.textContent = '✓';
            } else {
                node.textContent = nodeNum;
            }
        });

        // Step Title
        if (step === 1) wizardTitle.textContent = "Select Treatment";
        if (step === 2) wizardTitle.textContent = "Choose Date & Time";
        if (step === 3) wizardTitle.textContent = "Your Contact Details";
    }

    if (btnNext1) {
        btnNext1.addEventListener('click', () => {
            showWizardStep(2);
        });
    }

    if (btnPrev2) {
        btnPrev2.addEventListener('click', () => {
            showWizardStep(1);
        });
    }

    if (btnNext2) {
        btnNext2.addEventListener('click', () => {
            if (validateStep2()) {
                showWizardStep(3);
            }
        });
    }

    if (btnPrev3) {
        btnPrev3.addEventListener('click', () => {
            showWizardStep(2);
        });
    }

    // Validations
    function validateStep2() {
        const dateVal = dateInput.value;
        const errDate = document.getElementById('err-date');
        const grpDate = dateInput.closest('.form-group');

        if (!dateVal) {
            grpDate.classList.add('has-error');
            errDate.style.display = 'block';
            return false;
        }

        const selectedDate = new Date(dateVal);
        const today = new Date();
        today.setHours(0,0,0,0);

        if (selectedDate <= today) {
            grpDate.classList.add('has-error');
            errDate.textContent = "Appointments must be booked for future dates only.";
            errDate.style.display = 'block';
            return false;
        }

        // Clear error
        grpDate.classList.remove('has-error');
        errDate.style.display = 'none';
        return true;
    }

    function validateStep3() {
        let isValid = true;
        
        const nameInput = document.getElementById('booking-name');
        const phoneInput = document.getElementById('booking-phone');
        const emailInput = document.getElementById('booking-email');

        // Name
        const grpName = nameInput.closest('.form-group');
        const errName = document.getElementById('err-name');
        if (!nameInput.value || nameInput.value.trim().length < 3) {
            grpName.classList.add('has-error');
            errName.style.display = 'block';
            isValid = false;
        } else {
            grpName.classList.remove('has-error');
            errName.style.display = 'none';
        }

        // Phone: 10 digit validation
        const grpPhone = phoneInput.closest('.form-group');
        const errPhone = document.getElementById('err-phone');
        const phoneRegex = /^[6-9]\d{9}$/;
        if (!phoneRegex.test(phoneInput.value.trim())) {
            grpPhone.classList.add('has-error');
            errPhone.style.display = 'block';
            isValid = false;
        } else {
            grpPhone.classList.remove('has-error');
            errPhone.style.display = 'none';
        }

        // Email
        const grpEmail = emailInput.closest('.form-group');
        const errEmail = document.getElementById('err-email');
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(emailInput.value.trim())) {
            grpEmail.classList.add('has-error');
            errEmail.style.display = 'block';
            isValid = false;
        } else {
            grpEmail.classList.remove('has-error');
            errEmail.style.display = 'none';
        }

        return isValid;
    }

    // Live validation removals on input
    if (dateInput) {
        dateInput.addEventListener('input', () => {
            dateInput.closest('.form-group').classList.remove('has-error');
            document.getElementById('err-date').style.display = 'none';
        });
    }

    const nameInput = document.getElementById('booking-name');
    if (nameInput) {
        nameInput.addEventListener('input', () => {
            nameInput.closest('.form-group').classList.remove('has-error');
            document.getElementById('err-name').style.display = 'none';
        });
    }

    const phoneInput = document.getElementById('booking-phone');
    if (phoneInput) {
        phoneInput.addEventListener('input', () => {
            phoneInput.closest('.form-group').classList.remove('has-error');
            document.getElementById('err-phone').style.display = 'none';
        });
    }

    const emailInput = document.getElementById('booking-email');
    if (emailInput) {
        emailInput.addEventListener('input', () => {
            emailInput.closest('.form-group').classList.remove('has-error');
            document.getElementById('err-email').style.display = 'none';
        });
    }

    // Submit handler
    if (bookingForm) {
        bookingForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            if (validateStep3()) {
                // Collect Form Data
                const name = nameInput.value;
                const serviceKey = document.querySelector('input[name="booking-service"]:checked').value;
                const serviceInfo = serviceData[serviceKey];
                const date = dateInput.value;
                const time = document.querySelector('input[name="booking-time"]:checked').value;

                // Format Date nicely
                const d = new Date(date);
                const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
                const formattedDate = d.toLocaleDateString('en-US', options);

                // Update receipt summaries
                document.getElementById('summary-name').textContent = name;
                document.getElementById('summary-service').textContent = serviceInfo ? serviceInfo.title : serviceKey;
                document.getElementById('summary-datetime').textContent = `${formattedDate} at ${time}`;

                // Hide form elements, show success
                wizardPanes.forEach(pane => pane.classList.remove('active'));
                document.querySelector('.wizard-header').style.display = 'none';
                successPane.classList.add('active');
            }
        });
    }

    // Reset Wizard
    if (btnResetWizard) {
        btnResetWizard.addEventListener('click', () => {
            // Reset fields
            bookingForm.reset();
            document.querySelector('.wizard-header').style.display = 'block';
            
            // Default tomorrow date picker
            const tomorrow = new Date();
            tomorrow.setDate(tomorrow.getDate() + 1);
            const yyyy = tomorrow.getFullYear();
            const mm = String(tomorrow.getMonth() + 1).padStart(2, '0');
            const dd = String(tomorrow.getDate()).padStart(2, '0');
            dateInput.value = `${yyyy}-${mm}-${dd}`;

            showWizardStep(1);
        });
    }


    /* ==========================================
       6. TESTIMONIALS CAROUSEL DYNAMICS
       ========================================== */
    const track = document.getElementById('carousel-track');
    const dots = document.querySelectorAll('#carousel-dots .dot');
    const btnPrev = document.getElementById('carousel-prev');
    const btnNext = document.getElementById('carousel-next');

    if (track && dots.length > 0) {
        let currentSlide = 0;
        const totalSlides = dots.length;
        let slideInterval;

        function updateCarousel(index) {
            currentSlide = index;
            // Shift Track
            track.style.transform = `translateX(-${index * 33.333}%)`;
            
            // Update dots active status
            dots.forEach(dot => dot.classList.remove('active'));
            dots[index].classList.add('active');
        }

        function nextSlide() {
            let nextIdx = (currentSlide + 1) % totalSlides;
            updateCarousel(nextIdx);
        }

        function prevSlide() {
            let prevIdx = (currentSlide - 1 + totalSlides) % totalSlides;
            updateCarousel(prevIdx);
        }

        // Controls
        if (btnNext) {
            btnNext.addEventListener('click', () => {
                nextSlide();
                resetAutoplay();
            });
        }
        if (btnPrev) {
            btnPrev.addEventListener('click', () => {
                prevSlide();
                resetAutoplay();
            });
        }

        // Dot triggers
        dots.forEach(dot => {
            dot.addEventListener('click', () => {
                const index = parseInt(dot.getAttribute('data-index'));
                updateCarousel(index);
                resetAutoplay();
            });
        });

        // Autoplay
        function startAutoplay() {
            slideInterval = setInterval(nextSlide, 5000);
        }

        function resetAutoplay() {
            clearInterval(slideInterval);
            startAutoplay();
        }

        // Start autoplay initially
        startAutoplay();

        // Pause on Hover
        const carouselContainer = document.querySelector('.carousel-container');
        if (carouselContainer) {
            carouselContainer.addEventListener('mouseenter', () => clearInterval(slideInterval));
            carouselContainer.addEventListener('mouseleave', startAutoplay);
        }
    }


    /* ==========================================
       7. FAQ ACCORDION DYNAMICS
       ========================================== */
    const faqButtons = document.querySelectorAll('.faq-question-btn');

    faqButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const faqItem = btn.closest('.faq-item');
            const isAlreadyActive = faqItem.classList.contains('active');

            // Close all first
            document.querySelectorAll('.faq-item').forEach(item => {
                item.classList.remove('active');
                item.querySelector('.faq-question-btn').setAttribute('aria-expanded', 'false');
            });

            // Toggle clicked item
            if (!isAlreadyActive) {
                faqItem.classList.add('active');
                btn.setAttribute('aria-expanded', 'true');
            }
        });
    });

});
