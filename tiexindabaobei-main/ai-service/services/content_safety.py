from typing import Dict


class ContentSafetyService:
    def __init__(self):
        # Placeholders for provider credentials
        self.enabled = False

    def check_text(self, text: str) -> Dict[str, object]:
        # Stubbed pass-through; integrate real provider later
        return {"passed": True, "categories": []}


