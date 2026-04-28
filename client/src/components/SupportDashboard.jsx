import { useState, useEffect, useRef } from 'react';
import { io } from 'socket.io-client';

const socket = io('http://localhost:3001');

export default function SupportDashboard() {
  const [messages, setMessages] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const messagesEndRef = useRef(null);

  useEffect(() => {
    socket.on('receive_message', (data) => {
      setMessages((prev) => [...prev, data]);
    });

    return () => {
      socket.off('receive_message');
    };
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = (e) => {
    e.preventDefault();
    if (inputValue.trim() === '') return;
    
    const messageData = {
      id: Math.random().toString(36).substr(2, 9),
      text: inputValue,
      sender: 'agent',
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    socket.emit('send_message', messageData);
    setMessages((prev) => [...prev, messageData]);
    setInputValue('');
  };

  return (
    <div className="dashboard">
      <div className="sidebar">
        <div className="sidebar-header">
          <h2>Active Chats</h2>
        </div>
        <div className="conversation-list">
          {/* For V1, we simulate a single global channel for simplicity */}
          <div className="conversation-item active">
            <div className="conversation-meta">
              <span className="conversation-name">Visitor #4829</span>
              <span className="conversation-preview">
                {messages.length > 0 ? messages[messages.length - 1].text : "No messages yet"}
              </span>
            </div>
            <span style={{ fontSize: '0.8rem', color: 'var(--accent-primary)' }}>Now</span>
          </div>
        </div>
      </div>
      
      <div className="dashboard-main">
        <div className="dashboard-header">
          <h3>Chatting with Visitor #4829</h3>
        </div>
        
        <div className="dashboard-messages">
          {messages.length === 0 && (
            <div style={{ textAlign: 'center', color: 'var(--text-secondary)', marginTop: '40px' }}>
              Waiting for visitor to send a message...
            </div>
          )}
          {messages.map((msg) => (
            <div key={msg.id} className={`message ${msg.sender === 'agent' ? 'outgoing' : 'incoming'}`}>
              {msg.text}
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>
        
        <form className="chat-input-area" onSubmit={handleSend}>
          <input 
            type="text" 
            placeholder="Type your reply here..." 
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
          />
          <button type="submit" className="btn-primary">Reply</button>
        </form>
      </div>
    </div>
  );
}
