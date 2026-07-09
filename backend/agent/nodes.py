import os
from dotenv import load_dotenv
from langchain_ollama import ChatOllama
from langchain_core.messages import AIMessage
from agent.state import AnalystState
from tools.csv_parser import get_csv_summary
from tools.code_executor import execute_code

load_dotenv()

llm = ChatOllama(
    model=os.getenv("MODEL_NAME", "qwen2.5:7b"),
    base_url=os.getenv("OLLAMA_BASE_URL", "http://localhost:11434"),
    temperature=0
)

CODE_PROMPT = """Eres un analista de datos experto en Python.
Tienes acceso a un DataFrame de pandas llamado `df` con estos datos:

{csv_info}

El usuario pregunta: {question}

Escribe código Python que:
1. Analice los datos del DataFrame `df`
2. Genere una gráfica con matplotlib si es relevante
3. Guarde el resultado en una variable llamada `output` con el análisis en texto

IMPORTANTE:
- El DataFrame ya está cargado como `df`
- pandas está disponible como `pd`
- matplotlib.pyplot está disponible como `plt`
- Si haces una gráfica, usa plt.figure() y plt.title()
- Guarda siempre el análisis textual en la variable `output`
- Escribe SOLO el código Python, sin explicaciones ni markdown

Código:"""

ANSWER_PROMPT = """Eres un analista de datos. Explica los siguientes resultados de análisis de forma clara y concisa en español:

Pregunta del usuario: {question}
Resultado del análisis: {result}

Da una explicación útil y amigable."""

def generate_code(state: AnalystState) -> AnalystState:
    last_message = state["messages"][-1].content
    csv_info = state.get("csv_info", "")
    prompt = CODE_PROMPT.format(csv_info=csv_info, question=last_message)
    response = llm.invoke(prompt)
    code = response.content.strip()
    if "```python" in code:
        code = code.split("```python")[1].split("```")[0].strip()
    elif "```" in code:
        code = code.split("```")[1].split("```")[0].strip()
    return {"generated_code": code}

def execute_analysis(state: AnalystState) -> AnalystState:
    code = state.get("generated_code", "")
    csv_path = state.get("csv_path", "")
    result = execute_code(code, csv_path)
    return {
        "chart_base64": result.get("chart_base64"),
        "execution_result": result.get("output", ""),
        "error": None if result["success"] else result["output"]
    }

def generate_answer(state: AnalystState) -> AnalystState:
    last_message = state["messages"][-1].content
    result = state.get("execution_result", "")
    prompt = ANSWER_PROMPT.format(question=last_message, result=result)
    response = llm.invoke(prompt)
    return {"messages": [AIMessage(content=response.content)]}