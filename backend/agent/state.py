from typing import Annotated
from langgraph.graph import add_messages
from typing_extensions import TypedDict

class AnalystState(TypedDict, total=False):
    messages: Annotated[list, add_messages]
    csv_path: str
    csv_info: str
    generated_code: str
    chart_base64: str | None
    execution_result: str
    error: str | None