// Broker e tópico usados pelo jogo e pelo joystick virtual.
// Podem ser trocados pela URL: index.html?broker=ws://192.168.1.100:9001&topic=/meu/topico
const params = new URLSearchParams(location.search);
const brokerUrl = params.get("broker") || `ws://${location.hostname || "localhost"}:9001`;
const topic = params.get("topic") || "/ifpe/ads/joystick";

function connectMqtt(statusElement) {
  const client = mqtt.connect(brokerUrl);
  const show = (text) => { statusElement.textContent = `${text} (${brokerUrl})`; };

  show("Conectando ao broker");
  client.on("connect", () => show("Conectado"));
  client.on("close", () => show("Sem conexão, tentando de novo"));
  client.on("error", (err) => console.error("Erro no MQTT:", err));
  return client;
}
