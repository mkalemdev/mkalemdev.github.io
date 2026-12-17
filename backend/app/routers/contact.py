from fastapi import APIRouter, HTTPException
from app.models.schemas import ContactInquiryRequest, ContactInquiryResponse
from app.services.mailer import dispatch_contact_inquiry

router = APIRouter(tags=["Contact"])


@router.post("/contact", response_model=ContactInquiryResponse, status_code=200)
async def submit_contact(payload: ContactInquiryRequest) -> ContactInquiryResponse:
    if payload.website:
        raise HTTPException(status_code=400, detail="Spam check failed.")
    return await dispatch_contact_inquiry(payload)
