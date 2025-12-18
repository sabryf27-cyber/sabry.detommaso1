import React, { useState, useRef, useEffect } from 'react';
import { 
  Bot, Zap, BrainCircuit, MessageSquare, // Hero Icons
  MapPin, Calendar, Award, Linkedin, // Bio Icons
  ArrowRight, Star, X, Server, Code, CheckCircle, AlertTriangle, Cpu, // Projects Icons
  Video, Brain, Image as ImageIcon, Mic, Sparkles, // CreativeSpot Icons
  Mail, Phone, // Contact Icons
  Heart, Activity, Users, Lightbulb, // SoftSkills Icons
  Send, Loader2 // ChatBot Icons
} from 'lucide-react';

import { BIO_DATA, SKILLS, SOFT_SKILLS, PROJECTS, CREATIVE_SPOT } from './constants';
import { Project } from './types';
import { sendMessageToGemini } from './services/geminiService';

// ==========================================
// COMPONENTI INTEGRATI (Per evitare errori di build)
// ==========================================

// --- 1. HERO SECTION ---
const HeroInternal: React.FC = () => {
  return (
    <section className="relative pt-24 pb-16 md:pt-32 md:pb-24 overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
        <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] bg-techGreen/10 rounded-full blur-[100px]" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[600px] h-[600px] bg-indigo-900/20 rounded-full blur-[120px]" />
      </div>

      <div className="container mx-auto px-6 relative z-10 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slateBlue border border-techGreen/30 text-techGreen text-sm font-medium mb-6">
          <Zap size={16} />
          <span>AI Automation Architect & Workflow Strategist</span>
        </div>
        
        <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 tracking-tight">
          Il Futuro dell'AI, <span className="text-techGreen">Più Umano.</span>
        </h1>
        
        <p className="text-xl md:text-2xl text-pearlGray/80 max-w-3xl mx-auto mb-8 leading-relaxed">
          Aiuto le aziende a trasformare processi manuali lenti in <span className="text-white font-semibold">ecosistemi digitali autonomi</span>. 
          Progetto architetture AI che non si limitano ad eseguire, ma prendono decisioni logiche.
        </p>

        <div className="flex justify-center items-center gap-2 mb-10 text-coolGray animate-pulse">
           <MessageSquare size={18} className="text-techGreen" />
           <p className="text-sm">Non sai da dove iniziare? <span className="text-techGreen font-semibold">Chiedi al mio Assistente AI in basso a destra!</span></p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto mt-4 text-left">
          <div className="p-6 bg-slateBlue/50 border border-slate-700 rounded-xl backdrop-blur-sm hover:border-techGreen/50 transition-colors">
            <Bot className="text-techGreen mb-4" size={32} />
            <h3 className="text-lg font-bold text-white mb-2">Workflow Orchestration</h3>
            <p className="text-coolGray text-sm">Eliminazione dei Silos e integrazione di stack frammentati per un'unica autostrada dati.</p>
          </div>
          <div className="p-6 bg-slateBlue/50 border border-slate-700 rounded-xl backdrop-blur-sm hover:border-techGreen/50 transition-colors">
            <BrainCircuit className="text-techGreen mb-4" size={32} />
            <h3 className="text-lg font-bold text-white mb-2">Agenti Cognitivi</h3>
            <p className="text-coolGray text-sm">Configurazione di forza lavoro digitale capace di valutare, decidere e agire.</p>
          </div>
          <div className="p-6 bg-slateBlue/50 border border-slate-700 rounded-xl backdrop-blur-sm hover:border-techGreen/50 transition-colors">
            <Zap className="text-techGreen mb-4" size={32} />
            <h3 className="text-lg font-bold text-white mb-2">ROI Tangibile</h3>
            <p className="text-coolGray text-sm">Focus su asset aziendali scalabili che riducono il carico operativo e gli errori umani.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

// --- 2. BIO SECTION ---
const Bio: React.FC = () => {
  const [imgSrc, setImgSrc] = useState(BIO_DATA.photoUrl);
  const formattedDate = new Date(BIO_DATA.birthDate).toLocaleDateString('it-IT', { day: 'numeric', month: 'long', year: 'numeric' });

  return (
    <section className="py-16 bg-deepBlue border-t border-slate-800">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row gap-12 items-start">
          <div className="w-full md:w-1/3 flex flex-col items-center md:items-start">
            <div className="relative w-48 h-48 md:w-64 md:h-64 mb-6">
              <div className="absolute inset-0 bg-techGreen rounded-2xl rotate-3 opacity-20"></div>
              <img 
                src={imgSrc} 
                alt={BIO_DATA.name}
                onError={() => setImgSrc("https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400&h=400")}
                className="relative w-full h-full object-cover rounded-2xl border-2 border-slate-700 shadow-2xl bg-[#0F172A]"
              />
            </div>
            <div className="space-y-3 w-full">
              <div className="flex items-center gap-3 text-coolGray">
                <Calendar size={18} className="text-techGreen" />
                <span>Nata il {formattedDate}</span>
              </div>
              <div className="flex items-center gap-3 text-coolGray">
                <MapPin size={18} className="text-techGreen" />
                <span>{BIO_DATA.location}</span>
              </div>
              <a href={BIO_DATA.linkedInUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-coolGray hover:text-techGreen transition-colors group">
                <Linkedin size={18} className="text-techGreen group-hover:scale-110 transition-transform" />
                <span>Profilo LinkedIn</span>
              </a>
            </div>
          </div>
          <div className="w-full md:w-2/3">
            <h2 className="text-3xl font-bold text-white mb-6">Chi Sono</h2>
            <div className="prose prose-invert max-w-none text-pearlGray leading-relaxed space-y-6">
              <p className="whitespace-pre-line">{BIO_DATA.summary}</p>
              <div className="bg-slateBlue/50 p-6 rounded-xl border border-slate-700">
                <div className="flex items-center gap-3 mb-3">
                  <Award className="text-techGreen" size={24} />
                  <h3 className="text-xl font-semibold text-white">AcademyRapido Experience</h3>
                </div>
                <p className="text-sm text-coolGray">{BIO_DATA.academyExperience}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// --- 3. SKILL STACK SECTION ---
const SkillStack: React.FC = () => {
  return (
    <section className="py-16 bg-deepBlue">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl font-bold text-white mb-2">Metodo, Core Stack & Business Value</h2>
        <p className="text-techGreen mb-8">Dalla tecnica al fatturato: ecco come trasformo il codice in ROI.</p>
        <div className="overflow-x-auto rounded-lg border border-slate-800">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slateBlue border-b border-slate-700">
                <th className="p-4 text-white font-semibold">Tecnologia / Strumento</th>
                <th className="p-4 text-white font-semibold">Livello</th>
                <th className="p-4 text-white font-semibold">Valore per il Cliente (Business Impact)</th>
              </tr>
            </thead>
            <tbody>
              {SKILLS.map((skill, index) => (
                <tr key={index} className={`border-b border-slate-800 hover:bg-slateBlue/30 transition-colors ${index % 2 === 0 ? 'bg-deepBlue' : 'bg-[#050B1E]'}`}>
                  <td className="p-4 text-pearlGray font-medium">{skill.tools} <span className="block text-xs text-coolGray mt-1 font-normal">{skill.category}</span></td>
                  <td className="p-4">
                    <span className={`inline-block px-2 py-1 rounded text-xs font-semibold ${skill.level === 'Expert' ? 'bg-techGreen/20 text-techGreen' : skill.level === 'Advanced' ? 'bg-blue-500/20 text-blue-400' : 'bg-slate-700 text-gray-300'}`}>
                      {skill.level}
                    </span>
                  </td>
                  <td className="p-4 text-coolGray text-sm">{skill.businessImpact}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
};

// --- 4. PROJECTS SECTION (Includes Modal & Card) ---
interface ProjectModalProps {
  project: Project;
  onClose: () => void;
}

const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'technical'>('overview');
  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm" onClick={onClose}>
      <div className="bg-slateBlue border border-slate-700 w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl shadow-2xl relative flex flex-col" onClick={(e) => e.stopPropagation()}>
        <div className="sticky top-0 bg-slateBlue/95 backdrop-blur z-10 border-b border-slate-700 p-6 flex justify-between items-start">
          <div>
            <h2 className="text-2xl font-bold text-white mb-2">{project.title}</h2>
            <div className="flex flex-wrap gap-2">
              {project.stack.map(tech => (
                <span key={tech} className="text-xs px-2 py-1 rounded bg-slate-800 text-coolGray border border-slate-700">{tech}</span>
              ))}
            </div>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-slate-700 rounded-full transition-colors text-coolGray hover:text-white"><X size={24} /></button>
        </div>
        <div className="flex border-b border-slate-700 px-6">
          <button onClick={() => setActiveTab('overview')} className={`py-3 px-4 text-sm font-medium transition-colors border-b-2 ${activeTab === 'overview' ? 'border-techGreen text-techGreen' : 'border-transparent text-coolGray hover:text-white'}`}>Panoramica</button>
          <button onClick={() => setActiveTab('technical')} className={`py-3 px-4 text-sm font-medium transition-colors border-b-2 ${activeTab === 'technical' ? 'border-techGreen text-techGreen' : 'border-transparent text-coolGray hover:text-white'}`}>Scheda Tecnica (Dettagli)</button>
        </div>
        <div className="p-6">
          {activeTab === 'overview' && (
            <div className="space-y-6">
              <img src={project.image} alt={project.title} className="w-full h-64 object-cover rounded-xl border border-slate-700"/>
              <div><h3 className="text-lg font-semibold text-white mb-2">Obiettivo</h3><p className="text-pearlGray leading-relaxed">{project.technicalSheet.objective}</p></div>
              <div><h3 className="text-lg font-semibold text-white mb-2">Risultati</h3><div className="bg-techGreen/10 border border-techGreen/20 p-4 rounded-lg text-techGreen">{project.technicalSheet.results}</div></div>
            </div>
          )}
          {activeTab === 'technical' && (
            <div className="space-y-8">
              <div>
                <div className="flex items-center gap-2 mb-4"><Server className="text-blue-400" size={20} /><h3 className="text-xl font-semibold text-white">Architettura della Soluzione</h3></div>
                <div className="bg-[#020617] p-5 rounded-xl border border-slate-800">
                  <ul className="space-y-3">
                    {project.technicalSheet.architecture.map((step, idx) => (
                      <li key={idx} className="flex gap-3 text-sm text-pearlGray">
                        <span className="flex-shrink-0 w-6 h-6 rounded-full bg-slate-800 text-coolGray flex items-center justify-center text-xs border border-slate-700">{idx + 1}</span>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              {project.technicalSheet.technicalChallenges && (
                <div>
                  <div className="flex items-center gap-2 mb-4"><Code className="text-purple-400" size={20} /><h3 className="text-xl font-semibold text-white">Sfide Tecniche & Soluzioni</h3></div>
                  <div className="grid gap-4">
                    {project.technicalSheet.technicalChallenges.map((challenge, idx) => (
                      <div key={idx} className="bg-[#020617] border border-slate-800 rounded-xl overflow-hidden">
                        <div className="p-4 border-b border-slate-800 flex gap-3"><AlertTriangle className="text-amber-500 shrink-0" size={18} /><p className="text-sm text-pearlGray"><span className="text-amber-500 font-semibold">Problema:</span> {challenge.problem}</p></div>
                        <div className="p-4 bg-techGreen/5 flex gap-3"><CheckCircle className="text-techGreen shrink-0" size={18} /><p className="text-sm text-pearlGray"><span className="text-techGreen font-semibold">Soluzione:</span> {challenge.solution}</p></div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
              <div>
                <div className="flex items-center gap-2 mb-4"><Cpu className="text-pink-400" size={20} /><h3 className="text-xl font-semibold text-white">Competenze Chiave</h3></div>
                <div className="flex flex-wrap gap-2">
                  {project.technicalSheet.keyCompetencies.map((comp, idx) => (
                    <span key={idx} className="px-3 py-1.5 bg-slate-700/50 text-white rounded-md text-sm border border-slate-600">{comp}</span>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

interface ProjectCardProps {
  project: Project;
  onClick: () => void;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project, onClick }) => {
  const [imgSrc, setImgSrc] = useState(project.image);
  const [hasError, setHasError] = useState(false);

  const handleImageError = () => {
    if (!hasError) {
      setImgSrc(`https://placehold.co/800x450/0F172A/4ADE80?text=${encodeURIComponent(project.title)}`);
      setHasError(true);
    }
  };

  return (
    <div onClick={onClick} className="group cursor-pointer bg-slateBlue border border-slate-800 rounded-xl overflow-hidden hover:border-techGreen/50 transition-all duration-300 hover:shadow-lg hover:shadow-techGreen/10 flex flex-col">
      <div className="relative h-48 overflow-hidden bg-[#020617]">
        <img src={imgSrc} alt={project.title} onError={handleImageError} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"/>
        <div className="absolute inset-0 bg-gradient-to-t from-slateBlue to-transparent opacity-80" />
        {project.isFeatured && (
          <div className="absolute top-4 right-4 bg-techGreen text-deepBlue text-xs font-bold px-2 py-1 rounded flex items-center gap-1 shadow-md"><Star size={12} fill="currentColor" /> Featured</div>
        )}
      </div>
      <div className="p-6 flex-grow flex flex-col">
        <h3 className="text-xl font-bold text-white mb-2 group-hover:text-techGreen transition-colors">{project.title}</h3>
        <p className="text-coolGray text-sm mb-4 line-clamp-6 flex-grow leading-relaxed">{project.shortDescription}</p>
        <div className="flex flex-wrap gap-2 mb-4">
          {project.stack.slice(0, 3).map(tech => (
            <span key={tech} className="text-[10px] uppercase tracking-wider px-2 py-1 rounded bg-[#020617] text-gray-400 border border-slate-800">{tech}</span>
          ))}
          {project.stack.length > 3 && <span className="text-[10px] px-2 py-1 text-gray-500">+{project.stack.length - 3}</span>}
        </div>
        <div className="flex items-center text-techGreen text-sm font-medium mt-auto pt-4 border-t border-slate-800 group-hover:pl-2 transition-all">Scheda Tecnica <ArrowRight size={16} className="ml-2" /></div>
      </div>
    </div>
  );
};

const ProjectsGrid: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  return (
    <section className="py-16 bg-[#050B1E]">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl font-bold text-white mb-2">Case Studies & Progetti</h2>
        <p className="text-coolGray mb-10">Clicca su un progetto per visualizzare la scheda tecnica dettagliata con il workflow.</p>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PROJECTS.map((project) => (
            <ProjectCard key={project.id} project={project} onClick={() => setSelectedProject(project)} />
          ))}
        </div>
      </div>
      {selectedProject && <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />}
    </section>
  );
};

// --- 5. CREATIVE SPOT SECTION ---
const CreativeSpot: React.FC = () => {
  const creativeIcons = { Brain: Brain, Image: ImageIcon, Mic: Mic, Video: Video };
  return (
    <section className="py-20 bg-deepBlue relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-purple-900/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="container mx-auto px-6 relative z-10">
        <div className="flex items-center gap-3 mb-8"><Sparkles className="text-purple-400" size={28} /><h2 className="text-3xl font-bold text-white">AI Creative Studio</h2></div>
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-purple-500 to-techGreen rounded-2xl blur opacity-30 group-hover:opacity-60 transition duration-500"></div>
            <div className="relative rounded-2xl overflow-hidden bg-slate-900 border border-slate-800 shadow-2xl aspect-video">
              <video className="w-full h-full object-cover" controls poster={CREATIVE_SPOT.coverUrl}>
                <source src={CREATIVE_SPOT.videoUrl} type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            </div>
          </div>
          <div>
            <h3 className="text-2xl font-bold text-white mb-4">{CREATIVE_SPOT.title}</h3>
            <p className="text-pearlGray mb-8 leading-relaxed border-l-4 border-purple-500 pl-4">{CREATIVE_SPOT.description}</p>
            <div className="space-y-6">
              {CREATIVE_SPOT.steps.map((step, idx) => {
                const IconComponent = creativeIcons[step.icon as keyof typeof creativeIcons] || Sparkles;
                return (
                  <div key={idx} className="flex gap-4">
                    <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-slate-800 flex items-center justify-center text-purple-400 border border-slate-700"><IconComponent size={20} /></div>
                    <div><h4 className="text-white font-semibold text-sm">{step.label}</h4><p className="text-coolGray text-sm">{step.desc}</p></div>
                  </div>
                );
              })}
            </div>
            <div className="mt-8 flex flex-wrap gap-2">
              {CREATIVE_SPOT.tools.map((tool, i) => (
                <span key={i} className="px-3 py-1 bg-purple-900/30 text-purple-300 border border-purple-800/50 rounded-full text-xs font-medium">{tool}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// --- 6. SOFT SKILLS SECTION ---
const SoftSkills: React.FC = () => {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);
  const softSkillIcons = [Activity, Lightbulb, Users];
  return (
    <section className="py-16 bg-[#0F172A]">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl font-bold text-white mb-2">Soft Skills "Ingegnerizzate"</h2>
        <p className="text-coolGray mb-10">Il mio "Sistema Operativo" umano, forgiato in ambienti ad alta pressione.</p>
        <div className="grid md:grid-cols-3 gap-6">
          {SOFT_SKILLS.map((skill, idx) => {
            const Icon = softSkillIcons[idx % softSkillIcons.length];
            return (
              <div key={idx} className={`bg-deepBlue border border-slate-800 rounded-xl p-6 transition-all duration-300 ${expandedIndex === idx ? 'ring-2 ring-techGreen/50 shadow-lg shadow-techGreen/5' : 'hover:border-slate-600'}`}>
                <div className="flex items-center gap-3 mb-4"><div className="p-3 bg-slate-800 rounded-lg text-techGreen"><Icon size={24} /></div><h3 className="text-lg font-bold text-white">{skill.title}</h3></div>
                <div className="space-y-4">
                  <div><span className="text-xs uppercase text-coolGray font-bold tracking-wider">Contesto</span><p className="text-pearlGray text-sm mt-1">{skill.context}</p></div>
                  <div><span className="text-xs uppercase text-coolGray font-bold tracking-wider">Valore Tech</span><p className="text-pearlGray text-sm mt-1">{skill.value}</p></div>
                  <div className="pt-4 border-t border-slate-800 mt-4">
                    <button onClick={() => setExpandedIndex(expandedIndex === idx ? null : idx)} className="flex items-center gap-2 text-xs text-techGreen hover:underline w-full">
                      <Heart size={12} fill={expandedIndex === idx ? "currentColor" : "none"} />{expandedIndex === idx ? "Nascondi Origine (Hobby)" : "Scopri Origine (Hobby)"}
                    </button>
                    {expandedIndex === idx && (<div className="mt-3 bg-slate-800/50 p-3 rounded text-sm text-coolGray italic">"{skill.hobbyConnection}"</div>)}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

// --- 7. CONTACT SECTION ---
const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-24 bg-[#020617] border-t border-slate-800">
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-3xl font-bold text-white mb-12">Contatti</h2>
        <div className="flex flex-col md:flex-row justify-center items-center gap-8 md:gap-16">
            <div className="flex flex-col items-center gap-3 group">
                <div className="p-5 bg-slate-800/50 border border-slate-700 rounded-full text-techGreen group-hover:bg-techGreen group-hover:text-deepBlue transition-all duration-300"><Phone size={28} /></div>
                <h3 className="text-white font-semibold">Telefono</h3><p className="text-coolGray">{BIO_DATA.phone}</p>
            </div>
             <a href={`mailto:${BIO_DATA.email}`} className="flex flex-col items-center gap-3 group hover:opacity-100">
                <div className="p-5 bg-slate-800/50 border border-slate-700 rounded-full text-techGreen group-hover:bg-techGreen group-hover:text-deepBlue transition-all duration-300"><Mail size={28} /></div>
                <h3 className="text-white font-semibold">Email</h3><p className="text-coolGray group-hover:text-techGreen transition-colors">{BIO_DATA.email}</p>
            </a>
             <a href={BIO_DATA.linkedInUrl} target="_blank" rel="noopener noreferrer" className="flex flex-col items-center gap-3 group hover:opacity-100">
                <div className="p-5 bg-slate-800/50 border border-slate-700 rounded-full text-techGreen group-hover:bg-techGreen group-hover:text-deepBlue transition-all duration-300"><Linkedin size={28} /></div>
                <h3 className="text-white font-semibold">LinkedIn</h3><p className="text-coolGray group-hover:text-techGreen transition-colors">Visualizza Profilo</p>
            </a>
        </div>
      </div>
    </section>
  );
};

// --- 8. CHATBOT COMPONENT ---
const ChatBot: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{ role: string; text: string }[]>([{ role: 'model', text: 'Ciao! Sono l\'assistente AI di Sabrina. Posso spiegarti i suoi progetti, il suo metodo o le sue competenze tecniche. Chiedimi pure!' }]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const scrollToBottom = () => { messagesEndRef.current?.scrollIntoView({ behavior: "smooth" }); };
  useEffect(() => { scrollToBottom(); }, [messages, isOpen]);
  const handleSend = async () => {
    if (!input.trim() || isLoading) return;
    const userMsg = { role: 'user', text: input };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);
    try {
      const recentHistory = messages.slice(-10);
      const responseText = await sendMessageToGemini(recentHistory, userMsg.text);
      setMessages(prev => [...prev, { role: 'model', text: responseText }]);
    } catch (error) {
      setMessages(prev => [...prev, { role: 'model', text: "Scusa, ho avuto un piccolo problema tecnico. Riprova tra un attimo." }]);
    } finally {
      setIsLoading(false);
    }
  };
  return (
    <>
      {!isOpen && (
        <div className="fixed bottom-20 right-5 md:bottom-24 md:right-8 z-[90] pointer-events-none animate-bounce">
          <div className="bg-white text-deepBlue px-4 py-2 rounded-xl rounded-tr-none shadow-xl border border-slate-200 text-sm font-bold relative">
            Dubbi? Chiedimi pure!
            <div className="absolute -bottom-2 right-0 w-0 h-0 border-l-8 border-l-transparent border-t-8 border-t-white border-r-0"></div>
          </div>
        </div>
      )}
      <button onClick={() => setIsOpen(!isOpen)} className="fixed bottom-6 right-5 md:bottom-8 md:right-8 z-[100] bg-techGreen text-deepBlue p-4 rounded-full shadow-lg shadow-techGreen/20 hover:scale-105 transition-transform flex items-center gap-2 font-bold" aria-label="Apri Assistente AI">
        {isOpen ? <X size={24} /> : <MessageSquare size={24} />}<span className="hidden md:inline">Chiedi all'AI</span>
      </button>
      {isOpen && (
        <div className="fixed z-[100] flex flex-col overflow-hidden bg-slateBlue border border-slate-700 rounded-2xl shadow-2xl bottom-24 left-4 right-4 h-[60vh] md:left-auto md:right-6 md:w-96 md:h-[500px]">
          <div className="bg-[#020617] p-4 border-b border-slate-700 flex items-center gap-3 shrink-0">
            <div className="p-2 bg-techGreen/10 rounded-full"><Bot className="text-techGreen" size={20} /></div>
            <div><h3 className="text-white font-bold text-sm">Sabrina's AI Agent</h3><p className="text-coolGray text-xs">Powered by Gemini</p></div>
          </div>
          <div className="flex-grow overflow-y-auto p-4 space-y-4 bg-slateBlue scroll-smooth">
            {messages.map((msg, idx) => (
              <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] p-3 rounded-2xl text-sm leading-relaxed shadow-sm ${msg.role === 'user' ? 'bg-techGreen text-deepBlue font-medium rounded-br-none' : 'bg-slate-700 text-pearlGray rounded-bl-none'}`}>{msg.text}</div>
              </div>
            ))}
            {isLoading && (<div className="flex justify-start"><div className="bg-slate-700 p-3 rounded-2xl rounded-bl-none"><Loader2 className="animate-spin text-techGreen" size={18} /></div></div>)}
            <div ref={messagesEndRef} />
          </div>
          <div className="p-3 bg-[#020617] border-t border-slate-700 flex gap-2 shrink-0">
            <input type="text" value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && handleSend()} placeholder="Chiedi dei progetti..." className="flex-grow bg-slate-800 text-white text-sm rounded-lg px-3 py-3 md:py-2 focus:outline-none focus:ring-1 focus:ring-techGreen border border-transparent placeholder:text-slate-500" />
            <button onClick={handleSend} disabled={isLoading || !input.trim()} className="bg-techGreen text-deepBlue p-2 md:p-2 rounded-lg hover:bg-green-400 disabled:opacity-50 transition-colors flex items-center justify-center w-12"><Send size={20} /></button>
          </div>
        </div>
      )}
    </>
  );
};

// ==========================================
// MAIN APP COMPONENT
// ==========================================

function App() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-deepBlue text-pearlGray font-sans selection:bg-techGreen/30 selection:text-white">
      {/* Navigation / Header */}
      <nav className="fixed top-0 w-full z-40 bg-deepBlue/80 backdrop-blur border-b border-slate-800">
        <div className="container mx-auto px-6 py-4 flex justify-between items-center">
          <div className="text-xl font-bold text-white tracking-tighter">
            Sabrina<span className="text-techGreen">.AI</span>
          </div>
          {/* Navigation Links */}
          <div className="flex gap-4 md:gap-6 text-sm font-medium text-coolGray overflow-x-auto">
            <button onClick={() => scrollToSection('bio')} className="hover:text-techGreen transition-colors whitespace-nowrap focus:outline-none">Chi Sono</button>
            <button onClick={() => scrollToSection('projects')} className="hover:text-techGreen transition-colors whitespace-nowrap focus:outline-none">Progetti</button>
            <button onClick={() => scrollToSection('skills')} className="hover:text-techGreen transition-colors whitespace-nowrap focus:outline-none">Metodo</button>
            <button onClick={() => scrollToSection('contact')} className="hover:text-techGreen transition-colors whitespace-nowrap focus:outline-none">Contatti</button>
          </div>
        </div>
      </nav>

      <main>
        <HeroInternal />
        
        <div id="bio" className="scroll-mt-24">
          <Bio />
        </div>

        <div id="projects" className="scroll-mt-24">
          <ProjectsGrid />
        </div>

        <CreativeSpot />

        <div id="skills" className="scroll-mt-24">
          <SkillStack />
        </div>
        
        <SoftSkills />

        <div id="contact" className="scroll-mt-24">
          <Contact />
        </div>
      </main>

      <footer className="bg-[#020617] border-t border-slate-800 py-8 text-center text-coolGray text-sm">
        <p>&copy; {new Date().getFullYear()} Sabrina Detommaso. Built with React & Gemini.</p>
      </footer>

      <ChatBot />
    </div>
  );
}

export default App;