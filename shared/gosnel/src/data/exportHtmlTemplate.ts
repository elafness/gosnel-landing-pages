export const EXPORT_IMAGE_FILES = [
  {
    label: 'Water (5 Gallon & 1.5L)',
    file: 'gosnel-water-uae.jpg',
    href: '/gosnel-assets/gosnel-water-uae.jpg',
    dest: '/shared/assets/images/landing-art/gosnel-water-uae.jpg',
  },
  {
    label: 'Grocery',
    file: 'gosnel-grocery.jpg',
    href: '/gosnel-assets/gosnel-grocery.jpg',
    dest: '/shared/assets/images/landing-art/gosnel-grocery.jpg',
  },
  {
    label: 'Restaurants',
    file: 'gosnel-restaurants.jpg',
    href: '/gosnel-assets/gosnel-restaurants.jpg',
    dest: '/shared/assets/images/landing-art/gosnel-restaurants.jpg',
  },
  {
    label: 'Pharmacy',
    file: 'gosnel-pharmacy.jpg',
    href: '/gosnel-assets/gosnel-pharmacy.jpg',
    dest: '/shared/assets/images/landing-art/gosnel-pharmacy.jpg',
  },
  {
    label: 'Laundry',
    file: 'gosnel-laundry.jpg',
    href: '/gosnel-assets/gosnel-laundry.jpg',
    dest: '/shared/assets/images/landing-art/gosnel-laundry.jpg',
  },
  {
    label: 'Neighbors',
    file: 'gosnel-neighbors.jpg',
    href: '/gosnel-assets/gosnel-neighbors.jpg',
    dest: '/shared/assets/images/landing-art/gosnel-neighbors.jpg',
  },
  {
    label: 'Scannable QR Code',
    file: 'gosnel-qr.svg',
    href: '/gosnel-assets/gosnel-qr.svg',
    dest: '/shared/assets/images/gosnel-qr.svg',
  },
];

