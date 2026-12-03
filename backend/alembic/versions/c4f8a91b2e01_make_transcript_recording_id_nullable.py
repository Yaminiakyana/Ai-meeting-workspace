"""make transcript recording_id nullable

Revision ID: c4f8a91b2e01
Revises: 3a8c5d2e1f40
Create Date: 2026-12-03 15:30:00.000000

"""
from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa


# revision identifiers, used by Alembic.
revision: str = 'c4f8a91b2e01'
down_revision: Union[str, Sequence[str], None] = '3a8c5d2e1f40'
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    """Allow live transcripts to be stored without a recording_id."""
    op.alter_column(
        'transcripts',
        'recording_id',
        existing_type=sa.Integer(),
        nullable=True,
    )


def downgrade() -> None:
    """Revert recording_id nullability."""
    op.alter_column(
        'transcripts',
        'recording_id',
        existing_type=sa.Integer(),
        nullable=False,
    )
