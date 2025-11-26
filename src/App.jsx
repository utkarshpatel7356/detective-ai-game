import React, { useState, useEffect, useRef } from 'react';
import { Skull, Search, MessageSquare, Send, User, MapPin, Clock, AlertTriangle, Fingerprint, ChevronRight, Lock, Trophy, Frown, Sparkles, BookOpen } from 'lucide-react';

// --- GAME DATA & STORIES ---

const STORIES = [
  {
    id: 1,
    title: "The Midnight Toast",
    genre: "Classic Manor",
    difficulty: "Medium",
    desc: "Lord Blackwood was found dead at his 60th birthday gala, poisoned by his own reserve wine. The room was locked from the inside.",
    victim: "Lord Alistair Blackwood",
    cause: "Cyanide in vintage wine",
    killer: "Elena Blackwood",
    context: "Lord Blackwood was planning to change his will the next morning to leave everything to his charity, disinheriting his family. Only the family had access to the wine cellar.",
    characters: [
      { name: "Elena Blackwood", role: "The Wife", bio: "Cold, elegant, and worried about her social standing.", isKiller: true, secret: "She knew about the will change and switched the wine bottle before the party." },
      { name: "Julian Thorne", role: "The Business Partner", bio: "Anxious and currently in massive debt.", isKiller: false, secret: "He was embezzling money, but he needed Alistair alive to cover his tracks." },
      { name: "Sebastian", role: "The Butler", bio: "Loyal to a fault, served the family for 40 years.", isKiller: false, secret: "He saw Elena entering the cellar but refuses to believe she did it." },
      { name: "Scarlett Rose", role: "The Mistress", bio: "A glamorous jazz singer invited unexpectedly.", isKiller: false, secret: "She came to blackmail Alistair, not kill him." },
      { name: "Dr. Aris", role: "The Family Doctor", bio: "Old friend of Alistair, access to chemicals.", isKiller: false, secret: "He prescribed Alistair heavy sedatives, which he fears interacted with the alcohol." }
    ]
  },
  {
    id: 2,
    title: "Neon Rain",
    genre: "Cyberpunk Noir",
    difficulty: "Hard",
    desc: "Top hacker 'Zero' was found fried in his neural chair in Sector 4. Someone overloaded his rig remotely.",
    victim: "Zero (Jax Vane)",
    cause: "Neural Spike Overload",
    killer: "Kael",
    context: "Zero had just decrypted a file containing blackmail on the mega-corp 'Syntho'. He was about to leak it.",
    characters: [
      { name: "Kael", role: "The Rival Hacker", bio: "Arrogant, skilled, always second best to Zero.", isKiller: true, secret: "He was paid by Syntho to stop the leak. He didn't mean to kill, just fry Zero's deck, but he overpowered it." },
      { name: "Luna", role: "The Fixer", bio: "Connects hackers with clients. shady but professional.", isKiller: false, secret: "She sold the encryption keys to Zero, knowing they were stolen." },
      { name: "Rex", role: "The Bodyguard", bio: "Cyber-enhanced muscle. Zero's protector.", isKiller: false, secret: "He was offline getting an illegal upgrade during the murder." },
      { name: "Viper", role: "The Ex-Girlfriend", bio: "A corporate spy working for Syntho.", isKiller: false, secret: "She was trying to steal the drive physically, she was in the room hiding when he died." },
      { name: "Unit 734", role: "The Android", bio: "Zero's assistant droid. Logic bound.", isKiller: false, secret: "Its logic logs show a gap in memory during the event (hacked by Kael)." }
    ]
  },
  {
    id: 3,
    title: "The Final Curtain",
    genre: "Theater Drama",
    difficulty: "Easy",
    desc: "Prima Donna Isabella was found strangled with a velvet rope in her dressing room just minutes before the opening act.",
    victim: "Isabella Vonti",
    cause: "Strangulation",
    killer: "Marcus",
    context: "Isabella was a tyrant who ruined careers. She had just fired the director and humiliated her understudy.",
    characters: [
      { name: "Clara", role: "The Understudy", bio: "Talented but timid. Lived in Isabella's shadow.", isKiller: false, secret: "She was practicing Isabella's lines in the bathroom, hoping she would break a leg, not die." },
      { name: "Marcus", role: "The Director", bio: "Passionate, volatile, on the verge of bankruptcy.", isKiller: true, secret: "Isabella threatened to ruin his reputation. He snapped during an argument in her room." },
      { name: "Dorian", role: "The Leading Man", bio: "Vain and obsessed with his image.", isKiller: false, secret: "He was having an affair with Isabella and she threatened to tell his wife." },
      { name: "Greta", role: "The Costume Designer", bio: "Overworked and underpaid.", isKiller: false, secret: "She was stealing jewelry from Isabella's room, but left before the murder." },
      { name: "Sam", role: "The Stagehand", bio: "Quiet, observes everything from the rafters.", isKiller: false, secret: "He saw Marcus enter the room, but Marcus paid him to stay quiet." }
    ]
  },
  {
    id: 4,
    title: "Silence in Orbit",
    genre: "Sci-Fi Thriller",
    difficulty: "Hard",
    desc: "Commander Halloway was ejected into space without a suit. The airlock logs were manually overridden.",
    victim: "Commander Halloway",
    cause: "Vacuum Exposure",
    killer: "Dr. Chen",
    context: "The station was researching an alien pathogen. Halloway wanted to destroy the samples. The killer wanted to save them.",
    characters: [
      { name: "Lt. Vance", role: "Second in Command", bio: "By the book, ambitious.", isKiller: false, secret: "He wanted Halloway removed for incompetence, but via official channels." },
      { name: "Dr. Chen", role: "Chief Scientist", bio: "Obsessed with the discovery of the century.", isKiller: true, secret: "Halloway ordered the samples destroyed. Chen killed him to protect the 'greatest discovery in history'." },
      { name: "Rook", role: "The Engineer", bio: "Grumpy, prefers machines to people.", isKiller: false, secret: "He was asleep on duty and bypassed the safety alarms, making the murder possible." },
      { name: "Ada", role: "The AI Specialist", bio: "Young prodigy, emotionally attached to the ship AI.", isKiller: false, secret: "She was disabling the cameras to hide her unauthorized experiments." },
      { name: "Corporal Jinx", role: "Security", bio: "Tough, suspicious of everyone.", isKiller: false, secret: "He was smuggling contraband and thought Halloway found out." }
    ]
  },
  {
    id: 5,
    title: "The Rustic Wedding",
    genre: "Rural Mystery",
    difficulty: "Medium",
    desc: "Groom-to-be Tommy was found dead in the barn with a pitchfork in his chest, one hour before the ceremony.",
    victim: "Tommy Miller",
    cause: "Stab wound",
    killer: "Uncle Hank",
    context: "Tommy was selling the family farm to a developer to pay for the wedding. The farm had been in the family for generations.",
    characters: [
      { name: "Sarah", role: "The Bride", bio: "City girl, didn't care about the farm.", isKiller: false, secret: "She was already having second thoughts and was packing a bag to leave." },
      { name: "Uncle Hank", role: "The Farmer", bio: "Traditionalist, loves the land more than people.", isKiller: true, secret: "He couldn't let Tommy sell the ancestral land. He confronted him in the barn and lost control." },
      { name: "Chad", role: "The Best Man", bio: "Tommy's college buddy, wild party animal.", isKiller: false, secret: "He owed Tommy a lot of money and is relieved he doesn't have to pay it back." },
      { name: "Mayor Higgins", role: "The Developer", bio: "Greedy, pushing for the sale.", isKiller: false, secret: "He was bribing Tommy to sell quickly." },
      { name: "Aunt May", role: "The Baker", bio: "Sweet old lady, made the wedding cake.", isKiller: false, secret: "She saw Hank go into the barn with a furious look but protects family." }
    ]
  }
];

