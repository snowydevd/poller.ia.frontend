# Poller.ia

Sistema IoT para monitorear el ambiente en galpones de pollos. Mide temperatura, humedad y CO₂, guarda el historial y avisa por WhatsApp cuando algo se sale de lo normal. Más adelante, un modelo de machine learning propio va a detectar anomalías en esos datos.

**Estado (28/12/2026):** validación en casa. El nodo funciona en el simulador Wokwi y genera sus lecturas en JSON. Todavía no hay código en esta carpeta ni nada instalado en un galpón.

## Arquitectura

```mermaid
flowchart LR
    N[Nodo ESP32<br/>sensores] -->|LoRa 915 MHz| G[Gateway]
    G -->|MQTT| B[Backend Node.js]
    B --> S[(Supabase)]
    B --> W[Alertas WhatsApp]
    S --> D[Dashboard Next.js]
    S --> M[Modelo ML Python]
```

Se usa LoRa porque los galpones no tienen internet ni WiFi cerca. En la etapa 2 de la validación, el nodo publica por WiFi directo al broker MQTT, sin gateway.

| Parte | Tecnología | Estado |
|---|---|---|
| Nodo | C++ (Arduino) en ESP32-S3 | Simulado en Wokwi |
| Radio | LoRa SX1262 con RadioLib | Pendiente |
| Mensajería | MQTT | En curso |
| Backend | Node.js y Supabase | Pendiente |
| Dashboard | Next.js | Pendiente |
| Alertas | WhatsApp | Pendiente |
| ML | Python, pandas y scikit-learn | En aprendizaje |

## Contenido de la carpeta

| Archivo | Qué es |
|---|---|
| `Componentes para el programa.txt` | Lista de compras: qué está comprado y qué falta |
| `example.json` | Ejemplo del mensaje que manda un nodo |

## Mensaje del nodo

Cada nodo manda solo sus propias lecturas, un mensaje por vez:

```json
{
  "galpon_id": 1,
  "nodo_id": 1,
  "seq": 42,
  "temp_c": 24.0,
  "hum_pct": 40.0,
  "co2_ppm": 2700
}
```

| Campo | Significado |
|---|---|
| `galpon_id` + `nodo_id` | Identifican juntos al nodo, porque `nodo_id` se repite entre galpones |
| `seq` | Contador de envíos. Si llegan el 42 y el 44, se perdió el 43 |
| `temp_c` | Temperatura en °C |
| `hum_pct` | Humedad relativa en % |
| `co2_ppm` | CO₂ en partes por millón |

**Si un sensor falla, su valor es `null`**, nunca `0` ni la última lectura buena. Un `0` parece una medición real: arruina los promedios y dispara alertas falsas.

Falta resolver:

- **Hora de la lectura:** definir si la pone el nodo o el servidor. El ESP32 no sabe la hora al encender.
- **Reinicios:** `seq` vuelve a 0 cuando se reinicia la placa, y el backend tiene que distinguir eso de mensajes perdidos.

## Hardware

| Componente | Función | Estado |
|---|---|---|
| Heltec WiFi LoRa 32 V3 (x2) | Placa ESP32-S3 con radio LoRa SX1262 | Comprado |
| DHT22 / AM2302 | Temperatura y humedad en casa | Comprado |
| MH-Z19B o C, 0-5000 ppm | CO₂ | Falta comprar |

Para el galpón, el DHT22 se reemplaza por un SHT31 con filtro, que aguanta mejor la humedad y el polvo. La lista completa, con herramientas y precios, está en `Componentes para el programa.txt`.

### Conexiones

| Sensor | Pin del sensor | Wokwi (ESP32-S3) | Heltec V3 (propuesto, sin probar) |
|---|---|---|---|
| DHT22 | VCC | 3V3 | 3V3 |
| DHT22 | Datos | GPIO 4 | GPIO 41 |
| DHT22 | GND | GND | GND |
| CO₂ | Alimentación | 3V3 | 5V |
| CO₂ | Señal | GPIO 5 (analógico) | TX del sensor a GPIO 47, RX a GPIO 48 |
| CO₂ | GND | GND | GND |

En Wokwi, el CO₂ se simula con un potenciómetro porque el MH-Z19 no está en su catálogo.

**Antes de encender la placa real:**

- Conectar la antena LoRa. Transmitir sin antena puede dañar la radio.
- Alimentar el DHT22 con 3V3, no con 5V, para no dañar el pin de datos.
- Si se usa batería, revisar la polaridad del conector.

## Probar el nodo en el simulador

1. En [Wokwi](https://wokwi.com), abrir el proyecto del nodo o crear uno con ESP32-S3, DHT22 y potenciómetro, con las conexiones de la tabla.
2. En Library Manager, agregar `DHT sensor library` (Adafruit), `ArduinoJson` y `PubSubClient`.
3. Iniciar la simulación y revisar en la consola que salga un JSON por lectura.
4. Quitar el cable de datos del DHT22. `temp_c` y `hum_pct` tienen que pasar a `null`, y el CO₂ tiene que seguir llegando.

Para ver los mensajes MQTT desde la PC (CachyOS), reemplazando `<prefijo>` por el del topic del nodo:

```bash
sudo pacman -S mosquitto
mosquitto_sub -h broker.hivemq.com -t "<prefijo>/galpon/+/nodo/+/lecturas" -v
```

Ese broker es público: sirve solo para pruebas, sin datos sensibles.

## Plan de validación en casa

- [x] **1. Serial:** el nodo lee los sensores e imprime el JSON (en Wokwi; falta repetirlo en la Heltec)
- [ ] **2. WiFi y MQTT:** los mensajes llegan a la PC *(etapa actual)*
- [ ] **3. LoRa:** comunicación entre las dos Heltec
- [ ] **4. Supabase:** el backend guarda cada lectura
- [ ] **5. WhatsApp:** llega una alerta ante un valor fuera de rango

La validación termina cuando haya:

- 7 días seguidos de datos reales, con menos de 2% de huecos.
- Al menos 10 anomalías etiquetadas en `eventos.csv`, con inicio, fin y tipo.

Los datos de Wokwi no cuentan: un modelo entrenado con ellos aprendería el simulador, no el galpón.

## Machine learning

El objetivo es detectar anomalías en las series de los sensores. Los candidatos son Isolation Forest y autoencoders. El modelo correría en un servicio de Python separado del backend.

- [x] NumPy, pandas y scikit-learn: regresión, escalado y métricas (MSE, RMSE, R²)
- [ ] Elegir el próximo paso: clasificación o Isolation Forest
- [ ] Detección de anomalías con datos sintéticos
- [ ] Detección de anomalías con los datos de la validación
- [ ] Visión por computadora para contar aves (más adelante)

Dos reglas para no olvidar:

- `StandardScaler` se ajusta solo con los datos de entrenamiento.
- Los umbrales fijos no alcanzan en producción. Por eso hace falta un modelo.

Para activar el entorno de Python en fish, desde la carpeta que contiene `venv`:

```fish
source venv/bin/activate.fish
```

## Documentación

- [Arduino para ESP32](https://docs.espressif.com/projects/arduino-esp32/en/latest/)
- [Hardware soportado en Wokwi](https://docs.wokwi.com/getting-started/supported-hardware)
- [ArduinoJson](https://arduinojson.org/)
- [RadioLib](https://github.com/jgromes/RadioLib)
- [Supabase](https://supabase.com/docs)
- [Detección de anomalías en scikit-learn](https://scikit-learn.org/stable/modules/outlier_detection.html)
