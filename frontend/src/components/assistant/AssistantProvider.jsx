/* eslint-disable react-refresh/only-export-components */
import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import { INITIAL_MESSAGE, QUICK_ACTIONS, FLOWS } from './assistantConfig';
import { useNavigate } from 'react-router-dom';
import { processChatMessage, getSessions, getSessionDetails, escalateSession } from '../../api/aiApi';

const AssistantContext = createContext(null);

export function AssistantProvider({ children }) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([INITIAL_MESSAGE]);
  const [typing, setTyping] = useState(false);
  const [quickActions, setQuickActions] = useState(QUICK_ACTIONS);
  const [conversationId, setConversationId] = useState(null);
  const navigate = useNavigate();

  // Load previous session on mount
  useEffect(() => {
    const loadSession = async () => {
      try {
        const sessions = await getSessions();
        if (sessions && sessions.length > 0) {
          const latestSessionId = sessions[0]._id;
          const sessionData = await getSessionDetails(latestSessionId);
          if (sessionData && sessionData.messages && sessionData.messages.length > 0) {
             setConversationId(latestSessionId);
             setMessages([
               INITIAL_MESSAGE,
               ...sessionData.messages.map((m, i) => ({
                 id: `msg-hist-${i}`,
                 role: m.role,
                 content: m.content,
                 timestamp: Date.now()
               }))
             ]);
          }
        }
      } catch (err) {
        console.error("Failed to load AI sessions", err);
      }
    };
    loadSession();
  }, []);

  const toggleAssistant = useCallback(() => {
    setIsOpen(prev => !prev);
  }, []);

  const addMessage = useCallback((role, content) => {
    const newMessage = {
      id: `msg-${Date.now()}`,
      role,
      content,
      timestamp: Date.now()
    };
    setMessages(prev => [...prev, newMessage]);
  }, []);

  const handleMessage = useCallback(async (content) => {
    // 1. Add user message
    addMessage('user', content);
    
    // 2. Hide quick actions once conversation starts
    setQuickActions([]);
    
    // 3. API integration
    setTyping(true);
    try {
      const response = await processChatMessage(content, conversationId);
      if (response && response.conversationId) {
        setConversationId(response.conversationId);
      }
      addMessage('assistant', response.message || "I'm sorry, I couldn't process that.");
    } catch (err) {
      console.error(err);
      addMessage('assistant', "I'm having trouble connecting to the server. Please try again later.");
    } finally {
      setTyping(false);
    }
  }, [addMessage, conversationId]);

  const handleActionClick = useCallback(async (action) => {
    // Hide default actions
    setQuickActions([]);
    
    // Log user choice
    addMessage('user', action.label);
    
    setTyping(true);
    
    const flow = FLOWS[action.id];
    if (flow) {
      // It's a quick predefined flow (like "Speak to human")
      if (action.id === 'human') {
          try {
              if (conversationId) {
                  await escalateSession(conversationId);
                  addMessage('assistant', "I've escalated this chat. A human agent will be with you shortly.");
              } else {
                  addMessage('assistant', "I will connect you to a human agent as soon as our chat officially starts.");
              }
          } catch(err) {
              console.error(err);
              addMessage('assistant', "Failed to escalate. Please try again later.");
          }
      } else {
          addMessage('assistant', flow.assistantMessage);
          setQuickActions(flow.options);
      }
      setTyping(false);
    } else if (action.route) {
      // It's a routing action
      setIsOpen(false);
      navigate(action.route);
      setTimeout(() => setQuickActions(QUICK_ACTIONS), 300);
      setTyping(false);
    } else if (action.action) {
      // External link (mailto, tel)
      window.location.href = action.action;
      setQuickActions(QUICK_ACTIONS);
      setTyping(false);
    } else {
      // Otherwise, send as a generic prompt to the AI
      try {
        const response = await processChatMessage(action.label, conversationId);
        if (response && response.conversationId) setConversationId(response.conversationId);
        addMessage('assistant', response.message || "I'm sorry, I couldn't process that.");
      } catch (err) {
        console.error(err);
        addMessage('assistant', "I'm having trouble connecting right now.");
      } finally {
        setTyping(false);
      }
    }
  }, [addMessage, navigate, conversationId]);

  const value = {
    isOpen,
    setIsOpen,
    toggleAssistant,
    messages,
    typing,
    quickActions,
    handleMessage,
    handleActionClick,
    resetChat: () => {
      setMessages([INITIAL_MESSAGE]);
      setQuickActions(QUICK_ACTIONS);
      setConversationId(null);
    }
  };

  return (
    <AssistantContext.Provider value={value}>
      {children}
    </AssistantContext.Provider>
  );
}

export const useAssistant = () => {
  const context = useContext(AssistantContext);
  if (!context) {
    throw new Error('useAssistant must be used within an AssistantProvider');
  }
  return context;
};
