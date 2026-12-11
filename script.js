/* ===================================================== */
/* المحامي ثروت الطاهر أبو الليل - Main Script           */
/* EDIT: بيانات التخصصات ورقم الواتساب                   */
/* ===================================================== */
const WHATSAPP_NUMBER = '201507077787'; // EDIT: Lawyer's number
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const fmt = n => Math.round(n).toLocaleString('en-US');
document.getElementById('year').textContent = new Date().getFullYear();

/* ---------- DATA (EDIT HERE) ---------- */
const CASE_TYPES = ['قضية مخدرات', 'قتل أو شروع في قتل', 'سرقة وسطو مسلح', 'نصب واحتيال', 'جرائم مالية وغسل أموال', 'جرائم معلوماتية', 'عنف واعتداء', 'جرائم آداب عامة', 'قضية جنائية أخرى'];

const AREAS = [
  { icon: 'fa-pills', title: 'جرائم المخدرات', desc: 'دفاع متخصص في قضايا الحيازة والاتجار والتعاطي — فحص إجراءات الضبط والتفتيش والتحاليل بدقة.' },
  { icon: 'fa-gavel', title: 'الجنايات الكبرى', desc: 'قضايا القتل والشروع فيه والجرائم المصحوبة بظروف مشددة أمام محاكم الجنايات بجميع درجاتها.' },
  { icon: 'fa-user-secret', title: 'السرقة والسطو', desc: 'قضايا السرقة والسطو المسلح وسرقة بالإكراه — من التحقيق الأول حتى صدور الحكم والطعن.' },
  { icon: 'fa-file-invoice-dollar', title: 'النصب والجرائم المالية', desc: 'النصب والاحتيال والاستيلاء وجرائم الأموال العامة والشيكات مع دراسة المستندات المالية بعمق.' },
  { icon: 'fa-shield-halved', title: 'جرائم العنف والآداب', desc: 'قضايا الاعتداء والعنف الأسري وجرائم الآداب العامة بسرية وخصوصية تامة للموكل.' },
  { icon: 'fa-laptop-code', title: 'الجرائم المعلوماتية', desc: 'جرائم الإنترنت والابتزاز الإلكتروني وغسل الأموال — دفاع فني يواكب طبيعة الأدلة الرقمية.' },
];

/* ---------- Toast ---------- */
function toast(msg, type = 'success') {
  const box = document.getElementById('toasts');
  const el = document.createElement('div');
  el.className = 'toast' + (type === 'error' ? ' error' : '');
  el.innerHTML = `<i class="fa-solid ${type === 'error' ? 'fa-circle-exclamation' : 'fa-shield-halved'}"></i><span>${msg}</span>`;
  box.appendChild(el);
  setTimeout(() => { el.classList.add('out'); setTimeout(() => el.remove(), 380); }, 3200);
}

/* ---------- Render practice areas ---------- */
document.getElementById('practiceGrid').innerHTML = AREAS.map((a, i) => `
  <article class="practice-card" style="animation-delay:${i * 80}ms">
    <span class="practice-icon"><i class="fa-solid ${a.icon}"></i></span>
    <h3>${a.title}</h3><p>${a.desc}</p>
    <button class="practice-btn" data-case="${a.title}">ناقش قضيتك بسرية <i class="fa-solid fa-arrow-left"></i></button>
  </article>`).join('');

/* ---------- Consultation form logic ---------- */
const caseType = document.getElementById('caseType');
const caseStage = document.getElementById('caseStage');
const detained = document.getElementById('detained');
const urgencyBox = document.getElementById('urgencyBox');
const urgencyTitle = document.getElementById('urgencyTitle');
const urgencyText = document.getElementById('urgencyText');

caseType.innerHTML = CASE_TYPES.map(c => `<option>${c}</option>`).join('');

