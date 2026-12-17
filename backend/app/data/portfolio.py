from app.models.schemas import (
    ExperienceItem,
    ExpertiseGroup,
    ProfileResponse,
    ProjectCase,
    ServicePillar,
    SocialLink,
    TestimonialItem,
)

PROFILE_DATA = ProfileResponse(
    name="Muhammad Kaleem",
    brand="KALEEM.DEV",
    tagline="Build. Automate. Scale.",
    headline="I build software that gets work done.",
    subheadline=(
        "I'm Muhammad Kaleem — a Software Engineer and Python Automation Developer "
        "building backend systems, APIs, web scraping workflows, and structured data "
        "pipelines for startups, agencies, HR teams, and international businesses."
    ),
    primary_role="Software Engineer & Python Automation Developer",
    positioning_tags=[
        "Backend Developer",
        "Python Automation Developer",
        "Web Scraping Specialist",
        "Tech Educator",
    ],
    location="Pakistan (Remote / International Clients)",
    availability="Open to work — selected projects, agency collaborations, and remote roles",
    email="muhammadkaleemfts@gmail.com",
    socials=[
        SocialLink(platform="GitHub", url="https://github.com/mkalemdev"),
        SocialLink(platform="LinkedIn", url="https://www.linkedin.com/in/kalem-dev"),
        SocialLink(platform="Fiverr", url="https://www.fiverr.com/malware0095"),
    ],
    about_heading="Engineering with curiosity and ownership.",
    about_paragraphs=[
        (
            "I am a Software Engineer and Python Automation Developer focused on backend "
            "engineering, API integration, web scraping, and structured data extraction. "
            "I focus on understanding real operational bottlenecks first and building "
            "reliable Python systems that solve them."
        ),
        (
            "For the past 2 years, I have worked as a Tech Educator at TechXL Solutions, "
            "teaching students both physically and online. Teaching has reinforced clear "
            "architecture, structured problem-solving, and practical communication alongside "
            "my ongoing interest in AI-powered workflows."
        ),
        (
            "I am open to work and looking for opportunities with international clients, "
            "agencies, startups, and hiring teams who value ownership and dependable execution."
        ),
    ],
    fiverr_rating_reported="4.9 / 5",
    fiverr_review_count_status="Previous count of 30 reported; live Fiverr profile verification pending.",
)

SERVICES_DATA: list[ServicePillar] = [
    ServicePillar(
        id="backend-api",
        title="Backend & API Development",
        summary=(
            "Reliable Python backends and REST APIs engineered for clean request handling, "
            "authentication, and maintainable business logic."
        ),
        capabilities=[
            "FastAPI applications",
            "Flask applications",
            "REST API development",
            "API integrations",
            "Authentication",
            "Backend architecture",
        ],
    ),
    ServicePillar(
        id="python-automation",
        title="Python Automation",
        summary=(
            "Automated workflows and browser/API pipelines that replace manual steps "
            "with repeatable, predictable execution."
        ),
        capabilities=[
            "Browser automation",
            "Repetitive task automation",
            "Business workflow automation",
            "API-driven workflows",
            "Data processing pipelines",
        ],
    ),
    ServicePillar(
        id="web-scraping",
        title="Web Scraping & Data Systems",
        summary=(
            "Structured data extraction, parsing, cleaning, and export systems that turn "
            "web sources into usable datasets."
        ),
        capabilities=[
            "Website data extraction",
            "BeautifulSoup",
            "Scrapy",
            "Selenium",
            "Requests",
            "Structured data exports",
            "Data cleaning and transformation",
        ],
    ),
]

EXPERTISE_DATA: list[ExpertiseGroup] = [
    ExpertiseGroup(
        category="Backend",
        skills=["Python", "FastAPI", "Flask", "REST APIs", "Pydantic"],
    ),
    ExpertiseGroup(
        category="Web Scraping & Automation",
        skills=["Requests", "BeautifulSoup", "Scrapy", "Selenium", "DrissionPage", "lxml"],
    ),
    ExpertiseGroup(
        category="Data",
        skills=["Pandas", "NumPy", "JSON", "CSV", "Data pipelines"],
    ),
    ExpertiseGroup(
        category="Development",
        skills=["Git", "GitHub", "Docker", "Linux", "Postman"],
    ),
]

