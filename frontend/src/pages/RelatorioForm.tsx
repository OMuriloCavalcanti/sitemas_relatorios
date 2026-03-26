import { useState } from 'react';
import './RelatorioForm.css';

type FormData = {
  filialInicio: string;
  filialFim: string;
  dataInicio: string;
  dataFim: string;
  cCustoInicio: string;
  cCustoFim: string;
};

export default function RelatorioForm() {
  const [form, setForm] = useState<FormData>({
    filialInicio: '',
    filialFim: '',
    dataInicio: '',
    dataFim: '',
    cCustoInicio: '',
    cCustoFim: '',
  });

  const [loading, setLoading] = useState(false);

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement>
  ) {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    setLoading(true);

    try {
      const response = await fetch('http://localhost:3000/relatorio', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      const data = await response.json();

      alert(data.message || 'Enviado com sucesso!');
    } catch (err) {
      console.error(err);
      alert('Erro ao enviar');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="form-container">
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 10, width: 300 }}>
        <input
            type="text"
            name="filialInicio"
            placeholder="Filial Inicial"
            value={form.filialInicio}
            onChange={handleChange}
        />

        <input
            type="text"
            name="filialFim"
            placeholder="Filial Final"
            value={form.filialFim}
            onChange={handleChange}
        />

        <input
            type="date"
            name="dataInicio"
            value={form.dataInicio}
            onChange={handleChange}
        />

        <input
            type="date"
            name="dataFim"
            value={form.dataFim}
            onChange={handleChange}
        />

        <input
            type="text"
            name="cCustoInicio"
            placeholder="Centro de Custo Inicial"
            value={form.cCustoInicio}
            onChange={handleChange}
        />

        <input
            type="text"
            name="cCustoFim"
            placeholder="Centro de Custo Final"
            value={form.cCustoFim}
            onChange={handleChange}
        />

        <button type="submit" disabled={loading}>
            {loading ? 'Enviando...' : 'Gerar'}
        </button>
        </form>
    </div>
  );
}