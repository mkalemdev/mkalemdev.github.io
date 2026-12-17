import { FALLBACK_PORTFOLIO_DATA } from "./fallback-data";
import type {
  ContactInquiryResponse,
  ContactPayload,
  ContactSubmitResult,
  ExperienceItem,
  ExpertiseGroup,
  PortfolioData,
  ProfileResponse,
  ProjectCase,
  ServicePillar,
  TestimonialItem,
} from "./types";

const API_BASE_URL =
  process.env.NEXT_PUBLIC_FASTAPI_URL?.replace(/\/$/, "") || "http://localhost:8000";

function formatErrorDetail(detail: unknown): string {
  if (typeof detail === "string" && detail.trim()) {
    return detail;
  }
  if (Array.isArray(detail)) {
    const messages = detail
      .map((item) => {
        if (typeof item === "string") return item;
        if (item && typeof item === "object") {
          const record = item as { loc?: unknown[]; msg?: unknown };
          const field = Array.isArray(record.loc)
            ? record.loc.filter((part) => part !== "body").join(".")
            : "";
          const msg = typeof record.msg === "string" ? record.msg : "";
          return field && msg ? `${field}: ${msg}` : msg;
        }
        return "";
      })
      .filter(Boolean);
    if (messages.length > 0) {
      return messages.join(" | ");
    }
  }
  return "Could not validate inquiry on server.";
}

export function buildMailtoFallback(payload: ContactPayload, recipientEmail = "muhammadkaleemfts@gmail.com"): string {
  const subject = encodeURIComponent(
    `[KALEEM.DEV] ${payload.project_type} — ${payload.name}`
  );
  const body = encodeURIComponent(
    `Name: ${payload.name}\nEmail: ${payload.email}\nProject Type: ${payload.project_type}\nBudget: ${payload.budget_range || "Not specified"}\n\n${payload.message}`
  );
  return `mailto:${recipientEmail}?subject=${subject}&body=${body}`;
}

async function fetchEndpoint<T>(path: string, signal: AbortSignal): Promise<T> {
  const res = await fetch(`${API_BASE_URL}${path}`, {
    method: "GET",
    cache: "no-store",
    signal,
  });
  if (!res.ok) {
    throw new Error(`HTTP ${res.status} on ${path}`);
  }
  return (await res.json()) as T;
}

export async function fetchPortfolioData(): Promise<PortfolioData> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 2500);

  try {
    const [profile, services, expertise, projects, experience, testimonials] =
      await Promise.all([
        fetchEndpoint<ProfileResponse>("/api/v1/profile", controller.signal),
        fetchEndpoint<ServicePillar[]>("/api/v1/services", controller.signal),
        fetchEndpoint<ExpertiseGroup[]>("/api/v1/expertise", controller.signal),
        fetchEndpoint<ProjectCase[]>("/api/v1/projects", controller.signal),
        fetchEndpoint<ExperienceItem[]>("/api/v1/experience", controller.signal),
        fetchEndpoint<TestimonialItem[]>("/api/v1/testimonials", controller.signal),
      ]);

    return {
      profile,
      services,
      expertise,
      projects,
      experience,
      testimonials,
      source: "backend",
    };
  } catch {
    return FALLBACK_PORTFOLIO_DATA;
  } finally {
    clearTimeout(timer);
  }
}

export async function sendInquiryToFastAPI(
  payload: ContactPayload,
  recipientEmail?: string
): Promise<ContactSubmitResult> {
  const sanitizedPayload: ContactPayload = {
    name: payload.name.trim(),
    email: payload.email.trim(),
    project_type: payload.project_type,
    budget_range: payload.budget_range?.trim() || undefined,
    message: payload.message.trim(),
    website: payload.website?.trim() || undefined,
  };

  const mailtoUrl = buildMailtoFallback(sanitizedPayload, recipientEmail);

  try {
    const res = await fetch(`${API_BASE_URL}/api/v1/contact`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(sanitizedPayload),
    });

    let data: Partial<ContactInquiryResponse> & { detail?: unknown } = {};
    try {
      data = (await res.json()) as Partial<ContactInquiryResponse> & { detail?: unknown };
    } catch {
      if (!res.ok) {
        return {
          ok: false,
          message: `Server returned HTTP ${res.status}. Use the direct email link below.`,
          mailtoUrl,
        };
      }
    }

    if (!res.ok) {
      return {
        ok: false,
        message: formatErrorDetail(data?.detail),
        mailtoUrl,
      };
    }

    return {
      ok: true,
      message:
        typeof data.detail === "string" && data.detail
          ? data.detail
          : "Inquiry processed.",
      mailtoUrl: data.mailto_url || mailtoUrl,
      deliveryMode: data.delivery_mode,
    };
  } catch {
    return {
      ok: false,
      message:
        "FastAPI server unreachable or not yet running. Use the direct mailto link or start uvicorn.",
      mailtoUrl,
    };
  }
}
