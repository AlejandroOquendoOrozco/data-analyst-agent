import pandas as pd

def parse_csv(file_path: str) -> dict:
    df = pd.read_csv(file_path)
    info = {
        "columns": list(df.columns),
        "shape": df.shape,
        "dtypes": df.dtypes.astype(str).to_dict(),
        "sample": df.head(3).to_string(),
        "describe": df.describe().to_string()
    }
    return info

def get_csv_summary(file_path: str) -> str:
    info = parse_csv(file_path)
    return f"""
Columnas: {info['columns']}
Filas x Columnas: {info['shape']}
Tipos de datos: {info['dtypes']}
Muestra de datos:
{info['sample']}
Estadísticas:
{info['describe']}
"""