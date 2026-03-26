# processor.py
import pyodbc
import os
from report import generate_report
from dotenv import load_dotenv

load_dotenv()
def process_message(data):
    print('Processando no banco...')

    conn = pyodbc.connect(
        f"DRIVER={{{os.getenv('DB_DRIVER')}}};"
        f"SERVER={os.getenv('DB_SERVER')};"
        f"DATABASE={os.getenv('DB_DATABASE')};"
        f"UID={os.getenv('DB_USER')};"
        f"PWD={os.getenv('DB_PASSWORD')}"
    )
    print('Conexão estabelecidas...')

    cursor = conn.cursor()
    print('Cursor pronto...')
    # exemplo de execução da procedure
    cursor.execute("""
        EXEC dbo.DMC_CentroCusto 
        @FilialInicial=?, 
        @FilialFinal=?, 
        @DataInicial=?, 
        @DataFinal=?, 
        @CCustoInicial=?, 
        @CCustoFinal=?
    """,
        data.get('filialInicio'),
        data.get('filialFim'),
        data.get('dataInicio'),
        data.get('dataFim'),
        data.get('cCustoInicio'),
        data.get('cCustoFim')
    )
    print('Proc executada...')
    rows = []
    columns = []
    print("Descrição inicial:", cursor.description)
    while True:
        if cursor.description:  # encontrou SELECT válido
            columns = [col[0] for col in cursor.description]
            rows = cursor.fetchall()
            break
        if not cursor.nextset():
            break

    result = [dict(zip(columns, row)) for row in rows]
    conn.commit()
    conn.close()

    print('Procedure executada')

    # chama próximo passo
    generate_report(result)