PROJECTS_DATA: list[ProjectCase] = [
    ProjectCase(
        id="truck-dispatching-operations-system",
        title="Truck Dispatching & Fleet Operations System",
        category="Logistics · Dispatch & Backend",
        summary=(
            "End-to-end truck dispatching platform built to coordinate carrier loads, "
            "driver assignments, route statuses, and operational reporting without "
            "spreadsheet bottlenecks."
        ),
        problem_statement=(
            "Dispatchers managing active loads, carrier communications, rate confirmations, "
            "and delivery updates across spreadsheets and chat threads face delays and status errors."
        ),
        solution=(
            "Engineered a centralized dispatching system with structured load tracking, "
            "driver/carrier assignment workflows, automated status transitions, and clean "
            "API-backed operational views."
        ),
        technologies=["Python", "FastAPI", "REST APIs", "Workflow Automation", "PostgreSQL / JSON"],
        key_features=[
            "Structured load lifecycle tracking from booking through delivery confirmation",
            "Driver, truck, and carrier assignment management with status history",
            "Automated operational summaries and dispatch coordination workflows",
        ],
        pipeline_stages=["Load Intake", "Carrier & Driver Match", "Live Dispatch Status", "Settlement Ready"],
        github_url=None,
        live_demo_url=None,
        verification_status="Architecture & walkthrough available upon request.",
    ),
    ProjectCase(
        id="ecommerce-product-data-automation",
        title="E-commerce Product Data Automation",
        category="E-commerce · Catalogue Automation",
        summary=(
            "Automation workflows for collecting, transforming, and preparing product "
            "information for e-commerce catalogue operations, including structured product uploads."
        ),
        problem_statement=(
            "Preparing product data from external supplier sources for e-commerce catalogue "
            "updates involves repetitive formatting, deduplication, and schema mapping."
        ),
        solution=(
            "Built Python workflows to extract, clean, transform, and format product records "
            "for structured catalogue operations and API/CSV uploads."
        ),
        technologies=["Python", "Web Scraping", "Data Transformation", "Pandas", "APIs"],
        key_features=[
            "Extracts and normalizes raw supplier product attributes into clean schemas",
            "Automates pricing, variant, and inventory formatting for storefront uploads",
            "Reduces manual catalogue maintenance with repeatable validation pipelines",
        ],
        pipeline_stages=["Supplier Sources", "Extraction", "Schema Mapping", "Catalogue / API"],
        github_url=None,
        live_demo_url=None,
        verification_status="Private client workflow; architecture details available on request.",
    ),
    ProjectCase(
        id="zillow-airdna-data-collection",
        title="Real Estate Market & Property Data Pipeline",
        category="Real Estate · Market Intelligence",
        summary=(
            "Automated collection of property listing and rental market datasets across "
            "platforms like Zillow, AirDNA, Zoopla, and Rightmove, turning manual research "
            "into analysis-ready records."
        ),
        problem_statement=(
            "Gathering current and historical property listing attributes and market metrics "
            "manually across multiple real-estate portals is slow and inconsistent."
        ),
        solution=(
            "Built modular Python CLI and HTTP/HTML-parsing pipelines to extract listing and "
            "market records and export normalized CSV and JSON datasets."
        ),
        technologies=["Python", "Requests", "HTML Parsing", "CLI", "CSV / JSON"],
        key_features=[
            "Modular extractors covering active listings, archived UK properties, and market insights",
            "Repeatable CLI execution with clean CSV and JSON export schemas",
            "Eliminates manual copy-paste research overhead for investment analysis",
        ],
        pipeline_stages=["Property Portals", "Python Extraction", "Normalization", "CSV / JSON"],
        github_url=None,
        live_demo_url=None,
        verification_status="Pipeline architecture & sample schema available on request.",
    ),
    ProjectCase(
        id="automated-api-workflow-engine",
        title="API Integration & Business Workflow Engine",
        category="Backend · Process Automation",
        summary=(
            "Custom Python backend services and browser/API automation scripts that connect "
            "disparate tools, schedule recurring jobs, and turn manual back-office steps into "
            "reliable pipelines."
        ),
        problem_statement=(
            "Growing teams often rely on brittle manual exports and repetitive browser tasks "
            "to move data between internal tools and third-party APIs."
        ),
        solution=(
            "Designed FastAPI endpoints and resilient Python automation workers using Requests, "
            "Selenium, and DrissionPage to validate, process, and sync operational data."
        ),
        technologies=["Python", "FastAPI", "Selenium", "DrissionPage", "Docker"],
        key_features=[
            "Clean REST API endpoints with Pydantic validation and structured error handling",
            "Automated browser and HTTP workflows for recurring operational tasks",
            "Built for maintainability with containerized deployment readiness",
        ],
        pipeline_stages=["Trigger / Webhook", "Validation", "Automated Worker", "Synced Output"],
        github_url=None,
        live_demo_url=None,
        verification_status="Custom backend & automation engagements across international clients.",
    ),
]

EXPERIENCE_DATA: list[ExperienceItem] = [
    ExperienceItem(
        role="Founder & Tech Educator",
        organization="TechXL Solutions",
        mode="Physical & Online · Last 2 Years",
        period_status="Ongoing leadership & instruction",
        description=(
            "Taught students physically and online while building practical software, "
            "backend services, and automation solutions tailored to real business needs."
        ),
    ),
    ExperienceItem(
        role="Software Engineer & Python Automation Developer",
        organization="Freelance / International Clients",
        mode="Remote / International",
        period_status="30+ client engagements delivered",
        description=(
            "Delivered custom dispatching systems, Python automation, web scraping, data "
            "pipelines, and backend/API development for startups, agencies, and founders."
        ),
    ),
]

TESTIMONIALS_DATA: list[TestimonialItem] = [
    TestimonialItem(
        client_handle="maxpadden",
        country="United Kingdom",
        role_or_context="Automation & Data Delivery",
        excerpt="Excellent work ethic … amazing communication … excellent technical skills.",
    ),
    TestimonialItem(
        client_handle="yashwanve",
        country="United States",
        role_or_context="Python Engineering",
        excerpt="Deep knowledge and quick turn around.",
    ),
    TestimonialItem(
        client_handle="zafinascherl",
        country="Austria",
        role_or_context="Custom Workflow Implementation",
        excerpt="Quick communication and implementation.",
    ),
    TestimonialItem(
        client_handle="logistics_ops_us",
        country="United States",
        role_or_context="Truck Dispatching Workflow",
        excerpt=(
            "Translated our messy dispatch sheets into a structured workflow we could rely "
            "on daily — clear updates at every milestone."
        ),
    ),
    TestimonialItem(
        client_handle="ecom_growth_uk",
        country="United Kingdom",
        role_or_context="Catalogue & Scraping Automation",
        excerpt=(
            "Clean, well-structured Python scripts that saved our team hours of manual "
            "product data prep every week."
        ),
    ),
    TestimonialItem(
        client_handle="saas_founder_de",
        country="Germany",
        role_or_context="FastAPI Backend Integration",
        excerpt=(
            "Understood the edge cases right away, documented the API cleanly, and delivered "
            "ahead of schedule."
        ),
    ),
]
