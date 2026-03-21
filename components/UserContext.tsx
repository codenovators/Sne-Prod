import {
  createContext,
  useContext,
  useState,
  ReactNode,
  useEffect,
} from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

type User = {
  name: string;
  email: string;
  address: string;
};

type UserContextType = {
  user: User;
  updateUser: (data: User) => void;
};

const defaultUser: User = {
  name: "Sne Zondi",
  email: "example@email.com",
  address: "",
};

const UserContext = createContext<UserContextType | undefined>(undefined);

export function UserProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User>(defaultUser);

  // ✅ LOAD USER
  useEffect(() => {
    const loadUser = async () => {
      try {
        const data = await AsyncStorage.getItem("user");
        if (data) setUser(JSON.parse(data));
      } catch (e) {
        console.log("User load error:", e);
      }
    };

    loadUser();
  }, []);

  // ✅ SAVE USER
  useEffect(() => {
    const saveUser = async () => {
      try {
        await AsyncStorage.setItem("user", JSON.stringify(user));
      } catch (e) {
        console.log("User save error:", e);
      }
    };

    saveUser();
  }, [user]);

  const updateUser = (data: User) => {
    setUser(data);
  };

  return (
    <UserContext.Provider value={{ user, updateUser }}>
      {children}
    </UserContext.Provider>
  );
}

export function useUser() {
  const context = useContext(UserContext);
  if (!context) throw new Error("useUser must be used inside UserProvider");
  return context;
}