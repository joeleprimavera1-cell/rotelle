"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { COMMUNITY_POSTS, MOCK_USERS } from "@/lib/constants";

export default function Community() {
  return (
    <div className="min-h-screen bg-background pb-20">
      <Header />
      <div className="max-w-[1280px] mx-auto px-4 lg:px-10 py-12 flex flex-col lg:flex-row gap-12">
        {/* Left: Feed */}
        <div className="flex-1 space-y-8">
          <div className="bg-card p-6 rounded-[30px] shadow-sm border border-border flex gap-4">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://picsum.photos/seed/user/100/100"
              className="size-12 rounded-full object-cover"
              alt="User"
            />
            <input
              type="text"
              placeholder="Condividi un consiglio o una foto con la community..."
              className="flex-1 bg-muted border-none rounded-2xl px-6 focus:ring-primary/20"
            />
            <button className="bg-primary text-white p-3 rounded-2xl flex items-center justify-center">
              <span className="material-symbols-outlined">send</span>
            </button>
          </div>

          <div className="space-y-12">
            {COMMUNITY_POSTS.map((post) => {
              const user = MOCK_USERS[post.userId];
              return (
                <article
                  key={post.id}
                  className="bg-card rounded-[40px] overflow-hidden border border-border shadow-sm"
                >
                  <div className="p-8 space-y-6">
                    <div className="flex items-center gap-4">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={user.avatar}
                        className="size-14 rounded-2xl object-cover"
                        alt={user.name}
                      />
                      <div>
                        <h4 className="font-black text-lg">{user.name}</h4>
                        <p className="text-xs text-muted-foreground font-bold uppercase">
                          {post.timestamp}
                        </p>
                      </div>
                    </div>
                    <p className="text-lg font-medium text-muted-foreground leading-relaxed">
                      {post.content}
                    </p>
                  </div>
                  {post.imageUrl && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={post.imageUrl}
                      className="w-full h-[400px] object-cover"
                      alt="Post"
                    />
                  )}
                  <div className="p-6 border-t border-border flex items-center justify-between">
                    <div className="flex items-center gap-6">
                      <button className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors font-bold">
                        <span className="material-symbols-outlined">
                          favorite
                        </span>
                        <span>{post.likes}</span>
                      </button>
                      <button className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors font-bold">
                        <span className="material-symbols-outlined">
                          chat_bubble
                        </span>
                        <span>{post.comments}</span>
                      </button>
                    </div>
                    <button className="text-muted-foreground hover:text-primary transition-colors font-bold flex items-center gap-2">
                      <span className="material-symbols-outlined">share</span>
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* Right: Sidebar */}
        <aside className="lg:w-80 space-y-8 shrink-0">
          <section className="bg-card p-8 rounded-[30px] border border-border shadow-sm space-y-6">
            <h3 className="text-xl font-black">Trending Topics</h3>
            <div className="space-y-4">
              {[
                "#NuoveRuote",
                "#PistaMilano",
                "#ManutenzioneCuscinetti",
                "#CampionatiItaliani",
              ].map((tag) => (
                <div key={tag} className="flex items-center justify-between">
                  <span className="font-bold text-primary cursor-pointer hover:underline">
                    {tag}
                  </span>
                  <span className="text-xs text-muted-foreground font-black">
                    2k post
                  </span>
                </div>
              ))}
            </div>
          </section>

          <section className="bg-gradient-to-br from-primary to-blue-600 p-8 rounded-[30px] text-white space-y-6 shadow-xl shadow-primary/20">
            <h3 className="text-xl font-black">Diventa Ambasciatore</h3>
            <p className="text-white/80 text-sm font-medium leading-relaxed">
              Hai esperienza nel pattinaggio? Condividi i tuoi consigli e ricevi
              badge esclusivi e promozioni sugli annunci.
            </p>
            <button className="w-full bg-white text-primary py-4 rounded-xl font-black hover:scale-105 transition-all">
              Scopri di pi&ugrave;
            </button>
          </section>
        </aside>
      </div>
      <Footer />
    </div>
  );
}
