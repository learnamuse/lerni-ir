import{D as pe,g as _,j as H,k as F,m as j,t as Q,i as ee,n as q,o as se}from"./app-storage-DFj-Wwev.js";import{h as ae,g as ce,s as re}from"./app-helpers-Du9nxTya.js";const m={BASE_URL:"./",DEV:!1,MODE:"production",PROD:!0,SSR:!1,VITE_SUPABASE_PUBLISHABLE_KEY:"sb_publishable_or93omvtkOyJHL0-JYVcRA_EN9yoVr8",VITE_SUPABASE_URL:"https://nsxvdwkjrepspnwfcytc.supabase.co"},ge=2e5,he=new Set(["__proto__","constructor","prototype"]);function $(o){if(Array.isArray(o))return o.map(r=>$(r));if(o!==null&&typeof o=="object"){const r={};for(const[e,u]of Object.entries(o))he.has(e)||(r[e]=$(u));return r}return o}function le(o,r){const e=(o||"").trim()||H;if(!se(e))throw new Error("Invalid or insecure AI endpoint URL. Remote endpoints must use HTTPS; HTTP is only allowed for localhost/local network endpoints.");const u=new URL(e);let c=u.pathname.replace(/\/+$/,"");return c.endsWith("/chat/completions")||(c=`${c}/chat/completions`),u.pathname=c,r&&r.trim()&&!u.searchParams.has("api-version")&&u.searchParams.set("api-version",r.trim()),u.toString()}async function Y({baseUrl:o,apiKey:r,model:e,apiVersion:u,systemInstruction:c,userPrompt:l,expectJson:E=!1,extraHeaders:I={}}){var S,M,N,B,C,D;const w=le(o,u),y=new URL(w),g=y.hostname.toLowerCase(),d=(r==null?void 0:r.trim())||"",h=(e==null?void 0:e.trim())||F,A=[];c&&A.push({role:"system",content:c}),A.push({role:"user",content:l});const a={};for(const[P,V]of Object.entries(I)){const L=P.toLowerCase();L==="authorization"||L==="api-key"||L==="host"||L==="content-type"||(a[P]=V)}const s={"Content-Type":"application/json",...a},p=g.endsWith(".openai.azure.com")||g.endsWith(".cognitiveservices.azure.com")||!!(u!=null&&u.trim());d&&(p?s["api-key"]=d:s.Authorization=`Bearer ${d}`),(g==="openrouter.ai"||g.endsWith(".openrouter.ai"))&&(typeof window<"u"&&((S=window.location)!=null&&S.origin)&&(s["HTTP-Referer"]=window.location.origin),s["X-Title"]="Lerni Focus & Executive Function Companion");const i={model:h,messages:A};E&&(i.response_format={type:"json_object"});const f=()=>typeof AbortSignal<"u"&&typeof AbortSignal.timeout=="function"?AbortSignal.timeout(3e4):void 0;let T;try{T=await fetch(w,{method:"POST",headers:s,body:JSON.stringify(i),signal:f()})}catch(P){throw q(w)?new Error(`Could not connect to local model at ${y.origin}. Make sure your local server (Ollama, LM Studio, etc.) is running and CORS allows connections.`):new Error(`Network error calling AI endpoint (${y.origin}): ${(P==null?void 0:P.message)||"Request failed"}`)}if(!T.ok&&T.status===400&&E){delete i.response_format;const P=await fetch(w,{method:"POST",headers:s,body:JSON.stringify(i),signal:f()}).catch(()=>null);P&&P.ok&&(T=P)}const O=await T.json().catch(()=>({}));if(!T.ok){const P=((M=O==null?void 0:O.error)==null?void 0:M.message)||(O==null?void 0:O.message)||`AI API error (${T.status})`;throw new Error(P)}const R=((D=(C=(B=(N=O==null?void 0:O.choices)==null?void 0:N[0])==null?void 0:B.message)==null?void 0:C.content)==null?void 0:D.trim())||"";if(!R)throw new Error("Empty response received from AI model.");if(!E)return R;let v=R.replace(/^```(?:json)?\s*/i,"").replace(/\s*```$/i,"").trim();const k=v.indexOf("{"),t=v.lastIndexOf("}");return k!==-1&&t!==-1&&t>k&&(v=v.slice(k,t+1)),v}async function K({apiKey:o,model:r=j,systemInstruction:e,userPrompt:u,expectJson:c=!0}){return Y({baseUrl:"https://openrouter.ai/api/v1",apiKey:o,model:r,systemInstruction:e,userPrompt:u,expectJson:c})}async function fe({provider:o="openrouter",apiKey:r,model:e,prompt:u,baseUrl:c,apiVersion:l}){const E=performance.now(),I=(r==null?void 0:r.trim())||"",w=(u==null?void 0:u.trim())||"What is the capital of France?",y=(c==null?void 0:c.trim())||H,g=o==="custom"?(e==null?void 0:e.trim())||F:(e==null?void 0:e.trim())||j,d=o==="custom"&&se(y)?le(y,l):void 0;if(o==="custom"&&!d)return{valid:!1,message:"Invalid or insecure AI endpoint URL. Remote endpoints must use HTTPS; HTTP is only allowed for localhost/local network endpoints.",latencyMs:0,provider:o,model:g};if(!I&&!(o==="custom"&&q(y)))return{valid:!1,message:o==="custom"?"No API key provided for your custom cloud endpoint. Please enter your API key.":"No OpenRouter API key provided. Please enter your API key.",latencyMs:0,provider:o,model:g,endpoint:d};try{let h="";o==="custom"?h=await Y({baseUrl:y,apiKey:I,model:g,apiVersion:l,userPrompt:w,expectJson:!1}):h=await K({apiKey:I,model:g,userPrompt:w,expectJson:!1});const A=Math.round(performance.now()-E);return{valid:!0,message:"Success",response:h,latencyMs:A,provider:o,model:g,endpoint:d}}catch(h){const A=Math.round(performance.now()-E);console.error("AI prompt test error:",(h==null?void 0:h.message)||h);const a=/quota|rate limit|429|resource exhausted|insufficient credits/i.test((h==null?void 0:h.message)||""),s=/api key not valid|invalid api key|unauthenticated|unauthorized|401|403|no auth credentials/i.test((h==null?void 0:h.message)||"");let p=(h==null?void 0:h.message)||"Failed to communicate with AI provider.";return s?p=o==="custom"?"Invalid API Key for custom endpoint. Please verify your credentials.":"Invalid OpenRouter API Key. Please verify your key from openrouter.ai/keys.":a&&(p="Quota or rate limit reached. Please check your account credits or rate limits."),{valid:!1,message:p,latencyMs:A,provider:o,model:g,endpoint:d}}}async function Ae({provider:o="openrouter",apiKey:r,model:e,baseUrl:u,apiVersion:c}){const l=await fe({provider:o,apiKey:r,model:e,baseUrl:u,apiVersion:c,prompt:"Respond with only 'OK'."}),E=o==="custom"?"Custom OpenAI API":"OpenRouter";return{valid:l.valid,message:l.valid?`${E} connected successfully (${l.model}, ${l.latencyMs}ms)!`:l.message,model:l.model,sampleResponse:l.response,latencyMs:l.latencyMs}}function ue(o,r){return o==="overwhelmed"||o==="brain_fog"||o==="low_energy"?"gentle":o==="hyperfocus"?"intensive":r==="low"?"gentle":r==="high"?"intensive":"balanced"}async function Ie(o){var N,B,C,D,P,V,L,te,ne,ie;const{targetDate:r,entries:e,habits:u,focusSessions:c,prefs:l,chronotype:E=l.chronotype||"balanced",pace:I=ue(l.sensoryState,l.currentEnergy),schedulingConstraint:w="all_priority",customInstructions:y,dayStartTime:g="09:00",dayEndTime:d="18:00",includeBacklog:h=!0}=o,A=e.filter(n=>n.date===r),a=h?e.filter(n=>n.date<r&&n.status==="open"&&(n.isPriority||n.energyCost==="high"||n.type==="task")).slice(0,5):[],s=[...A,...a],p=u.filter(n=>!n.isArchived&&ee(n,r)),i=c.slice(0,10),f=Math.round(i.reduce((n,z)=>n+z.durationSeconds,0)/60),T=l.aiProvider==="custom"?"custom":"openrouter",O=l.currentEnergy||"medium",R=l.sensoryState||"balanced",v=ae(r,{showDayOfWeek:!0,includeYear:!1}),k=w==="all_priority"?"PRIORITY MANDATE: Every task marked as 'isPriority: true' MUST be scheduled within the day range without exception.":w==="all_tasks"?"FULL COMPLETION MANDATE: ALL provided open tasks must be scheduled within the day range (compress durations slightly or streamline transitions to fit them all).":"BALANCED CAPACITY: Schedule tasks comfortably according to current energy capacity, prioritizing key items without overload.",t=y&&typeof y=="string"&&y.trim()?`
8. USER'S CUSTOM SCHEDULING INSTRUCTIONS: "${y.trim()}". (Strictly adhere to and incorporate these specific guidelines).`:"",S=`You are Lerni's Intelligent Executive Function & Energy-Aware Schedule Planner.
Your purpose is to synthesize a user's Bullet Journal tasks, recurring habits, and real-time neurodivergent energy patterns to create an empowering, realistic daily time-blocked schedule.

CRITICAL NEURODIVERGENT (ADHD / EXECUTIVE FUNCTION) PRINCIPLES:
1. ENERGY MATCHING: Match demanding/high cognitive load tasks (high energy) with peak predicted energy periods. Never stack two high-energy tasks back-to-back without a buffer or restorative break.
2. LOW INITIATION FRICTION: For EVERY task block, break down the initiation barrier with 2-3 extremely small, ultra-clear micro starter steps (<2 minutes each, e.g., "Open tab and log in", "Write first bullet point").
3. REALISTIC PACING: Respect the user's current sensory state (${R}) and current energy (${O}). If the user is overwhelmed or low energy, schedule generous transitions, gentle warm-ups, and keep task durations shorter (15-25m).
4. CHRONOTYPE & DAY BOUNDS: Align with chronotype '${E}' between ${g} and ${d}.
5. BUFFER & RESTORATIVE BLOCKS: Include sensory rest / somatic resets / hydration pauses between focused blocks.
6. PRESERVE FIXED TIMES & HABITS: If a Journal entry or Habit has a designated 'time' (e.g. 08:00 for morning routine or 14:00 for doctor appointment), anchor it at that exact time and schedule other tasks around it. Respect each Habit's designated 'durationMinutes' and time bucket (morning, midday, evening, anytime) when creating schedule blocks.
7. ${k}${t}`,M={targetDate:r,dayOfWeek:v||"Today",userStatus:{currentEnergy:O,sensoryState:R,chronotype:E,pace:I},customInstructions:(y==null?void 0:y.trim())||void 0,dayTimeRange:{start:g,end:d},journalEntries:s.map(n=>({id:n.id,content:n.content,type:n.type,status:n.status,energyCost:n.energyCost,durationMinutes:n.durationMinutes||(n.energyCost==="high"?45:n.energyCost==="medium"?25:15),time:n.time,isPriority:!!n.isPriority})),habits:p.map(n=>({id:n.id,title:n.title,timeBucket:n.timeBucket,energyCost:n.energyCost,time:n.time,durationMinutes:n.durationMinutes||(n.energyCost==="high"?20:n.energyCost==="medium"?10:5),unstickTip:n.unstickTip})),recentFocusStats:{totalMinutesLogged:f,sessionCount:i.length}};try{let n;if(T==="custom"){const b=((N=l.customOpenAiBaseUrl)==null?void 0:N.trim())||(typeof import.meta<"u"?m==null?void 0:m.VITE_OPENAI_COMPATIBLE_BASE_URL:"")||H,J=((B=l.customOpenAiApiKey)==null?void 0:B.trim())||(typeof import.meta<"u"?m==null?void 0:m.VITE_OPENAI_COMPATIBLE_API_KEY:"")||"",x=((C=l.customOpenAiModel)==null?void 0:C.trim())||(typeof import.meta<"u"?m==null?void 0:m.VITE_OPENAI_COMPATIBLE_MODEL:"")||F,W=((D=l.customOpenAiApiVersion)==null?void 0:D.trim())||(typeof import.meta<"u"?m==null?void 0:m.VITE_OPENAI_COMPATIBLE_API_VERSION:"")||"";if(!q(b)&&!J)throw new Error("No API key provided for your custom OpenAI-compatible endpoint. Please enter your API key in Settings.");const Z=await Y({baseUrl:b,apiKey:J,model:x,apiVersion:W,systemInstruction:`${S}

Return ONLY a valid JSON object matching this exact structure (no markdown fences, no commentary):
{
  "summary": "string (1-2 sentence overview)",
  "predictedEnergyRhythm": {
    "morning": "low | medium | high",
    "afternoon": "low | medium | high",
    "evening": "low | medium | high",
    "rhythmNote": "string"
  },
  "scheduleBlocks": [
    {
      "id": "block-1",
      "startTime": "HH:mm",
      "endTime": "HH:mm",
      "title": "string",
      "type": "task | event | break | habit | micro_reset",
      "energyDemand": "low | medium | high",
      "durationMinutes": 25,
      "bujoEntryId": "string or empty",
      "executiveRationale": "string",
      "isBreak": false
    }
  ],
  "pacingAdvice": ["tip 1", "tip 2", "tip 3"],
  "totalFocusMinutes": 120,
  "totalBreakMinutes": 45
}`,userPrompt:`Analyze these tasks and energy patterns to construct the optimal daily schedule:
${JSON.stringify(M,null,2)}`,expectJson:!0});n=$(JSON.parse(Z))}else if(T==="openrouter"){const b=((P=l.openRouterApiKey)==null?void 0:P.trim())||"";if(!b)throw new Error("No OpenRouter API key available. Please enter your OpenRouter API key in Settings.");const x=await K({apiKey:b,model:((V=l.openRouterModel)==null?void 0:V.trim())||j,systemInstruction:`${S}

Return ONLY a valid JSON object matching this exact structure (no markdown fences, no commentary):
{
  "summary": "string (1-2 sentence overview)",
  "predictedEnergyRhythm": {
    "morning": "low | medium | high",
    "afternoon": "low | medium | high",
    "evening": "low | medium | high",
    "rhythmNote": "string"
  },
  "scheduleBlocks": [
    {
      "id": "block-1",
      "startTime": "HH:mm",
      "endTime": "HH:mm",
      "title": "string",
      "type": "task | event | break | habit | micro_reset",
      "energyDemand": "low | medium | high",
      "durationMinutes": 25,
      "bujoEntryId": "string or empty",
      "executiveRationale": "string",
      "isBreak": false
    }
  ],
  "pacingAdvice": ["tip 1", "tip 2", "tip 3"],
  "totalFocusMinutes": 120,
  "totalBreakMinutes": 45
}`,userPrompt:`Analyze these tasks and energy patterns to construct the optimal daily schedule:
${JSON.stringify(M,null,2)}`,expectJson:!0});n=$(JSON.parse(x))}const z=["task","event","break","habit","micro_reset"],G=["low","medium","high"],ye=Array.isArray(n==null?void 0:n.scheduleBlocks)?n.scheduleBlocks.slice(0,100):[];return{plan:{date:X(r,ce()),summary:String((n==null?void 0:n.summary)||"Optimized energy-aware daily schedule created.").slice(0,1e3),predictedEnergyRhythm:{morning:G.includes((L=n==null?void 0:n.predictedEnergyRhythm)==null?void 0:L.morning)?n.predictedEnergyRhythm.morning:"medium",afternoon:G.includes((te=n==null?void 0:n.predictedEnergyRhythm)==null?void 0:te.afternoon)?n.predictedEnergyRhythm.afternoon:"high",evening:G.includes((ne=n==null?void 0:n.predictedEnergyRhythm)==null?void 0:ne.evening)?n.predictedEnergyRhythm.evening:"low",rhythmNote:String(((ie=n==null?void 0:n.predictedEnergyRhythm)==null?void 0:ie.rhythmNote)||"Standard executive distribution curve.").slice(0,600)},scheduleBlocks:ye.filter(b=>b&&typeof b=="object").map((b,J)=>{const x=!!(b.isBreak||b.type==="break"||b.type==="micro_reset"),W=Number(b.durationMinutes),oe=Number.isFinite(W)?Math.max(5,Math.min(720,Math.round(W))):25;return{id:String(b.id||`block-${J+1}`).slice(0,100),startTime:U(b.startTime)||"09:00",endTime:U(b.endTime)||"09:30",title:String(b.title||"Scheduled Block").slice(0,240),type:z.includes(b.type)?b.type:x?"break":"task",energyDemand:G.includes(b.energyDemand)?b.energyDemand:"medium",durationMinutes:oe,bujoEntryId:typeof b.bujoEntryId=="string"&&b.bujoEntryId.trim()?b.bujoEntryId.trim().slice(0,100):void 0,executiveRationale:String(b.executiveRationale||"Strategically scheduled for your cognitive flow.").slice(0,600),microStarterSteps:Array.isArray(b.microStarterSteps)&&b.microStarterSteps.length>0?b.microStarterSteps.slice(0,10).map(Z=>String(Z).slice(0,240)).filter(Boolean):[],isBreak:x,completed:!1}}),pacingAdvice:Array.isArray(n==null?void 0:n.pacingAdvice)?n.pacingAdvice.slice(0,15).map(b=>String(b).slice(0,300)).filter(Boolean):["Pace yourself and take sensory resets between deep focus blocks."],totalFocusMinutes:Number(n==null?void 0:n.totalFocusMinutes)||120,totalBreakMinutes:Number(n==null?void 0:n.totalBreakMinutes)||45,createdAt:Date.now()},isAiGenerated:!0,source:T==="custom"?"custom":"openrouter"}}catch(n){return console.warn("AI API issue, falling back to local heuristic scheduler:",(n==null?void 0:n.message)||n),{plan:ke(o,s),isAiGenerated:!1,source:"heuristic_fallback",message:(n==null?void 0:n.message)||"Generated using local energy-aware scheduler."}}}function ke(o,r){const{targetDate:e,prefs:u,habits:c=[],chronotype:l=u.chronotype||"balanced",dayStartTime:E="09:00"}=o,I=u.currentEnergy||"medium";let w="medium",y="high",g="low",d="Gentle morning warm-up followed by peak focus window before midday lull.";l==="morning"?(w="high",y="medium",g="low",d="Frontloaded high cognitive capacity in the morning; gentle wrap-up in the afternoon."):l==="evening"?(w="low",y="medium",g="high",d="Gentle slow morning with late afternoon and evening hyperfocus bursts."):I==="low"&&(w="low",y="low",g="low",d="Low-spoon day detected: gentle pacing with low-friction tasks and generous restorative buffers.");const[h,A]=E.split(":").map(t=>parseInt(t,10)||0);let a=h*60+A;const s=t=>{const S=Math.floor(t/60)%24,M=t%60;return`${String(S).padStart(2,"0")}:${String(M).padStart(2,"0")}`},p=[];let i=0,f=0;const T=c.filter(t=>!t.isArchived&&ee(t,e)),O=T.filter(t=>t.timeBucket==="morning"),R=T.filter(t=>t.timeBucket==="evening");if(O.length>0)O.forEach(t=>{const S=t.durationMinutes||(t.energyCost==="high"?20:t.energyCost==="medium"?10:5),M=t.time||s(a);if(t.time){const[N,B]=t.time.split(":").map(C=>parseInt(C,10)||0);a=N*60+B+S}else a+=S;p.push({id:`block-habit-${t.id}`,startTime:M,endTime:s(a),title:`🌱 ${t.title}`,type:"habit",energyDemand:t.energyCost,durationMinutes:S,executiveRationale:t.unstickTip||"Daily micro-habit anchor to start the day with low friction.",microStarterSteps:[t.unstickTip?`10s fallback: ${t.unstickTip}`:`Start with just 1 tiny step for ${t.title}`,"Take a slow breath and celebrate the small win"],isBreak:t.energyCost==="low",completed:t.completedDates.includes(e)}),t.energyCost==="low"?f+=S:i+=S});else{const t=s(a);a+=15,p.push({id:"block-kickoff",startTime:t,endTime:s(a),title:"Morning Somatic Check-in & Water",type:"micro_reset",energyDemand:"low",durationMinutes:15,executiveRationale:"Gentle somatic transition to reduce cortisol and orient your mind for the day.",microStarterSteps:["Pour a glass of water","Take 3 deep shoulder drops","Review today’s simple intention"],isBreak:!0,completed:!1}),f+=15}const v=[...r].sort((t,S)=>{if(t.isPriority&&!S.isPriority)return-1;if(!t.isPriority&&S.isPriority)return 1;const M={high:3,medium:2,low:1};return(M[S.energyCost]||2)-(M[t.energyCost]||2)});if(v.length===0){const t=s(a);a+=30,p.push({id:"block-sample-1",startTime:t,endTime:s(a),title:"Top Priority Focus Sprint",type:"task",energyDemand:I==="low"?"low":"medium",durationMinutes:30,executiveRationale:"Tackle your primary objective in a contained 30-minute burst before cognitive fatigue.",microStarterSteps:["Write the single main outcome on scratch paper","Set 25 min timer","Start 1 sentence"],isBreak:!1,completed:!1}),i+=30;const S=s(a);a+=15,p.push({id:"block-break-1",startTime:S,endTime:s(a),title:"Sensory Recharge & Dopamine Reset",type:"break",energyDemand:"low",durationMinutes:15,executiveRationale:"Prevent hyperfocus burnout and refresh executive neurotransmitters.",microStarterSteps:["Step away from screens","Gentle stretch or look outdoors","Hydrate"],isBreak:!0,completed:!1}),f+=15;const M=s(a);a+=25,p.push({id:"block-sample-2",startTime:M,endTime:s(a),title:"Admin & Low-Friction Tasks",type:"task",energyDemand:"low",durationMinutes:25,executiveRationale:"Quick low-barrier wins to build dopamine momentum without heavy cognitive load.",microStarterSteps:["Gather links/documents","Complete 1 small item","Clear workspace"],isBreak:!1,completed:!1}),i+=25}else v.forEach((t,S)=>{if(S>0&&S%2===0){const B=s(a);a+=15,p.push({id:`block-break-${S}`,startTime:B,endTime:s(a),title:"Sensory Reset & Hydration Break",type:"break",energyDemand:"low",durationMinutes:15,executiveRationale:"Essential cognitive buffer to prevent dopamine depletion.",microStarterSteps:["Stand up and roll wrists","Sip water","Take 3 steady breaths"],isBreak:!0,completed:!1}),f+=15}const M=t.durationMinutes||(t.energyCost==="high"?45:t.energyCost==="medium"?25:15),N=t.time||s(a);if(!t.time)a+=M;else{const[B,C]=t.time.split(":").map(D=>parseInt(D,10)||0);a=B*60+C+M}p.push({id:`block-entry-${t.id}`,startTime:N,endTime:s(a),title:t.content,type:t.type==="event"?"event":"task",energyDemand:t.energyCost,durationMinutes:M,bujoEntryId:t.id,executiveRationale:t.isPriority?"High-impact anchor scheduled to maximize your peak executive focus window.":"Low-friction task positioned to prevent decision fatigue.",microStarterSteps:[`Open necessary window or notebook for "${t.content.slice(0,24)}"`,"Write or outline the first tiny sub-action","Work for just 2 uninterrupted minutes"],isBreak:!1,completed:t.status==="completed"}),i+=M});R.length>0&&R.forEach(t=>{const S=t.durationMinutes||(t.energyCost==="high"?20:t.energyCost==="medium"?10:5),M=t.time||s(a);if(t.time){const[N,B]=t.time.split(":").map(C=>parseInt(C,10)||0);a=N*60+B+S}else a+=S;p.push({id:`block-habit-${t.id}`,startTime:M,endTime:s(a),title:`🌙 ${t.title}`,type:"habit",energyDemand:t.energyCost,durationMinutes:S,executiveRationale:t.unstickTip||"Evening wind-down routine.",microStarterSteps:[t.unstickTip?`10s fallback: ${t.unstickTip}`:`Start with just 1 tiny step for ${t.title}`,"Acknowledge taking care of yourself"],isBreak:t.energyCost==="low",completed:t.completedDates.includes(e)}),t.energyCost==="low"?f+=S:i+=S});const k=s(a);return a+=15,p.push({id:"block-wrapup",startTime:k,endTime:s(a),title:"Daily Reflection & Brain Dump",type:"micro_reset",energyDemand:"low",durationMinutes:15,executiveRationale:"Unload working memory before evening so your mind feels clear and grounded.",microStarterSteps:["Check off completed journal tasks","Jot any lingering thoughts into Brain Dump","Celebrate 1 win"],isBreak:!0,completed:!1}),f+=15,{date:e,summary:`Personalized ${l} rhythm plan with ${i}m structured focus and ${f}m restorative buffers.`,predictedEnergyRhythm:{morning:w,afternoon:y,evening:g,rhythmNote:d},scheduleBlocks:p,pacingAdvice:["Take the scheduled somatic breaks seriously — they recharge dopamine for the next task.","If initiation friction feels heavy, do only the first 2-minute starter step.","Adjust or swap time slots freely without guilt if your energy shifts."],totalFocusMinutes:i,totalBreakMinutes:f,createdAt:Date.now()}}async function Te(o,r="medium",e){var w,y,g,d,h,A;const u=_(e.language),c=e.sensoryState||"balanced",l=e.aiProvider==="custom"?"custom":"openrouter",E=`You are an ADHD executive function initiation coach.
The user wants to start this task: "${o}".
Task cognitive energy level: ${r}.
User sensory state: ${c}.
Language target: ${u.englishName} (${u.nativeName}).

Generate exactly 3 gentle, concrete, ultra-low-friction 2-minute micro starter steps designed to break task paralysis and build initial dopamine momentum.
Rules:
1. Each step MUST take under 2 minutes (e.g., "Open tab and search document", "Write 1 messy bullet point", "Place notebook and pen on desk").
2. Tone: warm, non-judgmental, zero cognitive load.
3. Keep each step under 15 words.
4. IMPORTANT: Write all 3 starter steps strictly in natural, encouraging ${u.englishName} (${u.nativeName}).`;try{if(l==="custom"){const a=((w=e.customOpenAiBaseUrl)==null?void 0:w.trim())||(typeof import.meta<"u"?m==null?void 0:m.VITE_OPENAI_COMPATIBLE_BASE_URL:"")||H,s=((y=e.customOpenAiApiKey)==null?void 0:y.trim())||(typeof import.meta<"u"?m==null?void 0:m.VITE_OPENAI_COMPATIBLE_API_KEY:"")||"",p=((g=e.customOpenAiModel)==null?void 0:g.trim())||(typeof import.meta<"u"?m==null?void 0:m.VITE_OPENAI_COMPATIBLE_MODEL:"")||F,i=((d=e.customOpenAiApiVersion)==null?void 0:d.trim())||(typeof import.meta<"u"?m==null?void 0:m.VITE_OPENAI_COMPATIBLE_API_VERSION:"")||"",f=await Y({baseUrl:a,apiKey:s,model:p,apiVersion:i,systemInstruction:'Return ONLY a valid JSON object with key "steps" containing an array of 3 strings: {"steps": ["step 1", "step 2", "step 3"]}.',userPrompt:E,expectJson:!0}),T=$(JSON.parse(f));if(Array.isArray(T.steps)&&T.steps.length>0)return T.steps.slice(0,6).map(O=>String(O).slice(0,240)).filter(Boolean)}else{const a=((h=e.openRouterApiKey)==null?void 0:h.trim())||"";if(!a)throw new Error("No OpenRouter API key available.");const s=await K({apiKey:a,model:((A=e.openRouterModel)==null?void 0:A.trim())||j,systemInstruction:'Return ONLY a valid JSON object with key "steps" containing an array of 3 strings: {"steps": ["step 1", "step 2", "step 3"]}.',userPrompt:E,expectJson:!0}),p=$(JSON.parse(s));if(Array.isArray(p.steps)&&p.steps.length>0)return p.steps.slice(0,6).map(i=>String(i).slice(0,240)).filter(Boolean)}}catch(a){console.warn("Network/API issue generating starter steps, using heuristic steps:",a)}const I=o.slice(0,24);return[Q(e.language,"planner.fallbackStep1",'Open the workspace or notes for "{task}".').replace("{task}",I),Q(e.language,"planner.fallbackStep2","Set a 2-minute timer and write just one line or sentence."),Q(e.language,"planner.fallbackStep3","Give yourself permission to pause or continue gently.")]}async function be(o,r="low",e){var I,w,y,g,d,h;const u=_(e.language),c=e.aiProvider==="custom"?"custom":"openrouter",l=`You are an ADHD executive function initiation coach.
Your job is to generate a single ultra-low-barrier, 10-second "unstick" micro-action for the user's habit to overcome initial friction and task paralysis.
Rules:
1. The micro-action MUST take 10 seconds or less (e.g. "Take 1 small sip of water", "Put on running shoes and touch the door handle", "Open book to page 1 without reading", "Sit on yoga mat for 3 deep breaths").
2. Tone: Warm, forgiving, zero judgment. Emphasize that doing just this 10-second action counts as a 100% complete victory.
3. Length: Keep it under 20 words maximum. Single sentence. No markdown code blocks.
4. Return ONLY in concise, encouraging ${u.englishName} (${u.nativeName}).`,E=`Habit: "${o}". Energy cost: ${r}. Generate the 10-second fallback action.`;try{if(c==="custom"){const A=((I=e.customOpenAiBaseUrl)==null?void 0:I.trim())||(typeof import.meta<"u"?m==null?void 0:m.VITE_OPENAI_COMPATIBLE_BASE_URL:"")||H,a=((w=e.customOpenAiApiKey)==null?void 0:w.trim())||(typeof import.meta<"u"?m==null?void 0:m.VITE_OPENAI_COMPATIBLE_API_KEY:"")||"",s=((y=e.customOpenAiModel)==null?void 0:y.trim())||(typeof import.meta<"u"?m==null?void 0:m.VITE_OPENAI_COMPATIBLE_MODEL:"")||F,p=((g=e.customOpenAiApiVersion)==null?void 0:g.trim())||(typeof import.meta<"u"?m==null?void 0:m.VITE_OPENAI_COMPATIBLE_API_VERSION:"")||"",f=(await Y({baseUrl:A,apiKey:a,model:s,apiVersion:p,systemInstruction:l,userPrompt:E,expectJson:!1})).replace(/^["'`]+|["'`]+$/g,"").trim();if(f)return f}else{const A=((d=e.openRouterApiKey)==null?void 0:d.trim())||"";if(!A)throw new Error("No OpenRouter API key configured");const s=(await K({apiKey:A,model:((h=e.openRouterModel)==null?void 0:h.trim())||j,systemInstruction:l,userPrompt:E,expectJson:!1})).replace(/^["'`]+|["'`]+$/g,"").trim();if(s)return s}}catch(A){console.warn("Network/API issue generating 10s fallback, using heuristic fallback:",A)}return Q(e.language,"habits.defaultUnstickFallback",'Do just 10 seconds of "{habit}". If that is all you do today, it still counts!').replace("{habit}",o.slice(0,24))}function Me(o,r=pe){const{targetDate:e,entries:u,habits:c,prefs:l,chronotype:E=l.chronotype||"balanced",pace:I=ue(l.sensoryState,l.currentEnergy),schedulingConstraint:w="all_priority",customInstructions:y,dayStartTime:g="09:00",dayEndTime:d="18:00",includeBacklog:h=!0}=o,A=u.filter(k=>k.date===e),a=h?u.filter(k=>k.date<e&&k.status==="open"&&(k.isPriority||k.energyCost==="high"||k.type==="task")).slice(0,5):[],s=[...A,...a],p=c.filter(k=>!k.isArchived&&ee(k,e)),i=l.currentEnergy||"medium",f=l.sensoryState||"balanced",T=ae(e,{showDayOfWeek:!0,includeYear:!0,lang:r}),O=w==="all_priority"?r==="fa"?"تمام کارهای با اولویت بالا و ستاره‌دار باید حتما در این بازه گنجانده شوند.":"All high priority / starred tasks MUST be scheduled within this time window.":w==="all_tasks"?r==="fa"?"تمام تسک‌ها باید در این بازه قرار بگیرند (در صورت نیاز زمان‌ها فشرده شوند).":"All provided tasks must be scheduled within this window (compress blocks if needed).":r==="fa"?"برنامه‌ریزی متعادل بر اساس ظرفیت انرژی بدون تحمیل فشار شناختی.":"Balanced capacity: schedule comfortably according to energy levels without cognitive overload.",R=s.length>0?s.map((k,t)=>{const S=k.time?` [Fixed time: ${k.time}]`:"",M=k.isPriority?" [PRIORITY]":"",N=k.durationMinutes||(k.energyCost==="high"?45:k.energyCost==="medium"?25:15);return`${t+1}. ${k.content}${M}${S} (Est: ${N}m, Energy: ${k.energyCost||"medium"})`}).join(`
`):r==="fa"?"هیچ تسک خاصی تعریف نشده است (یک ریتم متعادل کاری/یادگیری عمومی بچین).":"No specific tasks provided (design a balanced work/focus and restoration template).",v=p.length>0?p.map((k,t)=>{const S=k.time?` [Fixed time: ${k.time}]`:` [Bucket: ${k.timeBucket}]`,M=k.durationMinutes||(k.energyCost==="high"?20:k.energyCost==="medium"?10:5);return`${t+1}. ${k.title}${S} (${M}m, Energy: ${k.energyCost||"low"})`}).join(`
`):r==="fa"?"عادت روزانه خاصی وجود ندارد.":"No active recurring habits.";return r==="fa"?`شما نقش «برنامه‌ریز هوشمند مدیریت انرژی و کارکردهای اجرایی لرنی (Lerni)» را دارید که برای افراد با ADHD یا خستگی تصمیم‌گیری طراحی شده است.

لطفاً بر اساس مشخصات و کارهای من، یک برنامه زمان‌بندی روزانه واقع‌بینانه، متناسب با ریتم انرژی و کم‌اصطکاک برای تاریخ ${T} [${e}] تنظیم کنید.

=== مشخصات فردی و ریتم روز ===
• بازه زمانی مجاز: از ساعت ${g} تا ${d}
• سطح انرژی کنونی من: ${i==="high"?"زیاد (💪)":i==="low"?"کم (🤏)":"متوسط (👍)"}
• وضعیت ذهنی و حسی: ${f}
• کرونوتایپ (ساعت زیستی): ${E}
• ریتم گام‌برداری روز: ${I}
• هدف و محدودیت برنامه‌ریزی: ${O}
${y!=null&&y.trim()?`• دستورالعمل‌های خاص و شخصی من: "${y.trim()}"`:""}

=== لیست تسک‌ها و یادداشت‌های امروز ===
${R}

=== عادت‌های روزانه ===
${v}

=== اصول حیاتی برنامه‌ریزی عصبی-شناختی (ADHD-Friendly) ===
1. تطابق انرژی: کارهای با بار شناختی سنگین را در زمان‌های اوج انرژی قرار دهید. هرگز دو کار سنگین را پشت سر هم بدون وقفه نگذارید.
2. گام‌های شروع ۲ دقیقه‌ای: برای هر بلوک کاری، ۲ تا ۳ گام فوق‌العاده کوچک و عینی برای شکستن مقاومت شروع کار (task initiation paralysis) ارائه دهید.
3. وقت‌های تنفس و استراحت حسی: بین جلسات تمرکز، وقت استراحت، نوشیدن آب و ریکاوری قرار دهید.
4. تثبیت ساعت‌های مشخص: تسک‌ها یا عادت‌هایی که ساعت مشخص دارند (Fixed time) را در ساعت دقیق خود قفل کنید و بقیه را حول آن بچینید.

=== قالب پاسخ مورد انتظار ===
لطفاً پاسخ را در دو بخش ارائه دهید:
بخش ۱: جدول زمانی واضح، خوش‌بینانه و زیبا به زبان فارسی برای خواندن فوری من.
بخش ۲: یک بلوک JSON معتبر دقیقاً با ساختار زیر درون یک کدبلاک \`\`\`json تا بتوانم آن را در نرم‌افزارم کپی و جای‌گذاری (Import) کنم:

\`\`\`json
{
  "summary": "۱ الی ۲ جمله جمع‌بندی استراتژی امروز",
  "predictedEnergyRhythm": {
    "morning": "low | medium | high",
    "afternoon": "low | medium | high",
    "evening": "low | medium | high",
    "rhythmNote": "توضیح منحنی انرژی روز"
  },
  "scheduleBlocks": [
    {
      "id": "block-1",
      "startTime": "09:00",
      "endTime": "09:45",
      "title": "عنوان تسک یا استراحت",
      "type": "task | event | break | habit | micro_reset",
      "energyDemand": "low | medium | high",
      "durationMinutes": 45,
      "executiveRationale": "علت انتخاب این زمان",
      "microStarterSteps": ["گام اول شروع", "گام دوم شروع"],
      "isBreak": false
    }
  ],
  "pacingAdvice": ["نکته ۱", "نکته ۲", "نکته ۳"],
  "totalFocusMinutes": 180,
  "totalBreakMinutes": 45
}
\`\`\``:`You are Lerni's Intelligent Executive Function & Energy-Aware Schedule Planner, specialized in neurodivergent (ADHD, brain fog, sensory burnout) friendly day architecture.

Please build a realistic, empowering, and low-friction time-blocked schedule for ${T} [${e}] between ${g} and ${d}.

=== USER PROFILE & ENERGY STATE ===
• Time Window: ${g} to ${d}
• Current Battery / Energy: ${i.toUpperCase()} (${i==="high"?"High 💪":i==="low"?"Low 🤏":"Medium 👍"})
• Sensory / Cognitive State: ${f}
• Chronotype: ${E}
• Pacing Style: ${I}
• Scheduling Mandate: ${O}
${y!=null&&y.trim()?`• Custom User Instructions: "${y.trim()}"`:""}

=== TASKS TO SCHEDULE (BULLET JOURNAL) ===
${R}

=== RECURRING HABITS ===
${v}

=== CRITICAL SCHEDULING PRINCIPLES ===
1. ENERGY MATCHING: Match demanding / high-cognitive load tasks with peak energy periods. Never place two high-demand tasks back-to-back without a restorative buffer.
2. 2-MINUTE MICRO STARTER STEPS: For every task block, provide 2-3 tiny, concrete starter steps (<2 min each) to defeat task initiation paralysis.
3. RESTORATIVE BUFFERS: Include somatic resets, hydration breaks, and transitions.
4. RESPECT ANCHORED TIMES: Keep fixed-time tasks or habits anchored at their designated times.

=== REQUIRED OUTPUT FORMAT ===
Please provide your response in two sections:
Section 1: A warm, clear, human-readable timeline schedule that I can read right here.
Section 2: A strictly valid JSON object inside a \`\`\`json code block matching the following schema, so I can copy and import it back into my Lerni planner:

\`\`\`json
{
  "summary": "1-2 sentence encouraging overview of today's strategy",
  "predictedEnergyRhythm": {
    "morning": "low | medium | high",
    "afternoon": "low | medium | high",
    "evening": "low | medium | high",
    "rhythmNote": "Brief explanation of the predicted curve"
  },
  "scheduleBlocks": [
    {
      "id": "block-1",
      "startTime": "09:00",
      "endTime": "09:45",
      "title": "Clear task or activity title",
      "type": "task | event | break | habit | micro_reset",
      "energyDemand": "low | medium | high",
      "durationMinutes": 45,
      "executiveRationale": "Encouraging explanation for why it is scheduled here",
      "microStarterSteps": ["Tiny step 1 (<2m)", "Tiny step 2 (<2m)"],
      "isBreak": false
    }
  ],
  "pacingAdvice": ["Tip 1", "Tip 2", "Tip 3"],
  "totalFocusMinutes": 180,
  "totalBreakMinutes": 45
}
\`\`\``}function Oe(o,r){var A,a,s,p;if(!o||typeof o!="string")throw new Error("No content provided to import.");if(o.length>ge)throw new Error("The pasted schedule text is too large. Please paste only the schedule JSON block.");let e=o.trim();const u=e.match(/```(?:json)?\s*([\s\S]*?)\s*```/i);if(u&&u[1])e=u[1].trim();else{const i=e.indexOf("{"),f=e.lastIndexOf("}");i!==-1&&f!==-1&&f>i&&(e=e.slice(i,f+1))}let c;try{c=$(JSON.parse(e))}catch{throw new Error("Could not find a valid JSON schedule block in the pasted text. Please make sure the code block from the chatbot is included.")}if(!c||typeof c!="object"||Array.isArray(c))throw new Error("Parsed content is not a valid schedule object.");const l=Array.isArray(c.scheduleBlocks)?c.scheduleBlocks.slice(0,100):[];if(l.length===0)throw new Error("No schedule blocks found in the imported data.");const E=["task","event","break","habit","micro_reset"],I=["low","medium","high"],w=l.filter(i=>i&&typeof i=="object").map((i,f)=>{const T=!!(i.isBreak||i.type==="break"||i.type==="micro_reset"),O=Number(i.durationMinutes),R=Number.isFinite(O)?Math.max(5,Math.min(720,Math.round(O))):25,v=Array.isArray(i.microStarterSteps)?i.microStarterSteps.slice(0,10).map(k=>String(k).slice(0,240)).filter(Boolean):[];return{id:String(i.id||`imported-block-${Date.now()}-${f+1}`).slice(0,100),startTime:U(i.startTime)||"09:00",endTime:U(i.endTime)||"09:30",title:String(i.title||`Task ${f+1}`).slice(0,240),type:E.includes(i.type)?i.type:T?"break":"task",energyDemand:I.includes(i.energyDemand)?i.energyDemand:"medium",durationMinutes:R,bujoEntryId:typeof i.bujoEntryId=="string"&&i.bujoEntryId.trim()?i.bujoEntryId.trim().slice(0,100):void 0,executiveRationale:String(i.executiveRationale||"").slice(0,600),microStarterSteps:v,isBreak:T,completed:!!i.completed}});if(w.length===0)throw new Error("No valid schedule blocks found in the imported data.");const y=w.filter(i=>!i.isBreak).reduce((i,f)=>i+f.durationMinutes,0),g=w.filter(i=>i.isBreak).reduce((i,f)=>i+f.durationMinutes,0),d=X(r,ce());return{date:X(c.date,d),summary:String(c.summary||"Custom AI Chatbot Schedule").slice(0,1e3),predictedEnergyRhythm:{morning:I.includes((A=c.predictedEnergyRhythm)==null?void 0:A.morning)?c.predictedEnergyRhythm.morning:"medium",afternoon:I.includes((a=c.predictedEnergyRhythm)==null?void 0:a.afternoon)?c.predictedEnergyRhythm.afternoon:"medium",evening:I.includes((s=c.predictedEnergyRhythm)==null?void 0:s.evening)?c.predictedEnergyRhythm.evening:"low",rhythmNote:String(((p=c.predictedEnergyRhythm)==null?void 0:p.rhythmNote)||"Energy curve aligned with your personal rhythms.").slice(0,600)},scheduleBlocks:w,pacingAdvice:Array.isArray(c.pacingAdvice)&&c.pacingAdvice.length>0?c.pacingAdvice.slice(0,15).map(i=>String(i).slice(0,300)).filter(Boolean):["Take micro-breaks between high focus tasks.","Keep hydration close by.","Celebrate finishing each block."],totalFocusMinutes:Number.isFinite(Number(c.totalFocusMinutes))&&Number(c.totalFocusMinutes)>0?Math.min(1440,Math.round(Number(c.totalFocusMinutes))):y,totalBreakMinutes:Number.isFinite(Number(c.totalBreakMinutes))&&Number(c.totalBreakMinutes)>0?Math.min(1440,Math.round(Number(c.totalBreakMinutes))):g,createdAt:Date.now()}}function U(o){if(typeof o!="string")return;const e=o.trim().match(/^([01]?\d|2[0-3]):([0-5]\d)$/);if(e)return`${e[1].padStart(2,"0")}:${e[2]}`}function de(o){const r=typeof o=="number"?o:parseInt(String(o||""),10);if(!(!Number.isFinite(r)||r<=0||r>720))return Math.round(r)}function X(o,r){if(typeof o!="string")return r;const e=o.trim();return/^\d{4}-\d{2}-\d{2}$/.test(e)?e:r}async function me(o,r,e){var l,E,I,w,y,g;if((e.aiProvider==="custom"?"custom":"openrouter")==="custom"){const d=((l=e.customOpenAiBaseUrl)==null?void 0:l.trim())||(typeof import.meta<"u"?m==null?void 0:m.VITE_OPENAI_COMPATIBLE_BASE_URL:"")||H,h=((E=e.customOpenAiApiKey)==null?void 0:E.trim())||(typeof import.meta<"u"?m==null?void 0:m.VITE_OPENAI_COMPATIBLE_API_KEY:"")||"",A=((I=e.customOpenAiModel)==null?void 0:I.trim())||(typeof import.meta<"u"?m==null?void 0:m.VITE_OPENAI_COMPATIBLE_MODEL:"")||F,a=((w=e.customOpenAiApiVersion)==null?void 0:w.trim())||(typeof import.meta<"u"?m==null?void 0:m.VITE_OPENAI_COMPATIBLE_API_VERSION:"")||"";if(!h&&!q(d))throw new Error("MISSING_AI_KEY");return Y({baseUrl:d,apiKey:h,model:A,apiVersion:a,systemInstruction:o,userPrompt:r,expectJson:!0})}const c=((y=e.openRouterApiKey)==null?void 0:y.trim())||"";if(!c)throw new Error("MISSING_AI_KEY");return K({apiKey:c,model:((g=e.openRouterModel)==null?void 0:g.trim())||j,systemInstruction:o,userPrompt:r,expectJson:!0})}async function ve(o,r){const e=o.trim();if(!e)throw new Error("EMPTY_TRANSCRIPT");const{todayDate:u,defaultDate:c,spaceItems:l=[],prefs:E}=r,I=re(u,1),w=re(u,2),y=new Date(`${u}T12:00:00`).toLocaleDateString("en-US",{weekday:"long"}),g=l.map(T=>({id:T.id,title:T.title,icon:T.icon})),d=g.length>0?`
8. "linkedItemId": If the speech clearly mentions or belongs to one of these user-defined Spaces, return its exact "id"; otherwise return null: ${JSON.stringify(g)}.`:`
8. "linkedItemId": null.`,h=`You extract a single structured Bullet Journal entry from natural spoken speech (English or Persian/Farsi).
Return ONLY valid JSON with these exact keys:
{
  "content": string,
  "type": "task" | "event" | "note",
  "date": "YYYY-MM-DD",
  "time": "HH:mm" or null,
  "durationMinutes": number or null,
  "energyCost": "low" | "medium" | "high",
  "isPriority": boolean,
  "linkedItemId": string or null
}

Rules:
1. "content": Clean, concise, actionable entry text in the exact language the user spoke. Strip conversational filler like "Add a task to..." or "یادم بنداز که...".
2. "type": Use "event" for meetings, appointments, calls at a fixed time, classes; "note" for reflections, ideas, memories, observations; otherwise default to "task".
3. "date": Today is ${u} (${y}), Tomorrow is ${I}, Day after tomorrow is ${w}. Resolve relative day references accurately to YYYY-MM-DD. If no date is mentioned, use "${c}".
4. "time": Convert spoken time (e.g. "3pm", "ساعت پنج عصر", "14:30", "9 in the morning") to 24-hour "HH:mm". Use null if no time was mentioned.
5. "durationMinutes": Extract duration in minutes as an integer (e.g. "half an hour" -> 30, "نیم ساعت" -> 30, "25 mins" -> 25). Use null if unmentioned.
6. "energyCost": Infer "low", "medium", or "high" from the speech or task difficulty. If unclear, default to "${E.currentEnergy||"medium"}".
7. "isPriority": true ONLY if the user indicates urgency, importance, priority, or starring (e.g. "urgent", "important", "priority", "مهم", "فوری").${d}`,A=`Spoken transcript:
"""
${e}
"""`,a=await me(h,A,E),s=$(JSON.parse(a)),p=["task","event","note"].includes(s.type)?s.type:"task",i=["low","medium","high"].includes(s.energyCost)?s.energyCost:E.currentEnergy||"medium",f=typeof s.linkedItemId=="string"&&s.linkedItemId.trim()?l.find(T=>T.id===s.linkedItemId.trim()):void 0;return{content:String(s.content||e).trim()||e,type:p,date:X(s.date,c),time:U(s.time),durationMinutes:de(s.durationMinutes),energyCost:i,isPriority:!!s.isPriority,linkedItemId:f==null?void 0:f.id}}async function Pe(o,r){const e=o.trim();if(!e)throw new Error("EMPTY_TRANSCRIPT");const{spaceItems:u=[],prefs:c}=r,l=_(c.language),E=u.map(p=>({id:p.id,title:p.title,icon:p.icon})),I=E.length>0?`
8. "linkedItemId": If the speech clearly mentions or belongs to one of these user-defined Spaces, return its exact "id"; otherwise return null: ${JSON.stringify(E)}.`:`
8. "linkedItemId": null.`,w=`You extract a single structured micro-habit from natural spoken speech (any language, including ${l.englishName}).
Return ONLY valid JSON with these exact keys:
{
  "title": string,
  "timeBucket": "morning" | "midday" | "evening" | "anytime",
  "time": "HH:mm" or null,
  "durationMinutes": number or null,
  "activeDays": number[],
  "energyCost": "low" | "medium" | "high",
  "unstickTip": string or null,
  "linkedItemId": string or null
}

Rules:
1. "title": Clean, encouraging, concise habit name in the exact language spoken. Keep micro-habit friendly phrasing (strip filler like "I want a habit to...").
2. "timeBucket": "morning", "midday", "evening", or "anytime". If a specific hour is given (05:00-11:59 -> morning, 12:00-16:59 -> midday, 17:00-23:59 -> evening), align with it. If unmentioned, use "anytime" or "morning" when natural.
3. "time": Convert spoken preferred time to 24-hour "HH:mm" or null if unmentioned.
4. "durationMinutes": Extract duration in minutes as a positive integer or null if unmentioned.
5. "activeDays": Array of integers 0..6 where Sunday=0, Monday=1, Tuesday=2, Wednesday=3, Thursday=4, Friday=5, Saturday=6.
   - If daily / every day / unspecified -> return [0, 1, 2, 3, 4, 5, 6].
   - Locale weekdays default to ${JSON.stringify(l.weekdayDays)}; locale weekends default to ${JSON.stringify(l.weekendDays)}.
   - Persian weekdays (روزهای کاری / شنبه تا چهارشنبه) -> [6, 0, 1, 2, 3]; Persian weekends (آخر هفته / پنج‌شنبه و جمعه) -> [4, 5].
6. "energyCost": "low", "medium", or "high". Default to "low" for tiny habits unless clearly moderate/intense.
7. "unstickTip": Optional 10-second zero-shame tiny fallback step (<16 words) in ${l.englishName} (${l.nativeName}) or the language spoken, helping beat procrastination on low-energy days.${I}`,y=`Spoken transcript:
"""
${e}
"""`,g=await me(w,y,c),d=$(JSON.parse(g)),h=["morning","midday","evening","anytime"].includes(d.timeBucket)?d.timeBucket:"anytime",A=["low","medium","high"].includes(d.energyCost)?d.energyCost:"low",a=typeof d.linkedItemId=="string"&&d.linkedItemId.trim()?u.find(p=>p.id===d.linkedItemId.trim()):void 0;let s;if(Array.isArray(d.activeDays)){const p=Array.from(new Set(d.activeDays.map(i=>Number(i)).filter(i=>Number.isInteger(i)&&i>=0&&i<=6))).sort((i,f)=>i-f);p.length>0&&p.length<7&&(s=p)}return{title:String(d.title||e).trim()||e,timeBucket:h,time:U(d.time),durationMinutes:de(d.durationMinutes),activeDays:s,energyCost:A,unstickTip:typeof d.unstickTip=="string"&&d.unstickTip.trim()?d.unstickTip.trim():void 0,linkedItemId:a==null?void 0:a.id}}export{Pe as a,Te as b,Me as c,ue as d,Oe as e,fe as f,be as g,Ie as o,ve as p,Ae as t};
