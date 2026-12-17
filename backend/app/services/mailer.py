import asyncio
import smtplib
from email.message import EmailMessage
from urllib.parse import quote

from app.config import settings
from app.models.schemas import ContactInquiryRequest, ContactInquiryResponse


def build_mailto_url(payload: ContactInquiryRequest) -> str:
    subject = quote(f"[KALEEM.DEV] {payload.project_type} — {payload.name}")
    body = quote(
        f"Name: {payload.name}\n"
        f"Email: {payload.email}\n"
        f"Project Type: {payload.project_type}\n"
        f"Budget Range: {payload.budget_range or 'Not specified'}\n\n"
        f"Message:\n{payload.message}"
    )
    return f"mailto:{settings.contact_recipient_email}?subject={subject}&body={body}"


def _send_smtp_sync(payload: ContactInquiryRequest) -> None:
    msg = EmailMessage()
    msg["Subject"] = f"[KALEEM.DEV] {payload.project_type} from {payload.name}"
    msg["From"] = settings.smtp_from_email
    msg["To"] = settings.contact_recipient_email
    msg["Reply-To"] = str(payload.email)
    msg.set_content(
        f"Name: {payload.name}\n"
        f"Email: {payload.email}\n"
        f"Project Type: {payload.project_type}\n"
        f"Budget Range: {payload.budget_range or 'Not specified'}\n\n"
        f"{payload.message}"
    )

    with smtplib.SMTP(settings.smtp_host, settings.smtp_port, timeout=15) as server:
        if settings.smtp_use_tls:
            server.starttls()
        if settings.smtp_username and settings.smtp_password:
            server.login(settings.smtp_username, settings.smtp_password)
        server.send_message(msg)


async def dispatch_contact_inquiry(payload: ContactInquiryRequest) -> ContactInquiryResponse:
    mailto_url = build_mailto_url(payload)

    if not settings.email_delivery_configured:
        return ContactInquiryResponse(
            accepted=True,
            delivery_mode="mailto_fallback_required",
            detail=(
                "Inquiry validated on server. SMTP environment variables are not yet "
                "configured, so use the direct mailto link or configure SMTP in .env."
            ),
            mailto_url=mailto_url,
        )

    await asyncio.to_thread(_send_smtp_sync, payload)
    return ContactInquiryResponse(
        accepted=True,
        delivery_mode="smtp_sent",
        detail="Inquiry validated and delivered to Muhammad Kaleem.",
        mailto_url=mailto_url,
    )
