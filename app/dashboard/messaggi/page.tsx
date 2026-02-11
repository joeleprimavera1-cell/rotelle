"use client";

import { useState, useEffect } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { QUICK_MESSAGES } from "@/lib/constants";

export default function MessagesPage() {
  const [selectedConversation, setSelectedConversation] = useState<string | null>(null);
  const [messageText, setMessageText] = useState("");
  const [conversations, setConversations] = useState<any[]>([]);
  const [messages, setMessages] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentUserId, setCurrentUserId] = useState<string | null>(null);

  useEffect(() => {
    const fetchConversations = async () => {
      try {
        const response = await fetch("/api/conversations");
        if (!response.ok) {
          if (response.status === 401) {
            window.location.href = "/login";
            return;
          }
          return;
        }
        const data = await response.json();
        setConversations(data);

        if (data.length > 0 && !selectedConversation) {
          setSelectedConversation(data[0].id);
        }
      } catch (error) {
        console.error("Error fetching conversations:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchConversations();
  }, []);

  useEffect(() => {
    if (selectedConversation) {
      fetchMessages(selectedConversation);
    }
  }, [selectedConversation]);

  const fetchMessages = async (conversationId: string) => {
    try {
      const response = await fetch(`/api/conversations/${conversationId}/messages`);
      if (!response.ok) return;
      const data = await response.json();
      setMessages(data);
    } catch (error) {
      console.error("Error fetching messages:", error);
    }
  };

  const handleSendMessage = async () => {
    if (!messageText.trim() || !selectedConversation) return;

    try {
      const response = await fetch(`/api/conversations/${selectedConversation}/messages`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: messageText }),
      });

      if (response.ok) {
        setMessageText("");
        await fetchMessages(selectedConversation);
      }
    } catch (error) {
      console.error("Error sending message:", error);
    }
  };

  const handleQuickMessage = (msg: string) => {
    setMessageText(msg);
  };

  const selectedConv = conversations.find((c) => c.id === selectedConversation);

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <div className="max-w-[1280px] mx-auto px-4 lg:px-10 py-8">
        <h1 className="text-3xl font-black mb-8">Messaggi</h1>

        <div className="flex gap-6 h-[calc(100vh-200px)]">
          <aside className="w-full md:w-96 shrink-0 flex flex-col">
            <div className="bg-card border border-border rounded-xl overflow-hidden flex-1 flex flex-col">
              <div className="p-4 border-b border-border">
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Cerca conversazioni..."
                    className="w-full bg-muted border-none rounded-xl py-3 px-4 pl-10 focus:ring-2 focus:ring-primary/20"
                  />
                  <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                    search
                  </span>
                </div>
              </div>

              <div className="flex-1 overflow-y-auto">
                {conversations.map((conv) => {
                  const user = conv.user;
                  const product = conv.product;
                  const lastMessage = conv.lastMessage;
                  const unreadCount = conv.unreadCount;

                  return (
                    <button
                      key={conv.id}
                      onClick={() => setSelectedConversation(conv.id)}
                      className={`w-full p-4 border-b border-border transition-all ${
                        selectedConversation === conv.id
                          ? "bg-primary/5 border-l-4 border-l-primary"
                          : "hover:bg-muted/30 border-l-4 border-l-transparent"
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <div className="relative shrink-0">
                          <img
                            src={user?.avatar || "https://via.placeholder.com/48"}
                            alt={user?.name}
                            className="size-12 rounded-full object-cover"
                          />
                          {unreadCount > 0 && (
                            <span className="absolute -top-1 -right-1 size-5 bg-primary text-white rounded-full text-xs flex items-center justify-center font-bold">
                              {unreadCount}
                            </span>
                          )}
                        </div>
                        <div className="flex-1 min-w-0 text-left">
                          <div className="flex items-center justify-between mb-1">
                            <span className="font-bold truncate">{user?.name}</span>
                            <span className="text-xs text-muted-foreground">
                              {new Date(conv.updatedAt).toLocaleDateString("it-IT", {
                                day: "numeric",
                                month: "short",
                              })}
                            </span>
                          </div>
                          <p className={`text-sm truncate ${unreadCount > 0 ? "font-bold" : "text-muted-foreground"}`}>
                            {lastMessage?.text || "Nessun messaggio"}
                          </p>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </aside>

          <main className="hidden md:flex flex-1 flex-col bg-card border border-border rounded-xl overflow-hidden">
            {selectedConversation ? (
              <>
                <div className="p-4 border-b border-border flex items-center gap-4">
                  {selectedConv && (
                    <>
                      <img
                        src={selectedConv.user?.avatar || "https://via.placeholder.com/40"}
                        alt="Avatar"
                        className="size-10 rounded-full object-cover"
                      />
                      <div className="flex-1">
                        <h3 className="font-bold">
                          {selectedConv.user?.name}
                        </h3>
                        <p className="text-sm text-muted-foreground">In merito a: {selectedConv.product?.title || "Prodotto"}</p>
                      </div>
                      <button className="p-2 hover:bg-muted rounded-full">
                        <span className="material-symbols-outlined">more_vert</span>
                      </button>
                    </>
                  )}
                </div>

                <div className="flex-1 overflow-y-auto p-6 space-y-4">
                  {messages.map((msg) => {
                    const isOwn = !msg.senderId;

                    return (
                      <div key={msg.id} className={`flex ${isOwn ? "justify-end" : "justify-start"}`}>
                        <div className={`flex gap-3 max-w-[70%] ${isOwn ? "flex-row-reverse" : ""}`}>
                          <div className={`space-y-1 ${isOwn ? "items-end" : "items-start"} flex flex-col`}>
                            {!isOwn && (
                              <span className="text-xs text-muted-foreground font-bold">
                                {selectedConv.user?.name}
                              </span>
                            )}
                            <div
                              className={`px-4 py-3 rounded-2xl ${
                                isOwn
                                  ? "bg-primary text-white rounded-br-md"
                                  : "bg-muted rounded-bl-md"
                              }`}
                            >
                              {msg.images && msg.images.length > 0 && (
                                <div className="flex gap-2 mb-2">
                                  {msg.images.map((img: any, idx: number) => (
                                    <img key={idx} src={img.url} alt="Immagine" className="w-32 h-32 rounded-lg object-cover" />
                                  ))}
                                </div>
                              )}
                              <p className="whitespace-pre-wrap">{msg.text}</p>
                            </div>
                            <span className="text-xs text-muted-foreground">
                              {new Date(msg.createdAt).toLocaleTimeString("it-IT", {
                                hour: "2-digit",
                                minute: "2-digit",
                              })}
                              {isOwn && (
                                <span className="ml-1">
                                  <span className="material-symbols-outlined text-sm">done_all</span>
                                </span>
                              )}
                            </span>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="p-4 border-t border-border space-y-3">
                  <div className="flex flex-wrap gap-2">
                    {QUICK_MESSAGES.map((msg) => (
                      <button
                        key={msg}
                        onClick={() => handleQuickMessage(msg)}
                        className="px-3 py-1.5 bg-muted hover:bg-muted/80 rounded-full text-xs font-bold transition-colors"
                      >
                        {msg}
                      </button>
                    ))}
                  </div>
                  <div className="flex gap-3">
                    <button className="p-3 bg-muted hover:bg-muted/80 rounded-xl transition-colors">
                      <span className="material-symbols-outlined">add_photo_alternate</span>
                    </button>
                    <div className="flex-1 relative">
                      <input
                        type="text"
                        value={messageText}
                        onChange={(e) => setMessageText(e.target.value)}
                        onKeyDown={(e) => e.key === "Enter" && handleSendMessage()}
                        placeholder="Scrivi un messaggio..."
                        className="w-full bg-muted border-none rounded-xl py-3 px-4 focus:ring-2 focus:ring-primary/20"
                      />
                    </div>
                    <button
                      onClick={handleSendMessage}
                      disabled={!messageText.trim()}
                      className="p-3 bg-primary text-white rounded-xl hover:bg-primary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <span className="material-symbols-outlined">send</span>
                    </button>
                  </div>
                </div>
              </>
            ) : (
              <div className="flex-1 flex items-center justify-center">
                <div className="text-center">
                  <span className="material-symbols-outlined text-6xl text-muted-foreground mb-4">
                    chat_bubble_outline
                  </span>
                  <h3 className="text-xl font-black mb-2">Seleziona una conversazione</h3>
                  <p className="text-muted-foreground">
                    Scegli una conversazione dalla lista per visualizzare i messaggi
                  </p>
                </div>
              </div>
            )}
          </main>
        </div>
      </div>

      <Footer />
    </div>
  );
}
