import os
import glob
try:
    from pypdf import PdfReader
except ImportError:
    import sys
    import subprocess
    subprocess.check_call([sys.executable, "-m", "pip", "install", "pypdf"])
    from pypdf import PdfReader

pdf_dir = r"C:\Users\carlo\OneDrive\Personal\Tec Actividades Tareas\6° Semestre\Programación Web\Unidad 3 - Programación del lado del cliente\Ejercicios\Proyecto"
output_dir = r"C:\Users\carlo\OneDrive\Personal\Tec Actividades Tareas\6° Semestre\Programación Web\Unidad 3 - Programación del lado del cliente\Ejercicios\Proyecto\pdf_texts"
os.makedirs(output_dir, exist_ok=True)

pdf_files = glob.glob(os.path.join(pdf_dir, "*.pdf"))
for pdf_file in pdf_files:
    try:
        reader = PdfReader(pdf_file)
        text = ""
        for page in reader.pages:
            text += page.extract_text() + "\n"
        
        base_name = os.path.basename(pdf_file)
        txt_name = base_name.replace(".pdf", ".txt")
        out_path = os.path.join(output_dir, txt_name)
        with open(out_path, "w", encoding="utf-8") as f:
            f.write(text)
        print(f"Extracted {base_name}")
    except Exception as e:
        print(f"Error on {pdf_file}: {e}")
