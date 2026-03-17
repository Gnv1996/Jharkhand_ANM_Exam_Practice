'use client';

import React, { useState, useEffect } from 'react';
import './App.css'


    
  
const questions = [
  {
  id:1,
  question:{hi:"मानव शरीर की सबसे बड़ी ग्रंथि कौन सी है?",en:"Which is the largest gland in human body?"},
  options:{hi:["यकृत","अग्न्याशय","थायराइड","किडनी"],en:["Liver","Pancreas","Thyroid","Kidney"]},
  answer:"Liver"
  },
  {
  id:2,
  question:{hi:"इंसुलिन किस अंग से बनता है?",en:"Insulin is secreted by which organ?"},
  options:{hi:["यकृत","अग्न्याशय","हृदय","फेफड़ा"],en:["Liver","Pancreas","Heart","Lungs"]},
  answer:"Pancreas"
  },
  {
  id:3,
  question:{hi:"डेंगू किसके द्वारा फैलता है?",en:"Dengue is transmitted by?"},
  options:{hi:["एनोफिलीज मच्छर","एडीज मच्छर","क्यूलेक्स मच्छर","मक्खी"],en:["Anopheles","Aedes","Culex","Housefly"]},
  answer:"Aedes"
  },
  {
  id:4,
  question:{hi:"टीबी का पूरा नाम क्या है?",en:"What is the full form of TB?"},
  options:{hi:["ट्यूबरकुलोसिस","टाइफाइड बैक्टीरिया","टिशू ब्लॉक","टेम्परेचर बॉडी"],en:["Tuberculosis","Typhoid Bacteria","Tissue Block","Temperature Body"]},
  answer:"Tuberculosis"
  },
  {
  id:5,
  question:{hi:"मानव शरीर में कुल कितनी हड्डियाँ होती हैं?",en:"How many bones are in human body?"},
  options:{hi:["200","206","210","215"],en:["200","206","210","215"]},
  answer:"206"
  },
  
  // ---- HEALTH ----
  {
  id:6,
  question:{hi:"मलेरिया किस परजीवी से होता है?",en:"Malaria is caused by which parasite?"},
  options:{hi:["प्लास्मोडियम","अमीबा","वायरस","बैक्टीरिया"],en:["Plasmodium","Amoeba","Virus","Bacteria"]},
  answer:"Plasmodium"
  },
  {
  id:7,
  question:{hi:"डायबिटीज किसकी कमी से होती है?",en:"Diabetes occurs due to deficiency of?"},
  options:{hi:["इंसुलिन","विटामिन","कैल्शियम","प्रोटीन"],en:["Insulin","Vitamin","Calcium","Protein"]},
  answer:"Insulin"
  },
  {
  id:8,
  question:{hi:"रक्त का pH मान कितना होता है?",en:"What is the pH of blood?"},
  options:{hi:["7.4","6.5","8.0","5.5"],en:["7.4","6.5","8.0","5.5"]},
  answer:"7.4"
  },
  {
  id:9,
  question:{hi:"श्वेत रक्त कण का कार्य क्या है?",en:"Function of WBC?"},
  options:{hi:["रोग से लड़ना","ऑक्सीजन ले जाना","पाचन","ऊर्जा देना"],en:["Fight infection","Carry oxygen","Digestion","Energy"]},
  answer:"Fight infection"
  },
  {
  id:10,
  question:{hi:"प्लेटलेट्स का कार्य क्या है?",en:"Function of platelets?"},
  options:{hi:["खून जमाना","ऑक्सीजन देना","ऊर्जा देना","पानी बनाना"],en:["Clotting","Oxygen","Energy","Water"]},
  answer:"Clotting"
  },
  
  // ---- NURSING ----
  {
  id:11,
  question:{hi:"टीकाकरण का उद्देश्य क्या है?",en:"Purpose of vaccination?"},
  options:{hi:["रोकथाम","इलाज","जांच","सर्जरी"],en:["Prevention","Treatment","Diagnosis","Surgery"]},
  answer:"Prevention"
  },
  {
  id:12,
  question:{hi:"ORS का उपयोग किसमें होता है?",en:"ORS is used in?"},
  options:{hi:["डिहाइड्रेशन","खांसी","बुखार","सर्दी"],en:["Dehydration","Cough","Fever","Cold"]},
  answer:"Dehydration"
  },
  {
  id:13,
  question:{hi:"ब्लड प्रेशर मापने के लिए क्या उपयोग होता है?",en:"Instrument to measure BP?"},
  options:{hi:["थर्मामीटर","स्फिग्मोमैनोमीटर","स्टेथोस्कोप","ECG"],en:["Thermometer","Sphygmomanometer","Stethoscope","ECG"]},
  answer:"Sphygmomanometer"
  },
  {
  id:14,
  question:{hi:"नाड़ी दर सामान्य कितनी होती है?",en:"Normal pulse rate?"},
  options:{hi:["60-100","40-60","100-120","120-140"],en:["60-100","40-60","100-120","120-140"]},
  answer:"60-100"
  },
  {
  id:15,
  question:{hi:"मानव शरीर का सामान्य तापमान?",en:"Normal body temperature?"},
  options:{hi:["98.6°F","100°F","95°F","105°F"],en:["98.6°F","100°F","95°F","105°F"]},
  answer:"98.6°F"
  },
  
  // ---- GK ----
  {
  id:16,
  question:{hi:"भारत की राजधानी क्या है?",en:"Capital of India?"},
  options:{hi:["दिल्ली","मुंबई","कोलकाता","चेन्नई"],en:["Delhi","Mumbai","Kolkata","Chennai"]},
  answer:"Delhi"
  },
  {
  id:17,
  question:{hi:"भारत का राष्ट्रीय पशु कौन है?",en:"National animal of India?"},
  options:{hi:["शेर","बाघ","हाथी","घोड़ा"],en:["Lion","Tiger","Elephant","Horse"]},
  answer:"Tiger"
  },
  {
  id:18,
  question:{hi:"भारत का राष्ट्रीय पक्षी कौन है?",en:"National bird of India?"},
  options:{hi:["मोर","तोता","कौआ","हंस"],en:["Peacock","Parrot","Crow","Swan"]},
  answer:"Peacock"
  },
  {
  id:19,
  question:{hi:"गंगा नदी कहाँ से निकलती है?",en:"Origin of Ganga?"},
  options:{hi:["हिमालय","समुद्र","रेगिस्तान","जंगल"],en:["Himalayas","Sea","Desert","Forest"]},
  answer:"Himalayas"
  },
  {
  id:20,
  question:{hi:"भारत का राष्ट्रीय फूल कौन सा है?",en:"National flower of India?"},
  options:{hi:["कमल","गुलाब","सूरजमुखी","चमेली"],en:["Lotus","Rose","Sunflower","Jasmine"]},
  answer:"Lotus"
  },
  
  // ---- 21–50 (IMPORTANT MIX) ----
  
  {
  id:21,
  question:{hi:"विटामिन C की कमी से कौन सा रोग होता है?",en:"Deficiency of Vitamin C causes?"},
  options:{hi:["स्कर्वी","रिकेट्स","नाइट ब्लाइंडनेस","एनीमिया"],en:["Scurvy","Rickets","Night blindness","Anemia"]},
  answer:"Scurvy"
  },
  {
  id:22,
  question:{hi:"आयरन की कमी से क्या होता है?",en:"Iron deficiency causes?"},
  options:{hi:["एनीमिया","डायबिटीज","टीबी","मलेरिया"],en:["Anemia","Diabetes","TB","Malaria"]},
  answer:"Anemia"
  },
  {
  id:23,
  question:{hi:"हड्डियों के लिए कौन सा विटामिन जरूरी है?",en:"Vitamin for bones?"},
  options:{hi:["D","A","C","B"],en:["D","A","C","B"]},
  answer:"D"
  },
  {
  id:24,
  question:{hi:"फेफड़ों का कार्य क्या है?",en:"Function of lungs?"},
  options:{hi:["गैस विनिमय","पाचन","रक्त निर्माण","हड्डी बनाना"],en:["Gas exchange","Digestion","Blood formation","Bone"]},
  answer:"Gas exchange"
  },
  {
  id:25,
  question:{hi:"किडनी का कार्य क्या है?",en:"Function of kidney?"},
  options:{hi:["खून साफ करना","ऑक्सीजन देना","पाचन","ऊर्जा"],en:["Filter blood","Oxygen","Digestion","Energy"]},
  answer:"Filter blood"
  },
  
  // 26–50 short realistic exam level
  
  {
  id:26,question:{hi:"कौन सा विटामिन आंखों के लिए जरूरी है?",en:"Vitamin for eyes?"},options:{hi:["A","B","C","D"],en:["A","B","C","D"]},answer:"A"
  },
  {
  id:27,question:{hi:"टीका किससे बचाव करता है?",en:"Vaccination prevents?"},options:{hi:["रोग","भूख","नींद","थकान"],en:["Disease","Hunger","Sleep","Fatigue"]},answer:"Disease"
  },
  {
  id:28,question:{hi:"रक्त का रंग लाल क्यों होता है?",en:"Why blood is red?"},options:{hi:["हीमोग्लोबिन","पानी","वसा","प्रोटीन"],en:["Hemoglobin","Water","Fat","Protein"]},answer:"Hemoglobin"
  },
  {
  id:29,question:{hi:"दिल का काम क्या है?",en:"Function of heart?"},options:{hi:["खून पंप करना","पाचन","सांस","सोचना"],en:["Pump blood","Digestion","Breathing","Thinking"]},answer:"Pump blood"
  },
  {
  id:30,question:{hi:"डेंगू में क्या कम होता है?",en:"What decreases in dengue?"},options:{hi:["प्लेटलेट्स","WBC","RBC","शुगर"],en:["Platelets","WBC","RBC","Sugar"]},answer:"Platelets"
  },
  
  // FINAL SET
  
  {
  id:31,question:{hi:"WHO का मुख्यालय कहाँ है?",en:"WHO HQ?"},options:{hi:["जिनेवा","दिल्ली","लंदन","पेरिस"],en:["Geneva","Delhi","London","Paris"]},answer:"Geneva"
  },
  {
  id:32,question:{hi:"भारत में स्वास्थ्य मंत्री कौन होता है?",en:"Health minister is?"},options:{hi:["केंद्र सरकार","राज्य सरकार","निजी","WHO"],en:["Central Govt","State Govt","Private","WHO"]},answer:"Central Govt"
  },
  {
  id:33,question:{hi:"ORS का पूरा नाम?",en:"Full form ORS?"},options:{hi:["Oral Rehydration Solution","Oral Recovery Salt","Organ Reset Solution","None"],en:["Oral Rehydration Solution","Oral Recovery Salt","Organ Reset Solution","None"]},answer:"Oral Rehydration Solution"
  },
  {
  id:34,question:{hi:"नाड़ी कहाँ देखी जाती है?",en:"Pulse is checked at?"},options:{hi:["कलाई","पैर","सिर","पीठ"],en:["Wrist","Leg","Head","Back"]},answer:"Wrist"
  },
  {
  id:35,question:{hi:"खून में RBC का काम?",en:"RBC function?"},options:{hi:["ऑक्सीजन","रक्षा","थक्का","पानी"],en:["Oxygen","Defense","Clot","Water"]},answer:"Oxygen"
  },
  {
    id:36,
    question:{hi:"हेपेटाइटिस किस अंग को प्रभावित करता है?",en:"Hepatitis affects which organ?"},
    options:{hi:["यकृत","हृदय","फेफड़ा","किडनी"],en:["Liver","Heart","Lungs","Kidney"]},
    answer:"Liver"
    },
    {
    id:37,
    question:{hi:"कौन सा रोग मच्छर से नहीं फैलता?",en:"Which disease is NOT spread by mosquito?"},
    options:{hi:["डेंगू","मलेरिया","टाइफाइड","चिकनगुनिया"],en:["Dengue","Malaria","Typhoid","Chikungunya"]},
    answer:"Typhoid"
    },
    {
    id:38,
    question:{hi:"शरीर में सबसे बड़ी हड्डी कौन सी है?",en:"Largest bone in human body?"},
    options:{hi:["फीमर","टिबिया","ह्यूमरस","रेडियस"],en:["Femur","Tibia","Humerus","Radius"]},
    answer:"Femur"
    },
    {
    id:39,
    question:{hi:"शिशु को पहला टीका कौन सा दिया जाता है?",en:"First vaccine given to newborn?"},
    options:{hi:["BCG","DPT","OPV","MMR"],en:["BCG","DPT","OPV","MMR"]},
    answer:"BCG"
    },
    {
    id:40,
    question:{hi:"कौन सा विटामिन रक्त के थक्के में मदद करता है?",en:"Vitamin responsible for blood clotting?"},
    options:{hi:["K","A","C","D"],en:["K","A","C","D"]},
    answer:"K"
    },
    
    {
    id:41,
    question:{hi:"हिमोग्लोबिन में कौन सा तत्व होता है?",en:"Hemoglobin contains which element?"},
    options:{hi:["आयरन","कैल्शियम","सोडियम","पोटैशियम"],en:["Iron","Calcium","Sodium","Potassium"]},
    answer:"Iron"
    },
    {
    id:42,
    question:{hi:"मानव शरीर का सबसे बड़ा अंग कौन सा है?",en:"Largest organ of human body?"},
    options:{hi:["त्वचा","यकृत","हृदय","मस्तिष्क"],en:["Skin","Liver","Heart","Brain"]},
    answer:"Skin"
    },
    {
    id:43,
    question:{hi:"एड्स किस वायरस से होता है?",en:"AIDS is caused by which virus?"},
    options:{hi:["HIV","HBV","HCV","COVID"],en:["HIV","HBV","HCV","COVID"]},
    answer:"HIV"
    },
    {
    id:44,
    question:{hi:"रक्तचाप का सामान्य स्तर क्या है?",en:"Normal blood pressure level?"},
    options:{hi:["120/80","140/90","100/60","160/100"],en:["120/80","140/90","100/60","160/100"]},
    answer:"120/80"
    },
    {
    id:45,
    question:{hi:"कौन सा रोग पानी से फैलता है?",en:"Which disease spreads through contaminated water?"},
    options:{hi:["हैजा","मलेरिया","डेंगू","टीबी"],en:["Cholera","Malaria","Dengue","TB"]},
    answer:"Cholera"
    },
    
    {
    id:46,
    question:{hi:"गर्भावस्था की अवधि कितनी होती है?",en:"Duration of pregnancy?"},
    options:{hi:["9 महीने","6 महीने","12 महीने","3 महीने"],en:["9 months","6 months","12 months","3 months"]},
    answer:"9 months"
    },
    {
    id:47,
    question:{hi:"शरीर में ऊर्जा किससे मिलती है?",en:"Energy in body comes from?"},
    options:{hi:["कार्बोहाइड्रेट","विटामिन","मिनरल","पानी"],en:["Carbohydrates","Vitamins","Minerals","Water"]},
    answer:"Carbohydrates"
    },
    {
    id:48,
    question:{hi:"कौन सा अंग इंसुलिन बनाता है?",en:"Which organ produces insulin?"},
    options:{hi:["अग्न्याशय","यकृत","किडनी","हृदय"],en:["Pancreas","Liver","Kidney","Heart"]},
    answer:"Pancreas"
    },
    {
    id:49,
    question:{hi:"शरीर में सबसे छोटी हड्डी कहाँ होती है?",en:"Smallest bone is found in?"},
    options:{hi:["कान","हाथ","पैर","सिर"],en:["Ear","Hand","Leg","Head"]},
    answer:"Ear"
    },
    {
    id:50,
    question:{hi:"टीबी का प्रमुख लक्षण क्या है?",en:"Main symptom of TB?"},
    options:{hi:["लगातार खांसी","बुखार","सिरदर्द","उल्टी"],en:["Persistent cough","Fever","Headache","Vomiting"]},
    answer:"Persistent cough"
    }
  
  // last 15
  

  
  ];
  

  export default function App() {
    const [page, setPage] = useState("login");
    const [roll, setRoll] = useState("");
    const [current, setCurrent] = useState(0);
    const [responses, setResponses] = useState({});
    const [marked, setMarked] = useState({});
    const [timeLeft, setTimeLeft] = useState(3600);
    const [visited, setVisited] = useState({ 0: true });
    const [showPalette, setShowPalette] = useState(false); // Mobile Sidebar Toggle
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
  
    useEffect(() => {
      if (page === "exam" && timeLeft > 0) {
        const timer = setInterval(() => setTimeLeft((t) => t - 1), 1000);
        return () => clearInterval(timer);
      }
      if (page === "exam" && timeLeft === 0) setPage("result");
    }, [page, timeLeft]);
  
    const formatTime = () => {
      const m = Math.floor(timeLeft / 60);
      const s = timeLeft % 60;
      return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
    };
  
    const handleAction = (type) => {
      const updatedVisited = { ...visited };
      if (current + 1 < questions.length) {
        updatedVisited[current + 1] = true;
        setVisited(updatedVisited);
        setCurrent(current + 1);
        setShowPalette(false); // Close drawer on mobile after selecting
      }
    };
  
    const calculateScore = () => {
      let score = 0;
      questions.forEach((q, i) => {
        if (responses[i] === q.answer) score++;
      });
      return score;
    };
  
    // --- LOGIN PAGE ---
    if (page === "login") {
      return (
        <div className="min-h-screen bg-slate-100 flex flex-col font-sans">
          <header className="bg-[#1e3a8a] text-white p-4 shadow-lg border-b-4 border-orange-500">
            <div className="container mx-auto flex items-center gap-3">
              <div className="w-10 h-10 md:w-12 md:h-12 bg-white rounded-full flex items-center justify-center text-blue-900 font-bold shrink-0">GOVT</div>
              <div>
                <h1 className="text-sm md:text-xl font-bold uppercase tracking-tight">JSSC Online</h1>
                <p className="text-[10px] md:text-xs opacity-80">ANM Computer Based Test - 2026</p>
              </div>
            </div>
          </header>
  
          <main className="flex-1 flex items-center justify-center p-4">
            <div className="bg-white w-full max-w-4xl shadow-2xl rounded-xl flex flex-col md:flex-row overflow-hidden border">
              <div className="w-full md:w-1/2 p-6 md:p-8 bg-slate-50 border-b md:border-b-0 md:border-r">
                <h2 className="text-blue-900 font-bold text-xl mb-6 border-b pb-2">Candidate Login</h2>
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-gray-500 mb-1">ROLL NUMBER / USER ID</label>
                    <input 
                      type="text" 
                      className="w-full border-2 p-3 rounded-lg focus:border-blue-500 outline-none transition-all"
                      placeholder="e.g. 456789"
                      value={roll}
                      onChange={(e) => setRoll(e.target.value)}
                    />
                  </div>
                  <div className="relative">
  <label className="block text-xs font-bold text-gray-500 mb-1">PASSWORD</label>
  <input 
    type={showPassword ? "text" : "password"}  // toggle type
    className="w-full border-2 p-3 rounded-lg focus:border-blue-500 outline-none transition-all"
    placeholder="Enter Password"
    value={password}
    onChange={(e) => setPassword(e.target.value)}
  />
  
  {/* Eye icon / toggle button */}
  <button
    type="button"
    onClick={() => setShowPassword(!showPassword)}
    className="absolute right-3 top-9 text-gray-400"
  >
    {showPassword ? "🙈" : "👁️"}
  </button>
</div>
                  <button 
  onClick={() => {
    if (roll === "2536011492" && password === "19760105") {
      setPage("instructions");
    } else {
      alert("Invalid Roll Number or Password");
    }
  }}
  className="w-full bg-[#1e388a] text-white font-bold py-4 rounded-lg hover:bg-blue-800 shadow-lg active:scale-95 transition-all text-sm"
>
  SIGN IN
</button>
                </div>
              </div>
              <div className="w-full md:w-1/2 p-6 md:p-8">
                <h3 className="font-bold text-gray-700 mb-4 uppercase text-xs tracking-widest">General Instructions</h3>
                <ul className="text-xs md:text-sm text-gray-600 space-y-3">
                  <li className="flex gap-2"><span>✔</span> System clock is set at server.</li>
                  <li className="flex gap-2"><span>✔</span> Ensure stable internet connection.</li>
                  <li className="flex gap-2"><span>✔</span> Use only system-provided calculator if any.</li>
                </ul>
              </div>
            </div>
          </main>
        </div>
      );
    }
  
    // --- EXAM PAGE ---
    if (page === "exam") {
      return (
        <div className="h-screen bg-slate-100 flex flex-col overflow-hidden fixed inset-0">
          
          {/* Responsive Header */}
          <nav className="bg-[#1e3a8a] text-white px-3 md:px-6 py-2 flex justify-between items-center shadow-lg border-b-2 border-orange-500 shrink-0">
            <div className="flex flex-col">
              <h2 className="font-black text-xs md:text-lg tracking-tight uppercase">ANM MAIN 2026</h2>
              <span className="hidden md:block text-[10px] uppercase text-blue-200">Jharkhand Staff Selection Commission</span>
            </div>
  
            <div className="flex items-center gap-3 md:gap-8">
              <div className="hidden sm:flex items-center gap-3 border-r border-blue-400/30 pr-4">
                <div className="text-right">
                  <p className="text-[9px] text-blue-200 font-bold uppercase">Runi Devi</p>
                  <p className="font-bold text-xs tracking-wide">RN: {roll || '456789'}</p>
                </div>
                <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                   <small>RD</small>
                </div>
              </div>
  
              <div className="bg-black/30 px-3 md:px-5 py-1 md:py-2 rounded border border-white/10 text-center">
                <span className="block text-[8px] md:text-[9px] uppercase font-bold text-yellow-400">Time Left</span>
                <span className="font-mono font-bold text-sm md:text-xl text-white leading-none">{formatTime()}</span>
              </div>
              
              <button 
                onClick={() => setShowPalette(!showPalette)} 
                className="lg:hidden bg-blue-600 p-2 rounded text-xs font-bold"
              >
                {showPalette ? "✕" : "≣"}
              </button>
            </div>
          </nav>
  
          <div className="flex-1 flex overflow-hidden relative">
            
            {/* Main Question Area */}
            <div className="flex-1 flex flex-col bg-white overflow-hidden">
              <div className="bg-slate-50 p-2 md:p-3 border-b flex justify-between items-center text-xs md:text-sm">
                <span className="font-bold text-blue-900 border-l-4 border-orange-500 pl-2">Q. NO: {current + 1}</span>
                <div className="flex gap-2">
                  <span className="text-green-600 font-bold">Marks: +1</span>
                  <span className="text-red-500 font-bold">Neg: 0</span>
                </div>
              </div>
  
              {/* Scrollable Question Content */}
              <div className="flex-1 overflow-y-auto p-4 md:p-10 space-y-6">
                <div className="space-y-4">
                  <h3 className="text-lg md:text-2xl font-bold text-slate-800 leading-snug font-hindi">
                    {questions[current].question.hi}
                  </h3>
                  <div className="h-0.5 bg-slate-100 w-full max-w-xs"></div>
                  <h4 className="text-md md:text-lg text-slate-500 italic font-medium">
                    {questions[current].question.en}
                  </h4>
                </div>
  
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4 mt-8">
                  {questions[current].options.hi.map((opt, i) => {
                    const optVal = questions[current].options.en[i];
                    const isSelected = responses[current] === optVal;
                    return (
                      <button
                        key={i}
                        onClick={() => setResponses({ ...responses, [current]: optVal })}
                        className={`flex items-start text-left p-4 border-2 rounded-xl transition-all ${
                          isSelected 
                          ? "border-blue-600 bg-blue-50 shadow-md ring-2 ring-blue-100" 
                          : "border-slate-100 hover:border-blue-200"
                        }`}
                      >
                        <div className={`mt-1 min-w-[20px] h-5 rounded-full border-2 mr-4 flex items-center justify-center ${isSelected ? "border-blue-600" : "border-slate-300"}`}>
                          {isSelected && <div className="w-2.5 h-2.5 bg-blue-600 rounded-full"></div>}
                        </div>
                        <div>
                          <p className={`font-bold text-sm md:text-base ${isSelected ? "text-blue-900" : "text-slate-700"}`}>{opt}</p>
                          <p className="text-[10px] md:text-xs text-slate-400 font-mono mt-1">{optVal}</p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
  
              {/* Footer Buttons - Sticky Mobile */}
              <div className="p-2 md:p-4 bg-slate-50 border-t flex flex-wrap gap-2 justify-between items-center sm:sticky bottom-0">
                <div className="flex gap-2 w-full sm:w-auto">
                  <button 
                    onClick={() => setMarked({ ...marked, [current]: true })}
                    className="flex-1 sm:flex-none text-[10px] md:text-sm bg-purple-600 text-white px-3 md:px-5 py-2 rounded font-bold"
                  >
                    REVIEW
                  </button>
                  <button 
                    onClick={() => setResponses({ ...responses, [current]: null })}
                    className="flex-1 sm:flex-none text-[10px] md:text-sm bg-white border border-slate-300 px-3 md:px-5 py-2 rounded font-bold"
                  >
                    CLEAR
                  </button>
                </div>
                <div className="flex gap-2 w-full sm:w-auto">
                  <button 
                    disabled={current === 0}
                    onClick={() => setCurrent(current - 1)}
                    className="flex-1 sm:flex-none text-[10px] md:text-sm px-4 md:px-6 py-2 border-2 border-slate-300 rounded font-bold disabled:opacity-30"
                  >
                    PREV
                  </button>
                  <button 
                    onClick={() => handleAction("next")}
                    className="flex-1 sm:flex-none text-[10px] md:text-sm bg-green-600 text-white px-6 md:px-10 py-2 rounded font-bold shadow-lg shadow-green-100"
                  >
                    SAVE & NEXT
                  </button>
                </div>
              </div>
            </div>
  
            {/* Right Sidebar Palette - Desktop: Fixed, Mobile: Overlay */}
            <div className={`
              ${showPalette ? "translate-x-0" : "translate-x-full lg:translate-x-0"}
              transition-transform duration-300 fixed lg:relative right-0 top-0 h-full w-72 md:w-80 bg-slate-50 border-l z-50 flex flex-col p-4 shadow-2xl lg:shadow-none
            `}>
               <div className="flex justify-between items-center mb-4 lg:hidden">
                  <h3 className="font-bold text-blue-900">Question Palette</h3>
                  <button onClick={() => setShowPalette(false)} className="text-2xl">&times;</button>
               </div>
  
               {/* Candidate Box */}
               <div className="flex items-center gap-3 bg-white p-3 rounded-lg border mb-4 shadow-sm">
                  <div className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center font-bold text-blue-900 border">RD</div>
                  <div>
                     <p className="text-[10px] font-bold text-slate-400 uppercase">Candidate</p>
                     <p className="text-sm font-bold text-blue-900">RUNI DEVI</p>
                  </div>
               </div>
  
               <div className="flex-1 overflow-y-auto pr-1">
                  <div className="grid grid-cols-4 md:grid-cols-5 gap-2">
                    {questions.map((_, i) => {
                      let btnStyle = "bg-white border-slate-200 text-slate-600";
                      if (responses[i] && marked[i]) btnStyle = "bg-purple-600 text-white border-purple-600 ring-2 ring-purple-100";
                      else if (marked[i]) btnStyle = "bg-purple-400 text-white border-purple-400 rounded-t-xl";
                      else if (responses[i]) btnStyle = "bg-green-600 text-white border-green-600 rounded-tr-xl";
                      else if (visited[i]) btnStyle = "bg-red-500 text-white border-red-500 rounded-b-xl";
  
                      return (
                        <button
                          key={i}
                          onClick={() => { setCurrent(i); if(window.innerWidth < 1024) setShowPalette(false); }}
                          className={`w-10 h-10 md:w-12 md:h-12 text-xs font-bold border-2 transition-all flex items-center justify-center shadow-sm ${btnStyle} ${current === i ? "ring-4 ring-orange-300 ring-offset-2 scale-105 z-10" : ""}`}
                        >
                          {i + 1}
                        </button>
                      );
                    })}
                  </div>
               </div>
  
               <div className="mt-4 pt-4 border-t border-slate-200 space-y-4">
                  <div className="grid grid-cols-2 gap-2 text-[10px]">
                     <div className="flex items-center gap-1"><span className="w-3 h-3 bg-green-600 rounded-tr-lg"></span> Answered</div>
                     <div className="flex items-center gap-1"><span className="w-3 h-3 bg-red-500 rounded-b-lg"></span> Not Ans</div>
                     <div className="flex items-center gap-1"><span className="w-3 h-3 bg-white border"></span> Not Visited</div>
                     <div className="flex items-center gap-1"><span className="w-3 h-3 bg-purple-600 rounded-full"></span> Marked</div>
                  </div>
                  <button 
                    onClick={() => setPage("result")}
                    className="w-full bg-[#1e3a8a] text-white py-3 rounded font-black uppercase text-xs tracking-widest hover:bg-blue-900 shadow-xl"
                  >
                    FINISH TEST
                  </button>
               </div>
            </div>
          </div>
          
          {/* Overlay for mobile sidebar */}
          {showPalette && (
            <div 
              className="fixed inset-0 bg-black/50 z-40 lg:hidden" 
              onClick={() => setShowPalette(false)}
            ></div>
          )}
        </div>
      );
    }
  
    // --- RESULT PAGE --- (Simplified & Responsive)
    if (page === "result") {
      return (
          <div className="min-h-screen bg-slate-900 flex items-center justify-center p-4">
              <div className="bg-white w-full max-w-sm rounded-[2rem] shadow-2xl p-6 md:p-10 text-center">
                  <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-6">
                      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path></svg>
                  </div>
                  <h2 className="text-xl md:text-2xl font-black text-slate-800">Exam Submitted</h2>
                  <p className="text-sm text-slate-400 mt-2">Candidate: {roll}</p>
                  
                  <div className="mt-8 bg-slate-50 rounded-3xl p-6 border-2 border-dashed border-slate-200">
                      <p className="text-[10px] uppercase font-black text-slate-400">Total Correct</p>
                      <p className="text-5xl font-black text-blue-900 mt-1">{calculateScore()}</p>
                      <p className="text-xs text-slate-400 mt-1">Out of 50 Questions</p>
                  </div>
  
                  <button 
                    onClick={() => window.location.reload()} 
                    className="mt-8 font-bold text-blue-600 hover:text-blue-800 text-sm"
                  >
                    Log out of system
                  </button>
              </div>
          </div>
      );
    }
  
    // Fallback for Instructions
    return (
      <div className="min-h-screen bg-slate-100 font-sans">
         <div className="bg-[#1e3a8a] p-4 md:p-10 text-white flex justify-center">
              <div className="max-w-3xl w-full">
                  <header className="mb-6">
                     <h1 className="text-xl md:text-3xl font-black italic">INSTRUCTIONS</h1>
                     <p className="text-blue-200 text-xs md:text-sm uppercase tracking-widest font-bold">Please read carefully</p>
                  </header>
                  <div className="bg-white text-slate-800 p-6 md:p-10 rounded-2xl shadow-2xl">
                      <div className="space-y-4 text-xs md:text-base leading-relaxed text-slate-600">
                         <p className="text-red-600 font-bold">Important Notes:</p>
                         <ul className="list-decimal pl-5 space-y-3">
                            <li>Total questions: **50**. Time: **60 minutes**.</li>
                            <li>Click **Save & Next** for varje answer save.</li>
                            <li>**Review later** means you want to check it again.</li>
                            <li>Mobile users: Use the **Menu (≣)** icon to view all questions.</li>
                         </ul>
                      </div>
                      <button 
                          onClick={() => setPage("exam")}
                          className="mt-10 w-full bg-green-600 text-white py-4 rounded-xl font-black text-sm md:text-lg hover:bg-green-700 shadow-xl transition-transform active:scale-95"
                      >
                          START EXAM NOW
                      </button>
                  </div>
              </div>
         </div>
      </div>
    );
  }