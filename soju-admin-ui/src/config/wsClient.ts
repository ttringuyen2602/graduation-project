import { Client, IMessage } from '@stomp/stompjs';

type SubscriptionTask = (client: Client) => void;

let stompClient: Client;
let isConnected = false;
const subscriberQueue: SubscriptionTask[] = [];
const subscriptionMap = new Map();

export function getWsClient() {
  if (!stompClient) {
    stompClient = new Client({
      webSocketFactory: () => new WebSocket("/soju-admin-service/ws"),
      reconnectDelay: 10000,
      onConnect: () => {
        isConnected = true;

        subscriberQueue.forEach(task => task(stompClient));
        subscriberQueue.length = 0;
      },
      onDisconnect: () => {
        isConnected = false;
        subscriptionMap.clear();
      }
    });

    stompClient.activate();
  }

  return {
    subscribe: (destination: string, callback: (msg: IMessage) => void) => {
      const doSubscribe = (client: Client) => {
        const sub = client.subscribe(destination, callback);
        subscriptionMap.set(destination, sub);
      };

      if (isConnected) {
        doSubscribe(stompClient!);
      } else {
        subscriberQueue.push(doSubscribe);
      }
    },
    unsubscribe(destination: string) {
      const sub = subscriptionMap.get(destination);
      if (!sub) return;

      sub.unsubscribe();
      subscriptionMap.delete(destination);
    },
    disconnect() {
      subscriptionMap.clear();
      stompClient.deactivate();
    }
  };
}
