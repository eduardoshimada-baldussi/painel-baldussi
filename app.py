from flask import Flask, request, jsonify
from flask_cors import CORS
import requests

app = Flask(__name__)
CORS(app)  # 🔥 ESSA LINHA RESOLVE

ENDPOINT_REAL = "https://cloud10.baldussi.com.br/suite/api/listar_historico_chamada"

@app.route("/consulta", methods=["POST"])
def consulta():

    dados_front = request.json

    payload = {
        "autenticacao": {
            "usuario": "bd_metricx",
            "token": "6df90963-ff8d-4eac-a056-7e0a6f65b494"
        },
        "cliente_id": 0,
        "data_inicial": dados_front["data_inicial"],
        # "hora_inicial": dados_front["hora_inicial"],
        "hora_inicial": "00:00",
        "data_final": dados_front["data_final"],
        # "hora_final": dados_front["hora_final"],
        "hora_final": "23:59",
        "quantidade": 10000
    }

    response = requests.post(ENDPOINT_REAL, json=payload)
    dados_api = response.json()

    dados_filtrados = [
            {
                "data": item.get("data"),
                # "data": item.get("data").split(" ")[0], # REMOVE AS HORAS, OBTENDO APENAS A DATA
                "cliente_nome": item.get("cliente_nome"),
                "duracao": item.get("duracao")
            }
            for item in dados_api.get("dados", [])
        ]

    return jsonify(dados_filtrados)

if __name__ == "__main__":
    # app.run(host="0.0.0.0", port=5000, debug=True)
    app.run(debug=True)