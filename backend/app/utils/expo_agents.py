"""Agents shown in dashboard / AI Calling filters, and how each maps onto call_history.agent_id."""

from __future__ import annotations

from typing import Any, Dict, List, Optional

from ..core.config import settings

EXCLUDE_TEST_CALLS: Dict[str, Any] = {"is_test_call": {"$ne": True}}


def list_expo_filter_agents() -> List[Dict[str, str]]:
    campaign_id = (settings.VAANII_CAMPAIGN_ID or "").strip()
    if not campaign_id:
        return []
    return [{"id": campaign_id, "name": settings.VAANII_AGENT_NAME, "status": "processed"}]


def call_agent_clause(agent_id: Optional[str]) -> Optional[Dict[str, Any]]:
    """call_history match for one filter-agent id; None means all agents."""
    aid = (agent_id or "").strip()
    if not aid or aid == "all":
        return None
    return {"agent_id": aid}
