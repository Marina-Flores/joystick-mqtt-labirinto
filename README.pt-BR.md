# 🎮 Projeto ESP32 com Joystick e Jogo de Labirinto

[English](README.md) | **Português**

![Jogo de labirinto controlado pelo joystick virtual via MQTT](docs/demo.gif)

## 📖 Descrição do Projeto

Este projeto integra um **ESP32 com joystick analógico** e um **jogo de labirinto em HTML/JS**, utilizando o protocolo **MQTT** para comunicação em tempo real. O joystick conectado ao ESP32 envia comandos (cima, baixo, esquerda, direita) para o broker **Mosquitto**, e o frontend exibe os movimentos em um jogo de labirinto, proporcionando uma experiência interativa de controle remoto.

O objetivo é demonstrar a aplicação de **sistemas embarcados**, **protocolos IoT** e **integração com frontend web** em um ambiente acadêmico.

## 🛠️ Ferramentas Utilizadas

* **ESP32 DevKit V1** (módulo ESP32-WROOM-32D)
* **ESP-IDF** (framework oficial da Espressif)
* **Mosquitto** (broker MQTT)
* **Frontend em HTML + JavaScript** (com MQTT.js)

---

## ⚙️ Sistema Embarcado (ESP32 + Joystick)

O ESP32 lê os valores analógicos do joystick e converte em comandos de movimento (`up`, `down`, `left`, `right`). Esses comandos são enviados via **MQTT** para o tópico configurado.

### Como executar

1. Instale o **ESP-IDF** seguindo a [documentação oficial](https://docs.espressif.com/projects/esp-idf/en/stable/esp32/get-started/).
2. Clone este repositório e abra o diretório `esp32_with_joystick/`.
3. Configure o Wi-Fi e o broker MQTT no código fonte (`app_main.c`).
4. Compile e envie o firmware para o ESP32:

   ```bash
   idf.py build
   idf.py -p PORTA_FLASH flash monitor
   ```

O ESP32 começará a publicar mensagens no broker MQTT.

---

## 🌐 Broker MQTT (Mosquitto)

O **Mosquitto** atua como intermediário entre o ESP32 e o frontend.

### Instalação (Windows)

1. Baixe e instale o Mosquitto: [Mosquitto Downloads](https://mosquitto.org/download/)
2. Configure para aceitar conexões locais (porta padrão `1883`) e **WebSocket** (porta `9001`).
   Exemplo de configuração no `mosquitto.conf`:

   ```
   listener 1883
   allow_anonymous true

   listener 9001
   protocol websockets
   ```
3. Inicie o broker:

   ```bash
   mosquitto -c mosquitto.conf
   ```

---

## 🎮 Frontend - Jogo do Labirinto

O frontend consiste em um jogo de labirinto desenvolvido em **HTML + JavaScript**, que se conecta ao broker **MQTT** para receber os comandos enviados pelo joystick no **ESP32**.
Cada movimento publicado no tópico `/ifpe/ads/joystick` faz o personagem se mover no tabuleiro.

### Como executar o frontend

1. Inicie o Mosquitto com o arquivo `mosquitto.conf` deste repositório, que já habilita **WebSocket** na porta 9001.
2. Na raiz do projeto, sirva a pasta `labirinto/`:

   ```bash
   python3 -m http.server 8000 --bind 127.0.0.1 --directory labirinto
   ```
3. Abra `http://localhost:8000` no navegador. Por padrão, o jogo procura o broker em `ws://localhost:9001`.
4. Para usar outro broker ou tópico, informe na URL:

   ```
   http://localhost:8000/?broker=ws://192.168.1.100:9001&topic=/ifpe/ads/joystick
   ```
5. Assim que chegarem mensagens (`up`, `down`, `left`, `right`), o personagem se moverá no labirinto.
6. Cada nível é um labirinto novo, sorteado na hora, e não existe um último nível. Os labirintos crescem até o nível 7 e depois mantêm o tamanho.

### 🕹️ Joystick virtual (sem o ESP32)

Abra `http://localhost:8000/joystick.html` em outra janela e arraste o círculo ou use as setas do teclado.
A página faz o papel do ESP32: publica os mesmos comandos no mesmo tópico, com a mesma zona morta e a mesma repetição do firmware.
Se mudar o broker ou o tópico, use os mesmos parâmetros nas duas páginas.

Para testar sem instalar o Mosquitto, use um broker público e um tópico só seu. Qualquer pessoa pode ler esse tópico, então não envie dados sensíveis:

```
http://localhost:8000/?broker=wss://broker.hivemq.com:8884/mqtt&topic=meu-topico-unico
http://localhost:8000/joystick.html?broker=wss://broker.hivemq.com:8884/mqtt&topic=meu-topico-unico
```

### Dependências

O frontend utiliza apenas uma dependência externa:

* [MQTT.js via CDN](https://unpkg.com/mqtt/dist/mqtt.min.js)

Não é necessário instalar nada além do navegador.

---

## 🚀 Estrutura do Repositório

```
📂 joystick-mqtt-labirinto
 ┣ 📂 esp32_with_joystick   → Código fonte do ESP32
 ┣ 📂 labirinto             → Jogo, gerador de labirintos e joystick virtual em HTML/JS
 ┣ 📜 mosquitto.conf        → Configuração do broker para testes locais
 ┣ 📂 docs                  → GIF de demonstração
 ┣ 📜 README.md             → Documentação em inglês
 ┗ 📜 README.pt-BR.md       → Documentação em português
```

---

## ✅ Conclusão

Este projeto demonstra com sucesso a integração entre **sistemas embarcados (ESP32)**, **protocolo de comunicação (MQTT)** e **interfaces web interativas (HTML/JS)**, possibilitando o controle de um jogo em tempo real via joystick físico.