function getUrgency() {
  const isDetained = detained.value === 'yes';
  const stage = caseStage.value;
  if (isDetained || stage === 'investigation') {
    return { level: 'critical', title: '🔴 حالة عاجلة — تحتاج تدخلاً فورياً', text: 'وجود تحقيق جارٍ أو متهم محبوس احتياطياً يعني أن عامل الوقت حاسم. تواصل الآن وسيتم تحديد موعد الحضور أو الاستشارة العاجلة فوراً.', label: 'عاجل (تحقيق / حبس احتياطي)' };
  }
  if (stage === 'judgment') {
    return { level: 'warning', title: '🟠 مرحلة طعن — مواعيد قانونية محدودة', text: 'بعد صدور الحكم تبدأ مدد الطعن القانونية في السريان. لا تؤجل — أرسل التفاصيل لدراسة إمكانية الطعن قبل فوات المدة.', label: 'دراسة طعن بعد حكم' };
  }
  if (stage === 'trial') {
    return { level: 'warning', title: '🟠 محاكمة جارية — إعداد الدفاع مطلوب', text: 'القضية أمام المحكمة الآن، ودراسة الأوراق مبكراً تصنع فرقاً في الدفاع. أرسل التفاصيل لتحديد أول موعد مناسب.', label: 'محاكمة جارية' };
  }
  return { level: 'normal', title: '🟢 استشارة مجدولة', text: 'يمكن دراسة موقفك القانوني بهدوء وتحديد أفضل خطوة قبل اتخاذ أي إجراء.', label: 'استشارة أولى' };
}

function updateUrgency() {
  const u = getUrgency();
  urgencyBox.className = 'urgency-box ' + u.level;
  urgencyTitle.textContent = u.title;
  urgencyText.textContent = u.text;
}
[caseStage, detained].forEach(el => el.addEventListener('change', updateUrgency));
updateUrgency();

// Practice buttons -> pre-select case type + scroll
document.querySelectorAll('.practice-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const title = btn.dataset.case;
    const match = CASE_TYPES.find(c => title.startsWith(c.split(' ')[1] || '') || c.includes(title.replace('جرائم ', '').split(' ')[0]));
    if (match) caseType.value = match;
    document.getElementById('consult').scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
    if (window.gsap && !reduced) {
      gsap.fromTo('#consultForm', { scale: 0.985 }, { scale: 1, duration: 0.5, ease: 'power2.out', delay: 0.55 });
    }
  });
});

