# worker.py
import pika
import json
from processor import process_message

QUEUE_NAME = 'FILA_RELATORIO_DMC_POR_CENTROCUSTO'


def main():
    connection = pika.BlockingConnection(
        pika.ConnectionParameters(host='localhost')
    )
    channel = connection.channel()

    channel.queue_declare(queue=QUEUE_NAME, durable=True)

    print('Aguardando mensagens...')

    while True:
        method_frame, header_frame, body = channel.basic_get(queue=QUEUE_NAME)

        if not method_frame:
            print('Fila vazia. Encerrando...')
            break

        try:
            data = json.loads(body)
            print('Mensagem recebida:', data)

            process_message(data)

            channel.basic_ack(method_frame.delivery_tag)

        except Exception as e:
            print('Erro ao processar:', e)

            # pode mandar para retry depois
            channel.basic_nack(method_frame.delivery_tag, requeue=False)

    connection.close()


if __name__ == '__main__':
    main()