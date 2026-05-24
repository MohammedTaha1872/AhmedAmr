import React, { useState, useEffect, useRef } from 'react';
import './App.css';

import BgCanvas from './components/BgCanvas';
import FloatingBalloons from './components/FloatingBalloons';
import Confetti from './components/Confetti';
import SheepPasture from './components/SheepPasture';
import ThreeMoon from './components/ThreeMoon';
import StarMap from './components/StarMap';

const DEFAULT_CONFIG = {
  partnerName: "حبيبتي",
  firstMeetingDate: "2026-02-02",
  countdownTarget: "May 27, 2026 18:00:00",
  voiceMessageBase64: "",
  reasonsList: [
    "عشان ضحكتك اللي بتنور دنيتي ❤️",
    "عشان قلبك الطيب الحنين اللي بيساع الكون 💖",
    "عشان تفاصيلك البسيطة واهتمامك بكل حاجة تخصنا 😍",
    "عشان وجودك جنبي بيمسح أي تعب أو حزن 🧸",
    "عشان صوتك اللي بيبعث الراحة في قلبي 🎶",
    "عشان نظرة عينك اللي بحس فيها بالأمان 🌟",
    "عشان حنيتك ولطفك في كل موقف بيننا 💕",
    "عشان بتفهمني من غير ما أتكلم 💭",
    "عشان بتدعميني في كل خطوة وبثق في رأيك جداً 🚀",
    "عشان ضحكتك العفوية اللي بتخليني أبتسم غصب عني 😄",
    "عشان انتي انتي.. ومفيش حد زيك في الدنيا كلها 🌹"
  ]
};

const MEMORIES = [
  {
    id: 1,
    title: "ضحكتكِ الحلوة ❤️",
    image: "/1.jpeg",
    description: "ضحكتكِ اللي بتنور دنيتي وبتخليني أحس إن مفيش مشاكل في العالم. الصورة دي بتفكرني بأجمل لحظة ضحكنا فيها سوا من قلبنا في بداية حكايتنا يوم 2/2/2026 ✨"
  },
  {
    id: 2,
    title: "يوم مميز ✨",
    image: "/2.jpeg",
    description: "كل دقيقة وتفصيلة قضيناها سوا في اليوم ده محفورة في ذاكرتي. وجودك جنبي هو أحلى وأجمل نعمة بشكر ربنا عليها دايماً يا كل حياتي ❤️"
  },
  {
    id: 3,
    title: "نظرة عيونك 💖",
    image: "/3.jpeg",
    description: "العيون اللي بتديني الأمان والدفا في عز البرد. نظرة عينك بتخليني أحس إني ملكت الكون كله وما فيه. ربنا يخليكي ليا يا عيدي الدائم."
  },
  {
    id: 4,
    title: "تفاصيلنا اللطيفة 😍",
    image: "/4.jpeg",
    description: "طريقتنا اللطيفة في الكلام، ضحكتنا المشتركة، وتفاهمنا من غير كلام. كل تفصيلة صغيرة في علاقتنا بتمثل جزء كبير من سعادتي الكبيرة معاكي."
  },
  {
    id: 5,
    title: "حبيبتي للأبد 💍",
    image: "/5.jpeg",
    description: "عهدي الدائم ليكي إنكِ هتفضلي الأولى والأخيرة في قلبي، ملكة أيامي وأعيادي الجاية وكل سنين عمري الجاية مع بعض في حب وسعادة دايماً ❤️"
  }
];

function getAppConfig() {
  const saved = localStorage.getItem('eid_app_config');
  if (saved) {
    try {
      return { ...DEFAULT_CONFIG, ...JSON.parse(saved) };
    } catch (e) {
      return DEFAULT_CONFIG;
    }
  }
  return DEFAULT_CONFIG;
}

// Word-by-word typewriter effect for perfect Arabic character rendering
function typeWriter(element, text, speed, callback) {
    const words = text.split(" ");
    let idx = 0;
    let timeoutId = null;

    element.textContent = "";

    function type() {
        if (idx < words.length) {
            element.textContent += words[idx] + " ";
            idx++;
            timeoutId = setTimeout(type, speed);
        } else if (callback) {
            callback();
        }
    }

    type();

    return () => {
        if (timeoutId) clearTimeout(timeoutId);
    };
}

