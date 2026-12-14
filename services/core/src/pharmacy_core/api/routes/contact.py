from typing import Annotated
from uuid import UUID

from fastapi import APIRouter, HTTPException, Request, Response
from pydantic import BaseModel, ConfigDict, StringConstraints

from pharmacy_contracts.errors import StorageUnavailable


router = APIRouter()


class ContactSubmission(BaseModel):
    model_config = ConfigDict(extra="forbid", str_strip_whitespace=True)

    submission_id: UUID
    email: Annotated[str, StringConstraints(max_length=254, pattern=r"^[^\s@]+@[^\s@]+\.[^\s@]+$")]
    message: Annotated[str, StringConstraints(min_length=10, max_length=2000)]


@router.post("/contact", status_code=204)
def submit_contact(submission: ContactSubmission, request: Request) -> Response:
    inbox = getattr(request.app.state, "contact_inbox", None)
    if inbox is None:
        raise StorageUnavailable()
    if not inbox.receive(submission.submission_id, submission.email, submission.message):
        raise HTTPException(409, detail={"code": "contact_submission_conflict"})
    return Response(status_code=204)
