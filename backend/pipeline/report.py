import pandas as pd 
from datetime import datetime 
def generate_report(data): 
    print('Gerando relatório...') 
    if not data: 
        print('Nenhum dado para gerar relatório') 
        return 
    # transforma em DataFrame 
    df = pd.DataFrame(data)
    print(df.head()) 
     # cria pivot (cross tab)
    pivot = df.pivot_table( 
        index=['FILIAL', 'CC', 'CCDESCRICAO'], 
        columns='MESANO', # colunas 
        values='VLRTOT', # valores 
        aggfunc='sum', 
        fill_value=0 
        )
        
    pivot = pivot.sort_index(axis=1) # # reset index para virar tabela normal 
    pivot = pivot.reset_index() # # nome do arquivo 
    filename = f'RELATORIO_DMC_CENTRO_DE_CUSTO{datetime.now().strftime("%Y%m%d_%H%M%S")}.xlsx' # # salva excel 
    with pd.ExcelWriter(filename, engine='openpyxl') as writer: 
            pivot.to_excel(writer, index=False, sheet_name='Relatorio') 
    print(f'Relatório gerado: {filename}')