import pandas as pd
import matplotlib
matplotlib.use('Agg')
import matplotlib.pyplot as plt
import io
import base64
import traceback

def execute_code(code: str, csv_path: str) -> dict:
    df = pd.read_csv(csv_path)
    buf = io.BytesIO()

    local_vars = {
        "df": df,
        "pd": pd,
        "plt": plt,
        "buf": buf,
    }

    try:
        exec(code, {"__builtins__": __builtins__}, local_vars)

        if plt.get_fignums():
            plt.savefig(buf, format='png', bbox_inches='tight', dpi=100)
            plt.close('all')
            buf.seek(0)
            chart_base64 = base64.b64encode(buf.read()).decode('utf-8')
        else:
            chart_base64 = None

        output = local_vars.get("output", "Código ejecutado correctamente.")
        return {"success": True, "chart_base64": chart_base64, "output": str(output)}

    except Exception as e:
        plt.close('all')
        return {"success": False, "chart_base64": None, "output": traceback.format_exc()}