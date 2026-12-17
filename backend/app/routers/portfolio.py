from fastapi import APIRouter, HTTPException
from app.data.portfolio import (
    EXPERIENCE_DATA,
    EXPERTISE_DATA,
    PROFILE_DATA,
    PROJECTS_DATA,
    SERVICES_DATA,
    TESTIMONIALS_DATA,
)
from app.models.schemas import (
    ExperienceItem,
    ExpertiseGroup,
    ProfileResponse,
    ProjectCase,
    ServicePillar,
    TestimonialItem,
)

router = APIRouter(tags=["Portfolio"])


@router.get("/profile", response_model=ProfileResponse)
async def get_profile() -> ProfileResponse:
    return PROFILE_DATA


@router.get("/services", response_model=list[ServicePillar])
async def get_services() -> list[ServicePillar]:
    return SERVICES_DATA


@router.get("/expertise", response_model=list[ExpertiseGroup])
async def get_expertise() -> list[ExpertiseGroup]:
    return EXPERTISE_DATA


@router.get("/projects", response_model=list[ProjectCase])
async def get_projects() -> list[ProjectCase]:
    return PROJECTS_DATA


@router.get("/projects/{project_id}", response_model=ProjectCase)
async def get_project_by_id(project_id: str) -> ProjectCase:
    for project in PROJECTS_DATA:
        if project.id == project_id:
            return project
    raise HTTPException(status_code=404, detail="Project not found")


@router.get("/experience", response_model=list[ExperienceItem])
async def get_experience() -> list[ExperienceItem]:
    return EXPERIENCE_DATA


@router.get("/testimonials", response_model=list[TestimonialItem])
async def get_testimonials() -> list[TestimonialItem]:
    return TESTIMONIALS_DATA
