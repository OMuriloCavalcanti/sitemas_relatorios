type Props = {
  onSelect: (view: string) => void;
};

export default function Sidebar({ onSelect }: Props) {
  return (
    <div className="sidebar">
      <h2>Relatórios</h2>

      <ul>
        <li onClick={() => onSelect('dmc')}>
          DMC por Centro de Custo
        </li>

        <li className="disabled">Financeiro (em breve)</li>
        <li className="disabled">Vendas (em breve)</li>
           <li className="disabled">RH (em breve)</li>
        <li className="disabled">Cadastros (em breve)</li>
           <li className="disabled">Contabilidade (em breve)</li>
        <li className="disabled">Gestão de equipe (em breve)</li>

      </ul>
    </div>
  );
}