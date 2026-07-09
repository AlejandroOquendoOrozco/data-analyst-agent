# 📊 Agente Analista de Datos con IA

Agente que analiza CSVs, genera código Python automáticamente y crea gráficas. Stack: LangGraph + FastAPI + React + Ollama (Qwen2.5 7B).

## 🛠️ Stack
- **LLM:** Qwen2.5 7B (local via Ollama)
- **Backend:** FastAPI + LangGraph + pandas + matplotlib
- **Frontend:** React + Vite
- **Python:** 3.12

## 🚀 Correr el proyecto

**Terminal 1 — Ollama:**
```bash
ollama serve
```

**Terminal 2 — Backend:**
```bash
cd backend
python -m uvicorn main:app --reload
```

**Terminal 3 — Frontend:**
```bash
cd frontend
npm run dev
```

## ✨ Funcionalidades
- Sube cualquier CSV
- El agente genera código Python automáticamente
- Ejecuta análisis con pandas
- Genera gráficas con matplotlib
- Responde preguntas en español