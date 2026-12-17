from typing import Literal
from pydantic import BaseModel, ConfigDict, EmailStr, Field


class SocialLink(BaseModel):
    platform: str
    url: str


class ServicePillar(BaseModel):
    id: str
    title: str
    summary: str
    capabilities: list[str]


class ExpertiseGroup(BaseModel):
    category: str
    skills: list[str]


class ProjectCase(BaseModel):
    id: str
    title: str
    category: str
    summary: str
    problem_statement: str
    solution: str
    technologies: list[str]
    key_features: list[str]
    pipeline_stages: list[str]
    github_url: str | None = None
    live_demo_url: str | None = None
    verification_status: str


class ExperienceItem(BaseModel):
    role: str
    organization: str
    mode: str
    period_status: str
    description: str


class TestimonialItem(BaseModel):
    client_handle: str
    country: str
    excerpt: str
    role_or_context: str | None = None
    source_url: str | None = None
    verification_note: str | None = None


class ProfileResponse(BaseModel):
    name: str
    brand: str
    tagline: str
    headline: str
    subheadline: str
    primary_role: str
    positioning_tags: list[str]
    location: str
    availability: str
    email: str
    socials: list[SocialLink]
    about_heading: str
    about_paragraphs: list[str]
    fiverr_rating_reported: str
    fiverr_review_count_status: str


class ContactInquiryRequest(BaseModel):
    model_config = ConfigDict(str_strip_whitespace=True)

    name: str = Field(min_length=2, max_length=120)
    email: EmailStr
    project_type: Literal[
        "Backend & API Development",
        "Python Automation",
        "Web Scraping & Data Systems",
        "Full-Time / Remote Role",
        "Agency Partnership",
    ]
    budget_range: str | None = Field(default=None, max_length=120)
    message: str = Field(min_length=10, max_length=4000)
    website: str | None = Field(default=None, max_length=200)


class ContactInquiryResponse(BaseModel):
    accepted: bool
    delivery_mode: Literal["smtp_sent", "mailto_fallback_required"]
    detail: str
    mailto_url: str
