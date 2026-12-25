// DurianGAP Record — Interactive Promotional Landing Page Script

const APP_SLIDES = [
  {
    step: "หน้าจอที่ 1 / 5",
    title: "หน้าหลักสรุปสวน & พยากรณ์อากาศรายชั่วโมง",
    desc: "เห็นภาพรวมสวนทั้งหมดในหน้าเดียว ทั้งเลขทะเบียน GAP พื้นที่ จำนวนต้น สายพันธุ์ สภาพอากาศปัจจุบัน กราฟพยากรณ์รายชั่วโมง และระบบช่วยเตือนรายสัปดาห์",
    img: "https://play-lh.googleusercontent.com/OuySjRxnckQQZwGDnhsFX0DUF6N_JtFM1tD-HvQh5KICQUIObkMJqlZMUZZizG7Zd34zwsNciGH6Rj4wdxkj9nM=w1052-h592-rw",
    imgHd: "https://play-lh.googleusercontent.com/OuySjRxnckQQZwGDnhsFX0DUF6N_JtFM1tD-HvQh5KICQUIObkMJqlZMUZZizG7Zd34zwsNciGH6Rj4wdxkj9nM=w2560-h1440-rw"
  },
  {
    step: "หน้าจอที่ 2 / 5",
    title: "ประวัติการบันทึกครบทุกกิจกรรม & ปุ่มส่งออก (Export)",
    desc: "ค้นหาและกรองประวัติการทำงานตามช่วงวันที่และหมวดหมู่ (รดน้ำ, ใส่ปุ๋ยเม็ด, พ่นปุ๋ยน้ำ, พ่นยา, เก็บเกี่ยว, แต่งกิ่ง, โรค/แมลง) พร้อมปุ่มส่งออกข้อมูลทันที",
    img: "https://play-lh.googleusercontent.com/2T5dpKwjDKlSh4K4kZICJkwT6tydfi1nR1U9uC5HVYViptp4-gCijJ3d7-D_NaAtt3zyil-Shk4pD2w46dkIRg=w1052-h592-rw",
    imgHd: "https://play-lh.googleusercontent.com/2T5dpKwjDKlSh4K4kZICJkwT6tydfi1nR1U9uC5HVYViptp4-gCijJ3d7-D_NaAtt3zyil-Shk4pD2w46dkIRg=w2560-h1440-rw"
  },
  {
    step: "หน้าจอที่ 3 / 5",
    title: "บันทึกการเฝ้าระวังโรคและแมลง พร้อมแนบภาพถ่าย",
    desc: "บันทึกวัน-เวลา ชนิดโรคหรือแมลงที่พบ ระดับความรุนแรง และถ่ายภาพหรือเลือกรูปภาพแนบลงสมุดสวน เพื่อติดตามอาการและจัดการได้ทันเวลา",
    img: "https://play-lh.googleusercontent.com/7pFwcv_xKUwg2Gv-G2hbhQJ1nfE4NQDrn8kHQQQY6ZgOZsB3z9Fuorm5yvdAX-y6oYRem-u3hN-39Ma6WKsD=w1052-h592-rw",
    imgHd: "https://play-lh.googleusercontent.com/7pFwcv_xKUwg2Gv-G2hbhQJ1nfE4NQDrn8kHQQQY6ZgOZsB3z9Fuorm5yvdAX-y6oYRem-u3hN-39Ma6WKsD=w2560-h1440-rw"
  },
  {
    step: "หน้าจอที่ 4 / 5",
    title: "จัดการคลังสินค้าและอุปกรณ์ในสวน",
    desc: "บันทึกและติดตามสต็อกปุ๋ยเม็ด ปุ๋ยน้ำ สารเคมี และอุปกรณ์ทางการเกษตร พร้อมรูปสินค้า ยี่ห้อ วันที่อัปเดต และหน่วยนับชัดเจน (กระสอบ/กก./ลิตร)",
    img: "https://play-lh.googleusercontent.com/Jc5UxJzymspKFPxXkaP2I7P7a_Hqyz9YmUyRJL6KAj0mWAVQ6y5QFkumg9ptLo1efRoCjfiiJJw8x0hqu3zr=w1052-h592-rw",
    imgHd: "https://play-lh.googleusercontent.com/Jc5UxJzymspKFPxXkaP2I7P7a_Hqyz9YmUyRJL6KAj0mWAVQ6y5QFkumg9ptLo1efRoCjfiiJJw8x0hqu3zr=w2560-h1440-rw"
  },
  {
    step: "หน้าจอที่ 5 / 5",
    title: "ข้อมูลสวน เจ้าของ และข้อมูล GAP ฟาร์ม",
    desc: "ตั้งค่าโปรไฟล์สวน ชื่อเจ้าของสวน เลขทะเบียน GAP พื้นที่ (ไร่) จำนวนต้นทั้งหมด เพิ่มสายพันธุ์ทุเรียนได้สูงสุด 10 สายพันธุ์ พร้อมข้อมูล GAP ฟาร์มเพิ่มเติม",
    img: "https://play-lh.googleusercontent.com/Qdtxz8_Do__WOwGZZhgJ6zyDclFjEzoSG6xz36h7De9JH3Sv3nE0A0neCEWuT7bWHE0uKufAVtRh6I99jlWHlg=w1052-h592-rw",
    imgHd: "https://play-lh.googleusercontent.com/Qdtxz8_Do__WOwGZZhgJ6zyDclFjEzoSG6xz36h7De9JH3Sv3nE0A0neCEWuT7bWHE0uKufAVtRh6I99jlWHlg=w2560-h1440-rw"
  }
];

