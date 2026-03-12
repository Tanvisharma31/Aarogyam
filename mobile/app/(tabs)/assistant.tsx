import React, { useState, useRef } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, FlatList, KeyboardAvoidingView, Platform, SafeAreaView } from 'react-native';
import { theme } from '../../src/theme';
import { getSupabaseClient } from '../../src/services/supabaseClient';

interface Message {
    id: string;
    sender: 'user' | 'ai';
    text: string;
}

export default function AssistantScreen() {
    const [messages, setMessages] = useState<Message[]>([
        { id: '1', sender: 'ai', text: 'Hello! I am Aarogyam. How can I assist you with your patient data and shift tasks today?' },
    ]);
    const [inputText, setInputText] = useState('');
    const flatListRef = useRef<FlatList>(null);

    const sendMessage = async () => {
        if (!inputText.trim()) return;

        const newMsg: Message = { id: Date.now().toString(), sender: 'user', text: inputText };
        setMessages((prev) => [...prev, newMsg]);
        setInputText('');

        try {
            if (!process.env.EXPO_PUBLIC_SUPABASE_URL) {
                // Mock response
                setTimeout(() => {
                    setMessages((prev) => [...prev, {
                        id: (Date.now() + 1).toString(),
                        sender: 'ai',
                        text: `(Mock AI) Interpreting "${newMsg.text}"... No setup detected.`
                    }]);
                }, 1000);
                return;
            }

            // Real generation calling Edge Function
            const supabase = getSupabaseClient();
            const { data, error } = await supabase.functions.invoke('chat-assistant', {
                body: { query: newMsg.text, patientContext: "Current dashboard." }
            });

            if (error) throw error;
            
            if (data?.reply) {
                setMessages((prev) => [...prev, {
                    id: (Date.now() + 1).toString(),
                    sender: 'ai',
                    text: data.reply
                }]);
            }
        } catch (error) {
            console.error("AI Assistant Error:", error);
            setMessages((prev) => [...prev, {
                id: (Date.now() + 1).toString(),
                sender: 'ai',
                text: "Sorry, I am having trouble connecting to the clinical intelligence service."
            }]);
        }
    };

    const renderMessage = ({ item }: { item: Message }) => {
        const isAi = item.sender === 'ai';
        return (
            <View style={[styles.messageBubble, isAi ? styles.bubbleAi : styles.bubbleUser]}>
                {isAi && <Text style={styles.senderName}>🤖 Aarogyam AI</Text>}
                {!isAi && <Text style={styles.senderNameUser}>👩‍⚕️ You</Text>}
                <Text style={[styles.messageText, !isAi && styles.messageTextUser]}>{item.text}</Text>
            </View>
        );
    };

    return (
        <SafeAreaView style={styles.container}>
            <KeyboardAvoidingView
                style={styles.container}
                behavior={Platform.OS === 'ios' ? 'padding' : undefined}
            >
                <FlatList
                    ref={flatListRef}
                    data={messages}
                    keyExtractor={(item) => item.id}
                    renderItem={renderMessage}
                    contentContainerStyle={styles.chatList}
                    onContentSizeChange={() => flatListRef.current?.scrollToEnd({ animated: true })}
                />
                <View style={styles.inputContainer}>
                    <TextInput
                        style={styles.textInput}
                        value={inputText}
                        onChangeText={setInputText}
                        placeholder="Type a clinical query..."
                        placeholderTextColor={theme.colors.textDim}
                    />
                    <TouchableOpacity style={styles.sendButton} onPress={sendMessage}>
                        <Text style={styles.sendButtonText}>Send</Text>
                    </TouchableOpacity>
                </View>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: theme.colors.background,
    },
    chatList: {
        padding: theme.spacing.md,
        flexGrow: 1,
    },
    messageBubble: {
        maxWidth: '85%',
        padding: theme.spacing.lg,
        borderRadius: theme.borderRadius.lg,
        marginBottom: theme.spacing.md,
    },
    bubbleAi: {
        backgroundColor: theme.colors.surface,
        alignSelf: 'flex-start',
        borderBottomLeftRadius: 4,
        borderWidth: 1,
        borderColor: theme.colors.border,
    },
    bubbleUser: {
        backgroundColor: theme.colors.primary,
        alignSelf: 'flex-end',
        borderBottomRightRadius: 4,
    },
    senderName: {
        ...theme.typography.caption,
        color: theme.colors.success,
        marginBottom: 4,
        fontWeight: '700',
    },
    senderNameUser: {
        ...theme.typography.caption,
        color: theme.colors.primaryLight,
        marginBottom: 4,
        fontWeight: '700',
        alignSelf: 'flex-end',
    },
    messageText: {
        ...theme.typography.body,
        lineHeight: 24,
        color: theme.colors.text,
    },
    messageTextUser: {
        color: '#FFF',
    },
    inputContainer: {
        flexDirection: 'row',
        padding: theme.spacing.md,
        backgroundColor: theme.colors.surface,
        borderTopWidth: 1,
        borderTopColor: theme.colors.border,
        alignItems: 'center',
    },
    textInput: {
        flex: 1,
        minHeight: 48,
        borderRadius: theme.borderRadius.lg,
        backgroundColor: theme.colors.surfaceLight,
        color: theme.colors.text,
        paddingHorizontal: theme.spacing.lg,
        marginRight: theme.spacing.sm,
    },
    sendButton: {
        backgroundColor: theme.colors.accent,
        borderRadius: theme.borderRadius.lg,
        height: 48,
        paddingHorizontal: theme.spacing.lg,
        justifyContent: 'center',
        alignItems: 'center',
    },
    sendButtonText: {
        ...theme.typography.h3,
        color: '#FFF',
        fontWeight: '700',
    },
});
