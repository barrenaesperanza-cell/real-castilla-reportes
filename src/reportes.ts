import { useEffect, useState } from "react";
import { collection, onSnapshot, query, where } from "firebase/firestore";
import { db } from "./firebase";
import { useAuth } from "./auth";
import { Reporte } from "./datos";

export function useReportes() {
  const { user, perfil } = useAuth();
  const [reportes, setReportes] = useState<Reporte[]>([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!user || !perfil) return undefined;
    const base = collection(db, "reportes");
    const q =
      perfil.rol === "personal"
        ? base
        : query(base, where("uid", "==", user.uid));
    return onSnapshot(
      q,
      (snap) => {
        const lista = snap.docs
          .map((d) => ({ id: d.id, ...d.data() }) as Reporte)
          .sort((a, b) => b.creadoEn - a.creadoEn);
        setReportes(lista);
        setCargando(false);
        setError("");
      },
      () => {
        setError("No se pudieron cargar los reportes.");
        setCargando(false);
      },
    );
  }, [user?.uid, perfil?.rol]);

  return { reportes, cargando, error };
}
