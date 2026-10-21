import collections.abc
from pptx import Presentation
from pptx.util import Inches, Pt
from pptx.enum.text import PP_ALIGN
from pptx.dml.color import RGBColor
from pptx.enum.shapes import MSO_SHAPE

def create_presentation():
    prs = Presentation()
    prs.slide_width = Inches(13.333)
    prs.slide_height = Inches(7.5)

    COLOR_BG = RGBColor(15, 23, 42)         # Deep slate #0f172a
    COLOR_CARD = RGBColor(30, 41, 59)       # #1e293b
    COLOR_CYAN = RGBColor(56, 189, 248)     # Accent Cyan #38bdf8
    COLOR_WHITE = RGBColor(248, 250, 252)   # #f8fafc
    COLOR_MUTED = RGBColor(148, 163, 184)   # #94a3b8
    COLOR_GREEN = RGBColor(16, 185, 129)    # Accent Green #10b981

    slides_data = [
        {
            "title": "LifeBridge",
            "subtitle": "Offline-First Community Emergency & Medical Support Registry",
            "bullets": [
                "Developer: Dipali | Web Development Internship Task 3",
                "Technology Stack: Semantic HTML5, CSS3 (Glassmorphism & Variables), Vanilla ES6+ JavaScript",
                "Architecture: 100% Client-Side, Zero Backend Dependency, LocalStorage Persistence Engine",
                "Core Humanitarian Mission: Instant-access community coordination for blood, medicines, and volunteers"
            ],
            "notes": "Good morning respected teachers. Today I am presenting LifeBridge. Instead of just building a simple contact form, I engineered a mission-critical, offline-first medical support registry designed for real-world emergency relief."
        },
        {
            "title": "The Problem & Engineering Motivation",
            "subtitle": "Why standard web solutions fail during local medical crises",
            "bullets": [
                "In emergency situations (e.g., accidents, natural disasters, remote clinics), stable internet is rarely guaranteed.",
                "Traditional platforms require heavy account registrations, backend databases, and server availability.",
                "Standard contact forms discard user inputs into an unseen inbox without community transparency.",
                "LifeBridge Solution: An instant, client-side triage bulletin board with zero latency and zero setup."
            ],
            "notes": "In critical emergencies, time is life. Standard contact forms bury data. LifeBridge creates an immediate, public-facing, searchable bulletin board with real-time triage status."
        },
        {
            "title": "System Architecture & Data Pipeline",
            "subtitle": "State management and synchronization without heavy frameworks",
            "bullets": [
                "Single Source of Truth: HTML5 LocalStorage API under 'lifebridge_submissions'.",
                "Validation Pipeline: Multi-step verification on name, RFC-compliant email regex, and message length.",
                "Bidirectional Sync: Submitting, editing, or deleting entries automatically updates UI and counters.",
                "Defensive Storage: Graceful try...catch parsing with automatic mock dataset seeding on fresh sessions."
            ],
            "notes": "The architecture is event-driven and centralized in app.js. Data flows from user input through client validation into LocalStorage, dynamically driving the UI across all pages."
        },
        {
            "title": "Advanced Form Engineering & Validation",
            "subtitle": "Accessible, friction-free client-side input controls",
            "bullets": [
                "Non-blocking Event Validation: Listens on 'blur' and 'input' events for frictionless inline warnings.",
                "RFC-Compliant Email Regex: /^[^\s@]+@[^\s@]+\.[^\s@]+$/ ensures genuine format before acceptance.",
                "Dynamic Completion Bar: Real-time progress percentage (0% to 100%) as fields are completed.",
                "Dynamic Character Counter: Live indicator (0 / 500) preventing message overflow with max limits."
            ],
            "notes": "Instead of intrusive browser alert popups, LifeBridge features real-time progress tracking, inline validation badges, and accessible focus management on error."
        },
        {
            "title": "Full CRUD Submissions Registry",
            "subtitle": "Complete lifecycle management for emergency requests",
            "bullets": [
                "Create: Prepending new records via unshift() with high-precision timestamp IDs ('lb_Date.now()').",
                "Read: Dynamically generated emergency cards with initials avatar and Indian localized timestamps.",
                "Update: In-place modal editing with full secondary validation for updating patient needs.",
                "Delete: Two-step confirmation modal preventing accidental data loss.",
                "Triage Toggle: One-click status switch between Pending (waiting) and Resolved (completed)."
            ],
            "notes": "The submissions dashboard provides full CRUD capabilities: coordinators can view, update, delete, or toggle emergency requests between Pending and Resolved with one click."
        },
        {
            "title": "Compound Search & Multi-Filter Engine",
            "subtitle": "Real-time query processing with zero perceptible latency",
            "bullets": [
                "Compound Filtering: Result = (Search Query) AND (Category Pill) AND (Status Pill).",
                "Sub-string Matching: Simultaneously searches across requester Name, Email address, and Message body.",
                "Category Categorization: Filter by Blood Donation, Medicine Supply, or Volunteer Assistance.",
                "Live Counter Sync: Dynamically displays 'Visible Count' versus 'Total Records' with empty-state handling."
            ],
            "notes": "Coordinators can filter records by category like Blood Donation, filter by Pending status, and search for specific blood types like O+ in real-time."
        },
        {
            "title": "Client-Side Data Portability (CSV & JSON)",
            "subtitle": "Serverless data exports using modern Web APIs",
            "bullets": [
                "HTML5 Blob API: Compiles filtered arrays directly into memory blobs.",
                "Multi-Format Export: Supports CSV for Excel spreadsheets and structured JSON for database backup.",
                "Automatic Trigger: Uses URL.createObjectURL() and simulated anchor click to trigger instant downloads.",
                "Memory Safety: Explicitly calls URL.revokeObjectURL() to prevent client-side browser memory leaks."
            ],
            "notes": "Data portability is vital. Coordinators can export filtered or complete registries as CSV or JSON files completely client-side without any server processing."
        },
        {
            "title": "UI/UX Design Systems & Glassmorphism",
            "subtitle": "Modern aesthetics engineered for clarity, accessibility, and trust",
            "bullets": [
                "Glassmorphism Styling: Deep slate background with frosted translucent cards (backdrop-filter: blur(12px)).",
                "CSS Custom Properties: Modular color tokens for instantaneous light and dark theme switching.",
                "Theme Persistence: User preference saved in LocalStorage and applied before first paint.",
                "Intersection Observer: High-performance 60fps scroll animations without heavy window scroll listeners."
            ],
            "notes": "The UI creates an instant positive impression using glassmorphism, responsive CSS grid, vibrant category badges, and smooth scroll-reveal animations."
        },
        {
            "title": "Security, Sanitization & Defensive Coding",
            "subtitle": "Mitigating XSS vulnerabilities and preventing crashes",
            "bullets": [
                "XSS Prevention: Custom escHtml() utility escapes &, <, >, and quotes before DOM insertion.",
                "CSV Injection Protection: Quotation marks and special characters are sanitized in export routines.",
                "Keyboard Accessibility: Modal dismissal via Escape key and semantic button labeling with aria-label.",
                "Toast Feedback Engine: Non-blocking notifications for all user actions (Copied, Saved, Deleted)."
            ],
            "notes": "Security is prioritized. All user inputs are sanitized against Cross-Site Scripting before DOM rendering, and keyboard accessibility is implemented throughout."
        },
        {
            "title": "Conclusion & Future Roadmap",
            "subtitle": "Key engineering takeaways and future scalability",
            "bullets": [
                "Core Learnings: Mastered client-side state management, LocalStorage APIs, event pipelines, and modular CSS.",
                "Future Phase 1: Geolocation API integration to display requests by physical distance (e.g., 'within 5km').",
                "Future Phase 2: Service Workers & PWA conversion for full home-screen installability.",
                "Future Phase 3: WebSockets or Firebase sync when online connectivity resumes."
            ],
            "notes": "In conclusion, LifeBridge demonstrates how an internship assignment can be elevated into a robust, real-world application with zero latency and high visual quality. Thank you!"
        }
    ]

    for index, data in enumerate(slides_data):
        blank_slide_layout = prs.slide_layouts[6] # blank layout
        slide = prs.slides.add_slide(blank_slide_layout)

        # Background shape
        bg = slide.shapes.add_shape(MSO_SHAPE.RECTANGLE, 0, 0, Inches(13.333), Inches(7.5))
        bg.fill.solid()
        bg.fill.fore_color.rgb = COLOR_BG
        bg.line.fill.background()

        # Header card / container
        card = slide.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(0.8), Inches(0.6), Inches(11.733), Inches(6.3))
        card.fill.solid()
        card.fill.fore_color.rgb = COLOR_CARD
        card.line.color.rgb = COLOR_CYAN
        card.line.width = Pt(1.5)

        # Slide Number Badge
        badge = slide.shapes.add_textbox(Inches(10.2), Inches(0.8), Inches(2.0), Inches(0.5))
        tf_badge = badge.text_frame
        tf_badge.text = f"Slide {index + 1} / {len(slides_data)}"
        p_b = tf_badge.paragraphs[0]
        p_b.font.size = Pt(13)
        p_b.font.bold = True
        p_b.font.color.rgb = COLOR_CYAN
        p_b.alignment = PP_ALIGN.RIGHT

        # Title
        title_box = slide.shapes.add_textbox(Inches(1.2), Inches(0.8), Inches(9.0), Inches(0.8))
        tf_title = title_box.text_frame
        tf_title.word_wrap = True
        p_title = tf_title.paragraphs[0]
        p_title.text = data["title"]
        p_title.font.size = Pt(28)
        p_title.font.bold = True
        p_title.font.color.rgb = COLOR_WHITE

        # Subtitle
        sub_box = slide.shapes.add_textbox(Inches(1.2), Inches(1.55), Inches(10.8), Inches(0.5))
        tf_sub = sub_box.text_frame
        tf_sub.word_wrap = True
        p_sub = tf_sub.paragraphs[0]
        p_sub.text = data["subtitle"]
        p_sub.font.size = Pt(16)
        p_sub.font.color.rgb = COLOR_MUTED

        # Bullets
        bullets_box = slide.shapes.add_textbox(Inches(1.2), Inches(2.2), Inches(10.8), Inches(3.2))
        tf_bullets = bullets_box.text_frame
        tf_bullets.word_wrap = True
        for b_idx, bullet in enumerate(data["bullets"]):
            p = tf_bullets.add_paragraph() if b_idx > 0 else tf_bullets.paragraphs[0]
            p.text = "•  " + bullet
            p.font.size = Pt(17)
            p.font.color.rgb = COLOR_WHITE
            p.space_after = Pt(14)

        # Teacher Speaking Script Box at bottom
        script_box = slide.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(1.2), Inches(5.4), Inches(10.9), Inches(1.2))
        script_box.fill.solid()
        script_box.fill.fore_color.rgb = RGBColor(15, 23, 42)
        script_box.line.color.rgb = COLOR_GREEN
        script_box.line.width = Pt(1)

        tf_script = script_box.text_frame
        tf_script.word_wrap = True
        p_sc_title = tf_script.paragraphs[0]
        p_sc_title.text = "🗣️ WHAT TO SAY TO TEACHERS:"
        p_sc_title.font.size = Pt(11)
        p_sc_title.font.bold = True
        p_sc_title.font.color.rgb = COLOR_GREEN
        p_sc_title.space_after = Pt(4)

        p_sc = tf_script.add_paragraph()
        p_sc.text = f'"{data["notes"]}"'
        p_sc.font.size = Pt(13)
        p_sc.font.italic = True
        p_sc.font.color.rgb = COLOR_WHITE

        # Also store in PowerPoint's native speaker notes
        slide.notes_slide.notes_text_frame.text = data["notes"]

    output_path = r"c:\Users\Dipali\OneDrive\Documents\task 3\LifeBridge_Presentation.pptx"
    prs.save(output_path)
    print(f"Presentation saved to: {output_path}")

if __name__ == "__main__":
    create_presentation()
