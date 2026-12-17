from fastapi.testclient import TestClient
from app.main import app

client = TestClient(app)


def test_health():
    res = client.get("/health")
    assert res.status_code == 200
    assert res.json()["status"] == "ok"


def test_portfolio_endpoints():
    assert client.get("/api/v1/profile").status_code == 200
    assert len(client.get("/api/v1/projects").json()) == 4
    assert len(client.get("/api/v1/services").json()) == 3
    assert len(client.get("/api/v1/expertise").json()) == 4
    assert len(client.get("/api/v1/testimonials").json()) == 6


def test_contact_honeypot_and_fallback():
    spam_res = client.post(
        "/api/v1/contact",
        json={
            "name": "Bot User",
            "email": "bot@example.com",
            "project_type": "Python Automation",
            "message": "Automated spam message body here.",
            "website": "http://spam.example.com",
        },
    )
    assert spam_res.status_code == 400

    valid_res = client.post(
        "/api/v1/contact",
        json={
            "name": "Alex Recruiter",
            "email": "alex@company.com",
            "project_type": "Full-Time / Remote Role",
            "message": "Interested in discussing a Python backend and automation role.",
        },
    )
    assert valid_res.status_code == 200
    data = valid_res.json()
    assert data["accepted"] is True
    assert data["mailto_url"].startswith("mailto:muhammadkaleemfts@gmail.com")
