(function(){
const {useState,useEffect,useRef}=React, h=React.createElement;
const PHOTO="assets/photo.png";
const GH="https://github.com/baladharshini-1974", LI="https://www.linkedin.com/in/bala-dharshini-a-a0763b403", MAIL="bdishini2007@gmail.com";

/* ---------- data ---------- */
const NAV=[["home","Home"],["about","About"],["skills","Skills"],["experience","Experience"],["services","Services"],["projects","Projects"],["certifications","Certificates"],["contact","Contact"]];
const SKILLS=[["Python",85],["C",70],["C++",65],["JavaScript",65],["HTML",80],["CSS",75]];
const SERVICES=[
 ["Web Development","Responsive, fast websites and web apps built from design to deployment.","M3 4h18v14H3zM3 9h18M8 21h8"],
 ["AI and Machine Learning","Neural networks, classification and computer vision models trained on real data.","M12 3a4 4 0 0 0-4 4v1a3 3 0 0 0-2 5 3 3 0 0 0 3 4h6a3 3 0 0 0 3-4 3 3 0 0 0-2-5V7a4 4 0 0 0-4-4zM12 3v18"],
 ["Frontend Development","Clean interfaces with smooth interaction, built with HTML, CSS, JavaScript and React.","M8 8l-5 4 5 4M16 8l5 4-5 4M14 5l-4 14"],
 ["Backend Development","Python and Flask services with MongoDB or SQLite for storing and serving data.","M4 5h16v5H4zM4 14h16v5H4zM8 7.5h.01M8 16.5h.01"]];
const PROJECTS=[
 ["DuoSight","Object detection web app that finds phones and water bottles from uploaded images or a live camera. Shows bounding boxes, confidence scores, detection history and a dashboard, in English and Tamil with light and dark themes.","YOLOv8 · Flask",["Python","YOLOv8","Flask","SQLite"],[["GitHub",GH+"/OBJECT-DETECTION"]]],
 ["Student Pass/Fail Prediction","A neural network written from scratch in NumPy that predicts pass or fail from study hours, attendance, previous marks and assignment scores. Includes backpropagation, feature normalization and a Flask interface.","Neural Net",["Python","NumPy","Pandas","Flask"],[["Live demo","https://project1-student-pass-fail-prediction.onrender.com/"]]],
 ["AI-Based Data Classification","Built during the Decode Labs AI internship: a data classification application using Python and Flask, applying AI concepts to a practical classification task.","AI Classifier",["Decode Labs","Python","Flask","AI"],[]],
 ["Rule-Based AI Chatbot","Built during the Decode Labs AI internship: a chatbot that uses predefined rules and responses, with response handling based on user input.","Chatbot",["Decode Labs","Python","Rule-Based Logic","AI"],[]],
 ["Simple Calculator","Command-line calculator in Python, built during the CodeOrbit Tech internship.","a + b",["Python","CLI"],[["GitHub",GH+"/CodeOrbit_SimpleCalculator"]]],
 ["To-Do List CLI App","Command-line task manager in Python, built during the CodeOrbit Tech internship.","[ x ] To-Do",["Python","CLI"],[["GitHub",GH+"/CodeOrbit_To-Do-List-CLI-App"]]],
 ["Number Guessing Game","Command-line guessing game in Python, built during the CodeOrbit Tech internship.","1 ? 100",["Python","CLI"],[["GitHub",GH+"/CodeOrbit_Number_Guessing_Game"]]]];
const STATS=[["8.6","CGPA out of 10"],["2","Internships"],["5","Projects built"],["23","Certifications"]];
const CERTS=[
 ["AI, Machine Learning & Generative AI","Coursera",[
  ["Generative AI: Introduction and Applications","IBM"],["Foundations of Data Science","Google"],["What is Data Science?","IBM"],
  ["Probability & Statistics for ML & Data Science","DeepLearning.AI"],["Google AI Essentials","Google"],["CNNs with TensorFlow: Basics of Machine Learning","Coursera"],
  ["Scikit-Learn to Solve Regression Machine Learning Problems","Coursera"],["Building AI Agents with MongoDB","Coursera"],["MongoDB Basics for Students","Coursera"],
  ["Vector Search Fundamentals","Coursera"],["Building RAG Apps Using MongoDB","Coursera"],["AI and Innovation: How MongoDB Enables a Resilient AI Strategy","Coursera"]]],
 ["Programming & Technical Skills","Coursera",[
  ["Decryption with Python","Coursera"],["Wireshark for Beginners: Capture Packets","Coursera"],["Write Basic Ansible Playbooks","Coursera"],
  ["Terraform for Absolute Beginners","Coursera"],["Solidity for Beginners: Write and Test Smart Contracts","Coursera"],["Create a No-Code Responsive Website with Webflow","Coursera"],
  ["Product Development using AutoCAD","Coursera"],["Basic Electronics","Coursera"],["Energy and Environment","Coursera"],["Environmental Hazards and Global Public Health","Coursera"]]],
 ["NPTEL & College Assessments","NPTEL, KGiSL",[
  ["Python for Data Science (Elite, 73%)","NPTEL / IIT Madras"],["GEN AI: IA1 Assessment","KGiSL"],["IA1 Assessment, 2025\u20132029 Batch II","KGiSL"],
  ["AD Mock Assessment 1","KGiSL"],["Mock Assessment: AD, September 8, 2026","KGiSL"]]]];

const EXP=[
 {role:"Artificial Intelligence Intern",org:"Decode Labs",mode:"Remote",dates:"July 3, 2026 \u2013 August 3, 2026",
  summary:"Completed a one-month remote internship at Decode Labs, gaining practical exposure to Artificial Intelligence concepts and Python application development.",
  projects:[["AI-Based Data Classification",["Developed a data classification application using Python and Flask.","Applied AI concepts to a practical classification task."]],
   ["Rule-Based AI Chatbot",["Developed a chatbot using predefined rules and responses.","Implemented response handling based on user input."]]],
  tech:["Python","Flask","Artificial Intelligence","Rule-Based Logic"]},
 {role:"Python Programming Intern (Batch 4)",org:"CodeOrbit Tech",mode:"Virtual",dates:"December 1, 2026 \u2013 December 30, 2026",
  summary:"One-month virtual internship building three command-line applications in Python.",
  projects:[["Simple Calculator",["Python-based command-line calculator."],GH+"/CodeOrbit_SimpleCalculator"],
   ["To-Do List CLI App",["Python command-line application."],GH+"/CodeOrbit_To-Do-List-CLI-App"],
   ["Number Guessing Game",["Python-based command-line game."],GH+"/CodeOrbit_Number_Guessing_Game"]],
  tech:["Python","CLI"]}];

/* ---------- icons ---------- */
const P={gh:"M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12",
 li:"M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452z",
 ml:"M2 5h20v14H2zM2 6l10 7 10-7"};
const Svg=(d,fill)=>h("svg",{viewBox:"0 0 24 24","aria-hidden":true},h("path",{d}));
const Stroke=d=>h("svg",{viewBox:"0 0 24 24","aria-hidden":true},h("path",{d}));

/* ---------- hooks / helpers ---------- */
function useReveal(){const r=useRef(null);useEffect(()=>{const el=r.current;if(!el)return;const io=new IntersectionObserver(([e])=>{if(e.isIntersecting){el.classList.add("vis");io.disconnect()}},{threshold:.12});io.observe(el);return()=>io.disconnect()},[]);return r}
function Reveal({as="div",className="",delay=0,children}){const r=useReveal();return h(as,{ref:r,className:"rv "+className,style:{transitionDelay:delay+"ms"}},children)}
function Heading({title,sub}){const w=title.split(" "),l=w.pop();return h(Reveal,null,h("h2",{className:"sec-h"},w.join(" ")+" ",h("span",{className:"grad"},l)),sub&&h("p",{className:"sec-p"},sub))}
function Social(){return h("div",{className:"soc"},
 h("a",{href:GH,target:"_blank",rel:"noopener","aria-label":"GitHub"},Svg(P.gh)),
 h("a",{href:LI,target:"_blank",rel:"noopener","aria-label":"LinkedIn"},Svg(P.li)),
 h("a",{href:"mailto:"+MAIL,"aria-label":"Email"},h("svg",{viewBox:"0 0 24 24",style:{fill:"none",stroke:"currentColor",strokeWidth:2}},h("path",{d:P.ml}))))}

/* ---------- components ---------- */
function Nav(){
 const [sc,setSc]=useState(false),[open,setOpen]=useState(false),[act,setAct]=useState("home");
 useEffect(()=>{
  const f=()=>{setSc(window.scrollY>30);let c="home";NAV.forEach(([id])=>{const e=document.getElementById(id);if(e&&e.getBoundingClientRect().top<160)c=id});setAct(c)};
  f();window.addEventListener("scroll",f,{passive:true});return()=>window.removeEventListener("scroll",f)},[]);
 return h("nav",{className:sc?"sc":""},h("div",{className:"wrap nav-in"},
  h("a",{href:"#home",className:"logo"},"Bala",h("b",null,"."),"Dharshini"),
  h("button",{className:"burger","aria-label":"Menu","aria-expanded":open,onClick:()=>setOpen(!open)},open?"✕":"☰"),
  h("ul",{className:"links"+(open?" open":"")},NAV.map(([id,l])=>h("li",{key:id},h("a",{href:"#"+id,className:act===id?"on":"",onClick:()=>setOpen(false)},l))),h("li",{className:"nav-cta",key:"cv"},h("a",{href:"assets/Bala_Dharshini_Resume.pdf",download:"Bala_Dharshini_Resume.pdf"},"Resume")))))}

function Typed({words}){
 const [t,setT]=useState(""),s=useRef({w:0,i:0,d:false});
 useEffect(()=>{let id;const tick=()=>{const st=s.current,w=words[st.w];st.i+=st.d?-1:1;setT(w.slice(0,st.i));let dl=st.d?45:90;
  if(!st.d&&st.i===w.length){st.d=true;dl=1400}else if(st.d&&st.i===0){st.d=false;st.w=(st.w+1)%words.length;dl=350}id=setTimeout(tick,dl)};tick();return()=>clearTimeout(id)},[]);
 return h("span",{className:"typed"},t,h("i",{className:"caret"}))}

function Hero(){return h("section",{id:"home",className:"hero"},h("div",{className:"wrap hero-g"},
 h("div",null,
  h("h3",{className:"hello"},"Hello, It\u2019s Me"),
  h("h1",null,"Bala Dharshini A"),
  h("p",{className:"role"},"And I\u2019m a ",h(Typed,{words:["Software Engineer","AI Enthusiast","Machine Learning Learner","Python Developer"]})),
  h("p",{className:"intro"},"Second-year B.Tech IT student at KGiSL Institute of Technology. I build practical applications with Python, machine learning and computer vision, and I\u2019m always learning the next thing."),
  h(Social),
  h("div",{className:"ctas"},h("a",{href:"assets/Bala_Dharshini_Resume.pdf",download:"Bala_Dharshini_Resume.pdf",className:"btn fill"},"Download CV"),h("a",{href:"#contact",className:"btn"},"Hire me"),h("a",{href:"#projects",className:"btn"},"View projects"))),
 h("div",{className:"hexw"},h("div",{className:"hex"}),h("div",{className:"hex in"},h("img",{src:PHOTO,alt:"Portrait of Bala Dharshini A"})))))}

function About(){return h("section",{id:"about"},h("div",{className:"wrap"},
 h(Heading,{title:"About Me",sub:"Curious mind, creative builder: turning ideas into intelligent solutions."}),
 h(Reveal,{className:"stats"},STATS.map(([n,l])=>h("div",{className:"stat",key:l},h("b",null,n),h("span",null,l)))),h("div",{className:"about-g"},
  h(Reveal,{className:"glass card"},h("h3",null,"Who I am"),
   h("p",null,"I'm a second-year Information Technology student in Coimbatore. I enjoy building working software and strengthening my programming through hands-on projects."),
   h("p",null,"My interests are artificial intelligence, machine learning, neural networks, generative AI and computer vision. I've interned in AI at Decode Labs and in Python at CodeOrbit Tech, and taken part in hackathons including the Adobe University Hackathon and PyExpo 2026."),
   h("div",{className:"tags"},["Artificial Intelligence","Machine Learning","Generative AI","Computer Vision","Software Development"].map(t=>h("span",{className:"tag",key:t},t)))),
  h(Reveal,{className:"glass card",delay:120},h("h3",null,"Education"),
   h("ul",{className:"edu"},
    h("li",null,h("b",null,"B.Tech, Information Technology"),h("span",null,"KGiSL Institute of Technology, Coimbatore"),h("br"),h("span",null,"Pursuing 2nd year · CGPA 8.6 / 10")),
    h("li",null,h("b",null,"Higher Secondary (12th)"),h("span",null,"544 / 600 · 90.67%")),
    h("li",null,h("b",null,"SSLC (10th)"),h("span",null,"468 / 500 · 93.6%"))))))) }

function Skill({name,v,i}){
 const r=useRef(null),[on,setOn]=useState(false);
 useEffect(()=>{const io=new IntersectionObserver(([e])=>{if(e.isIntersecting){setOn(true);io.disconnect()}},{threshold:.4});io.observe(r.current);return()=>io.disconnect()},[]);
 return h("div",{ref:r,className:"glass sk"},h("div",{className:"sk-top"},name,h("span",null,v+"%")),
  h("div",{className:"bar",role:"progressbar","aria-valuenow":v,"aria-valuemin":0,"aria-valuemax":100,"aria-label":name},h("i",{style:{width:on?v+"%":0,transitionDelay:i*90+"ms"}})))}
function Skills(){return h("section",{id:"skills"},h("div",{className:"wrap"},
 h(Heading,{title:"My Skills",sub:"The languages and tools I use most. I'm also learning Java and working with Flask, NumPy, Pandas, YOLOv8, MongoDB and SQLite."}),
 h("div",{className:"sk-g"},SKILLS.map(([n,v],i)=>h(Skill,{key:n,name:n,v,i})))))}

function Experience(){return h("section",{id:"experience"},h("div",{className:"wrap"},
 h(Heading,{title:"My Experience",sub:"Internships where I turned AI and Python concepts into working applications."}),
 h("div",{className:"tl"},EXP.map((e,i)=>h(Reveal,{key:e.org,className:"tl-i",delay:i*100},h("span",{className:"tl-dot","aria-hidden":true}),
  h("div",{className:"glass xp"},
   h("div",{className:"xp-h"},h("div",null,h("h3",null,e.role),h("p",{className:"xp-o"},e.org+" | "+e.mode)),h("span",{className:"xp-d"},e.dates)),
   h("p",{className:"xp-s"},e.summary),
   h("div",{className:"xp-g"},e.projects.map(([t,bs,url])=>h("div",{className:"xp-p",key:t},h("h4",null,t),h("ul",null,bs.map(b=>h("li",{key:b},b))),url&&h("a",{href:url,target:"_blank",rel:"noopener"},"GitHub \u2197")))),
   h("div",{className:"tags",style:{margin:0}},e.tech.map(x=>h("span",{className:"tag",key:x},x)))))))))}

function Services(){return h("section",{id:"services"},h("div",{className:"wrap"},
 h(Heading,{title:"Our Services",sub:"What I can build for you."}),
 h("div",{className:"sv-g"},SERVICES.map(([t,d,p],i)=>h(Reveal,{key:t,className:"glass sv",delay:i*90},h("div",{className:"ic"},Stroke(p)),h("h3",null,t),h("p",null,d),h("a",{href:"#contact",className:"btn fill sm"},"Read More"))))))}

function Projects(){return h("section",{id:"projects"},h("div",{className:"wrap"},
 h(Heading,{title:"Latest Project",sub:"Personal builds and internship projects from Decode Labs and CodeOrbit Tech."}),
 h("div",{className:"pj-g"},PROJECTS.map(([t,d,art,tech,links],i)=>h(Reveal,{key:t,className:"glass pj"+(i<4?" feat":""),delay:(i%3)*90},
  h("div",{className:"pj-img"},h("span",null,art)),
  h("div",{className:"pj-cap"},h("h3",null,t),h("span",null,tech.slice(0,3).join(", "))),
  h("div",{className:"pj-b"},h("p",null,d),h("div",{className:"tags"},tech.map(x=>h("span",{className:"tag",key:x},x))),
   h("div",{className:"pj-l"},links.map(([l,u])=>h("a",{key:l,href:u,target:"_blank",rel:"noopener"},l+" \u2197")))))))))}

function Certs(){
 const [v,setV]=useState("cards");let n=0;
 const rows=CERTS.flatMap(([g,org,items])=>items.map(([t,by])=>[++n,t,by,g]));
 const groups=CERTS.map(([g,org,items])=>h("div",{className:"cg",key:g},
  h(Reveal,{className:"cg-h"},h("h3",null,g),h("span",null,items.length+" certificates")),
  h("div",{className:"ct-g"},items.map(([t,by],i)=>h(Reveal,{key:t,className:"glass ct",delay:(i%3)*70},h("b",null,t),h("span",null,by))))));
 const table=h("div",{className:"glass tbl"},h("table",null,
  h("thead",null,h("tr",null,["No.","Certificate","Issuer","Category"].map((c,k)=>h("th",{key:c,className:k===3?"c-cat":k===0?"c-no":""},c)))),
  h("tbody",null,rows.map(([k,t,by,g])=>h("tr",{key:t},h("td",{className:"c-no"},k),h("td",{className:"c-t"},t),h("td",{className:"c-by"},by),h("td",{className:"c-cat"},g))))));
 return h("section",{id:"certifications"},h("div",{className:"wrap"},
  h(Heading,{title:"My Certifications",sub:"23 course certificates and 4 college assessments across AI, data, programming and cloud tooling."}),
  h("div",{className:"tabs vw",role:"tablist"},[["cards","Card view"],["table","Table view"]].map(([k,l])=>h("button",{key:k,className:v===k?"on":"",role:"tab","aria-selected":v===k,onClick:()=>setV(k)},l))),
  v==="cards"?groups:table))}

function Contact(){
 const [f,setF]=useState({name:"",email:"",msg:""}),[sent,setSent]=useState(false);
 const up=e=>setF({...f,[e.target.name]:e.target.value});
 const go=e=>{e.preventDefault();const s=encodeURIComponent("Portfolio message from "+f.name),b=encodeURIComponent(f.msg+"\n\nFrom: "+f.name+" ("+f.email+")");window.location.href="mailto:"+MAIL+"?subject="+s+"&body="+b;setSent(true)};
 const row=(p,t)=>h("li",null,h("div",{className:"ic"},p),t);
 return h("section",{id:"contact"},h("div",{className:"wrap"},
  h(Heading,{title:"Contact Me!",sub:"Have an internship, project or idea? Send a message and I'll reply by email."}),
  h("div",{className:"cn-g"},
   h(Reveal,{className:"glass card"},h("h3",null,"Get in touch"),h("p",null,"Open to internships and project work. Send a message and I\u2019ll reply by email."),
    h("ul",{className:"info"},
     row(h("svg",{viewBox:"0 0 24 24"},h("path",{d:P.ml})),h("a",{href:"mailto:"+MAIL},MAIL)),
     row(h("svg",{viewBox:"0 0 24 24"},h("path",{d:"M12 21s-7-6-7-11a7 7 0 0 1 14 0c0 5-7 11-7 11zM12 12.500a2.500 2.500 0 1 0 0-5 2.500 2.500 0 0 0 0 5z"})),"Coimbatore, Tamil Nadu, India")),
    h(Social)),
   h(Reveal,{className:"glass card",delay:120},h("form",{onSubmit:go},
    h("label",null,"Name",h("input",{name:"name",required:true,value:f.name,onChange:up,autoComplete:"name"})),
    h("label",null,"Email",h("input",{name:"email",type:"email",required:true,value:f.email,onChange:up,autoComplete:"email"})),
    h("label",null,"Message",h("textarea",{name:"msg",required:true,value:f.msg,onChange:up})),
    h("button",{className:"btn fill",type:"submit",style:{justifySelf:"start"}},"Send message"),
    sent&&h("p",{className:"ok",role:"status"},"Your email app should open with the message ready to send.")))))) }

function App(){return h(React.Fragment,null,h(Nav),h("main",null,h(Hero),h(About),h(Skills),h(Experience),h(Services),h(Projects),h(Certs),h(Contact)),
 h("footer",null,h("div",{className:"wrap foot"},h("div",null,h("b",null,"Bala Dharshini A"),h("p",null,"Curious Mind. Creative Builder. Turning ideas into intelligent solutions.")),h(Social),h("small",null,"© 2026 Bala Dharshini A"))))}

ReactDOM.createRoot(document.getElementById("root")).render(h(App));
})();
