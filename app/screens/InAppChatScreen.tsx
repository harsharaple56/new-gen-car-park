import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { useAppNavigation } from '../../src/hooks/useAppNavigation';
import { chatService } from '../../src/services/chatService';
import { ChatMessage } from '../../src/types';

const InAppChatScreen: React.FC = () => {
  const navigation = useAppNavigation();
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  useEffect(() => {
    chatService.getMessages().then(setMessages);
  }, []);
  return (
    <View style={styles.root}>
      <Image
        source={require('../../screens/in-app-chat.png')}
        style={StyleSheet.absoluteFill}
        resizeMode="contain"
      />

      <View style={styles.header}>
        <Text style={styles.back} onPress={() => navigation.goBack()}>←</Text>
        <View style={styles.avatar} />
        <View style={styles.headerInfo}>
          <Text style={styles.name}>Raj Sharma</Text>
          <Text style={styles.sub}>Owner · Typically replies in 5 min</Text>
        </View>
        <Text style={styles.call}>📞</Text>
      </View>

      <ScrollView contentContainerStyle={styles.body}>
        <Text style={styles.dateLabel}>Today, 10:45 AM</Text>

        {messages.map((m) =>
          m.fromMe ? (
            <View key={m.id} style={styles.myBubble}>
              <Text style={styles.myText}>{m.text}</Text>
            </View>
          ) : (
            <View key={m.id} style={styles.theirBubble}>
              <Text style={styles.theirText}>{m.text}</Text>
            </View>
          ),
        )}
      </ScrollView>

      <View style={styles.inputBar}>
        <Text style={styles.plus}>＋</Text>
        <View style={styles.input}>
          <Text style={styles.placeholder}>Type a message...</Text>
        </View>
        <TouchableOpacity style={styles.send}>
          <Text style={styles.sendIcon}>➤</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#fff' },
  header: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingTop: 16, paddingBottom: 12, borderBottomWidth: 1, borderBottomColor: '#f0f0f0' },
  back: { fontSize: 22, color: '#111' },
  avatar: { width: 40, height: 40, borderRadius: 20, backgroundColor: '#ccc', marginLeft: 12 },
  headerInfo: { flex: 1, marginLeft: 12 },
  name: { fontSize: 16, fontWeight: '700', color: '#111' },
  sub: { fontSize: 12, color: '#1FA971', marginTop: 2 },
  call: { fontSize: 18 },
  body: { paddingHorizontal: 16, paddingTop: 20 },
  dateLabel: { fontSize: 12, color: '#aaa', textAlign: 'center', marginBottom: 16 },
  theirBubble: { backgroundColor: '#F0F0F0', borderRadius: 16, padding: 14, alignSelf: 'flex-start', maxWidth: '75%', marginBottom: 14 },
  theirText: { fontSize: 15, color: '#111' },
  myBubble: { backgroundColor: '#111', borderRadius: 16, padding: 14, alignSelf: 'flex-end', maxWidth: '75%', marginBottom: 14 },
  myText: { fontSize: 15, color: '#fff' },
  inputBar: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 12 },
  plus: { fontSize: 24, color: '#444' },
  input: { flex: 1, backgroundColor: '#F0F0F0', borderRadius: 24, paddingVertical: 14, paddingHorizontal: 16, marginHorizontal: 12 },
  placeholder: { fontSize: 15, color: '#aaa' },
  send: { width: 44, height: 44, borderRadius: 22, backgroundColor: '#1FA971', alignItems: 'center', justifyContent: 'center' },
  sendIcon: { color: '#fff', fontSize: 18 },
});

export default InAppChatScreen;
