import React from "react";
import { View, Text, Image } from "react-native";

export default function ChatHeads({ text, isMe }) {
  return (
    <View
      style={{
        flexDirection: isMe ? "row-reverse" : "row",
        alignItems: "flex-end",
        marginVertical: 5,
      }}
    >
      {/* Show avatar only for bot messages */}
      {!isMe && (
        <Image
          source={require("./assets/Mee.jpg")} // your bot image
          style={{
            width: 35,
            height: 35,
            borderRadius: 20,
            marginHorizontal: 6,
          }}
        />
      )}

      {/* Chat bubble */}
      <View
        style={{
          alignSelf: isMe ? "flex-end" : "flex-start",
          backgroundColor: isMe ? "#0078fe" : "rgba(255,255,255,0.85)",
          padding: 10,
          borderRadius: 15,
          maxWidth: "70%",
        }}
      >
        <Text
          style={{
            color: isMe ? "white" : "#000",
            fontStyle: "italic",
            fontSize: 13,
          }}
        >
          {text}
        </Text>
      </View>
    </View>
  );
}