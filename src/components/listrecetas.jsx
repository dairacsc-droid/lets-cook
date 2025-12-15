import { useEffect, useState } from "react";
import { db } from "../lib/firebase";
import {
  collection,
  onSnapshot,
  query,
  orderBy,
  deleteDoc,
  doc,
  updateDoc,
} from "firebase/firestore";

export default function ListRecetas() {
  const [recetas, setRecetas] = useState([]);

  useEffect(() => {
    const q = query(
      collection(db, "recetas"),
      orderBy("fechaCreacion", "desc")
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const lista = snapshot.docs.map((docu) => ({
        id: docu.id,
        ...docu.data(),
      }));
      setRecetas(lista);
    });

    return () => unsubscribe();
  }, []);

  // ---------- ELIMINAR ----------
  const eliminarReceta = async (id) => {
    const confirmar = confirm("¿Seguro que quieres eliminar esta receta?");
    if (!confirmar) return;

    try {
      await deleteDoc(doc(db, "recetas", id));
    } catch (error) {
      console.error("Error eliminando receta:", error);
      alert("No se pudo eliminar la receta.");
    }
  };

  // ---------- EDITAR ----------
  const editarReceta = async (r) => {
    const nuevoTitulo = prompt("Editar título:", r.titulo);
    if (nuevoTitulo === null) return;

    const nuevaDescripcion = prompt("Editar descripción:", r.descripcion ?? "");
    if (nuevaDescripcion === null) return;

    const nuevoDetalle = prompt("Editar detalle:", r.detalle ?? "");
    if (nuevoDetalle === null) return;

    const nuevaImagen = prompt(
      "Editar URL de imagen (vacío para borrar):",
      r.imagen ?? ""
    );
    if (nuevaImagen === null) return;

    try {
      await updateDoc(doc(db, "recetas", r.id), {
        titulo: nuevoTitulo,
        descripcion: nuevaDescripcion,
        detalle: nuevoDetalle,
        imagen: nuevaImagen || "",
      });
    } catch (error) {
      console.error("Error actualizando receta:", error);
      alert("No se pudo actualizar la receta.");
    }
  };

  return (
    <div className="max-w-4xl mx-auto mt-10 p-4">
      <h2 className="text-3xl font-bold text-center text-[#A53860] mb-6">
        ✨ Lista de Recetas ✨
      </h2>

      {recetas.length === 0 ? (
        <p className="text-center text-[#450920]">No hay recetas aún...</p>
      ) : (
        <div className="grid grid-cols-1 gap-6">
          {recetas.map((r) => (
            <div
              key={r.id}
              className="bg-white/80 backdrop-blur-md border border-[#F7CAD0] p-5 rounded-xl shadow-lg hover:shadow-xl hover:scale-[1.01] transition"
            >
              <h3 className="text-2xl font-semibold text-[#A53860]">
                {r.titulo}
              </h3>

              <p className="mt-2 text-[#450920] font-medium">{r.descripcion}</p>

              <p className="mt-3 text-sm text-[#6A3A43]">{r.detalle}</p>

              {}
              <p className="mt-3 text-xs text-gray-500">
                {r.fechaCreacion?.toDate?.().toLocaleString("es-PE") ??
                  "Sin fecha"}
              </p>

              {}
              <div className="flex gap-3 mt-4">
                <button
                  className="px-4 py-1 bg-[#A53860] text-white rounded-lg hover:bg-[#7d2a48]"
                  onClick={() => editarReceta(r)}
                >
                  Editar
                </button>

                <button
                  className="px-4 py-1 bg-red-500 text-white rounded-lg hover:bg-red-700"
                  onClick={() => eliminarReceta(r.id)}
                >
                  Eliminar
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