export default function App() {
  // App settings state
  const [config, setConfig] = useState(getAppConfig());

  // App phase state
  const [stage, setStage] = useState('intro'); // 'intro' | 'greeting'
  const [introText, setIntroText] = useState('');
  const [showIntroName, setShowIntroName] = useState(false);
  const [introProgress, setIntroProgress] = useState(0);

  // Music state
  const [isMuted, setIsMuted] = useState(true);
  const audioRef = useRef(null);

  // Surprise section typing
  const [surpriseActive, setSurpriseActive] = useState(false);
  const surpriseSpanRef = useRef(null);

  // Memory Unlock Flow
  const [unlockedSections, setUnlockedSections] = useState(new Set(['hero']));

  // Reasons clicker state
  const [reasonsClicks, setReasonsClicks] = useState(0);
  const [currentReason, setCurrentReason] = useState('انتي حبيبتي للأبد...');

  // WhatsApp chat simulation
  const [chatMessages, setChatMessages] = useState([]);
  const chatBubblesContainerRef = useRef(null);

  // 3D Exploding box
  const [giftOpen, setGiftOpen] = useState(false);
  const [giftJiggle, setGiftJiggle] = useState(false);
  const [showEndingProposal, setShowEndingProposal] = useState(false);
  const [proposalAnswer, setProposalAnswer] = useState(null); // 'yes' | 'ofcourse' | null

  // Modals overlay state
  const [devModalOpen, setDevModalOpen] = useState(false);
  const [secretRouteOpen, setSecretRouteOpen] = useState(false);
  const [selectedMemory, setSelectedMemory] = useState(null);

  // Countdown timer state
  const [timeLeft, setTimeLeft] = useState({ days: '00', hours: '00', minutes: '00', seconds: '00' });

  // Developer recording controls
  const [mediaRecorder, setMediaRecorder] = useState(null);
  const [audioChunks, setAudioChunks] = useState([]);
  const [voiceBase64, setVoiceBase64] = useState('');
  const [recordStatus, setRecordStatus] = useState('لم يتم التسجيل بعد');
  const [audioPreviewUrl, setAudioPreviewUrl] = useState('');

  // Custom configuration state fields
  const [formPartnerName, setFormPartnerName] = useState(config.partnerName);
  const [formAnniversaryDate, setFormAnniversaryDate] = useState(config.firstMeetingDate);
  const [formCountdownTarget, setFormCountdownTarget] = useState(config.countdownTarget);

  // Refs for tracking sequences
  const secretSequenceRef = useRef('');
  const cornerSequenceRef = useRef([]);

  // ================= 1. INTRO SCREEN TYPEWRITER & PROGRESS BAR =================
  useEffect(() => {
    // Add scroll lock class to body initially
    document.body.classList.add('scroll-locked');

    // Typewriter message
    const introMsg = "Loading the most beautiful person in my life... ✨";
    let idx = 0;
    const typingInterval = setInterval(() => {
      if (idx < introMsg.length) {
        setIntroText((prev) => prev + introMsg.charAt(idx));
        idx++;
      } else {
        clearInterval(typingInterval);
        
        // Wait 800ms, then show name and start progress bar fill
        setTimeout(() => {
          setIntroText('');
          setShowIntroName(true);
          setIntroProgress(100);

          // Wait 2.5s for loading and transition to greeting stage
          setTimeout(() => {
            setStage('greeting');
            // Remove scroll lock
            document.body.classList.remove('scroll-locked');
            
            // Attempt autoplay music (browsers require interaction sometimes)
            playMusic();
          }, 2500);
        }, 800);
      }
    }, 50);

    return () => {
      clearInterval(typingInterval);
      document.body.classList.remove('scroll-locked');
    };
  }, []);

  // ================= 2. AUDIO PLAYBACK MANAGEMENT =================
  const playMusic = () => {
    if (audioRef.current) {
      audioRef.current.play()
        .then(() => {
          setIsMuted(false);
        })
        .catch((err) => {
          console.log("Autoplay blocked: ", err);
        });
    }
  };

  const toggleMusic = (e) => {
    if (e) e.stopPropagation();
    if (!audioRef.current) return;
    
    if (audioRef.current.paused) {
      audioRef.current.play().then(() => setIsMuted(false));
    } else {
      audioRef.current.pause();
      setIsMuted(true);
    }
  };

  // Fallback click listener to start music on interaction
  useEffect(() => {
    const handleInitialClick = () => {
      if (stage === 'greeting' && audioRef.current && audioRef.current.paused) {
        if (!devModalOpen) {
          playMusic();
        }
      }
    };
    window.addEventListener('click', handleInitialClick);
    return () => window.removeEventListener('click', handleInitialClick);
  }, [stage, devModalOpen]);

  // ================= 3. CUSTOM CURSOR SPARKLES =================
  useEffect(() => {
    const handleMouseMoveSparkles = (e) => {
      if (Math.random() < 0.18) {
        const sparkle = document.createElement('div');
        sparkle.className = 'cursor-sparkle';
        sparkle.style.left = e.clientX + 'px';
        sparkle.style.top = e.clientY + 'px';
        
        const size = 4 + Math.random() * 7;
        sparkle.style.width = size + 'px';
        sparkle.style.height = size + 'px';
        
        const rotation = Math.random() * 360;
        sparkle.style.transform = `translate(-50%, -50%) rotate(${rotation}deg)`;
        
        document.body.appendChild(sparkle);
        
        setTimeout(() => {
          sparkle.style.transform = `translate(-50%, -50%) translateY(${18 + Math.random() * 15}px) scale(0)`;
          sparkle.style.opacity = '0';
        }, 50);
        
        setTimeout(() => {
          sparkle.remove();
        }, 750);
      }
    };

    window.addEventListener('mousemove', handleMouseMoveSparkles);
    return () => window.removeEventListener('mousemove', handleMouseMoveSparkles);
  }, []);

  // Periodic jiggling for the unopened gift box
  useEffect(() => {
    if (giftOpen || !unlockedSections.has('gift')) return;
    const interval = setInterval(() => {
      setGiftJiggle(true);
      setTimeout(() => setGiftJiggle(false), 1200);
    }, 4500);
    return () => clearInterval(interval);
  }, [giftOpen, unlockedSections]);

  // ================= 4. SECRET KEYBOARD & CLICK CORNER DETECTORS =================
  useEffect(() => {
    const handleKeyDown = (e) => {
      secretSequenceRef.current += e.key.toLowerCase();
      if (secretSequenceRef.current.endsWith("love")) {
        triggerSecretRoute();
      }
      if (secretSequenceRef.current.length > 20) {
        secretSequenceRef.current = secretSequenceRef.current.substring(10);
      }
    };

    const handleClickCorner = (e) => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      const x = e.clientX;
      const y = e.clientY;
      
      let clickedCorner = null;
      if (x < 60 && y < 60) clickedCorner = "TL";
      else if (x > w - 60 && y < 60) clickedCorner = "TR";
      else if (x > w - 60 && y > h - 60) clickedCorner = "BR";
      else if (x < 60 && y > h - 60) clickedCorner = "BL";
      
      if (clickedCorner) {
        cornerSequenceRef.current.push(clickedCorner);
        if (cornerSequenceRef.current.length > 4) {
          cornerSequenceRef.current.shift();
        }
        
        if (cornerSequenceRef.current.join(',') === "TL,TR,BR,BL") {
          cornerSequenceRef.current = [];
          triggerSecretRoute();
        }
      } else {
        cornerSequenceRef.current = []; 
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('click', handleClickCorner);
    
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('click', handleClickCorner);
    };
  }, []);

  const triggerSecretRoute = () => {
    setSecretRouteOpen(true);
    window.dispatchEvent(new CustomEvent('trigger-confetti'));
  };

  // Sparkles generator inside Secret Route Overlay
  useEffect(() => {
    if (!secretRouteOpen) return;
    
    const interval = setInterval(() => {
      const particle = document.createElement('div');
      particle.className = 'cursor-sparkle';
      particle.style.left = Math.random() * window.innerWidth + 'px';
      particle.style.top = Math.random() * window.innerHeight + 'px';
      
      const size = 5 + Math.random() * 8;
      particle.style.width = size + 'px';
      particle.style.height = size + 'px';
      
      const container = document.getElementById('secret-sparkles-container');
      if (container) {
        container.appendChild(particle);
        particle.animate([
          { transform: 'scale(1)', opacity: 0.8 },
          { transform: `translateY(${-40 - Math.random() * 40}px) scale(0)`, opacity: 0 }
        ], {
          duration: 1000 + Math.random() * 800
        }).onfinish = () => particle.remove();
      }
      
    }, 100);

    return () => clearInterval(interval);
  }, [secretRouteOpen]);

  // ================= 5. SURPRISE TYPING ANIMATION (Word-by-word for perfect Arabic rendering) =================
  useEffect(() => {
    if (!surpriseActive || !surpriseSpanRef.current) return;

    const msg = "وسط زحمة الدنيا... وجودك هو العيد الحقيقي بالنسبالي ❤️";
    const cancelTypewriter = typeWriter(surpriseSpanRef.current, msg, 280, () => {
      // Fade in first section unlock trigger card
      setUnlockedSections((prev) => {
        const next = new Set(prev);
        next.add('trigger-timeline');
        return next;
      });
    });

    return () => cancelTypewriter();
  }, [surpriseActive]);

  const handleRevealSurprise = () => {
    if (surpriseActive) return;
    setSurpriseActive(true);
    playMusic();
    window.dispatchEvent(new CustomEvent('trigger-confetti'));
  };

  // ================= 6. UNLOCK SECTIONS CONTROLLER =================
  const unlockSection = (triggerId, nextSectionId) => {
    window.dispatchEvent(new CustomEvent('trigger-confetti'));
    
    // Remove the current trigger card and unlock the next section
    setUnlockedSections((prev) => {
      const next = new Set(prev);
      next.delete(triggerId);
      next.add(nextSectionId);
      return next;
    });

    // Smooth scroll to the unlocked section
    setTimeout(() => {
      const el = document.getElementById(nextSectionId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 150);
  };

  // ================= 7. WHATSAPP CHAT SEQUENTIAL DISPLAY =================
  useEffect(() => {
    if (!unlockedSections.has('chat')) return;

    const chatData = [
      { sender: 'them', text: 'هو إحنا هنتقابل إمتى؟ 🤔', time: '12:01 م' },
      { sender: 'me', text: `أول ما العيد يبدأ، هكون واقف مستنيكي بضحكتك اللي بتنور الدنيا يا ${config.partnerName} ❤️`, time: '12:02 م' },
      { sender: 'them', text: 'بجد؟ أنا مجهزة فستان جديد ومتحمسة أوي! 🥰👗', time: '12:03 م' },
      { sender: 'me', text: 'وأنا مجهزلك عيدية ومفاجأة مفيش زيها في العالم 😉🎁', time: '12:04 م' },
      { sender: 'them', text: 'أنا فتحت الموقع.. بجد التصميم يجنن! مش مصدقة إنك عملت كل ده علشاني 🥹❤️', time: '12:05 م' },
      { sender: 'me', text: 'ده أقل حاجة ممكن أعملها ليكي، كل تفصيلة فيه معمولالك بحب علشان تسعد قلبك يا روحي 💍🌟', time: '12:06 م' }
    ];

    setChatMessages([]);
    let delay = 300;

    chatData.forEach((msg, idx) => {
      setTimeout(() => {
        setChatMessages((prev) => [...prev, msg]);
        if (chatBubblesContainerRef.current) {
          chatBubblesContainerRef.current.scrollTop = chatBubblesContainerRef.current.scrollHeight;
        }
        
        // If this is the last message, reveal the next trigger
        if (idx === chatData.length - 1) {
          setUnlockedSections((prev) => {
            const next = new Set(prev);
            next.add('trigger-starmap');
            return next;
          });
        }
      }, delay);
      
      delay += 1800;
    });
  }, [unlockedSections]);

  // Keep chat container scrolled to bottom
  useEffect(() => {
    if (chatBubblesContainerRef.current) {
      chatBubblesContainerRef.current.scrollTop = chatBubblesContainerRef.current.scrollHeight;
    }
  }, [chatMessages]);

  // ================= 8. REASONS CLICK COUNTER =================
  const handleReasonsHeartClick = (e) => {
    const list = config.reasonsList;
    const nextClicks = reasonsClicks + 1;
    setReasonsClicks(nextClicks);
    
    const reasonIdx = nextClicks % list.length;
    setCurrentReason(list[reasonIdx]);

    // Spawn floating emojis
    for (let i = 0; i < 4; i++) {
      spawnFloatingClickEmoji(e.clientX, e.clientY);
    }
  };

  const spawnFloatingClickEmoji = (x, y) => {
    const emoji = document.createElement('div');
    emoji.innerText = ['❤️', '💖', '✨', '🌸', '🎈'][Math.floor(Math.random() * 5)];
    emoji.style.position = 'fixed';
    emoji.style.left = x + 'px';
    emoji.style.top = y + 'px';
    emoji.style.pointerEvents = 'none';
    emoji.style.zIndex = 9999;
    emoji.style.fontSize = (1 + Math.random() * 1.2) + 'rem';
    
    const driftX = (Math.random() - 0.5) * 80;
    const driftY = -(80 + Math.random() * 80);
    
    document.body.appendChild(emoji);
    
    const anim = emoji.animate([
      { transform: 'translate(-50%, -50%) scale(1)', opacity: 1 },
      { transform: `translate(-50%, -50%) translate(${driftX}px, ${driftY}px) scale(0)`, opacity: 0 }
    ], {
      duration: 800 + Math.random() * 400,
      easing: 'cubic-bezier(0.1, 0.8, 0.2, 1)'
    });
    
    anim.onfinish = () => emoji.remove();
  };

  // ================= 9. 3D EXPLODING GIFT BOX & AUDIO =================
  const handleOpenGiftBox = () => {
    if (giftOpen) return;
    setGiftOpen(true);
    window.dispatchEvent(new CustomEvent('trigger-confetti'));

    // Play voice message or fallback to Web Speech
    if (config.voiceMessageBase64) {
      const voiceAudio = new Audio(config.voiceMessageBase64);
      voiceAudio.play().catch((e) => console.log("Voice playback blocked:", e));
    } else {
      try {
        const utterance = new SpeechSynthesisUtterance("كل عيد وانتي معايا يا أجمل حاجة حصلتلي ❤️");
        utterance.lang = 'ar-SA';
        const voices = window.speechSynthesis.getVoices();
        const arVoice = voices.find((v) => v.lang.includes('ar'));
        if (arVoice) utterance.voice = arVoice;
        window.speechSynthesis.speak(utterance);
      } catch (e) {
        console.log("SpeechSynthesis error:", e);
      }
    }

    // Reveal proposal card
    setTimeout(() => {
      setShowEndingProposal(true);
      setTimeout(() => {
        const el = document.getElementById('ending-proposal-card');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    }, 3200);
  };

  // ================= 10. ENDING PROPOSAL =================
  const handleProposalAnswer = (answer) => {
    setProposalAnswer(answer);
    window.dispatchEvent(new CustomEvent('trigger-confetti'));
    setTimeout(() => window.dispatchEvent(new CustomEvent('trigger-confetti')), 500);
    setTimeout(() => window.dispatchEvent(new CustomEvent('trigger-confetti')), 1000);
    setTimeout(() => window.dispatchEvent(new CustomEvent('trigger-confetti')), 1500);

    setTimeout(() => {
      const el = document.getElementById('proposal-result-card');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }, 150);
  };

  // ================= 11. COUNTDOWN TIMER ENGINE =================
  useEffect(() => {
    const updateCountdown = () => {
      const countdownDate = new Date(config.countdownTarget).getTime();
      const now = new Date().getTime();
      const distance = countdownDate - now;
      
      if (distance < 0) {
        setTimeLeft({ days: '00', hours: '00', minutes: '00', seconds: '00' });
      } else {
        const d = Math.floor(distance / (1000 * 60 * 60 * 24));
        const h = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const m = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const s = Math.floor((distance % (1000 * 60)) / 1000);
        
        setTimeLeft({
          days: d < 10 ? "0" + d : d,
          hours: h < 10 ? "0" + h : h,
          minutes: m < 10 ? "0" + m : m,
          seconds: s < 10 ? "0" + s : s
        });
      }
    };

    updateCountdown();
    const interval = setInterval(updateCountdown, 1000);
    return () => clearInterval(interval);
  }, [config.countdownTarget]);

  // ================= 12. DEVELOPER CONTROLS PANEL =================
  // Signature click counter to unlock panel
  const [sigClicks, setSigClicks] = useState(0);
  const handleSignatureClick = () => {
    const nextClicks = sigClicks + 1;
    setSigClicks(nextClicks);
    if (nextClicks >= 5) {
      setSigClicks(0);
      setFormPartnerName(config.partnerName);
      setFormAnniversaryDate(config.firstMeetingDate);
      setFormCountdownTarget(config.countdownTarget);
      setDevModalOpen(true);
    }
  };

  // Check query string parameters on load to show dev mode
  useEffect(() => {
    if (window.location.search.includes('dev=true')) {
      setDevModalOpen(true);
    }
  }, []);

  // Voice recording triggers
  const startRecording = async () => {
    if (mediaRecorder && mediaRecorder.state === "recording") {
      mediaRecorder.stop();
      setRecordStatus("تم إيقاف التسجيل. جاري معالجة الصوت...");
    } else {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        const recorder = new MediaRecorder(stream);
        const chunks = [];

        recorder.ondataavailable = (e) => {
          chunks.push(e.data);
        };

        recorder.onstop = () => {
          const audioBlob = new Blob(chunks, { type: 'audio/mp3' });
          const reader = new FileReader();
          reader.readAsDataURL(audioBlob);
          reader.onloadend = () => {
            const base64data = reader.result;
            setVoiceBase64(base64data);
            setAudioPreviewUrl(base64data);
            setRecordStatus("تم التسجيل بنجاح! جاهز للحفظ.");
          };
          stream.getTracks().forEach((track) => track.stop());
        };

        setAudioChunks([]);
        setMediaRecorder(recorder);
        recorder.start();
        setRecordStatus("جاري التسجيل... (تحدث الآن)");

        // Limit to 10 seconds
        setTimeout(() => {
          if (recorder.state === "recording") {
            recorder.stop();
          }
        }, 10000);
      } catch (err) {
        console.error("Mic access denied: ", err);
        setRecordStatus("عذراً، فشل الوصول للمايكروفون.");
      }
    }
  };

  const handleSaveConfig = () => {
    const updated = {
      partnerName: formPartnerName || "حبيبتي",
      firstMeetingDate: formAnniversaryDate || "2026-02-02",
      countdownTarget: formCountdownTarget || "May 27, 2026 18:00:00",
      voiceMessageBase64: voiceBase64 || config.voiceMessageBase64 || "",
      reasonsList: config.reasonsList || DEFAULT_CONFIG.reasonsList
    };

    localStorage.setItem('eid_app_config', JSON.stringify(updated));
    setConfig(updated);

    const configBlock = `// لتعيين الإعدادات بشكل نهائي، استبدل DEFAULT_CONFIG بالكتلة التالية:\nconst DEFAULT_CONFIG = ${JSON.stringify(updated, null, 4)};`;
    navigator.clipboard.writeText(configBlock)
      .then(() => {
        alert("تم حفظ الإعدادات محلياً! وتم نسخ كود التخصيص النهائي إلى الحافظة. يمكنك لصقه في كود App.jsx.");
      })
      .catch(() => {
        alert("تم حفظ الإعدادات محلياً بنجاح!");
      });

    setDevModalOpen(false);
    // Reload components
    window.location.reload();
  };

  return (
    <>
      {/* Audio element */}
      <audio ref={audioRef} id="bg-music" src="/Eid.mp3" loop></audio>

      {/* ================= STAGE 1: CINEMATIC GLITCH INTRO ================= */}
      {stage === 'intro' && (
        <div id="intro-screen">
          <div className="intro-logo-wrap">
            <div className="intro-cinematic-text">{introText}</div>
            {showIntroName && (
              <div 
                className="intro-logo glitch" 
                data-text={config.partnerName}
              >
                {config.partnerName}
              </div>
            )}
            <div className="intro-progress-bar">
              <div className="intro-progress-fill" style={{ width: `${introProgress}%` }}></div>
            </div>
          </div>
        </div>
      )}

      {/* ================= STAGE 2: MAIN SCROLLING LANDING PAGE ================= */}
      <div id="greeting-page" className={stage === 'greeting' ? 'visible' : ''}>
        <BgCanvas />
        <FloatingBalloons />
        <Confetti />
        <SheepPasture />

        <div className="landing-scroll-wrap">
          
          {/* Header */}
          <header className="landing-header">
            <h1 className="logo-text">Eid With You</h1>
          </header>

          {/* Section 1: Hero Section (Always Unlocked) */}
          <section className="hero-section-new">
            {/* Top: 3D Moon & Lantern */}
            <div className="hero-top-moon">
              <ThreeMoon />
              <div className="lantern-hanging">🏮</div>
            </div>

            {/* Middle: 3D Greeting Card */}
            <div className="card-container">
              <div className="card-3d">
                <div className="card-shine"></div>
                
                {/* Music widget */}
                <div 
                  className={`music-toggle ${isMuted ? 'muted' : ''}`} 
                  onClick={toggleMusic}
                  title="تشغيل / كتم الصوت"
                >
                  <div className="music-icon-wrap">
                    <span className="music-icon">🔇</span>
                    <div className="music-wave-bar bar-1"></div>
                    <div className="music-wave-bar bar-2"></div>
                    <div className="music-wave-bar bar-3"></div>
                  </div>
                </div>

                <div className="card-content-wrap">
                  <div className="crescent-container float-layer-3">
                    <svg className="crescent-svg" viewBox="0 0 100 100">
                      <defs>
                        <linearGradient id="goldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="#ffe259" />
                          <stop offset="35%" stopColor="#ffa751" />
                          <stop offset="70%" stopColor="#ffc837" />
                          <stop offset="100%" stopColor="#ffe259" />
                        </linearGradient>
                        <filter id="crescentGlow">
                          <feGaussianBlur stdDeviation="3.5" result="blur"/>
                          <feMerge>
                            <feMergeNode in="blur"/>
                            <feMergeNode in="SourceGraphic"/>
                          </feMerge>
                        </filter>
                      </defs>
                      <path d="M50 15 A35 35 0 1 0 85 50 A28 28 0 1 1 50 15 Z" fill="url(#goldGrad)" filter="url(#crescentGlow)" />
                      <polygon points="72,25 75,32 82,32 77,37 79,44 72,40 65,44 67,37 62,32 69,32" fill="#fff" filter="url(#crescentGlow)" className="star-pulse" />
                    </svg>
                  </div>

                  <h2 className="card-title float-layer-2">كل عام وأنتِ بقلبي يا {config.partnerName} ❤️</h2>

                  <div className="card-message float-layer-1">
                    <p className="greeting-intro">إلى حبيبتي {config.partnerName} ونبض حياتي ✨</p>
                    <div className="separator-line"></div>
                    <p className="greeting-body">
                      في هذا اليوم السعيد، أهنئكِ بقدوم <span className="gold-span">العيد المبارك</span>.<br />
                      أنتِ عيدي الأجمل، ووجودكِ معي يملأ دنيتي فرحاً وسعادة.<br />
                      تقبل الله منا ومنكِ صالح الأعمال، وأعاده عليكِ بالخير واليمن والبركات.<br />
                      <span className="highlight">أحبكِ جداً وكل عيد وأنتِ معي 💌</span>
                    </p>
                    <div className="separator-line"></div>
                    <div className="greeting-outro">مع كل حبي ووفائي ❤️</div>
                    <div className="card-author" onClick={handleSignatureClick}>
                      Web by Eng. Muhammad Taha
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom: Tagline & Surprise triggers */}
            <div className="hero-bottom-triggers">
              <h2 className="hero-tagline">“كل عيد وانتي أقرب حاجة لقلبي ❤️”</h2>
              
              {!surpriseActive && (
                <button className="action-btn-hero" onClick={handleRevealSurprise}>
                  افتحي المفاجأة 🎁
                </button>
              )}

              {/* Surprise message typing anim target */}
              <div className={`typed-wrap ${surpriseActive ? 'show' : ''} notranslate`} translate="no" id="surprise-text">
                <span ref={surpriseSpanRef}></span><span className="cursor-typed">|</span>
              </div>

              {/* Unlock trigger for Timeline */}
              {unlockedSections.has('trigger-timeline') && (
                <div className="unlock-trigger-card" style={{ marginTop: '2rem', borderColor: 'var(--primary)' }}>
                  <p>اضغطي على القلب علشان تشوفي أول ذكرى 📖</p>
                  <button className="unlock-heart-btn" onClick={() => unlockSection('trigger-timeline', 'timeline')}>
                    ❤️
                  </button>
                </div>
              )}
            </div>
          </section>

          {/* Section 2: Timeline */}
          {unlockedSections.has('timeline') && (
            <section className="timeline-section story-section revealed" id="timeline">
              <h2 className="section-title">حكايتنا ✨</h2>
              
              <div className="timeline">
                <div className="timeline-item left">
                  <div className="timeline-content">
                    <div className="timeline-date">البداية الجميلة (2/2/2026)</div>
                    <h3 className="timeline-title">يوم ما اتقابلنا وعرفت عيوني طريق الفرح ✨</h3>
                    <p className="timeline-desc">أول خطوة خطيناها مع بعض، اليوم اللي نور فيه حياتي بنوركِ وجمال ضحكتكِ، ومن ساعتها وحياتي كلها اتغيرت للأحسن والأجمل.</p>
                  </div>
                </div>
                <div className="timeline-item right">
                  <div className="timeline-content">
                    <div className="timeline-date">نبض القلب</div>
                    <h3 className="timeline-title">أول كلمة حب ❤️</h3>
                    <p className="timeline-desc">اليوم اللي حسيت فيه إن قلبي مبقاش ملكي، ونطق باسمكِ كأحلى كلمة حب في الدنيا.</p>
                  </div>
                </div>
                <div className="timeline-item left">
                  <div className="timeline-content">
                    <div className="timeline-date">بهجة وفرح</div>
                    <h3 className="timeline-title">أول عيد مع بعض 🐑</h3>
                    <p className="timeline-desc">أول عيد أضحى يمر علينا وإحنا مع بعض، مالي دنيتي بهجة ومخلي كل لحظة فرحة حقيقية.</p>
                  </div>
                </div>
                <div className="timeline-item right">
                  <div className="timeline-content">
                    <div className="timeline-date">عهد القلوب</div>
                    <h3 className="timeline-title">كل عيد وأنتِ عيدي 💍</h3>
                    <p className="timeline-desc">عهدي الدائم لقلبكِ بأن تظلي عيدي الدائم، وفرحتي الأبدية، وكل سنيني الجميلة الجاية.</p>
                  </div>
                </div>
              </div>

              {unlockedSections.has('timeline') && !unlockedSections.has('reasons') && (
                <div className="unlock-trigger-card" style={{ marginTop: '4rem' }}>
                  <p>تعالي أعرفك ليه انتي مميزة بقلبي؟ ✨</p>
                  <button className="unlock-trigger-btn" onClick={() => unlockSection('timeline', 'reasons')}>
                    اضغطي هنا 🌟
                  </button>
                </div>
              )}
            </section>
          )}

          {/* Section 3: Reasons */}
          {unlockedSections.has('reasons') && (
            <section className="reasons-section story-section revealed" id="reasons">
              <h2 className="section-title">ليه انتي مميزة بقلبي؟</h2>
              <div className="reasons-grid">
                <div className="reason-card">
                  <div className="reason-icon">🌟</div>
                  <h3 className="reason-title">ضحكتك الساحرة</h3>
                  <p className="reason-desc">بتنور دنيتي وبتمسح أي تعب في لحظة، صوت ضحكتكِ هو أحلى نغمة بيسمعها قلبي.</p>
                </div>
                <div className="reason-card">
                  <div className="reason-icon">💖</div>
                  <h3 className="reason-title">قلبك الحنين</h3>
                  <p className="reason-desc">أحن قلب قابلته في حياتي، أماني وسندي ودفئي الدائم في عز برد الأيام.</p>
                </div>
                <div className="reason-card">
                  <div className="reason-icon">😍</div>
                  <h3 className="reason-title">تفاصيلك البسيطة</h3>
                  <p className="reason-desc">طريقتك في الكلام، اهتمامك، ضحكتكِ العفوية، وكل تفاصيلكِ الصغيرة أنا بعشقها.</p>
                </div>
                <div className="reason-card">
                  <div className="reason-icon">🧸</div>
                  <h3 className="reason-title">وجودك نعمة</h3>
                  <p className="reason-desc">نعمة حقيقية ورزق جميل بشكر ربنا عليه في كل سجدة، وجودك كملني وخلى لحياتي معنى.</p>
                </div>
              </div>

              {/* Reasons Heart-Clicker Component */}
              <div className="reasons-counter-card">
                <button className="reasons-heart-btn" onClick={handleReasonsHeartClick}>
                  <span className="heart-icon-click">❤️</span>
                  <div className="reasons-click-count">{reasonsClicks}</div>
                </button>
                <p className="reasons-click-hint">اضغطي على القلب علشان تشوفي كل الأسباب 💌</p>
                <div className="reasons-active-text">{currentReason}</div>
              </div>

              {unlockedSections.has('reasons') && !unlockedSections.has('gallery') && (
                <div className="unlock-trigger-card" style={{ marginTop: '4rem' }}>
                  <p>اضغطي هنا لفتح ذكرياتنا المصورة 📸</p>
                  <button className="unlock-trigger-btn" onClick={() => unlockSection('reasons', 'gallery')}>
                    شوفي الصور 📸
                  </button>
                </div>
              )}
            </section>
          )}

          {/* Section 4: Polaroid Gallery */}
          {unlockedSections.has('gallery') && (
            <section className="gallery-section story-section revealed" id="gallery">
              <h2 className="section-title">ذكرياتنا 📸</h2>
              <div className="gallery-grid">
                {MEMORIES.map((memory, index) => (
                  <div 
                    key={memory.id} 
                    className={`polaroid-card p-${index + 1}`}
                    onClick={() => setSelectedMemory(memory)}
                    style={{ cursor: 'pointer' }}
                  >
                    <div className="polaroid-img-wrap">
                      <img src={memory.image} alt={memory.title} />
                    </div>
                    <div className="polaroid-caption">{memory.title}</div>
                  </div>
                ))}
              </div>

              {unlockedSections.has('gallery') && !unlockedSections.has('chat') && (
                <div className="unlock-trigger-card" style={{ marginTop: '4rem' }}>
                  <p>شوفي مواقفنا اللطيفة وكلامنا سوا 💬</p>
                  <button className="unlock-trigger-btn" onClick={() => unlockSection('gallery', 'chat')}>
                    افتحي المحادثة 💬
                  </button>
                </div>
              )}
            </section>
          )}

          {/* Section 5: WhatsApp Chat */}
          {unlockedSections.has('chat') && (
            <section className="chat-section story-section revealed" id="chat">
              <h2 className="section-title">حكاوينا اللطيفة 💬</h2>
              
              <div className="chat-window">
                <div className="chat-header">
                  <div className="chat-avatar">❤️</div>
                  <div className="chat-header-info">
                    <div className="chat-name">{config.partnerName}</div>
                    <div className="chat-status">متصل الآن 🟢</div>
                  </div>
                  <div className="chat-send-btn">📞 🎥</div>
                </div>
                
                <div ref={chatBubblesContainerRef} className="chat-bubbles-container">
                  {chatMessages.map((msg, idx) => (
                    <div key={idx} className={`chat-bubble ${msg.sender}`}>
                      <div className="chat-bubble-text">{msg.text}</div>
                      <div className="chat-bubble-time">
                        {msg.time} {msg.sender === 'me' && <span style={{ color: '#34b7f1' }}>✓✓</span>}
                      </div>
                    </div>
                  ))}
                </div>
                
                <div className="chat-input-bar">
                  <div className="chat-input-placeholder">اكتب رسالة...</div>
                  <div className="chat-send-btn">🎤</div>
                </div>
              </div>
              
              {unlockedSections.has('trigger-starmap') && (
                <div className="unlock-trigger-card" style={{ marginTop: '4rem' }}>
                  <p>انظري إلى شكل السماء ليلة لقائنا الأول 🌌</p>
                  <button className="unlock-trigger-btn" onClick={() => unlockSection('trigger-starmap', 'starmap')}>
                    شوفي الخريطة الفلكية 🌌
                  </button>
                </div>
              )}
            </section>
          )}

          {/* Section 6: Star Map */}
          {unlockedSections.has('starmap') && (
            <section className="starmap-section story-section revealed" id="starmap" style={{ textAlign: 'center' }}>
              <h2 className="section-title"> يوم ما عرفتك السما اتغيرات 🌌</h2>
              <p style={{ fontSize: '1.1rem', color: '#e0d8f0', marginBottom: '2rem', maxWidth: '600px', marginLeft: 'auto', marginRight: 'auto', lineHeight: '1.8' }}>
                هذه هي خريطة النجوم الحقيقية وشكل السماء ليلة لقائنا الأول. النجوم التي شهدت على بداية أجمل قصة حب في حياتي ✨
              </p>
              
              <StarMap />
              
              {unlockedSections.has('starmap') && !unlockedSections.has('countdown') && (
                <div className="unlock-trigger-card" style={{ marginTop: '4rem' }}>
                  <p>تعالي نشوف خططنا الجاية وموعدنا القادم ⏳</p>
                  <button className="unlock-trigger-btn" onClick={() => unlockSection('starmap', 'countdown')}>
                    افتحي العداد والخطط ⏳
                  </button>
                </div>
              )}
            </section>
          )}

          {/* Section 7: Countdown Outing & Wishlist */}
          {unlockedSections.has('countdown') && (
            <section className="countdown-wishlist-section story-section revealed" id="countdown">
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6rem' }}>
                
                {/* Countdown */}
                <div className="countdown-section">
                  <h2 className="section-title">موعدنا القادم ⏳</h2>
                  <div className="countdown-wrap">
                    <h3 className="countdown-subtitle">فاضل على أول خروجة في العيد ❤️</h3>
                    <div className="countdown-grid" id="timer-box">
                      <div className="count-box">
                        <div className="count-num">{timeLeft.days}</div>
                        <div className="count-lbl">أيام</div>
                      </div>
                      <div className="count-box">
                        <div className="count-num">{timeLeft.hours}</div>
                        <div className="count-lbl">ساعات</div>
                      </div>
                      <div className="count-box">
                        <div className="count-num">{timeLeft.minutes}</div>
                        <div className="count-lbl">دقائق</div>
                      </div>
                      <div className="count-box">
                        <div className="count-num">{timeLeft.seconds}</div>
                        <div className="count-lbl">ثواني</div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Wishlist */}
                <div className="wishlist-section">
                  <h2 className="section-title">Wish List للعيد 🌟</h2>
                  <div className="wishlist-card">
                    <div className="wish-item">
                      <div className="wish-cb">✓</div>
                      <div className="wish-text">خروجة رومانسية تحت نجوم الليل 🌌</div>
                    </div>
                    <div className="wish-item">
                      <div className="wish-cb">✓</div>
                      <div className="wish-text">نأكل عيدية العيد مع بعض 🍫</div>
                    </div>
                    <div className="wish-item">
                      <div className="wish-cb">✓</div>
                      <div className="wish-text">التقاط صورة بولاروايد فورية للذكرى 📸</div>
                    </div>
                    <div className="wish-item">
                      <div className="wish-cb">✓</div>
                      <div className="wish-text">ليلة هادئة مليئة بالضحك وأجمل الكلام 💬</div>
                    </div>
                  </div>
                </div>
              </div>

              {unlockedSections.has('countdown') && !unlockedSections.has('gift') && (
                <div className="unlock-trigger-card" style={{ marginTop: '6rem', borderColor: 'var(--gold)' }}>
                  <p>وصلنا للنهاية.. وجايبلك معايا هدية خاصة جداً 🎁</p>
                  <button 
                    className="unlock-trigger-btn" 
                    onClick={() => unlockSection('countdown', 'gift')}
                    style={{ background: 'linear-gradient(135deg, var(--primary) 0%, #ff0055 100%)', color: 'white', boxShadow: '0 0 15px rgba(255, 51, 102, 0.4)' }}
                  >
                    افتحي الهدية 🎁
                  </button>
                </div>
              )}
            </section>
          )}

          {/* Section 8: Interactive 3D Exploding Gift Box & Proposal */}
          {unlockedSections.has('gift') && (
            <section className="gift-section story-section revealed" id="gift" style={{ textAlign: 'center', overflow: 'hidden', minHeight: '480px' }}>
              <h2 className="section-title">هدية العيد الخاصة 🎁</h2>
              <p style={{ fontSize: '1.15rem', color: '#ff80a3', marginBottom: '2rem', fontWeight: 700 }}>
                اضغطي على صندوق الهدايا لفتحه 🎁
              </p>
              
              <div className="gift-container" onClick={handleOpenGiftBox}>
                <div className={`gift-box-3d ${giftOpen ? 'open' : ''} ${giftJiggle ? 'jiggle' : ''}`}>
                  <div className="gift-face face-front"><div className="gift-ribbon-v"></div></div>
                  <div className="gift-face face-back"><div className="gift-ribbon-v"></div></div>
                  <div className="gift-face face-left"><div className="gift-ribbon-h"></div></div>
                  <div className="gift-face face-right"><div className="gift-ribbon-h"></div></div>
                  <div className="gift-face face-bottom"></div>
                  <div className="gift-face face-top">
                    <div className="gift-ribbon-v" style={{ left: '95px', width: '20px' }}></div>
                    <div className="gift-ribbon-h" style={{ top: '95px', height: '20px' }}></div>
                  </div>
                  
                  {/* Inside exploded surprise card */}
                  <div className="gift-surprise">
                    <div className="gift-photo-frame">
                      <img src="/1.jpeg" alt="حبيبتي" />
                    </div>
                    <div className="gift-message">
                      <p className="greeting-intro" style={{ color: 'var(--gold)', fontSize: '1.1rem', fontWeight: 800, marginBottom: '0.5rem' }}>إلى ملكة قلبي 👑</p>
                      <p style={{ fontSize: '0.9rem', lineHeight: '1.7' }}>
                        اللهم يديمكِ نعمة في حياتي وسنداً لقلبي دائماً وأبداً.. كل عيد وأنتِ عيدي وسر فرحتي يا كل دنيتي ❤️
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Proposal Ending Card */}
              {showEndingProposal && (
                <div 
                  className="unlock-trigger-card" 
                  id="ending-proposal-card" 
                  style={{ opacity: 1, marginTop: '6rem', borderColor: 'var(--primary)' }}
                >
                  <p style={{ fontSize: '1.45rem', lineHeight: '1.8' }}>هل انتي مستعدة تكملي باقي أعيادي معايا؟ ❤️</p>
                  <div style={{ display: 'flex', gap: '1.5rem', justifyContent: 'center', marginTop: '1.5rem', flexWrap: 'wrap' }}>
                    <button className="unlock-trigger-btn" onClick={() => handleProposalAnswer('yes')} style={{ padding: '0.9rem 2.5rem', fontSize: '1.25rem' }}>
                      أكيد ❤️
                    </button>
                    <button 
                      className="unlock-trigger-btn" 
                      onClick={() => handleProposalAnswer('ofcourse')} 
                      style={{ padding: '0.9rem 2.5rem', fontSize: '1.25rem', background: 'linear-gradient(135deg, var(--primary) 0%, #ff0055 100%)', color: 'white', boxShadow: '0 0 15px rgba(255, 51, 102, 0.4)' }}
                    >
                      طبعاً ❤️
                    </button>
                  </div>
                </div>
              )}
              
              {/* Proposal final result */}
              {proposalAnswer !== null && (
                <div 
                  className="unlock-trigger-card" 
                  id="proposal-result-card" 
                  style={{ opacity: 1, marginTop: '3rem', borderColor: 'var(--gold)', background: 'linear-gradient(135deg, rgba(31, 20, 58, 0.8) 0%, rgba(13, 8, 31, 0.8) 100%)' }}
                >
                  <p style={{ fontSize: '1.6rem', fontWeight: 900, color: 'var(--gold)', textShadow: '0 0 15px rgba(255, 226, 89, 0.4)' }}>
                    حبيبتي للأبد! 💍❤️
                  </p>
                  <p style={{ fontSize: '1.2rem', color: '#fff', lineHeight: '1.8', marginTop: '1rem' }}>
                    ربنا يخليكي ليا يا عيدي الدائم وكل سنين عمري الجميلة الجاية.. عيد سعيد عليكي يا أغلى ما أملك! ❤️
                  </p>
                </div>
              )}
            </section>
          )}

        </div>

        {/* ================= DEVELOPER CONFIG PANEL MODAL ================= */}
        <div className={`dev-modal-overlay ${devModalOpen ? 'open' : ''}`}>
          <div className="dev-modal-card" style={{ position: 'relative' }}>
            <span className="dev-close" onClick={() => setDevModalOpen(false)}>&times;</span>
            <h3 className="dev-modal-title">لوحة التحكم والمحاذاة ⚙️</h3>
            
            <div className="dev-field">
              <label>اسم حبيبتكِ (يظهر في الإنترو والصفحة):</label>
              <input 
                type="text" 
                value={formPartnerName} 
                onChange={(e) => setFormPartnerName(e.target.value)} 
                placeholder="مثال: منار"
              />
            </div>
            
            <div className="dev-field">
              <label>تاريخ أول مقابلة / ذكرى (للخريطة الفلكية):</label>
              <input 
                type="date" 
                value={formAnniversaryDate} 
                onChange={(e) => setFormAnniversaryDate(e.target.value)} 
              />
            </div>
            
            <div className="dev-field">
              <label>تاريخ ووقت أول خروجة في العيد (للعداد التنازلي):</label>
              <input 
                type="text" 
                value={formCountdownTarget} 
                onChange={(e) => setFormCountdownTarget(e.target.value)} 
                placeholder="مثال: May 27, 2026 18:00:00"
              />
            </div>
            
            <div className="dev-field">
              <label>تسجيل الرسالة الصوتية المخفية (الحد الأقصى 10 ثوانٍ) 🎙️:</label>
              <button className="dev-record-btn" onClick={startRecording}>
                {mediaRecorder && mediaRecorder.state === "recording" ? "إيقاف التسجيل ⏹️" : "ابدأ التسجيل 🎙️"}
              </button>
              <span className="dev-record-status">{recordStatus}</span>
              {audioPreviewUrl && (
                <audio src={audioPreviewUrl} controls style={{ width: '100%', marginTop: '10px' }} />
              )}
            </div>
            
            <button className="dev-save-btn" onClick={handleSaveConfig}>
              حفظ الإعدادات وتصدير الكود 💾
            </button>
          </div>
        </div>

        {/* ================= SECRET OVERLAY ================= */}
        <div className={`secret-overlay ${secretRouteOpen ? 'open' : ''}`}>
          <span className="secret-close" onClick={() => setSecretRouteOpen(false)}>&times;</span>
          <div className="secret-text-glow">انتي النهاية الحلوة لكل حاجة ❤️</div>
          <div className="secret-sparkles" id="secret-sparkles-container"></div>
        </div>

        {/* ================= ANNIVERSARY DIARY MODAL ================= */}
        <div className={`diary-modal-overlay ${selectedMemory ? 'open' : ''}`} onClick={() => setSelectedMemory(null)}>
          <div className="diary-modal-card" onClick={(e) => e.stopPropagation()}>
            <span className="dev-close" onClick={() => setSelectedMemory(null)}>&times;</span>
            {selectedMemory && (
              <>
                <div className="diary-img-wrap">
                  <img src={selectedMemory.image} alt={selectedMemory.title} />
                </div>
                <h3 className="diary-title">{selectedMemory.title}</h3>
                <p className="diary-desc">{selectedMemory.description}</p>
                <button className="diary-heart-btn" onClick={() => {
                  window.dispatchEvent(new CustomEvent('trigger-confetti'));
                  setSelectedMemory(null);
                }}>
                  حفظ في القلب ❤️
                </button>
              </>
            )}
          </div>
        </div>

        {/* Footer */}
        <footer className="landing-footer">
          <p className="footer-greeting">عيد أضحى مبارك يا أجمل نعمة في حياتي ❤️</p>
          <p className="footer-credit" onClick={handleSignatureClick}>
            Web by Eng. Muhammad Taha
          </p>
        </footer>
      </div>
    </>
  );
}
