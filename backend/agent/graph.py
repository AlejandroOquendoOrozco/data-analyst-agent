from langgraph.graph import StateGraph, END
from langgraph.checkpoint.memory import InMemorySaver
from agent.state import AnalystState
from agent.nodes import generate_code, execute_analysis, generate_answer

checkpointer = InMemorySaver()

def build_graph():
    graph = StateGraph(AnalystState)
    graph.add_node("generate_code", generate_code)
    graph.add_node("execute", execute_analysis)
    graph.add_node("answer", generate_answer)
    graph.set_entry_point("generate_code")
    graph.add_edge("generate_code", "execute")
    graph.add_edge("execute", "answer")
    graph.add_edge("answer", END)
    return graph.compile(checkpointer=checkpointer)

agent_graph = build_graph()