/* ---------- Submit -> WhatsApp ---------- */
document.getElementById('consultForm').addEventListener('submit', e => {
  e.preventDefault();
  const name = document.getElementById('fName').value.trim();
  const phone = document.getElementById('fPhone').value.trim();
  const details = document.getElementById('fDetails').value.trim();
  const contactWay = document.getElementById('fContact').value;
  const urgency = getUrgency();

  if (!name) { toast('من فضلك اكتب الاسم أو الاسم المستعار', 'error'); return; }
  if (!/^01[0125][0-9]{8}$/.test(phone.replace(/\s/g, ''))) { toast('من فضلك اكتب رقم موبايل مصري صحيح (11 رقم)', 'error'); return; }
  if (details.length < 15) { toast('من فضلك اكتب تفاصيل أوضح عن القضية (15 حرفاً على الأقل)', 'error'); return; }

  const stageText = caseStage.options[caseStage.selectedIndex].text;
  const detainedText = detained.value === 'yes' ? 'نعم — محبوس احتياطياً' : 'لا';

  const text =
`طلب استشارة سرية — موقع المحامي ثروت الطاهر أبو الليل
--------------------------
نوع القضية: ${caseType.value}
مرحلة القضية: ${stageText}
متهم محبوس احتياطياً: ${detainedText}
تصنيف الاستعجال: ${urgency.label}

بيانات التواصل:
الاسم: ${name}
الموبايل: ${phone}
طريقة التواصل المفضلة: ${contactWay}

تفاصيل القضية:
${details}`;

  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`, '_blank');
  toast('تم تجهيز طلبك بسرية — أكمل الإرسال على واتساب');
});

/* ---------- FAQ ---------- */
document.querySelectorAll('.faq-item').forEach(item => {
  const btn = item.querySelector('.faq-q'), ans = item.querySelector('.faq-a');
  btn.setAttribute('aria-expanded', 'false');
  btn.addEventListener('click', () => {
    const isOpen = item.classList.contains('open');
    document.querySelectorAll('.faq-item.open').forEach(o => {
      o.classList.remove('open');
      o.querySelector('.faq-q').setAttribute('aria-expanded', 'false');
      o.querySelector('.faq-a').style.maxHeight = null;
    });
    if (!isOpen) {
      item.classList.add('open');
      btn.setAttribute('aria-expanded', 'true');
      ans.style.maxHeight = ans.scrollHeight + 'px';
    }
  });
});

/* ---------- Header / progress / to-top ---------- */
const header = document.getElementById('header');
const progress = document.getElementById('scrollProgress');
const toTop = document.getElementById('toTop');
let ticking = false;
window.addEventListener('scroll', () => {
  if (ticking) return;
  ticking = true;
  requestAnimationFrame(() => {
    const doc = document.documentElement;
    const st = doc.scrollTop || document.body.scrollTop;
    header.classList.toggle('scrolled', st > 20);
    const max = doc.scrollHeight - doc.clientHeight;
    progress.style.transform = `scaleX(${max > 0 ? st / max : 0})`;
    toTop.classList.toggle('show', st > 600);
    ticking = false;
  });
}, { passive: true });
toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' }));

/* ---------- Mobile menu ---------- */
const menuToggle = document.getElementById('menuToggle');
const mobileMenu = document.getElementById('mobileMenu');
function setMenu(open) {
  mobileMenu.classList.toggle('open', open);
  menuToggle.setAttribute('aria-expanded', String(open));
  const icon = menuToggle.querySelector('i');
  if (icon) icon.className = open ? 'fa-solid fa-xmark' : 'fa-solid fa-bars';
}
menuToggle.addEventListener('click', () => setMenu(!mobileMenu.classList.contains('open')));
mobileMenu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setMenu(false)));
document.addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });
window.addEventListener('resize', () => { if (window.innerWidth > 992) setMenu(false); });

/* ---------- Scroll spy ---------- */
const spyObs = new IntersectionObserver(entries => {
  entries.forEach(en => {
    if (!en.isIntersecting) return;
    document.querySelectorAll('.nav-links a').forEach(a => {
      a.style.color = a.getAttribute('href') === '#' + en.target.id ? 'var(--navy)' : '';
      a.style.textDecoration = a.getAttribute('href') === '#' + en.target.id ? 'underline wavy var(--gold) 2px' : '';
    });
  });
}, { rootMargin: '-40% 0px -55% 0px' });
['home', 'about', 'practice', 'stages', 'consult', 'faq'].forEach(id => {
  const el = document.getElementById(id);
  if (el) spyObs.observe(el);
});

/* ---------- Counters ---------- */
const counterObs = new IntersectionObserver(entries => {
  entries.forEach(en => {
    if (!en.isIntersecting) return;
    const el = en.target, target = +el.dataset.count, dur = 1600, t0 = performance.now();
    const tick = now => {
      const p = Math.min((now - t0) / dur, 1);
      el.textContent = fmt(target * p);
      if (p < 1) requestAnimationFrame(tick); else el.textContent = fmt(target);
    };
    reduced ? el.textContent = fmt(target) : requestAnimationFrame(tick);
    counterObs.unobserve(el);
  });
}, { threshold: 0.5 });
document.querySelectorAll('.counter').forEach(c => counterObs.observe(c));

/* ---------- GSAP reveals ---------- */
if (window.gsap && window.ScrollTrigger && !reduced) {
  gsap.registerPlugin(ScrollTrigger);
  gsap.set('.reveal', { opacity: 0, y: 42 });
  ScrollTrigger.batch('.reveal', {
    start: 'top 88%', once: true,
    onEnter: batch => gsap.to(batch, { opacity: 1, y: 0, duration: 0.85, ease: 'power3.out', stagger: 0.12, overwrite: true })
  });
}