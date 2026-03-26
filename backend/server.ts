// server.ts
import Fastify from 'fastify';
import { connectRabbit, getChannel } from './rabbitmq';
import cors from '@fastify/cors';


const app = Fastify();

app.get('/', async () => {
  return { ok: true };
});
app.get('/relatorio', async () => {
  return { ok: true };
});

app.post('/relatorio', async (request, reply) => {
  const { filialInicio,filialFim,dataInicio, dataFim,cCustoInicio,cCustoFim } = request.body as any;

  if (!dataInicio || !dataFim) {
    return reply.status(400).send({ error: 'Datas obrigatórias' });
  }

  const channel = getChannel();

  const payload = {
    filialInicio,
    filialFim,
    dataInicio: formatYearMonth(dataInicio),
    dataFim: formatYearMonth(dataFim),
    cCustoInicio,
    cCustoFim,
    criadoEm: new Date(),
  };

  channel.sendToQueue(
    'FILA_RELATORIO_DMC_POR_CENTROCUSTO',
    Buffer.from(JSON.stringify(payload)),
    { persistent: true } // importante!
  );

  return reply.send({
    success: true,
    message: 'Enviado para fila',
  });
});

async function start() {
  await connectRabbit();
  await app.register(cors, {
    origin: true,
  });

  await app.listen({ port: 3000 });


  console.log('API rodando em http://localhost:3000');
}

function formatYearMonth(date: string) {
  if (!date) return null;
  return date.replace(/-/g, '').slice(0, 6); // YYYYMM
}

start();