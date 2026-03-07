'use client';
import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { Send, Bot, User, Sparkles, Mic, MicOff, Volume2 } from 'lucide-react';
import Navbar from '../../components/Navbar';

const suggestions = [
    "What schemes am I eligible for as a farmer?",
    "How do I apply for Ayushman Bharat?",
    "What documents do I need for PM-KISAN?",
    "Schemes for women entrepreneurs",
    "Education scholarships for SC/ST students",
    "मुझे किसान योजनाओं के बारे में बताएं"
];

export default function ChatPage() {
    const [messages, setMessages] = useState([{
        role: 'bot',
        content: "🙏 Namaste! I'm **SchemeBot**, your AI assistant for Indian government schemes.\n\nI can help you:\n- 🔍 Find schemes you're eligible for\n- 📝 Understand how to apply\n- 📋 Know required documents\n- 🗣️ Answer in English or Hindi\n- 🎤 Use the **microphone button** to speak your question!\n\nTell me about yourself or ask about any scheme!"
    }]);
    const [input, setInput] = useState('');
    const [loading, setLoading] = useState(false);
    const [profile, setProfile] = useState(null);
    const [matchedSchemes, setMatchedSchemes] = useState(null);
    const [isListening, setIsListening] = useState(false);
    const [speechSupported, setSpeechSupported] = useState(false);
    const messagesEnd = useRef(null);
    const recognitionRef = useRef(null);

    useEffect(() => {
        const p = sessionStorage.getItem('userProfile');
        const s = sessionStorage.getItem('schemeResults');
        if (p) setProfile(JSON.parse(p));
        if (s) setMatchedSchemes(JSON.parse(s));

        // Check for Web Speech API support
        if (typeof window !== 'undefined' && ('SpeechRecognition' in window || 'webkitSpeechRecognition' in window)) {
            setSpeechSupported(true);
            const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
            const recognition = new SpeechRecognition();
            recognition.continuous = false;
            recognition.interimResults = true;
            recognition.lang = 'en-IN'; // English (India) — also supports Hindi

            recognition.onresult = (event) => {
                let transcript = '';
                for (let i = event.resultIndex; i < event.results.length; i++) {
                    transcript += event.results[i][0].transcript;
                }
                setInput(transcript);
                if (event.results[event.results.length - 1].isFinal) {
                    setIsListening(false);
                }
            };

            recognition.onend = () => setIsListening(false);
            recognition.onerror = () => setIsListening(false);
            recognitionRef.current = recognition;
        }
    }, []);

    useEffect(() => {
        messagesEnd.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);

    const toggleVoice = () => {
        if (!recognitionRef.current) return;
        if (isListening) {
            recognitionRef.current.stop();
            setIsListening(false);
        } else {
            recognitionRef.current.start();
            setIsListening(true);
        }
    };

    const speakResponse = (text) => {
        if ('speechSynthesis' in window) {
            window.speechSynthesis.cancel();
            const clean = text.replace(/\*\*/g, '').replace(/[#\-•]/g, '').replace(/\n+/g, '. ').replace(/\s+/g, ' ').trim();
            // Split into sentence chunks to avoid browser TTS length limits
            const sentences = clean.match(/[^.!?]+[.!?]+/g) || [clean];
            const chunks = [];
            let current = '';
            for (const sentence of sentences) {
                if ((current + sentence).length > 200) {
                    if (current) chunks.push(current.trim());
                    current = sentence;
                } else {
                    current += sentence;
                }
            }
            if (current.trim()) chunks.push(current.trim());

            chunks.forEach((chunk, i) => {
                const utterance = new SpeechSynthesisUtterance(chunk);
                utterance.lang = 'en-IN';
                utterance.rate = 0.95;
                window.speechSynthesis.speak(utterance);
            });
        }
    };

    const sendMessage = async (text) => {
        if (!text.trim() || loading) return;
        const userMsg = { role: 'user', content: text.trim() };
        const newMessages = [...messages, userMsg];
        setMessages(newMessages);
        setInput('');
        setLoading(true);

        try {
            const res = await fetch('/api/chat', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    messages: newMessages.filter(m => m.role !== 'bot').concat(
                        newMessages.filter(m => m.role === 'bot').map(m => ({ role: 'assistant', content: m.content }))
                    ).slice(-10).map(m => ({
                        role: m.role === 'bot' ? 'model' : 'user',
                        content: m.content
                    })),
                    userProfile: profile,
                    matchedSchemes
                })
            });
            const data = await res.json();
            setMessages(prev => [...prev, { role: 'bot', content: data.reply }]);
        } catch (err) {
            setMessages(prev => [...prev, { role: 'bot', content: "Sorry, I couldn't connect. Please check your internet and try again." }]);
        } finally {
            setLoading(false);
        }
    };

    const formatMessage = (text) => {
        return text
            .split('\n')
            .map((line, i) => {
                line = line.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
                line = line.replace(/\*(.*?)\*/g, '<em>$1</em>');
                if (line.startsWith('- ') || line.startsWith('• ')) {
                    return `<li key="${i}" style="margin-left:1rem">${line.slice(2)}</li>`;
                }
                return line ? `<p key="${i}">${line}</p>` : '<br/>';
            })
            .join('');
    };

    return (
        <>
            <Navbar links={[
                { href: '/', label: 'Home' },
                { href: '/find', label: 'Find Schemes' },
                { href: '/about', label: 'About' },
            ]} />

            <div className="chat-container">
                <div style={{ textAlign: 'center', padding: '0.5rem 0' }}>
                    <h2 style={{ fontSize: '1.2rem', fontWeight: 600 }}>
                        <Bot size={20} style={{ verticalAlign: 'middle', marginRight: '8px' }} />
                        SchemeBot AI Assistant
                        {speechSupported && <span style={{ fontSize: '0.7rem', color: 'var(--accent-green)', marginLeft: '8px' }}>🎤 Voice Enabled</span>}
                    </h2>
                    {profile && (
                        <p style={{ color: 'var(--text-muted)', fontSize: '0.75rem', marginTop: '4px' }}>
                            Profile loaded: {profile.age}yrs, {profile.occupation}, {profile.state}
                        </p>
                    )}
                </div>

                <div className="chat-messages">
                    {messages.map((msg, i) => (
                        <div key={i} className={`chat-message ${msg.role === 'user' ? 'user' : 'bot'}`}>
                            {msg.role === 'bot' ? (
                                <>
                                    <div dangerouslySetInnerHTML={{ __html: formatMessage(msg.content) }} />
                                    {i > 0 && (
                                        <button onClick={() => speakResponse(msg.content)}
                                            style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', marginTop: '6px', display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.75rem' }}>
                                            <Volume2 size={14} /> Listen
                                        </button>
                                    )}
                                </>
                            ) : (
                                msg.content
                            )}
                        </div>
                    ))}

                    {loading && (
                        <div className="chat-message bot">
                            <div className="typing-dots">
                                <span /><span /><span />
                            </div>
                        </div>
                    )}
                    <div ref={messagesEnd} />
                </div>

                {/* Suggestions */}
                {messages.length <= 2 && (
                    <div className="chat-suggestions">
                        {suggestions.map((s, i) => (
                            <button key={i} className="chat-suggestion" onClick={() => sendMessage(s)}>
                                <Sparkles size={12} style={{ marginRight: '4px' }} /> {s}
                            </button>
                        ))}
                    </div>
                )}

                <div className="chat-input-area">
                    {speechSupported && (
                        <button className={`chat-send-btn ${isListening ? 'voice-active' : ''}`}
                            onClick={toggleVoice}
                            title={isListening ? 'Stop listening' : 'Speak your question'}
                            style={isListening ? { background: 'linear-gradient(135deg, #ff4081, #ff1744)', animation: 'pulse 1.5s infinite' } : { background: 'rgba(255,255,255,0.08)' }}>
                            {isListening ? <MicOff size={20} /> : <Mic size={20} />}
                        </button>
                    )}
                    <input
                        className="chat-input"
                        placeholder={isListening ? "🎤 Listening... speak now" : "Ask about any government scheme..."}
                        value={input}
                        onChange={e => setInput(e.target.value)}
                        onKeyDown={e => e.key === 'Enter' && sendMessage(input)}
                        disabled={loading}
                    />
                    <button className="chat-send-btn" onClick={() => sendMessage(input)} disabled={loading || !input.trim()}>
                        <Send size={20} />
                    </button>
                </div>
            </div>
        </>
    );
}
