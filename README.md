# 🌉 LifeBridge — Community Emergency & Medical Support Registry

> **LifeBridge** is an offline-first, client-side community emergency and medical support registry. It connects individuals in urgent need of **Blood Donations**, **Critical Medicine Supplies**, and **Volunteer Assistance** with local donors and helpers—directly in the browser, with zero server reliance or complex signups.

---

## 🌟 Key Features

### 1. 🆘 Emergency Request Intake Form (`contact.html`)
* **Real-time Client-Side Validation**: Immediate feedback on blur and submit for Name, Email, Phone, Location, Category, and Details.
* **📱 Phone & WhatsApp Number**: Validates 10-digit mobile numbers for instant contact.
* **📍 Hospital / Location Details**: Tagging specific medical wards and city centers so nearby donors can respond rapidly.
* **Dynamic Progress Bar**: Live calculation showing form completion from 0% to 100%.
* **Character Counter**: Real-time counter limiting messages cleanly to 500 characters.

### 2. 📋 Community Registry & Live Triage (`submissions.html`)
* **Multi-Parameter Search & Filter**: Search instantaneously by name, email, phone, location, or message keyword.
* **Category Filters**: Filter by `🩸 Blood Donation`, `💊 Medicine Supply`, `🤝 Volunteer Assistance`, or `💬 Other`.
* **Status Filter**: Toggle between `📌 All Status`, `🕐 Pending`, `✅ Resolved`, and `💬 Has Replies`.
* **Direct 1-Click Contact**:
  * 📞 **Call Now** (`tel:`) for immediate voice dialing.
  * 💬 **WhatsApp** (`https://wa.me/`) with pre-filled emergency response text.
  * ✉️ **Send Email** (`mailto:`) with pre-populated subject line and request quote.
  * 📋 **Clipboard Copy** for both email address and phone number.

### 3. 💬 In-Page Discussion & Community Reply System
* **In-Page Web Replies**: Anyone can click **"✍️ Reply on Web"** right on a card to post assistance directly on the site.
* **Live Community Timeline**: Each request displays helper responses with their name, direct call link, offer details, and timestamp.
* **Offer Help Modal**: Dedicated response modal for structured volunteer offers.

### 4. 🛠️ Full CRUD & Data Portability
* **In-Place Edit Modal**: Modify name, contact info, category, location, and request details.
* **Two-Step Deletion**: Safe confirmation modal preventing accidental data loss.
* **Instant Export**: Download registry data anytime as **CSV** or **JSON** using the HTML5 Blob API.
* **Theme Persistence**: Dark / Light mode toggle saved across sessions in `localStorage`.

---

## 🏛️ Architecture & Tech Stack

```
[User Browser / Client]
        │
        ├──► index.html (Home & Impact Dashboard)
        │         └──► Live Animated Impact Counters
        │         └──► Category Cards with URL Query Parameter Prefill
        │         └──► Scroll-Reveal via IntersectionObserver API
        │
        ├──► contact.html (Emergency Request Intake Form)
        │         └──► Multi-Field Input Validation (Name, Email, Phone, Location, Category, Message)
        │         └──► Live Completion Progress Bar (0% to 100%)
        │
        ├──► submissions.html (Live Triage & CRUD Registry)
        │         └──► Dynamic Card Grid Rendering (Initials Avatar + Badges + Phone + Location)
        │         └──► Direct Quick Contact (📞 Call, 💬 WhatsApp, ✉️ Email)
        │         └──► In-Page Community Discussion & Replies Thread
        │         └──► In-Place Edit Modal & Safe Deletion Modal
        │
        ├──► app.js (Central State Controller & Logic Engine)
        │         └──► Validation Pipeline & XSS Sanitization (escHtml)
        │         └──► LocalStorage Read / Write / Mock Auto-Seeder
        │         └──► Compound Array Filtering Pipeline (Query ∩ Category ∩ Status)
        │         └──► HTML5 Blob API File Exporter (CSV & JSON)
        │
        └──► LocalStorage ('lifebridge_submissions')
                  └── Single Source of Truth (~5MB Synchronous Key-Value Store)
```

| Layer | Technology |
|---|---|
| **Structure** | Semantic HTML5 (`<header>`, `<main>`, `<section>`, `<nav>`, `<article>`, accessible ARIA attributes) |
| **Styling** | Modern CSS3 (CSS Custom Properties, Glassmorphism, Responsive Grid & Flexbox) |
| **Logic & State** | Vanilla JavaScript (ES6+, Event Listeners, LocalStorage API, DOM Manipulation) |
| **Data Export** | HTML5 Blob & Object URL API (Client-side CSV / JSON generation) |

---

## 🚀 Getting Started

### Run Locally:
1. Clone the repository:
   ```bash
   git clone https://github.com/Dipali023/Lifebridge-.git
   cd Lifebridge-
   ```
2. Open in your browser:
   * Simply double-click `index.html` to open it in any browser, or
   * Run a local web server:
     ```bash
     npx serve .
     ```
     and open `http://localhost:3000`.

---

## 📄 License & Attribution
Developed with ❤️ for communities in need · LifeBridge © 2026.