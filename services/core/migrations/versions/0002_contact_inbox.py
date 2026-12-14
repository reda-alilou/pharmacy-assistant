"""Add the local project contact inbox."""

from alembic import op
import sqlalchemy as sa


revision = "core_0002"
down_revision = "core_0001"
branch_labels = None
depends_on = None


def upgrade():
    op.create_table(
        "contact_messages",
        sa.Column("id", sa.Uuid(), primary_key=True),
        sa.Column("email", sa.Text(), nullable=False),
        sa.Column("message", sa.Text(), nullable=False),
        sa.Column("created_at", sa.DateTime(timezone=True), nullable=False, server_default=sa.func.now()),
        schema="core",
    )
    op.create_index("ix_contact_messages_created_at", "contact_messages", ["created_at"], schema="core")


def downgrade():
    op.drop_table("contact_messages", schema="core")
