
from flask import Flask, render_template
from pathlib import Path

# Ubicación exacta del proyecto
BASE_DIR = Path(__file__).resolve().parent

app = Flask(
    __name__,
    template_folder=str(BASE_DIR / "templates"),
    static_folder=str(BASE_DIR / "static")
)

@app.route("/")
def home():
    return render_template("index.html")

if __name__ == "__main__":
    audio = BASE_DIR / "static" / "audio" / "rodolfo.mp3"

    print("CARPETA DEL PROYECTO:", BASE_DIR)
    print("RUTA DE LA MUSICA:", audio)
    print("¿EXISTE LA MUSICA?:", audio.exists())

    app.run(host="0.0.0.0", port=5000, debug=False)
