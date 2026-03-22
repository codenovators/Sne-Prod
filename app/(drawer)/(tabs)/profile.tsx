import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useUser } from "../../../components/UserContext";
import { TextInput } from "react-native";
import { useState } from "react";



export default function ProfileScreen() {
  const { user, updateUser } = useUser();

  const [name, setName] = useState(user.name);
  const [email, setEmail] = useState(user.email);
  const [address, setAddress] = useState(user.address);

  const handleSave = () => {
    updateUser({ name, email, address });
    
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Profile 👤</Text>

      {/* INPUTS */}
      <TextInput
        value={name}
        onChangeText={setName}
        placeholder="Name"
        style={styles.input}
      />

      <TextInput
        value={email}
        onChangeText={setEmail}
        placeholder="Email"
        style={styles.input}
      />

     <TextInput
  placeholder="Enter your address"
  value={address}
  onChangeText={setAddress}
  style={styles.input}
  
/>

      {/* SAVE BUTTON */}
      <TouchableOpacity style={styles.button} onPress={handleSave}>
        <Text style={styles.buttonText}>Save Profile</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 15,
    backgroundColor: "#fff",
  },
  card: {
    backgroundColor: "#f6339a",
    padding: 20,
    borderRadius: 12,
    marginBottom: 20,
  },
  name: {
    color: "#fff",
    fontSize: 20,
    fontWeight: "bold",
  },
  email: {
    color: "#fff",
    marginTop: 5,
  },
  section: {
    backgroundColor: "#f9f9f9",
    borderRadius: 10,
  },
  item: {
    padding: 15,
    borderBottomWidth: 1,
    borderColor: "#eee",
  },

  input: {
  backgroundColor: "#f2f2f2",
  padding: 10,
  borderRadius: 8,
  marginBottom: 10,
},
button: {
  backgroundColor: "#f6339a",
  padding: 12,
  borderRadius: 8,
  alignItems: "center",
  marginTop: 10,
},
buttonText: {
  color: "#fff",
  fontWeight: "bold",
},
title: {
  fontSize: 20,
  fontWeight: "bold",
  marginBottom: 15,
},
});