document.addEventListener("DOMContentLoaded", () => {
  // 1. Sticky Header Scroll Shadow
  const header = document.getElementById("siteHeader");
  const updateHeader = () => {
    if (!header) return;
    header.classList.toggle("scrolled", window.scrollY > 18);
  };
  window.addEventListener("scroll", updateHeader, { passive: true });
  updateHeader();

  // 2. Mobile Navigation Toggle
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");

  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // 3. Interactive Feature Showcase & Lightbox
  let currentSlide = 0;
  const tabs = Array.from(document.querySelectorAll(".feature-tab"));
  const showcaseImage = document.getElementById("showcaseImage");
  const showcaseStep = document.getElementById("showcaseStep");
  const showcaseTitle = document.getElementById("showcaseTitle");
  const showcaseDesc = document.getElementById("showcaseDesc");
  const prevBtn = document.getElementById("prevSlide");
  const nextBtn = document.getElementById("nextSlide");
  const zoomBtn = document.getElementById("zoomBtn");

  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxCaption = document.getElementById("lightboxCaption");
  const lightboxClose = document.getElementById("lightboxClose");

  const setSlide = (index) => {
    currentSlide = (index + APP_SLIDES.length) % APP_SLIDES.length;
    const slide = APP_SLIDES[currentSlide];

    tabs.forEach((tab, i) => {
      const active = i === currentSlide;
      tab.classList.toggle("active", active);
      tab.setAttribute("aria-selected", String(active));
    });

    if (showcaseImage) {
      showcaseImage.classList.add("is-switching");
      window.setTimeout(() => {
        showcaseImage.src = slide.img;
        showcaseImage.alt = slide.title;
        showcaseImage.classList.remove("is-switching");
      }, 140);
    }

    if (showcaseStep) showcaseStep.textContent = slide.step;
    if (showcaseTitle) showcaseTitle.textContent = slide.title;
    if (showcaseDesc) showcaseDesc.textContent = slide.desc;
  };

  tabs.forEach((tab, index) => {
    tab.addEventListener("click", () => setSlide(index));
  });

  if (prevBtn) prevBtn.addEventListener("click", () => setSlide(currentSlide - 1));
  if (nextBtn) nextBtn.addEventListener("click", () => setSlide(currentSlide + 1));

  const openLightbox = () => {
    const slide = APP_SLIDES[currentSlide];
    if (!lightbox || !lightboxImg || !lightboxCaption) return;
    lightboxImg.src = slide.imgHd;
    lightboxImg.alt = slide.title;
    lightboxCaption.textContent = `${slide.step} — ${slide.title}`;
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  };

  const closeLightbox = () => {
    if (!lightbox) return;
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  };

  if (zoomBtn) zoomBtn.addEventListener("click", openLightbox);
  if (showcaseImage) showcaseImage.addEventListener("click", openLightbox);
  if (lightboxClose) lightboxClose.addEventListener("click", closeLightbox);
  if (lightbox) {
    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeLightbox();
  });

  // 4. FAQ Accordion
  const faqButtons = document.querySelectorAll(".faq-question");
  faqButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const expanded = btn.getAttribute("aria-expanded") === "true";
      const answer = btn.nextElementSibling;
      btn.setAttribute("aria-expanded", String(!expanded));
      if (answer) answer.classList.toggle("open", !expanded);
    });
  });

  // 5. Scroll Reveal Observer
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }

  // 6. Active Nav Section Highlighting
  const sections = document.querySelectorAll("section[id]");
  const navItems = document.querySelectorAll(".nav-link");
  const updateActiveNav = () => {
    const scrollPos = window.scrollY + 130;
    sections.forEach((sec) => {
      const top = sec.offsetTop;
      const height = sec.offsetHeight;
      const id = sec.getAttribute("id");
      if (scrollPos >= top && scrollPos < top + height) {
        navItems.forEach((item) => {
          item.classList.toggle("active", item.getAttribute("href") === `#${id}`);
        });
      }
    });
  };
  window.addEventListener("scroll", updateActiveNav, { passive: true });

  // 7. Smart Mobile Sticky Bar OS Detection (iOS -> App Store, Android -> Google Play)
  const stickyBtn = document.getElementById("stickyPrimaryBtn");
  const stickySub = document.getElementById("stickySubtext");
  if (stickyBtn) {
    const ua = navigator.userAgent || "";
    const isIOS = /iPhone|iPad|iPod/i.test(ua) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
    const isAndroid = /Android/i.test(ua);
    if (isIOS) {
      stickyBtn.href = "https://apps.apple.com/th/app/duriangap-record/id6797386703";
      stickyBtn.textContent = "โหลด App Store";
      if (stickySub) stickySub.textContent = "ฟรี 100% • สำหรับ iPhone / iOS";
    } else if (isAndroid) {
      stickyBtn.href = "https://play.google.com/store/apps/details?id=com.duriangaprecord.lite&hl=th";
      stickyBtn.textContent = "โหลด Google Play";
      if (stickySub) stickySub.textContent = "ฟรี 100% • สำหรับ Android";
    }
  }
});