// --- API HELPER ---

const generateResponse = async (apiKey, prompt, systemInstruction) => {
  try {
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-09-2025:generateContent?key=${apiKey}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          systemInstruction: { parts: [{ text: systemInstruction }] }
        }),
      }
    );

    if (!response.ok) throw new Error("API Call Failed");

    const data = await response.json();
    return data.candidates?.[0]?.content?.parts?.[0]?.text || "I... I can't answer that.";
  } catch (error) {
    console.error(error);
    return "The suspect remains silent (API Error or Rate Limit).";
  }
};

// --- COMPONENTS ---

const Header = ({ resetGame }) => (
  <div className="w-full bg-slate-900 border-b border-slate-800 p-4 flex justify-between items-center shadow-lg z-10">
    <div className="flex items-center gap-2 text-red-600">
      <Fingerprint size={28} />
      <h1 className="text-2xl font-serif font-bold tracking-wider text-slate-100">DETECTIVE<span className="text-red-600">AI</span></h1>
    </div>
    <button onClick={resetGame} className="text-xs text-slate-400 hover:text-white uppercase tracking-widest border border-slate-700 px-3 py-1 rounded hover:bg-slate-800 transition">
      Reset and Home
    </button>
  </div>
);

const CharacterAvatar = ({ character, isSelected, onClick }) => (
  <button
    onClick={onClick}
    className={`relative group flex flex-col items-center gap-2 p-3 rounded-xl transition-all duration-300 w-full ${
      isSelected 
        ? "bg-slate-800 border-l-4 border-red-500 shadow-xl" 
        : "hover:bg-slate-800/50 border-l-4 border-transparent opacity-70 hover:opacity-100"
    }`}
  >
    <div className={`w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold shadow-inner ${
      isSelected ? "bg-red-900 text-red-100" : "bg-slate-700 text-slate-400"
    }`}>
      {character.name.charAt(0)}
    </div>
    <div className="text-left w-full pl-2">
      <div className={`font-bold text-sm leading-tight ${isSelected ? "text-white" : "text-slate-300"}`}>{character.name}</div>
      <div className="text-xs text-slate-500 uppercase tracking-wide">{character.role}</div>
    </div>
  </button>
);

