"""
Raffles NYE Gala call dispositions.

The calling engine's post-call extraction writes one ``call_outcome`` code per call
(ai_insights.custom_extraction_fields.call_outcome). Each code maps to one
dashboard label; NO-RESPONSE deliberately maps to no disposition.
"""

from __future__ import annotations

from typing import Dict, List, Optional

WANTS_TICKETS = "Wants Tickets"
CALLBACK = "Callback"
THINKING = "Thinking"
NOT_INTERESTED = "Not Interested"
HAS_PLANS = "Has Plans"
DND = "DND"
WRONG_NUMBER = "Wrong Number"

# Display / filter order.
DISPOSITIONS: List[str] = [
    WANTS_TICKETS,
    CALLBACK,
    THINKING,
    NOT_INTERESTED,
    HAS_PLANS,
    DND,
    WRONG_NUMBER,
]

# Dashboard tiles group the labels into three actionable buckets.
FOLLOW_UP_DISPOSITIONS: List[str] = [CALLBACK, THINKING]
DECLINED_DISPOSITIONS: List[str] = [NOT_INTERESTED, HAS_PLANS, DND, WRONG_NUMBER]

# Filter values that expand to several labels (dashboard tile drill-down).
FOLLOW_UP_GROUP = "Follow-up"
DECLINED_GROUP = "Declined"
DISPOSITION_GROUPS: Dict[str, List[str]] = {
    FOLLOW_UP_GROUP: FOLLOW_UP_DISPOSITIONS,
    DECLINED_GROUP: DECLINED_DISPOSITIONS,
}

_OUTCOME_CODES: Dict[str, str] = {
    "TRANSFER-REQUESTED": WANTS_TICKETS,
    "CALLBACK": CALLBACK,
    "THINKING": THINKING,
    "NOT-INTERESTED": NOT_INTERESTED,
    "HAS-PLANS": HAS_PLANS,
    "DND": DND,
    "WRONG-NUMBER": WRONG_NUMBER,
    "NO-RESPONSE": "",
}

_BOOKING_INTEREST: Dict[str, str] = {
    "yes": WANTS_TICKETS,
    "maybe": THINKING,
    "no": NOT_INTERESTED,
}

# Campaign live counters (campaigns.dispositions.*).
CAMPAIGN_BUCKETS: Dict[str, str] = {
    WANTS_TICKETS: "interested",
    THINKING: "semiInterested",
    CALLBACK: "callback",
    NOT_INTERESTED: "notInterested",
    HAS_PLANS: "notInterested",
    DND: "notInterested",
    WRONG_NUMBER: "notInterested",
}


def _code(value: object) -> str:
    return str(value or "").strip().upper().replace("_", "-").replace(" ", "-")


def is_known_outcome_code(value: object) -> bool:
    return _code(value) in _OUTCOME_CODES


def disposition_from_outcome_code(value: object) -> str:
    """Label for an engine call_outcome code; "" for NO-RESPONSE or an unknown code."""
    return _OUTCOME_CODES.get(_code(value), "")


def disposition_from_booking_interest(value: object) -> str:
    return _BOOKING_INTEREST.get(str(value or "").strip().lower(), "")


def canonical_disposition(value: object) -> Optional[str]:
    """Case-insensitive match of free text against the Raffles labels."""
    text = str(value or "").strip().lower()
    for label in DISPOSITIONS:
        if label.lower() == text:
            return label
    return None
