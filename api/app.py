
import os
import json
from pathlib import Path
from flask import Flask, jsonify, request

app = Flask(__name__)

# Configuracion del servicio mediante variables de entorno
APP_ENV = os.getenv("APP_ENV", "local")
APP_PORT = int(os.getenv("APP_PORT", "5000"))

# Ubicacion del catalogo de documentos simulados
DATA_FILE = Path(__file__).parent / "documentos.json"


def cargar_documentos():
    """Carga los documentos desde el archivo JSON."""
    with DATA_FILE.open("r", encoding="utf-8") as archivo:
        return json.load(archivo)


@app.route("/health", methods=["GET"])
def health():
    """Comprueba el estado del servicio."""
    return jsonify({
        "status": "ok",
        "service": "api-documentos",
        "environment": APP_ENV
    }), 200


@app.route("/api/documentos", methods=["GET"])
def obtener_documentos():
    """Entrega el catalogo de documentos administrativos."""
    documentos = cargar_documentos()

    categoria = request.args.get("categoria", "").strip()
    busqueda = request.args.get("buscar", "").strip().casefold()

    # Filtrado por categoria
    if categoria:
        documentos = [
            documento for documento in documentos
            if documento["categoria"].casefold()
            == categoria.casefold()
        ]

    # Busqueda por nombre o codigo
    if busqueda:
        documentos = [
            documento for documento in documentos
            if busqueda in documento["nombre"].casefold()
            or busqueda in documento["codigo"].casefold()
        ]

    return jsonify({
        "total": len(documentos),
        "documentos": documentos
    }), 200


if __name__ == "__main__":
    app.run(
        host="0.0.0.0",
        port=APP_PORT,
        debug=False
    )