const ChatMessage = ({ msg }) => (
  <div className={`flex w-full mb-4 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
    <div className={`max-w-[85%] rounded-2xl p-4 text-sm leading-relaxed shadow-md ${
      msg.sender === 'user' 
        ? 'bg-slate-700 text-white rounded-br-none' 
        : 'bg-slate-800 text-slate-200 border border-slate-700 rounded-bl-none'
    }`}>
      {msg.text}
    </div>
  </div>
);

const AccusationModal = ({ characters, isOpen, onClose, onAccuse }) => {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4 backdrop-blur-sm">
      <div className="bg-slate-900 border border-red-900/50 w-full max-w-lg rounded-2xl p-6 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-red-900 via-red-500 to-red-900"></div>
        <h2 className="text-2xl font-serif font-bold text-white mb-2 flex items-center gap-2">
          <AlertTriangle className="text-red-500" /> Make Your Accusation
        </h2>
        <p className="text-slate-400 mb-6 text-sm">You have only <strong>ONE</strong> chance. If you guess incorrectly, the killer escapes.</p>
        
        <div className="grid grid-cols-1 gap-2 max-h-60 overflow-y-auto mb-6 pr-2">
          {characters.map(char => (
            <button
              key={char.name}
              onClick={() => onAccuse(char)}
              className="w-full text-left p-4 bg-slate-800 hover:bg-red-900/20 hover:border-red-500 border border-slate-700 rounded-lg transition-all flex justify-between items-center group"
            >
              <span className="font-bold text-slate-200 group-hover:text-white">{char.name}</span>
              <span className="text-xs text-slate-500 uppercase">{char.role}</span>
            </button>
          ))}
        </div>
        
        <button 
          onClick={onClose}
          className="w-full py-3 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition text-sm font-semibold tracking-widest uppercase"
        >
          Cancel
        </button>
      </div>
    </div>
  );
};

// --- MAIN APP COMPONENT ---

export default function App() {
  // Global State
  const [apiKey, setApiKey] = useState('');
  const [screen, setScreen] = useState('welcome'); // welcome, home, game, result
  const [selectedStory, setSelectedStory] = useState(null);
  const [gameResult, setGameResult] = useState(null); // { won: boolean, killer: string, explanation: string }

  // Game State
  const [activeCharIndex, setActiveCharIndex] = useState(0);
  const [chats, setChats] = useState({}); // { charName: [{sender, text}] }
  const [inputVal, setInputVal] = useState('');
  const [isThinking, setIsThinking] = useState(false);
  const [isAccusing, setIsAccusing] = useState(false);

  const chatContainerRef = useRef(null);

  // Scroll to bottom of chat
  useEffect(() => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
    }
  }, [chats, activeCharIndex]);

  // Start Game
  const startGame = (story) => {
    setSelectedStory(story);
    // Initialize chats
    const initialChats = {};
    story.characters.forEach(char => {
      initialChats[char.name] = [{ sender: 'system', text: `You are now interrogating ${char.name} (${char.role}). Be careful, they might be lying.` }];
    });
    setChats(initialChats);
    setActiveCharIndex(0);
    setScreen('game');
    setGameResult(null);
  };

  // Handle Message Send
  const handleSend = async () => {
    if (!inputVal.trim() || !apiKey) return;
    
    const currentChar = selectedStory.characters[activeCharIndex];
    const userMsg = inputVal;
    
    // Add User Message
    setChats(prev => ({
      ...prev,
      [currentChar.name]: [...prev[currentChar.name], { sender: 'user', text: userMsg }]
    }));
    setInputVal('');
    setIsThinking(true);

    // Construct Prompt
    const systemInstruction = `
      You are roleplaying as ${currentChar.name} in a murder mystery story.
      
      STORY CONTEXT:
      ${selectedStory.context}
      The victim is ${selectedStory.victim}.
      The cause of death is ${selectedStory.cause}.
      
      YOUR CHARACTER DATA:
      Role: ${currentChar.role}
      Bio: ${currentChar.bio}
      Secret: ${currentChar.secret}
      Are you the Killer?: ${currentChar.isKiller ? "YES" : "NO"}
      
      INSTRUCTIONS:
      1. Answer the user's question in character.
      2. Keep responses concise (under 3 sentences) and conversational.
      3. IF YOU ARE THE KILLER (${currentChar.isKiller}): You MUST lie about your involvement, deflect blame, or act innocent. Do not admit guilt unless trapped in a logical impossibility (highly unlikely).
      4. IF YOU ARE INNOCENT: Tell the truth about your whereabouts and observations, but you might be hiding your 'secret' unless pressed.
      5. Never break character. Never mention you are an AI.
    `;

    const responseText = await generateResponse(apiKey, userMsg, systemInstruction);

    setChats(prev => ({
      ...prev,
      [currentChar.name]: [...prev[currentChar.name], { sender: 'ai', text: responseText }]
    }));
    setIsThinking(false);
  };

  // Handle Accusation
  const handleAccusation = (suspect) => {
    setIsAccusing(false);
    if (suspect.isKiller) {
      setGameResult({
        won: true,
        killer: suspect.name,
        explanation: `Correct! ${selectedStory.context} ${suspect.name} was indeed the killer.`
      });
    } else {
      setGameResult({
        won: false,
        killer: selectedStory.killer,
        explanation: `You accused the wrong person! The real killer was ${selectedStory.killer}. ${selectedStory.killer} escapes into the night.`
      });
    }
    setScreen('result');
  };

  // --- RENDERS ---

  if (screen === 'welcome') {
    return (
      <div className="min-h-screen bg-slate-950 text-slate-200 font-sans flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-slate-900 p-8 rounded-2xl shadow-2xl border border-slate-800">
          <div className="flex justify-center mb-6 text-red-600 animate-pulse">
            <Fingerprint size={64} />
          </div>
          <h1 className="text-4xl font-serif font-bold text-center mb-2 text-white">DETECTIVE<span className="text-red-600">AI</span></h1>
          <p className="text-center text-slate-400 mb-8">Interrogate suspects. Find the lies. Solve the murder.</p>
          
          <div className="space-y-4">
            <div>
              <label className="block text-xs uppercase tracking-widest text-slate-500 mb-2">Enter Gemini API Key</label>
              <div className="relative">
                <input 
                  type="password" 
                  value={apiKey}
                  onChange={(e) => setApiKey(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-red-900 outline-none transition"
                  placeholder="AIzaSy..."
                />
                <Lock className="absolute right-3 top-3 text-slate-600" size={18} />
              </div>
              <p className="text-xs text-slate-600 mt-2">Required for the suspects to talk.</p>
            </div>
            <button 
              onClick={() => apiKey && setScreen('home')}
              disabled={!apiKey}
              className={`w-full py-4 rounded-lg font-bold tracking-widest uppercase transition-all ${
                apiKey ? 'bg-red-700 hover:bg-red-600 text-white shadow-lg shadow-red-900/50' : 'bg-slate-800 text-slate-500 cursor-not-allowed'
              }`}
            >
              Enter The Bureau
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (screen === 'home') {
    return (
      <div className="min-h-screen bg-slate-950 text-slate-200 font-sans flex flex-col">
        <Header resetGame={() => setScreen('home')} />
        <main className="flex-1 p-6 overflow-y-auto">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-3xl font-serif font-bold text-white mb-6 border-b border-slate-800 pb-4">Available Case Files</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {STORIES.map(story => (
                <div key={story.id} className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden hover:border-red-900 transition-all hover:shadow-2xl hover:shadow-red-900/20 group flex flex-col">
                  <div className="p-6 flex-1">
                    <div className="flex justify-between items-start mb-4">
                      <span className="text-xs font-bold uppercase tracking-wider bg-slate-800 text-slate-400 px-2 py-1 rounded">{story.genre}</span>
                      <span className={`text-xs font-bold uppercase tracking-wider px-2 py-1 rounded ${story.difficulty === 'Hard' ? 'text-red-500 bg-red-900/20' : 'text-emerald-500 bg-emerald-900/20'}`}>{story.difficulty}</span>
                    </div>
                    <h3 className="text-xl font-bold text-white mb-2 group-hover:text-red-500 transition-colors">{story.title}</h3>
                    <p className="text-sm text-slate-400 leading-relaxed mb-4 line-clamp-3">{story.desc}</p>
                    <div className="flex items-center gap-2 text-xs text-slate-500">
                      <User size={14} /> {story.characters.length} Suspects
                    </div>
                  </div>
                  <button 
                    onClick={() => startGame(story)}
                    className="w-full bg-slate-800 hover:bg-slate-700 py-4 text-sm font-bold uppercase tracking-widest text-slate-300 group-hover:bg-red-900 group-hover:text-white transition-colors flex items-center justify-center gap-2"
                  >
                    Open Case <ChevronRight size={16} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </main>
      </div>
    );
  }

  if (screen === 'result') {
    return (
      <div className="min-h-screen bg-slate-950 text-slate-200 font-sans flex flex-col items-center justify-center p-6 relative overflow-hidden">
        {/* Background ambient effect */}
        <div className={`absolute inset-0 opacity-20 ${gameResult.won ? 'bg-emerald-900' : 'bg-red-900'}`}></div>
        
        <div className="max-w-2xl w-full bg-slate-900 border border-slate-800 p-8 rounded-3xl shadow-2xl z-10 text-center relative">
          <div className={`w-24 h-24 rounded-full mx-auto mb-6 flex items-center justify-center ${gameResult.won ? 'bg-emerald-500/20 text-emerald-500' : 'bg-red-500/20 text-red-500'}`}>
            {gameResult.won ? <Trophy size={48} /> : <Skull size={48} />}
          </div>
          
          <h2 className="text-4xl font-serif font-bold text-white mb-2">
            {gameResult.won ? "CASE CLOSED" : "CASE COLD"}
          </h2>
          <p className={`text-xl font-medium mb-8 ${gameResult.won ? "text-emerald-400" : "text-red-400"}`}>
            {gameResult.won ? "You caught the killer!" : "The killer escaped justice."}
          </p>
          
          <div className="bg-slate-950 p-6 rounded-xl border border-slate-800 text-left mb-8">
            <h3 className="text-sm uppercase tracking-widest text-slate-500 mb-2">Case Debrief</h3>
            <p className="text-slate-300 leading-relaxed">{gameResult.explanation}</p>
          </div>

          <button 
            onClick={() => setScreen('home')}
            className="px-8 py-3 bg-white text-slate-900 font-bold rounded-lg hover:bg-slate-200 transition shadow-lg shadow-white/10"
          >
            Return to Bureau
          </button>
        </div>
      </div>
    );
  }

  // Game Screen
  return (
    <div className="h-screen bg-slate-950 text-slate-200 font-sans flex flex-col overflow-hidden">
      <Header resetGame={() => setScreen('home')} />
      
      {/* Main Game Layout */}
      <div className="flex-1 flex overflow-hidden">
        
        {/* Sidebar: Suspect List */}
        <div className="w-20 md:w-64 bg-slate-900 border-r border-slate-800 flex flex-col flex-shrink-0">
          <div className="p-4 border-b border-slate-800 hidden md:block">
            <h3 className="text-xs uppercase tracking-widest text-slate-500 font-bold">Suspects</h3>
          </div>
          <div className="flex-1 overflow-y-auto p-2 space-y-2">
            {selectedStory.characters.map((char, idx) => (
              <CharacterAvatar 
                key={char.name}
                character={char} 
                isSelected={idx === activeCharIndex} 
                onClick={() => setActiveCharIndex(idx)} 
              />
            ))}
          </div>
          <div className="p-4 border-t border-slate-800">
            <button 
              onClick={() => setIsAccusing(true)}
              className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-3 rounded-lg shadow-lg shadow-red-900/50 transition flex items-center justify-center gap-2 text-sm uppercase tracking-wider"
            >
              <AlertTriangle size={18} /> <span className="hidden md:inline">Solve Case</span>
            </button>
          </div>
        </div>

        {/* Main Chat Area */}
        <div className="flex-1 flex flex-col bg-slate-950 relative">
          
          {/* Story Context Header */}
          <div className="bg-slate-900/80 backdrop-blur border-b border-slate-800 p-4 flex items-center justify-between z-10">
            <div>
               <h2 className="text-lg font-bold text-white flex items-center gap-2">
                 <span className="text-slate-500">Interrogating:</span> {selectedStory.characters[activeCharIndex].name}
               </h2>
               <div className="text-xs text-slate-400 flex items-center gap-4 mt-1">
                 <span className="flex items-center gap-1"><MapPin size={12}/> {selectedStory.genre}</span>
                 <span className="flex items-center gap-1"><BookOpen size={12}/> {selectedStory.title}</span>
               </div>
            </div>
            <div className="hidden md:block text-right max-w-xs">
              <p className="text-xs text-slate-500 line-clamp-2 italic">"{selectedStory.desc}"</p>
            </div>
          </div>

          {/* Chat Messages */}
          <div 
            className="flex-1 overflow-y-auto p-4 md:p-8 space-y-6"
            ref={chatContainerRef}
          >
             {/* Intro Card inside chat */}
            <div className="flex justify-center mb-8">
              <div className="bg-slate-900 border border-slate-800 p-4 rounded-lg max-w-lg text-center">
                <div className="w-16 h-16 bg-slate-800 rounded-full mx-auto mb-3 flex items-center justify-center text-2xl font-bold text-slate-500">
                   {selectedStory.characters[activeCharIndex].name.charAt(0)}
                </div>
                <h3 className="text-white font-bold">{selectedStory.characters[activeCharIndex].name}</h3>
                <p className="text-slate-400 text-sm mb-2">{selectedStory.characters[activeCharIndex].role}</p>
                <p className="text-slate-500 text-xs italic">"{selectedStory.characters[activeCharIndex].bio}"</p>
              </div>
            </div>

            {chats[selectedStory.characters[activeCharIndex].name]?.map((msg, i) => (
              <ChatMessage key={i} msg={msg} />
            ))}
            
            {isThinking && (
              <div className="flex justify-start w-full">
                <div className="bg-slate-800 text-slate-400 text-xs py-2 px-4 rounded-2xl rounded-bl-none flex items-center gap-2">
                  <Sparkles size={14} className="animate-spin" /> {selectedStory.characters[activeCharIndex].name} is thinking...
                </div>
              </div>
            )}
          </div>

          {/* Input Area */}
          <div className="bg-slate-900 border-t border-slate-800 p-4">
            <div className="max-w-4xl mx-auto relative flex gap-2">
              <input
                type="text"
                value={inputVal}
                onChange={(e) => setInputVal(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                placeholder={`Ask ${selectedStory.characters[activeCharIndex].name} a question...`}
                className="flex-1 bg-slate-950 border border-slate-700 text-white rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-slate-600 transition"
                disabled={isThinking}
              />
              <button 
                onClick={handleSend}
                disabled={isThinking || !inputVal.trim()}
                className="bg-slate-800 hover:bg-slate-700 text-white p-3 rounded-xl transition disabled:opacity-50"
              >
                <Send size={20} />
              </button>
            </div>
          </div>

        </div>
      </div>

      <AccusationModal 
        isOpen={isAccusing}
        onClose={() => setIsAccusing(false)}
        characters={selectedStory.characters}
        onAccuse={handleAccusation}
      />
    </div>
  );
}