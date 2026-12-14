import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  ReactNode,
} from "react";
import {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  sendPasswordResetEmail,
  User,
} from "firebase/auth";
import { doc, getDoc, setDoc } from "firebase/firestore";
import { auth, db } from "./firebase";

export type Rol = "residente" | "personal";
export type Perfil = { nombre: string; correo: string; rol: Rol };

type Ctx = {
  user: User | null;
  perfil: Perfil | null;
  cargando: boolean;
  login: (correo: string, clave: string) => Promise<void>;
  registrar: (nombre: string, correo: string, clave: string) => Promise<void>;
  recuperar: (correo: string) => Promise<void>;
  salir: () => Promise<void>;
};

const AuthContext = createContext<Ctx>(null as unknown as Ctx);
export const useAuth = () => useContext(AuthContext);

export function mensajeError(e: unknown): string {
  const code = (e as { code?: string })?.code ?? "";
  switch (code) {
    case "auth/invalid-credential":
    case "auth/wrong-password":
    case "auth/user-not-found":
      return "Correo o contraseña incorrectos.";
    case "auth/invalid-email":
      return "El correo no es válido.";
    case "auth/email-already-in-use":
      return "Ese correo ya está registrado.";
    case "auth/weak-password":
      return "La contraseña debe tener al menos 6 caracteres.";
    case "auth/network-request-failed":
      return "Sin conexión. Revisa tu internet.";
    case "auth/too-many-requests":
      return "Demasiados intentos. Intenta más tarde.";
    default:
      return "Ocurrió un error. Intenta de nuevo.";
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [perfil, setPerfil] = useState<Perfil | null>(null);
  const [cargando, setCargando] = useState(true);
  const registrando = useRef(false);

  useEffect(() => {
    return onAuthStateChanged(auth, async (u) => {
      setUser(u);
      if (!u) {
        setPerfil(null);
        setCargando(false);
        return;
      }
      if (registrando.current) return;
      try {
        const snap = await getDoc(doc(db, "usuarios", u.uid));
        setPerfil(
          snap.exists()
            ? (snap.data() as Perfil)
            : {
                nombre: u.email?.split("@")[0] ?? "Vecino",
                correo: u.email ?? "",
                rol: "residente",
              },
        );
      } catch {
        setPerfil({
          nombre: u.email?.split("@")[0] ?? "Vecino",
          correo: u.email ?? "",
          rol: "residente",
        });
      }
      setCargando(false);
    });
  }, []);

  const login = async (correo: string, clave: string) => {
    await signInWithEmailAndPassword(auth, correo, clave);
  };

  const registrar = async (nombre: string, correo: string, clave: string) => {
    registrando.current = true;
    try {
      const cred = await createUserWithEmailAndPassword(auth, correo, clave);
      const nuevo: Perfil = { nombre, correo, rol: "residente" };
      await setDoc(doc(db, "usuarios", cred.user.uid), nuevo);
      setPerfil(nuevo);
      setCargando(false);
    } finally {
      registrando.current = false;
    }
  };

  const recuperar = async (correo: string) => {
    await sendPasswordResetEmail(auth, correo);
  };
  const salir = async () => {
    await signOut(auth);
  };

  return (
    <AuthContext.Provider
      value={{ user, perfil, cargando, login, registrar, recuperar, salir }}
    >
      {children}
    </AuthContext.Provider>
  );
}
