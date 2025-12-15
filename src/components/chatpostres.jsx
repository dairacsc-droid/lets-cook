import { useState } from "react";

export default function ChatPostres() {
  const [mensaje, setMensaje] = useState("");
  const [mensajes, setMensajes] = useState([]);

  const enviarMensaje = () => {
    if (!mensaje.trim()) return;
    setMensajes([...mensajes, mensaje]);
    setMensaje("");
  };

  return (
    <div className="max-w-lg mx-auto mt-10 bg-white p-6 rounded-xl shadow">
      <h2 className="text-2xl font-bold text-[#A53860] text-center">
        💬 Chat de Postres
      </h2>
      <p className="text-center text-gray-600 mb-4">
        Escribe qué postre te gustó 😋
      </p>

      {/* Lista de mensajes */}
      <div className="h-64 overflow-y-auto border rounded-lg p-3 mb-4 bg-gray-50">
        {mensajes.length === 0 ? (
          <p className="text-gray-500 text-center">Aún no hay mensajes…</p>
        ) : (
          mensajes.map((m, i) => (
            <div key={i} className="mb-2 p-2 bg-[#F7DDE2] rounded-lg">
              🍰 {m}
            </div>
          ))
        )}
      </div>

      {/* Input */}
      <div className="flex gap-2">
        <input
          className="flex-1 border p-2 rounded-lg"
          type="text"
          placeholder="Escribe tu opinión…"
          value={mensaje}
          onChange={(e) => setMensaje(e.target.value)}
        />
        <button
          onClick={enviarMensaje}
          className="px-4 py-2 bg-[#A53860] text-white rounded-lg hover:bg-[#7D2A48]"
        >
          Enviar
        </button>
      </div>
    </div>
  );
}
