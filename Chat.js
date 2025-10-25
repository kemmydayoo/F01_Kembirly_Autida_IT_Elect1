import React, { useState } from "react";
import {
  SafeAreaView,
  View,
  FlatList,
  TextInput,
  TouchableOpacity,
  Text,
  KeyboardAvoidingView,
  Platform,
  ImageBackground,
} from "react-native";
import ChatHeads from "./ChatHeads";

export default function Chat() {
  const [messages, setMessages] = useState([
    { id: "1", text: "How are you?", sender: "bot" },
    { id: "2", text: "Hello, it's been a while", sender: "me" },
    { id: "3", text: "Hi, My friend", sender: "bot" },
  ]);

  const [input, setInput] = useState("");

  const sendMessage = () => {
    if (input.trim().length === 0) return;
    const newMessage = { id: Date.now().toString(), text: input, sender: "me" };
    setMessages([newMessage, ...messages]);
    setInput("");
  };

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <ImageBackground
        source={require("./assets/bgchat.jpeg")}
        style={{ flex: 1 }}
        resizeMode="cover"
      >
        <KeyboardAvoidingView
          style={{ flex: 1 }}
          behavior={Platform.OS === "ios" ? "padding" : "height"}
          keyboardVerticalOffset={90}
        >
          <FlatList
            data={messages}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <ChatHeads text={item.text} isMe={item.sender === "me"} />
            )}
            inverted
            contentContainerStyle={{ padding: 10 }}
          />

          <View
            style={{
              flexDirection: "row",
              padding: 10,
              borderTopWidth: 0,
              backgroundColor: "rgba(255,255,255,0.6)",
              margin: 10,
              borderRadius: 25,
              alignItems: "center",
            }}
          >
            <TextInput
              value={input}
              onChangeText={setInput}
              placeholder="Type a message..."
              placeholderTextColor="#555"
              style={{
                flex: 1,
                borderWidth: 0,
                paddingHorizontal: 15,
                fontStyle: "italic",
                fontSize: 13,
                color: "#000",
              }}
            />
            <TouchableOpacity
              onPress={sendMessage}
              style={{
                marginLeft: 10,
                backgroundColor: "#0078fe",
                paddingHorizontal: 20,
                paddingVertical: 8,
                borderRadius: 20,
                justifyContent: "center",
              }}
            >
              <Text
                style={{ color: "white", fontStyle: "italic", fontSize: 12 }}
              >
                Send
              </Text>
            </TouchableOpacity>
          </View>
        </KeyboardAvoidingView>
      </ImageBackground>
    </SafeAreaView>
  );
}