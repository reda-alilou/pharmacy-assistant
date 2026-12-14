"""Persist contact requests locally, apart from chat state."""

from datetime import timedelta

from sqlalchemy import delete, func, select
from sqlalchemy.dialects.postgresql import insert
from sqlalchemy.exc import SQLAlchemyError

from pharmacy_contracts.errors import StorageUnavailable
from pharmacy_core.storage.postgres.models import contact_messages as messages


class ContactInbox:
    def __init__(self, engine):
        self.engine = engine

    def receive(self, submission_id, email, message):
        try:
            with self.engine.begin() as db:
                saved = db.scalar(
                    insert(messages).values(id=submission_id, email=email, message=message)
                    .on_conflict_do_nothing(index_elements=[messages.c.id])
                    .returning(messages.c.id)
                )
                if saved is not None:
                    return True
                existing = db.execute(
                    select(messages.c.email, messages.c.message)
                    .where(messages.c.id == submission_id)
                ).one_or_none()
                return existing == (email, message)
        except SQLAlchemyError:
            raise StorageUnavailable() from None

    def cleanup(self):
        try:
            with self.engine.begin() as db:
                db.execute(delete(messages).where(messages.c.created_at < func.now() - timedelta(days=30)))
        except SQLAlchemyError:
            raise StorageUnavailable() from None
