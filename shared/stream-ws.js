/**
 * StreamWS — Cliente WebSocket unificado para Overlays de Opita Code.
 * Centraliza la conexión, reconexión con backoff, ping-pong y suscripción.
 */
(function() {
  const urlParams = new URLSearchParams(window.location.search);
  const defaultWsUrl = urlParams.get('ws') || 'ws://127.0.0.1:9876';

  window.StreamWS = {
    connect(options) {
      const url = options.url || defaultWsUrl;
      const channel = options.channel;
      const onMessage = options.onMessage;
      const onOpen = options.onOpen;
      const onClose = options.onClose;

      let socket = null;
      let heartbeatInterval = null;
      let reconnectTimeout = null;
      let isClosedIntentional = false;

      function connect() {
        if (isClosedIntentional) return;

        console.log(`[StreamWS] Conectando a ${url}...`);
        socket = new WebSocket(url);

        socket.onopen = () => {
          console.log(`[StreamWS] Conectado exitosamente.`);
          if (channel) {
            console.log(`[StreamWS] Suscribiéndose al canal: ${channel}`);
            socket.send(JSON.stringify({ action: 'subscribe', overlayType: channel }));
          }

          if (onOpen) onOpen(socket);

          // Configurar Heartbeat (evitar desconexión por inactividad)
          clearInterval(heartbeatInterval);
          heartbeatInterval = setInterval(() => {
            if (socket && socket.readyState === WebSocket.OPEN) {
              socket.send(JSON.stringify({ action: 'ping' }));
            }
          }, 60000); // Enviar ping cada 60s
        };

        socket.onmessage = (event) => {
          try {
            const data = JSON.parse(event.data);
            if (onMessage) onMessage(data);
          } catch (err) {
            console.error('[StreamWS] Error al procesar mensaje:', err);
          }
        };

        socket.onclose = (event) => {
          clearInterval(heartbeatInterval);
          if (onClose) onClose(event);

          if (!isClosedIntentional) {
            console.warn(`[StreamWS] Conexión perdida. Reintentando en 5 segundos...`);
            clearTimeout(reconnectTimeout);
            reconnectTimeout = setTimeout(connect, 5000);
          }
        };

        socket.onerror = (err) => {
          console.error('[StreamWS] Error en el socket:', err);
          socket.close();
        };
      }

      connect();

      return {
        send(action, payload = {}) {
          if (socket && socket.readyState === WebSocket.OPEN) {
            socket.send(JSON.stringify({ action, ...payload }));
          }
        },
        close() {
          isClosedIntentional = true;
          clearInterval(heartbeatInterval);
          clearTimeout(reconnectTimeout);
          if (socket) {
            socket.close();
          }
        }
      };
    }
  };
})();