export const EXPORT_STANDALONE_HTML = `<!DOCTYPE html>
<html lang="en" dir="ltr">
<head>
  <script>(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
  new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
  j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
  'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
  })(window,document,'script','dataLayer','GTM-T2K2VT8V');</script>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  <title>GoSnel | Cheap · Fresh · Local — Same shop price</title>
  <meta name="description" content="Water 5-gallon &amp; 1.5L, grocery, restaurants, pharmacy, laundry, and neighbors marketplace — same shop price, free delivery to your flat.">
  <meta name="robots" content="index, follow, max-image-preview:large">
  <link rel="canonical" href="https://gosnel.com/">
  <meta name="theme-color" content="#4ECDC4">
  <meta property="og:type" content="website">
  <meta property="og:url" content="https://gosnel.com/">
  <meta property="og:site_name" content="GoSnel">
  <meta property="og:title" content="GoSnel | Cheap · Fresh · Local — Same shop price">
  <meta property="og:description" content="Fast doorstep delivery from shops around your building. Water, grocery, food, pharmacy, laundry &amp; neighbors.">
  <meta property="og:image" content="https://gosnel.com/shared/assets/images/gosnel-logo-rebrand.png">
  <link rel="icon" type="image/png" href="/shared/assets/favicon-96x96.png" sizes="96x96">
  <link rel="icon" type="image/svg+xml" href="/shared/assets/favicon.svg">
  <link rel="shortcut icon" href="/shared/assets/favicon.ico">
  <link rel="apple-touch-icon" sizes="180x180" href="/shared/assets/apple-touch-icon.png">
  <link rel="manifest" href="/shared/assets/site.webmanifest">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Cairo:wght@600;700;800&family=Noto+Sans+Arabic:wght@500;600;700&family=Outfit:wght@600;700;800&family=Plus+Jakarta+Sans:wght@500;600;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="/shared/styles/output.css">
  <style>
    :root { --brand: #4ECDC4; --ocean: #0B567A; --ocean-deep: #083B54; --amber: #E8910C; --canvas: #F2FBFA; }
    html { scroll-behavior: smooth; }
    body { font-family: "Plus Jakarta Sans", "Cairo", ui-sans-serif, system-ui, sans-serif; background: var(--canvas); color: var(--ocean-deep); }
    html[lang="ar"] body, html[lang="ur"] body { font-family: "Cairo", "Noto Sans Arabic", ui-sans-serif, system-ui, sans-serif; }
    h1, h2, h3, .font-display { font-family: "Outfit", "Cairo", ui-sans-serif, system-ui, sans-serif; }
    .btn-brand { background: var(--brand); color: var(--ocean-deep); }
    .btn-brand:hover { background: #38BEB4; }
    .lang-btn.active { background: var(--ocean); color: #ffffff; }
    .header-scrolled { border-bottom: 1px solid #CFE7E5; background: rgba(255,255,255,0.95); backdrop-filter: blur(12px); }
    .svc-card:hover { transform: translateY(-4px); box-shadow: 0 14px 30px rgba(11, 86, 122, 0.1); }
  </style>
</head>
<body class="antialiased">
  <noscript><iframe src="https://www.googletagmanager.com/ns.html?id=GTM-T2K2VT8V" height="0" width="0" style="display:none;visibility:hidden"></iframe></noscript>

  <header id="siteHeader" class="sticky top-0 z-40 border-b border-transparent bg-transparent transition-all">
    <div class="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3 sm:px-8 lg:px-10">
      <a href="#top" class="flex shrink-0 items-center gap-2.5">
        <img src="/shared/assets/images/gosnel-logo-rebrand.png" alt="GoSnel" class="h-10 w-10 rounded-xl bg-white p-0.5 object-contain shadow-[0_4px_12px_rgba(78,205,196,0.28)]" width="40" height="40">
        <span class="font-display text-xl font-extrabold tracking-tight text-[#0B567A]">GoSnel</span>
      </a>
      <nav class="hidden items-center gap-7 text-sm font-semibold text-[#2E5D75] md:flex">
        <a href="#services" class="whitespace-nowrap hover:text-[#0B567A]" data-i18n="navServices">Services</a>
        <a href="#how" class="whitespace-nowrap hover:text-[#0B567A]" data-i18n="navHow">How it works</a>
        <a href="#download" class="whitespace-nowrap hover:text-[#0B567A]" data-i18n="navDownload">Download</a>
        <a href="/partner/" class="whitespace-nowrap hover:text-[#0B567A]" data-i18n="navPartners">Partners</a>
      </nav>
      <a href="https://user.gosnel.com/install" class="btn-brand shrink-0 whitespace-nowrap rounded-full px-5 py-2.5 text-sm font-bold transition" data-i18n="navCta">Get app</a>
    </div>
  </header>

  <main id="top">
    <!-- Hero -->
    <section class="mx-auto grid max-w-7xl gap-10 px-5 pb-14 pt-10 sm:px-8 lg:grid-cols-[1.02fr_0.98fr] lg:items-center lg:gap-12 lg:px-10 lg:py-16">
      <div>
        <div class="inline-flex items-center gap-1 rounded-full border border-[#CBE6E3] bg-white p-1" role="group" aria-label="Language">
          <button type="button" class="lang-btn active rounded-full px-4 py-1.5 text-xs font-extrabold" onclick="setLang('en')">EN</button>
          <button type="button" class="lang-btn rounded-full px-4 py-1.5 text-xs font-extrabold" onclick="setLang('ar')">عربي</button>
          <button type="button" class="lang-btn rounded-full px-4 py-1.5 text-xs font-extrabold" onclick="setLang('ur')">اردو</button>
        </div>

        <h1 class="mt-6 font-display text-[clamp(2.35rem,5vw,4rem)] font-extrabold leading-[1.08] tracking-tight text-[#0B567A]" data-i18n="heroTop">
          Cheap • Fresh • Local
        </h1>
        <p class="mt-1.5 font-display text-[clamp(2rem,4.4vw,3.35rem)] font-extrabold leading-[1.1] tracking-tight text-[#E8910C]" data-i18n="heroSub">
          Same shop price
        </p>
        <p class="mt-4 max-w-md text-base font-semibold text-[#3C6479] sm:text-lg" data-i18n="heroTag">
          Direct order from shops around your building.
        </p>

        <div class="mt-7 grid max-w-md grid-cols-3 gap-2.5 sm:gap-3">
          <div class="rounded-2xl border border-[#CFE7E5] bg-white px-2.5 py-3 text-center">
            <p class="font-display text-lg font-extrabold text-[#0B567A] sm:text-xl" dir="ltr">0 AED</p>
            <p class="mt-0.5 text-[11px] font-bold text-[#3C6479]" data-i18n="p1">Free delivery</p>
          </div>
          <div class="rounded-2xl border border-[#CFE7E5] bg-white px-2.5 py-3 text-center">
            <p class="font-display text-lg font-extrabold text-[#E8910C] sm:text-xl">=</p>
            <p class="mt-0.5 text-[11px] font-bold text-[#3C6479]" data-i18n="p2">Same price</p>
          </div>
          <div class="rounded-2xl border border-[#CFE7E5] bg-white px-2.5 py-3 text-center">
            <p class="font-display text-lg font-extrabold text-[#22B2A8] sm:text-xl" dir="ltr">24/7</p>
            <p class="mt-0.5 text-[11px] font-bold text-[#3C6479]" data-i18n="p3">Easy track</p>
          </div>
        </div>

        <div class="mt-7 grid max-w-md grid-cols-2 gap-2.5">
          <a href="https://play.google.com/store/apps/details?id=com.gosnel.user&pcampaignid=web_share" target="_blank" rel="noopener noreferrer" class="rounded-xl border border-[#9ADAD5] bg-white px-4 py-2.5 text-center text-sm font-bold text-[#0B567A] hover:border-[#4ECDC4]">Google Play</a>
          <a href="https://apps.apple.com/ae/app/gosnel/id6767580532" target="_blank" rel="noopener noreferrer" class="rounded-xl border border-[#9ADAD5] bg-white px-4 py-2.5 text-center text-sm font-bold text-[#0B567A] hover:border-[#4ECDC4]">App Store</a>
          <a href="https://appgallery.huawei.com/app/C117476197" target="_blank" rel="noopener noreferrer" class="rounded-xl border border-[#9ADAD5] bg-white px-4 py-2.5 text-center text-sm font-bold text-[#0B567A] hover:border-[#4ECDC4]">AppGallery</a>
          <a href="https://chatgpt.com/apps/gosnel/asdk_app_69620b176f8481919c2ca068ff04f298?show_chat_button=true" target="_blank" rel="noopener noreferrer" class="rounded-xl border border-[#9ADAD5] bg-white px-4 py-2.5 text-center text-sm font-bold text-[#0B567A] hover:border-[#4ECDC4]">ChatGPT</a>
        </div>
      </div>

      <!-- Interactive Phone + QR Preview -->
      <div class="relative mx-auto flex w-full max-w-[520px] items-center justify-center lg:max-w-none">
        <div aria-hidden="true" class="absolute inset-x-4 top-6 bottom-6 rounded-[48px] bg-[#4ECDC4] sm:inset-x-8"></div>
        <div class="relative z-10 flex flex-col items-center gap-5 sm:flex-row sm:items-end">
          <div class="w-[268px] overflow-hidden rounded-[34px] border-[7px] border-[#083B54] bg-white shadow-2xl">
            <div class="bg-[#0F9D95] px-4 pb-3.5 pt-3 text-white">
              <div class="flex items-center gap-2">
                <img src="/shared/assets/images/gosnel-logo-rebrand.png" alt="GoSnel" class="h-7 w-7 rounded-lg bg-white p-0.5 object-contain" width="28" height="28">
                <div>
                  <p class="font-display text-sm font-bold leading-none">GoSnel</p>
                  <p class="mt-1 text-[10px] text-[#D8FAF7]" data-i18n="phoneAddr">Home · Your Flat</p>
                </div>
              </div>
            </div>
            <div class="grid grid-cols-2 gap-2 p-3">
              <a href="#services" class="block overflow-hidden rounded-xl border border-[#DCEEEB] bg-[#F5FCFB]">
                <img src="/shared/assets/images/landing-art/gosnel-water-uae.jpg" alt="Water 5 Gallon and 1.5L" class="aspect-[4/3] w-full object-cover">
                <p class="px-2 py-1.5 text-[11px] font-bold text-[#0B567A]" data-i18n="cWater">Water</p>
              </a>
              <a href="#services" class="block overflow-hidden rounded-xl border border-[#DCEEEB] bg-[#F5FCFB]">
                <img src="/shared/assets/images/landing-art/gosnel-grocery.jpg" alt="Grocery" class="aspect-[4/3] w-full object-cover">
                <p class="px-2 py-1.5 text-[11px] font-bold text-[#0B567A]" data-i18n="cGrocery">Grocery</p>
              </a>
              <a href="#services" class="block overflow-hidden rounded-xl border border-[#DCEEEB] bg-[#F5FCFB]">
                <img src="/shared/assets/images/landing-art/gosnel-restaurants.jpg" alt="Restaurants" class="aspect-[4/3] w-full object-cover">
                <p class="px-2 py-1.5 text-[11px] font-bold text-[#0B567A]" data-i18n="cFood">Restaurants</p>
              </a>
              <a href="#services" class="block overflow-hidden rounded-xl border border-[#DCEEEB] bg-[#F5FCFB]">
                <img src="/shared/assets/images/landing-art/gosnel-pharmacy.jpg" alt="Pharmacy" class="aspect-[4/3] w-full object-cover">
                <p class="px-2 py-1.5 text-[11px] font-bold text-[#0B567A]" data-i18n="cPharm">Pharmacy</p>
              </a>
              <a href="#services" class="block overflow-hidden rounded-xl border border-[#DCEEEB] bg-[#F5FCFB]">
                <img src="/shared/assets/images/landing-art/gosnel-laundry.jpg" alt="Laundry" class="aspect-[4/3] w-full object-cover">
                <p class="px-2 py-1.5 text-[11px] font-bold text-[#0B567A]" data-i18n="cLaundry">Laundry</p>
              </a>
              <a href="#services" class="block overflow-hidden rounded-xl border border-[#DCEEEB] bg-[#F5FCFB]">
                <img src="/shared/assets/images/landing-art/gosnel-neighbors.jpg" alt="Neighbors" class="aspect-[4/3] w-full object-cover">
                <p class="px-2 py-1.5 text-[11px] font-bold text-[#0B567A]" data-i18n="cNeighbors">Neighbors</p>
              </a>
            </div>
          </div>

          <a href="https://user.gosnel.com/install" class="flex flex-col items-center rounded-2xl bg-white p-3.5 text-center shadow-xl sm:mb-8">
            <img src="/shared/assets/images/gosnel-qr.svg" alt="Scan QR to download GoSnel" class="h-28 w-28 object-contain" width="112" height="112">
            <span class="mt-2.5 w-full rounded-lg bg-[#4ECDC4] px-3 py-1 text-xs font-extrabold text-[#083B54]" data-i18n="scan">SCAN ME</span>
            <span class="mt-1 text-[10px] font-semibold text-[#4D6E7F]" data-i18n="scanHint">Point phone camera</span>
          </a>
        </div>
      </div>
    </section>

    <!-- Visual 6-Card Grid -->
    <section id="services" class="border-y border-[#CFE7E5] bg-white px-5 py-16 sm:px-8 lg:px-10 lg:py-20">
      <div class="mx-auto max-w-7xl">
        <div class="flex flex-col items-start justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <p class="text-xs font-extrabold tracking-wide text-[#22B2A8]" data-i18n="secEyebrow">SHOP LOCAL, FASTER</p>
            <h2 class="mt-1 font-display text-3xl font-extrabold text-[#0B567A] sm:text-4xl" data-i18n="secTitle">Everything your flat needs</h2>
          </div>
          <p class="text-sm font-semibold text-[#5E7C8A]" data-i18n="tapNote">Tap any photo to open GoSnel</p>
        </div>

        <div class="mt-9 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          <a href="https://user.gosnel.com/install" class="svc-card block w-full overflow-hidden rounded-3xl border-2 border-[#4ECDC4] bg-[#F5FCFB] transition">
            <img src="/shared/assets/images/landing-art/gosnel-water-uae.jpg" alt="UAE 5-gallon water dispenser jugs and 1.5L water pack" class="aspect-[4/3] w-full object-cover" loading="lazy">
            <div class="flex items-center justify-between gap-3 p-4 sm:p-5">
              <div class="flex-1">
                <h3 class="font-display text-xl font-extrabold leading-tight text-[#0B567A] sm:text-2xl" data-i18n="cWater">Water</h3>
                <p class="mt-1.5 text-xs font-extrabold text-[#E8910C] sm:text-sm" data-i18n="cWaterSub">5 Gallon · 1.5L</p>
              </div>
              <span class="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#4ECDC4] text-[#083B54] font-bold">&rsaquo;</span>
            </div>
          </a>

          <a href="https://user.gosnel.com/install" class="svc-card block w-full overflow-hidden rounded-3xl border-2 border-[#DCEEEB] bg-[#F5FCFB] transition">
            <img src="/shared/assets/images/landing-art/gosnel-grocery.jpg" alt="Fresh daily grocery bag" class="aspect-[4/3] w-full object-cover" loading="lazy">
            <div class="flex items-center justify-between gap-3 p-4 sm:p-5">
              <div class="flex-1">
                <h3 class="font-display text-xl font-extrabold leading-tight text-[#0B567A] sm:text-2xl" data-i18n="cGrocery">Grocery</h3>
                <p class="mt-1.5 text-xs font-extrabold text-[#22B2A8] sm:text-sm" data-i18n="cGrocerySub">Fresh · Daily</p>
              </div>
              <span class="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#4ECDC4] text-[#083B54] font-bold">&rsaquo;</span>
            </div>
          </a>

          <a href="https://user.gosnel.com/install" class="svc-card block w-full overflow-hidden rounded-3xl border-2 border-[#DCEEEB] bg-[#F5FCFB] transition">
            <img src="/shared/assets/images/landing-art/gosnel-restaurants.jpg" alt="Nearby restaurant meals" class="aspect-[4/3] w-full object-cover" loading="lazy">
            <div class="flex items-center justify-between gap-3 p-4 sm:p-5">
              <div class="flex-1">
                <h3 class="font-display text-xl font-extrabold leading-tight text-[#0B567A] sm:text-2xl" data-i18n="cFood">Restaurants</h3>
                <p class="mt-1.5 text-xs font-extrabold text-[#22B2A8] sm:text-sm" data-i18n="cFoodSub">Hot · Nearby</p>
              </div>
              <span class="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#4ECDC4] text-[#083B54] font-bold">&rsaquo;</span>
            </div>
          </a>

          <a href="https://user.gosnel.com/install" class="svc-card block w-full overflow-hidden rounded-3xl border-2 border-[#DCEEEB] bg-[#F5FCFB] transition">
            <img src="/shared/assets/images/landing-art/gosnel-pharmacy.jpg" alt="Local pharmacy medicines and care" class="aspect-[4/3] w-full object-cover" loading="lazy">
            <div class="flex items-center justify-between gap-3 p-4 sm:p-5">
              <div class="flex-1">
                <h3 class="font-display text-xl font-extrabold leading-tight text-[#0B567A] sm:text-2xl" data-i18n="cPharm">Pharmacy</h3>
                <p class="mt-1.5 text-xs font-extrabold text-[#22B2A8] sm:text-sm" data-i18n="cPharmSub">Medicine · Care</p>
              </div>
              <span class="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#4ECDC4] text-[#083B54] font-bold">&rsaquo;</span>
            </div>
          </a>

          <a href="https://user.gosnel.com/install" class="svc-card block w-full overflow-hidden rounded-3xl border-2 border-[#DCEEEB] bg-[#F5FCFB] transition">
            <img src="/shared/assets/images/landing-art/gosnel-laundry.jpg" alt="Laundry pickup and doorstep delivery" class="aspect-[4/3] w-full object-cover" loading="lazy">
            <div class="flex items-center justify-between gap-3 p-4 sm:p-5">
              <div class="flex-1">
                <h3 class="font-display text-xl font-extrabold leading-tight text-[#0B567A] sm:text-2xl" data-i18n="cLaundry">Laundry</h3>
                <p class="mt-1.5 text-xs font-extrabold text-[#22B2A8] sm:text-sm" data-i18n="cLaundrySub">Pickup · Doorstep</p>
              </div>
              <span class="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#4ECDC4] text-[#083B54] font-bold">&rsaquo;</span>
            </div>
          </a>

          <a href="https://user.gosnel.com/install" class="svc-card block w-full overflow-hidden rounded-3xl border-2 border-[#DCEEEB] bg-[#F5FCFB] transition">
            <img src="/shared/assets/images/landing-art/gosnel-neighbors.jpg" alt="Neighbors marketplace inside your building" class="aspect-[4/3] w-full object-cover" loading="lazy">
            <div class="flex items-center justify-between gap-3 p-4 sm:p-5">
              <div class="flex-1">
                <h3 class="font-display text-xl font-extrabold leading-tight text-[#0B567A] sm:text-2xl" data-i18n="cNeighbors">Neighbors</h3>
                <p class="mt-1.5 text-xs font-extrabold text-[#22B2A8] sm:text-sm" data-i18n="cNeighborsSub">Buy · Sell · Swap</p>
              </div>
              <span class="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#4ECDC4] text-[#083B54] font-bold">&rsaquo;</span>
            </div>
          </a>
        </div>
      </div>
    </section>

    <!-- 3 Steps -->
    <section id="how" class="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-10">
      <h2 class="text-center font-display text-2xl font-extrabold text-[#0B567A] sm:text-3xl" data-i18n="stepsTitle">3 simple steps</h2>
      <div class="mt-8 grid gap-4 sm:grid-cols-3 sm:gap-6">
        <div class="flex items-center gap-4 rounded-3xl border border-[#CFE7E5] bg-white p-5 sm:flex-col sm:p-7 sm:text-center">
          <span class="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-[#4ECDC4] font-display text-2xl font-extrabold text-[#083B54]">1</span>
          <p class="font-display text-lg font-extrabold text-[#0B567A]" data-i18n="s1">Scan or download</p>
        </div>
        <div class="flex items-center gap-4 rounded-3xl border border-[#CFE7E5] bg-white p-5 sm:flex-col sm:p-7 sm:text-center">
          <span class="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-[#4ECDC4] font-display text-2xl font-extrabold text-[#083B54]">2</span>
          <p class="font-display text-lg font-extrabold text-[#0B567A]" data-i18n="s2">Tap what you need</p>
        </div>
        <div class="flex items-center gap-4 rounded-3xl border border-[#CFE7E5] bg-white p-5 sm:flex-col sm:p-7 sm:text-center">
          <span class="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-[#4ECDC4] font-display text-2xl font-extrabold text-[#083B54]">3</span>
          <p class="font-display text-lg font-extrabold text-[#0B567A]" data-i18n="s3">Free to your door</p>
        </div>
      </div>
    </section>

    <!-- Trilingual Flyer-Style Download Banner -->
    <section id="download" class="px-5 pb-16 sm:px-8 lg:px-10 lg:pb-20">
      <div class="mx-auto grid max-w-7xl items-center gap-8 rounded-[36px] bg-[#4ECDC4] p-7 text-[#083B54] sm:p-10 lg:grid-cols-[1.2fr_auto] lg:p-12">
        <div>
          <h2 class="font-display text-3xl font-extrabold sm:text-4xl" data-i18n="bannerTitle">Free delivery to your door</h2>
          <p class="mt-2 text-base font-bold text-[#083B54]/85" data-i18n="bannerSub">Same shop price. Easy order tracking.</p>
          <p class="mt-4 text-sm font-extrabold text-[#0B567A]">Cheap, fresh &amp; local · رخيص، طازج ومحلي · سستا، تازہ اور مقامی</p>
          <div class="mt-6 flex flex-wrap gap-3">
            <a href="https://user.gosnel.com/install" class="rounded-full bg-[#0B567A] px-7 py-3.5 text-sm font-extrabold text-white" data-i18n="navCta">Get app</a>
            <a href="/partner/" class="inline-flex items-center text-sm font-extrabold text-[#083B54] underline underline-offset-4" data-i18n="partnerCta">Own a shop? Join GoSnel</a>
          </div>
        </div>
        <a href="https://user.gosnel.com/install" class="mx-auto flex flex-col items-center rounded-3xl bg-white p-5 shadow-lg">
          <img src="/shared/assets/images/gosnel-qr.svg" alt="Scan QR to download GoSnel" class="h-36 w-36 object-contain" width="144" height="144">
          <span class="mt-3 w-full rounded-xl bg-[#0B567A] px-5 py-2 text-center text-xs font-extrabold text-white" data-i18n="scan">SCAN ME</span>
        </a>
      </div>
    </section>
  </main>

  <!--#include file="shared/components/footer.html" -->

  <script>
    var DICT = {
      en: { navServices:'Services', navHow:'How it works', navDownload:'Download', navPartners:'Partners', navCta:'Get app', heroTop:'Cheap • Fresh • Local', heroSub:'Same shop price', heroTag:'Direct order from shops around your building.', p1:'Free delivery', p2:'Same price', p3:'Easy track', phoneAddr:'Home · Your Flat', scan:'SCAN ME', scanHint:'Point phone camera', secEyebrow:'SHOP LOCAL, FASTER', secTitle:'Everything your flat needs', tapNote:'Tap any photo to open GoSnel', cWater:'Water', cWaterSub:'5 Gallon · 1.5L', cGrocery:'Grocery', cGrocerySub:'Fresh · Daily', cFood:'Restaurants', cFoodSub:'Hot · Nearby', cPharm:'Pharmacy', cPharmSub:'Medicine · Care', cLaundry:'Laundry', cLaundrySub:'Pickup · Doorstep', cNeighbors:'Neighbors', cNeighborsSub:'Buy · Sell · Swap', stepsTitle:'3 simple steps', s1:'Scan or download', s2:'Tap what you need', s3:'Free to your door', bannerTitle:'Free delivery to your door', bannerSub:'Same shop price. Easy order tracking.', partnerCta:'Own a shop? Join GoSnel' },
      ar: { navServices:'الخدمات', navHow:'كيف يعمل', navDownload:'التطبيق', navPartners:'للمتاجر', navCta:'حمّل التطبيق', heroTop:'رخيص • طازج • محلي', heroSub:'نفس سعر المحل', heroTag:'اطلب مباشرة من المتاجر حول بنايتك حتى باب شقتك.', p1:'توصيل مجاني', p2:'نفس السعر', p3:'تتبع سهل', phoneAddr:'المنزل · شقتك', scan:'امسح الكود', scanHint:'وجّه كاميرا الهاتف', secEyebrow:'تسوق محلي أسرع', secTitle:'كل احتياجات شقتك بنظرة واحدة', tapNote:'اضغط على أي صورة لفتح GoSnel', cWater:'ماء', cWaterSub:'5 جالون · 1.5 لتر', cGrocery:'بقالة', cGrocerySub:'طازج · يومي', cFood:'مطاعم', cFoodSub:'ساخن · قريب', cPharm:'صيدلية', cPharmSub:'أدوية · عناية', cLaundry:'غسيل وكوي', cLaundrySub:'استلام · توصيل', cNeighbors:'الجيران', cNeighborsSub:'بيع · شراء · تبادل', stepsTitle:'3 خطوات سهلة', s1:'امسح الكود أو حمّل', s2:'اختر طلبك بضغطة', s3:'توصيل مجاني لباب شقتك', bannerTitle:'توصيل مجاني حتى باب شقتك', bannerSub:'نفس سعر المحل. تتبع طلبك بسهولة.', partnerCta:'لديك متجر؟ انضم إلى GoSnel' },
      ur: { navServices:'سروسز', navHow:'کیسے کام کرتا ہے', navDownload:'ڈاؤن لوڈ', navPartners:'دکاندار', navCta:'ایپ حاصل کریں', heroTop:'سستا • تازہ • مقامی', heroSub:'وہی دکان کی قیمت', heroTag:'اپنی عمارت کے قریبی دکانوں سے سیدھا دروازے پر منگوائیں۔', p1:'مفت ڈیلیوری', p2:'وہی قیمت', p3:'آسان ٹریکنگ', phoneAddr:'گھر · آپ کا فلیٹ', scan:'اسکین کریں', scanHint:'فون کیمرہ رکھیں', secEyebrow:'مقامی خریداری تیز تر', secTitle:'آپ کے فلیٹ کی ہر ضرورت', tapNote:'GoSnel کھولنے کے لیے کسی تصویر پر کلک کریں', cWater:'پانی', cWaterSub:'5 گیلن · 1.5 لیٹر', cGrocery:'گروسری', cGrocerySub:'تازہ · روزانہ', cFood:'ریسٹورنٹ', cFoodSub:'گرم · قریب', cPharm:'فارمیسی', cPharmSub:'ادویات · خیال', cLaundry:'لانڈری', cLaundrySub:'پک اپ · ڈراپ', cNeighbors:'پڑوسی', cNeighborsSub:'خریدیں · بیچیں', stepsTitle:'3 آسان مراحل', s1:'اسکین یا ڈاؤن لوڈ کریں', s2:'اپنی ضرورت منتخب کریں', s3:'مفت آپ کے دروازے پر', bannerTitle:'آپ کے دروازے تک مفت ڈیلیوری', bannerSub:'وہی دکان کی قیمت۔ آسان ٹریکنگ۔', partnerCta:'دکان ہے؟ GoSnel سے جڑیں' }
    };
    function setLang(lang) {
      document.documentElement.lang = lang;
      document.documentElement.dir = (lang === 'en') ? 'ltr' : 'rtl';
      document.querySelectorAll('[data-i18n]').forEach(function (el) {
        var key = el.getAttribute('data-i18n');
        if (DICT[lang][key]) el.textContent = DICT[lang][key];
      });
      document.querySelectorAll('.lang-btn').forEach(function (btn) {
        btn.classList.toggle('active', btn.textContent === (lang === 'en' ? 'EN' : lang === 'ar' ? 'عربي' : 'اردو'));
      });
    }
    window.addEventListener('scroll', function () {
      var header = document.getElementById('siteHeader');
      if (header) header.classList.toggle('header-scrolled', window.scrollY > 16);
    }, { passive: true });
  </script>
</body>
</html>`;
