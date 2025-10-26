import { TimeStone } from "@/components/TimeStone";
import { CodeBlock } from "@/components/CodeBlock";
import { BranchTimeline } from "@/components/BranchTimeline";
import { Clock, GitBranch, GitCommit, GitMerge, Github, Terminal, Users, Zap, CheckCircle2, BookOpen, Sparkles, Download, UserPlus, Award, Timer, Bug } from "lucide-react";

export const slides = [
  // Slide 1 - Cover
  {
    id: 1,
    content: (
      <div className="flex flex-col items-center justify-center gap-8 text-center">
        <TimeStone size="large" />
        <h1 className="font-mystical text-8xl font-bold text-primary text-glow-green">
          🌀 Master the Time Stone
        </h1>
        <h2 className="font-mystical text-4xl text-accent text-glow-cyan">
          Git & GitHub Workshop
        </h2>
        <p className="font-body text-xl text-muted-foreground max-w-2xl mt-4">
          Become a Time Guardian - Control Your Code Timeline
        </p>
        <p className="font-body text-lg text-muted-foreground">
          Duration: 1h 30min | Demo + Hands-on + Challenges
        </p>
      </div>
    ),
  },

  // Slide 2 - Workshop Outline
  {
    id: 2,
    content: (
      <div className="flex flex-col items-center gap-8 w-full max-w-5xl">
        <h2 className="font-mystical text-5xl font-bold text-primary text-glow-green mb-4">
          🗺️ Workshop Outline
        </h2>
        <div className="grid grid-cols-2 gap-6 w-full">
          {[
            { num: "0", title: "Portal Opens", time: "5 min", icon: Sparkles, desc: "Welcome & Setup Check" },
            { num: "1", title: "Meet Doctor Git", time: "10 min", icon: Clock, desc: "What is Git & Why it matters" },
            { num: "2", title: "Prepare Your Spellbook", time: "10 min", icon: Terminal, desc: "Configure Git & Create powers.txt" },
            { num: "3", title: "Control Time", time: "25 min", icon: GitCommit, desc: "Core Git Commands (commit, branch, merge)" },
            { num: "4", title: "Multiverse Portal", time: "20 min", icon: Github, desc: "GitHub Collaboration (fork, clone, PR)" },
            { num: "5", title: "Time Anomaly Battle", time: "10 min", icon: GitMerge, desc: "Resolve Merge Conflicts" },
            { num: "6", title: "Time Rift Challenge", time: "30 min", icon: Zap, desc: "Team Coding Competition" },
            { num: "7", title: "Master of Time", time: "10 min", icon: Award, desc: "Recap, Quiz & Awards" },
          ].map((item, i) => (
            <div 
              key={i}
              className="flex items-start gap-4 p-6 bg-card border-2 border-primary/30 rounded-lg glow-mystical hover:border-accent/60 transition-all"
            >
              <div className="flex flex-col items-center gap-2 min-w-[60px]">
                <item.icon className="w-10 h-10 text-accent flex-shrink-0" />
                <span className="font-mystical text-3xl text-primary">{item.num}</span>
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-mystical text-xl text-foreground">{item.title}</h3>
                  <span className="font-body text-sm text-accent">{item.time}</span>
                </div>
                <p className="font-body text-sm text-muted-foreground">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
        <p className="font-body text-lg text-accent italic mt-4">
          Total Duration: 1 hour 30 minutes ⏰
        </p>
      </div>
    ),
  },

  // Slide 3 - Portal Opens (Arrival)
  {
    id: 3,
    content: (
      <div className="flex flex-col items-center justify-center gap-12 text-center">
        <div className="relative">
          <div className="absolute inset-0 bg-secondary/20 blur-3xl animate-pulse-glow" />
          <Sparkles className="w-32 h-32 text-primary animate-float" />
        </div>
        <h2 className="font-mystical text-6xl font-bold text-primary text-glow-green">
          🌀 Portal Opens
        </h2>
        <p className="font-body text-3xl text-foreground max-w-4xl">
          Welcome, Time Guardians!
        </p>
        <p className="font-body text-2xl text-muted-foreground max-w-3xl">
          Prepare your spellbooks... The multiverse needs your help to control code timelines!
        </p>
      </div>
    ),
  },

  // Slide 4 - Setup Check
  {
  id: 4, // make sure to adjust the number if needed
  content: (
    <div className="bg-card p-8 rounded-lg border-2 border-accent/30 glow-mystical">
      <h3 className="font-mystical text-4xl text-accent mb-6 flex items-center gap-3">
        <Terminal className="w-10 h-10" />
        Opening the Portal: Command Prompt Basics
      </h3>

      <p className="font-body text-lg text-foreground mb-4">
        Before we summon Git’s magic, we need to open the <span className="font-bold text-primary">Command Prompt</span> (or
        <span className="font-bold text-primary"> Terminal</span> on macOS/Linux). It’s your wizard’s console —
        where you type commands instead of clicking buttons 🧙‍♂️.
      </p>

      <div className="bg-muted rounded-lg p-4 border border-primary/20 font-body text-base text-foreground mb-4">
        🪄 <strong>Windows:</strong> Press <code className="font-mono">Win + R</code> → type <code className="font-mono">cmd</code> → hit <code className="font-mono">Enter</code><br />
        🪄 <strong>macOS:</strong> Press <code className="font-mono">Cmd + Space</code> → search <code className="font-mono">Terminal</code><br />
        🪄 <strong>Linux:</strong> Open your <code className="font-mono">Terminal</code> from the applications menu
      </div>

      <p className="font-body text-lg text-foreground mb-4">
        Once it’s open, you’ll see something like this:
      </p>

      <div className="bg-black text-green-400 rounded-lg p-4 font-mono text-sm border border-green-700 mb-6">
        C:\Users\YourName&gt;
      </div>

      <p className="font-body text-lg text-foreground">
        That blinking cursor is your gateway to power ⚡ — type commands there and press <span className="font-bold">Enter</span> to run them!
      </p>
    </div>
  )
},

  {
    id: 5,
    content: (
      
      <div className="flex flex-col items-center gap-8 w-full max-w-6xl">
        <h2 className="font-mystical text-5xl font-bold text-primary text-glow-green">
          ✅ Setup Check
        </h2>
        <p className="font-body text-2xl text-muted-foreground text-center">
          Do you have Git installed on your machine?
        </p>
        <div className="grid grid-cols-2 gap-8 w-full mt-4">
          
<div className="bg-card p-8 rounded-lg border-2 border-primary/30 glow-mystical">
  <h3 className="font-mystical text-3xl text-primary mb-6 flex items-center gap-3">
    <CheckCircle2 className="w-10 h-10" />
    Yes, I have Git
  </h3>

  <p className="font-body text-lg text-foreground mb-4">
    Perfect! Verify by running:
  </p>

  <CodeBlock code="git --version" />

  <p className="font-body text-lg text-foreground mt-6 mb-2">
    🖥️ Expected output:
  </p>

  <div className="bg-muted rounded-lg p-4 border border-primary/20 font-mono text-sm text-foreground">
    git version 2.47.1.windows.1
  </div>

  <p className="text-muted-foreground text-sm mt-2">
    (Version number may vary depending on your OS and Git release)
  </p>
</div>

          <div className="bg-card p-8 rounded-lg border-2 border-accent/30 glow-accent">
            <h3 className="font-mystical text-3xl text-accent mb-6 flex items-center gap-3">
              <Download className="w-10 h-10" />
              No, I need Git
            </h3>
            <p className="font-body text-lg text-foreground mb-4">
              Scan the QR code for your OS:
            </p>
            <div className="grid grid-cols-3 gap-4">
  {[
    { os: "Windows", qr: "https://api.qrserver.com/v1/create-qr-code/?data=https://git-scm.com/download/win&size=150x150" },
    { os: "macOS", qr: "https://api.qrserver.com/v1/create-qr-code/?data=https://git-scm.com/download/mac&size=150x150" },
    { os: "Linux", qr: "https://api.qrserver.com/v1/create-qr-code/?data=https://git-scm.com/download/linux&size=150x150" },
  ].map((item, i) => (
    <div key={i} className="flex flex-col items-center gap-2">
      <div className="w-28 h-28 bg-white rounded-lg flex items-center justify-center p-2">
        <img
          src={item.qr}
          alt={`QR for ${item.os}`}
          className="w-full h-full object-contain rounded-md"
        />
      </div>
      <span className="font-body text-sm text-foreground font-bold">{item.os}</span>
    </div>
  ))}
</div>

          </div>
        </div>
        <div className="bg-card p-6 rounded-lg border-2 border-accent/30 w-full mt-4">
          <h3 className="font-mystical text-2xl text-accent mb-4 flex items-center gap-3">
            <UserPlus className="w-8 h-8" />
            GitHub Account Setup
          </h3>
          <div className="grid grid-cols-3 gap-4 font-body text-base text-foreground">
            <div className="flex items-start gap-2">
              <span className="text-primary font-bold">1.</span>
              <p>Go to <span className="text-primary font-mono">github.com</span></p>
            </div>
            <div className="flex items-start gap-2">
              <span className="text-primary font-bold">2.</span>
              <p>Click "Sign Up" and create your free account</p>
            </div>
            <div className="flex items-start gap-2">
              <span className="text-primary font-bold">3.</span>
              <p>Verify your email address</p>
            </div>
          </div>
        </div>
      </div>
    ),
  },

  // Slide 5 - Meet Doctor Git
  {
    id: 6,
    content: (
      <div className="flex flex-col items-center justify-center gap-12 text-center">
        <Clock className="w-32 h-32 text-primary animate-float" />
        <h2 className="font-mystical text-6xl font-bold text-primary text-glow-green">
          🪄 Meet Doctor Git
        </h2>
        <p className="font-body text-3xl text-foreground max-w-4xl leading-relaxed">
          Doctor Git teaches the <span className="text-accent text-glow-cyan">Laws of Time Control</span>
        </p>
        <p className="font-body text-2xl text-muted-foreground max-w-3xl">
          Version Control = Mastering your code's timeline across parallel universes
        </p>
      </div>
    ),
  },

  // Slide 6 - What is Git & Why
  {
    id: 6,
    content: (
      <div className="flex flex-col items-center gap-10 w-full max-w-5xl">
        <h2 className="font-mystical text-5xl font-bold text-primary text-glow-green">
          The Laws of Time Control
        </h2>
        <div className="grid grid-cols-1 gap-6 w-full">
          {[
            { 
              icon: GitCommit, 
              concept: "Commit", 
              metaphor: "Save a moment in time",
              desc: "Capture a snapshot of your code at this exact moment"
            },
            { 
              icon: GitBranch, 
              concept: "Branch", 
              metaphor: "Travel to a parallel universe",
              desc: "Experiment without affecting the main timeline"
            },
            { 
              icon: GitMerge, 
              concept: "Merge", 
              metaphor: "Combine universes",
              desc: "Bring changes from different timelines together"
            },
          ].map((item, i) => (
            <div key={i} className="flex items-center gap-6 p-8 bg-card border-2 border-primary/30 rounded-lg glow-mystical hover:border-primary/60 transition-all">
              <item.icon className="w-16 h-16 text-accent flex-shrink-0" />
              <div className="flex-1">
                <h3 className="font-mystical text-3xl text-primary mb-2">{item.concept}</h3>
                <p className="font-body text-xl text-accent italic mb-2">{item.metaphor}</p>
                <p className="font-body text-base text-muted-foreground">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
        <p className="font-body text-xl text-foreground italic mt-4">
          ❓ Who's ever lost a file version? That's why Git exists!
        </p>
      </div>
    ),
  },

  // Slide 6 - Prepare Your Spellbook
  {
    id: 6,
    content: (
      <div className="flex flex-col items-center gap-8 w-full max-w-4xl">
        <h2 className="font-mystical text-5xl font-bold text-primary text-glow-green">
          📜 Prepare Your Spellbook
        </h2>
        <p className="font-body text-2xl text-muted-foreground text-center">
          You can't cast spells without setting up your spellbook
        </p>
        <div className="w-full space-y-4">
          <div className="bg-card p-6 rounded-lg border-2 border-accent/30">
            <h3 className="font-mystical text-2xl text-accent mb-4">Step 1: Configure Git</h3>
            <CodeBlock code={`git config --global user.name "YourName"\ngit config --global user.email "you@example.com"`} />
          </div>
          <div className="bg-card p-6 rounded-lg border-2 border-primary/30">
            <h3 className="font-mystical text-2xl text-primary mb-4">Step 2: Create Your Time Portal</h3>
            <CodeBlock code={`mkdir time-portal\ncd time-portal\ngit init`} />
          </div>
        </div>
      </div>
    ),
  },

  // Slide 7 - Powers.txt Activity
  {
  id: 7,
  content: (
    <div className="flex flex-col items-center gap-8 w-full max-w-4xl">
      <h2 className="font-mystical text-4xl font-bold text-primary text-glow-green">
        🎯 Activity: Declare Your Power!
      </h2>

      <div className="bg-card p-8 rounded-lg border-2 border-accent/30 w-full glow-accent">
        <h3 className="font-mystical text-2xl text-accent mb-4">Step 1: Create the file</h3>
        <CodeBlock code="touch powers.txt" />
        <p className="font-body text-lg text-foreground mt-4">
          🪄 This command creates an empty file named <code className="font-mono text-accent">powers.txt</code>
        </p>
      </div>

      <div className="bg-card p-8 rounded-lg border-2 border-primary/30 w-full glow-mystical">
        <h3 className="font-mystical text-2xl text-primary mb-4">Step 2: Write inside it</h3>
        <CodeBlock code={`echo "Coding is [something creative]!" > powers.txt`} />
        <p className="font-body text-lg text-foreground mt-4">
          ✨ Replace <code className="font-mono text-accent">[something creative]</code> with your own unique power!  
          (e.g., <span className="italic">"Coding is bending APIs to my will!"</span>)
        </p>
      </div>

      <div className="flex items-center gap-4 bg-card p-6 rounded-lg border-2 border-primary/30">
        <Sparkles className="w-10 h-10 text-primary" />
        <p className="font-body text-xl text-foreground">
          Congrats! You’ve declared your developer power 💫
        </p>
      </div>
    </div>
  ),
},


  // Slide 8 - Control Time (Core Git)
  {
    id: 8,
    content: (
      <div className="flex flex-col items-center gap-8 w-full max-w-4xl">
        <h2 className="font-mystical text-5xl font-bold text-primary text-glow-green">
          ⏳ Control Time
        </h2>
        <p className="font-body text-2xl text-muted-foreground text-center">
          Learn to move through commits, branches, and merges
        </p>
        <div className="grid grid-cols-2 gap-4 w-full">
          {[
            { cmd: "git add .", desc: "Stage your changes" },
            { cmd: 'git commit -m "message"', desc: "Save the moment" },
            { cmd: "git log --oneline", desc: "View timeline" },
            { cmd: "git status", desc: "Check current state" },
          ].map((item, i) => (
            <div key={i} className="bg-card p-6 rounded-lg border-2 border-primary/30 glow-mystical">
              <code className="text-accent font-mono text-lg block mb-3">{item.cmd}</code>
              <p className="font-body text-base text-muted-foreground">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    ),
  },

  // Slide 9 - First Time Spell
  {
    id: 9,
    content: (
      <div className="flex flex-col items-center gap-8 w-full max-w-4xl">
        <h2 className="font-mystical text-4xl font-bold text-primary text-glow-green">
          🪄 Cast Your First Time Spell
        </h2>
        <CodeBlock code={`git add .\ngit commit -m "First Time Spell"`} />
        <div className="flex items-center gap-8 mt-8">
          {["Snapshot 1", "Snapshot 2", "Snapshot 3"].map((label, i) => (
            <div key={i} className="flex flex-col items-center gap-3">
              <div className="w-20 h-20 rounded-full bg-primary/20 border-2 border-primary animate-pulse-glow flex items-center justify-center" 
                   style={{ animationDelay: `${i * 0.3}s` }}>
                <Clock className="w-10 h-10 text-primary" />
              </div>
              <span className="font-body text-sm text-muted-foreground">{label}</span>
            </div>
          ))}
        </div>
        <p className="font-body text-xl text-accent italic mt-4">
          Each commit = a save point in time ⏰
        </p>
      </div>
    ),
  },

  // Slide 10 - Branches Activity
  // Slide 10 - Branches Activity
// Slide 10 - Branches Activity
{
  id: 10,
  content: (
    <div className="flex flex-col items-center gap-8 w-full max-w-5xl">
      <h2 className="font-mystical text-4xl font-bold text-primary text-glow-green">
        🌌 Create Parallel Universes
      </h2>

      <BranchTimeline />

      <CodeBlock
        code={`# Step 1: Create a new branch (a new universe)
git branch magic
# Step 2: Enter the "magic" universe
git checkout magic
# Step 3: Change something inside it
echo "Git makes teamwork magical!" > powers.txt
# Step 4: Check what changed
git status
# Step 5: Go back to the main timeline
git checkout main
# Step 6: Merge the magic universe with the main one
git merge magic
# Step 7: View your timeline history (short version)
git log --oneline`}
      />



      <div className="bg-muted p-4 rounded-lg border border-primary/20 w-full text-sm font-mono text-foreground">
        🧩 Tip: 
        <br />• <code>git status</code> → shows what’s changed or staged  
        <br />• <code>git log --oneline</code> → gives a short, clean list of commits  
        <br />• <code>git branch</code> → lists all your universes (branches)
      </div>
    </div>
  ),
},


  // Slide 11 - GitHub Portal Opens
  {
    id: 11,
    content: (
      <div className="flex flex-col items-center justify-center gap-12 text-center">
        <Github className="w-32 h-32 text-primary animate-float" />
        <h2 className="font-mystical text-6xl font-bold text-primary text-glow-green">
          🌌 Open the Multiverse Portal
        </h2>
        <p className="font-body text-3xl text-foreground max-w-4xl">
          Join other Time Guardians in the shared universe
        </p>
        <p className="font-body text-xl text-muted-foreground">
          GitHub = Where sorcerers collaborate and share their spells
        </p>
      </div>
    ),
  },

  // Slide 12 - Fork & Clone
  // Slide X - Fork & Clone the Lab Repo
{
  id: 5,
  content: (
    <div className="flex flex-col items-center gap-8 w-full max-w-5xl">
      <h2 className="font-mystical text-4xl font-bold text-primary text-glow-green">
        🌀 Fork & Clone the Lab Repo
      </h2>

      <div className="bg-card p-6 rounded-lg border-2 border-primary/30 w-full glow-mystical">
        <h3 className="font-mystical text-2xl text-primary mb-4">Step 1: 🪄 Fork</h3>
        <p className="font-body text-lg text-foreground leading-relaxed">
          Go to 👉{" "}
          <a
            href="https://github.com/imenedjelili/doctor-git-lab"
            target="_blank"
            className="text-accent font-bold underline"
          >
            github.com/imenedjelili/doctor-git-lab
          </a>
          <br />
          Click the <span className="font-bold text-accent">“Fork”</span> button in the top-right corner to create **your own copy** of the repository in your account.
        </p>
        <div className="text-muted-foreground text-sm mt-2">
          🧩 This lets you safely experiment on your own version of the project.
        </div>
      </div>

      <div className="bg-card p-6 rounded-lg border-2 border-accent/30 w-full glow-accent">
        <h3 className="font-mystical text-2xl text-accent mb-4">Step 2: 🔮 Clone</h3>
        <p className="font-body text-lg text-foreground leading-relaxed">
          Now bring your copy to your computer using:
        </p>
        <CodeBlock code="git clone https://github.com/yourusername/doctor-git-lab.git" />

        <p className="font-body text-lg text-foreground mt-4">
          Replace <code className="font-mono text-accent">yourusername</code> with **your GitHub username**.
        </p>

        <div className="bg-muted rounded-lg p-4 border border-primary/20 font-mono text-sm text-foreground mt-4">
          💡 Example:<br />
          git clone https://github.com/fatma-djelili/doctor-git-lab.git
        </div>
      </div>

      <div className="bg-muted p-4 rounded-lg border border-primary/20 w-full text-sm font-mono text-foreground">
        🧭 Tip: You can verify your clone by typing <code>cd doctor-git-lab</code> then <code>ls</code>  
        to see all the project files appear like magic ✨
      </div>
    </div>
  ),
},


  // Slide 13 - Contributors Activity
  {
    id: 13,
    content: (
      <div className="flex flex-col items-center gap-8 w-full max-w-4xl">
        <h2 className="font-mystical text-4xl font-bold text-primary text-glow-green">
          🎯 Mission: Add Your Name
        </h2>
        <div className="bg-card p-8 rounded-lg border-2 border-accent/30 w-full">
          <h3 className="font-mystical text-2xl text-accent mb-6">Steps:</h3>
          <div className="space-y-4 font-body text-lg text-foreground">
            <div className="flex items-center gap-4">
              <span className="text-3xl text-primary">1</span>
              <p>Open <code className="text-accent">contributors.txt</code></p>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-3xl text-primary">2</span>
              <p>Add your name on a new line</p>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-3xl text-primary">3</span>
              <p>Commit: <code className="text-accent">git commit -m "Added my name"</code></p>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-3xl text-primary">4</span>
              <p>Push: <code className="text-accent">git push origin main</code></p>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-4 bg-card p-6 rounded-lg border-2 border-primary/30">
          <Award className="w-10 h-10 text-primary" />
          <p className="font-body text-xl text-foreground">
            🎖️ <span className="text-accent">Keeper of the Portal</span>
          </p>
        </div>
      </div>
    ),
  },

  // Slide 14 - Pull Requests
  {
    id: 14,
    content: (
      <div className="flex flex-col items-center gap-8 w-full max-w-4xl">
        <h2 className="font-mystical text-4xl font-bold text-primary text-glow-green">
          🔄 Create a Pull Request
        </h2>
        <p className="font-body text-xl text-muted-foreground text-center">
          Ask to merge your changes into the main project
        </p>
        <div className="grid grid-cols-1 gap-4 w-full">
          {[
            "1. Go to your forked repo on GitHub",
            "2. Click 'Pull Request' → 'New Pull Request'",
            "3. Add a title and description",
            "4. Submit for review",
            "5. Wait for Portal Verification from teammates 👀",
          ].map((step, i) => (
            <div key={i} className="flex items-center gap-4 p-4 bg-card border-l-4 border-accent rounded-lg">
              <CheckCircle2 className="w-6 h-6 text-accent flex-shrink-0" />
              <p className="font-body text-lg text-foreground">{step}</p>
            </div>
          ))}
        </div>
      </div>
    ),
  },

  // Slide 15 - Time Anomaly Intro
  {
    id: 15,
    content: (
      <div className="flex flex-col items-center justify-center gap-12 text-center">
        <div className="relative">
          <div className="absolute inset-0 bg-destructive/20 blur-3xl animate-pulse-glow" />
          <Zap className="w-32 h-32 text-destructive animate-pulse" />
        </div>
        <h2 className="font-mystical text-6xl font-bold text-destructive">
          ⚔️ The Time Anomaly
        </h2>
        <p className="font-body text-3xl text-foreground max-w-4xl">
          Oh no! Two universes collide...
        </p>
        <p className="font-body text-2xl text-muted-foreground">
          Time to fix the timeline — learn merge conflicts!
        </p>
      </div>
    ),
  },

  // Slide 16 - Merge Conflict Demo
  {
    id: 16,
    content: (
      <div className="flex flex-col items-center gap-8 w-full max-w-4xl">
        <h2 className="font-mystical text-4xl font-bold text-destructive">
          ⚠️ Merge Conflict Battle
        </h2>
        <p className="font-body text-xl text-muted-foreground text-center">
          When two people edit the same line, Git needs your help
        </p>
        <CodeBlock 
          code={`<<<<<<< HEAD\nMy power is time manipulation\n=======\nMy power is reality bending\n>>>>>>> magic-branch`} 
        />
        <div className="bg-card p-6 rounded-lg border-2 border-destructive/30 w-full">
          <h3 className="font-mystical text-2xl text-primary mb-4">How to Resolve:</h3>
          <ol className="space-y-2 font-body text-lg text-foreground">
            <li>1. Open the conflicted file</li>
            <li>2. Choose which version to keep (or combine)</li>
            <li>3. Remove markers (&lt;&lt;&lt;, ===, &gt;&gt;&gt;)</li>
            <li>4. <code className="text-accent">git add .</code> and commit</li>
          </ol>
        </div>
      </div>
    ),
  },

  // Slide 17 - Time Rift Challenge Intro
  {
    id: 17,
    content: (
      <div className="flex flex-col items-center justify-center gap-12 text-center">
        <div className="relative">
          <div className="absolute inset-0 bg-primary/20 blur-3xl animate-pulse-glow" />
          <Bug className="w-32 h-32 text-primary animate-float" />
        </div>
        <h2 className="font-mystical text-6xl font-bold text-primary text-glow-green">
          ⚔️ The Time Rift Challenge
        </h2>
        <p className="font-body text-3xl text-foreground max-w-4xl">
          Doctor Git detects an unstable code rift!
        </p>
        <p className="font-body text-2xl text-accent">
          Your team must fix it before time collapses 🕐
        </p>
      </div>
    ),
  },

  // Slide 18 - Challenge Rules
  // Slide 18 - Challenge Rules (Updated for Team Git/GitHub Collaboration)
{
  id: 18,
  content: (
    <div className="flex flex-col items-center gap-8 w-full max-w-5xl">
      <h2 className="font-mystical text-4xl font-bold text-primary text-glow-green flex items-center gap-4">
        <Timer className="w-12 h-12" />
        Team Challenge: The Git Multiverse (30 min)
      </h2>

      <div className="bg-card p-6 rounded-lg border-2 border-accent/30 w-full">
        <h3 className="font-mystical text-2xl text-accent mb-4">🎯 Your Mission:</h3>
        <p className="font-body text-lg text-foreground mb-4">
          You and your teammates are explorers in the <span className="text-primary">Git Multiverse</span> 🌌  
          Work together to build your mini-project and prove your Git collaboration powers!
        </p>
        <ul className="space-y-2 font-body text-base text-foreground">
          <li>✅ <b>Step 1:</b> One teammate creates a new GitHub repo named <code className="text-primary">git-challenge-teamX</code> (replace X with your team name).</li>
          <li>✅ <b>Step 2:</b> Add the other two teammates as collaborators.</li>
          <li>✅ <b>Step 3:</b> Clone the repo to your local machines:</li>
          <CodeBlock code={`git clone https://github.com/your-team-account/git-challenge-teamX.git`} />
          <li>✅ <b>Step 4:</b> Divide tasks among 3 members:</li>
          <ul className="pl-6 list-disc">
            <li><span className="text-accent">Member 1:</span> Create <code>greet.cpp</code> — prints “Hello from Team [YourName]!”</li>
            <li><span className="text-accent">Member 2:</span> Create <code>sum.cpp</code> — sums two numbers.</li>
            <li><span className="text-accent">Member 3:</span> Create <code>reverse.cpp</code> — reverses a word.</li>
          </ul>
          <li>✅ <b>Step 5:</b> Each member commits & pushes their file using clear messages.</li>
          <CodeBlock code={`git add .\ngit commit -m "Add greet.cpp by Imene"\ngit push origin main`} />
          <li>✅ <b>Step 6:</b> Ensure all files are in the main branch and working correctly.</li>
          <li>✅ <b>Step 7:</b> Share your repo link with the mentor before time runs out ⏰</li>
        </ul>
      </div>

      {/* Timer Visual */}
      <div className="flex items-center gap-3 bg-accent/10 p-4 rounded-lg border-2 border-accent/30">
        <Timer className="w-8 h-8 text-accent animate-spin-slow" />
        <p className="font-body text-lg text-foreground">⏰ 30 minutes — finish before the portal closes!</p>
      </div>
    </div>
  ),
},


  // Slide 19 - Team Formation
  {
    id: 19,
    content: (
      <div className="flex flex-col items-center gap-8 w-full max-w-4xl">
        <h2 className="font-mystical text-4xl font-bold text-primary text-glow-green">
          👥 Form Your Teams!
        </h2>
        <p className="font-body text-2xl text-muted-foreground text-center">
          Teams of 2-3 people
        </p>
        <div className="grid grid-cols-2 gap-6 w-full mt-6">
          {[
            "Time Fixers ⏰",
            "Quantum Debuggers 🔬",
            "Chrono Coders 🌀",
            "Timeline Defenders 🛡️",
            "Code Sorcerers 🪄",
            "Bug Hunters 🎯",
          ].map((name, i) => (
            <div key={i} className="bg-card p-6 rounded-lg border-2 border-primary/30 glow-mystical text-center">
              <p className="font-mystical text-2xl text-accent">{name}</p>
            </div>
          ))}
        </div>
        <div className="flex items-center gap-4 bg-accent/10 p-6 rounded-lg border-2 border-accent/30 mt-4">
          <Sparkles className="w-10 h-10 text-accent" />
          <p className="font-body text-xl text-foreground">
            Pick a creative team name!
          </p>
        </div>
      </div>
    ),
  },

  // Slide 20 - Timer Start
  {
  id: 20,
  content: (
    <div className="flex flex-col items-center justify-center text-center gap-6">
      <h2 className="text-4xl font-bold text-primary text-glow-green">
        🧑‍💻 Contributors
      </h2>
      <p className="text-xl text-muted-foreground max-w-2xl">
        Meet the sorcerers of the Git Multiverse!  
        Add your name in the <code>contributors.html</code> file.
      </p>
      <a
        href="/contributors.html"
        target="_blank"
        rel="noopener noreferrer"
        className="px-6 py-3 mt-4 bg-primary text-black font-semibold rounded-2xl shadow-md hover:shadow-lg transition-all"
      >
        🌐 Open Contributors Page
      </a>
    </div>
  ),
},


  // Slide 21 - Master of Time
  {
    id: 21,
    content: (
      <div className="flex flex-col items-center justify-center gap-12 text-center">
        <TimeStone size="large" />
        <h2 className="font-mystical text-6xl font-bold text-primary text-glow-green">
          🌠 Master of Time
        </h2>
        <p className="font-body text-3xl text-foreground max-w-4xl">
          Congratulations, Guardians!
        </p>
        <p className="font-body text-2xl text-accent">
          You've mastered Git's Time Stone ✨
        </p>
        <div className="grid grid-cols-3 gap-6 mt-8">
          {[
            { icon: CheckCircle2, text: "Git configured & mastered" },
            { icon: GitCommit, text: "Commits & branches conquered" },
            { icon: Github, text: "GitHub collaboration complete" },
          ].map((item, i) => (
            <div key={i} className="flex flex-col items-center gap-4 p-6 bg-card border-2 border-primary/30 rounded-lg glow-time-stone">
              <item.icon className="w-12 h-12 text-primary" />
              <p className="font-body text-base text-foreground">{item.text}</p>
            </div>
          ))}
        </div>
      </div>
    ),
  },

  // Slide 22 - Recap Quiz
  {
    id: 22,
    content: (
      <div className="flex flex-col items-center gap-8 w-full max-w-4xl">
        <h2 className="font-mystical text-4xl font-bold text-primary text-glow-green">
          🧭 Quick Recap Quiz
        </h2>
        <div className="grid grid-cols-1 gap-6 w-full">
          {[
            { q: "What's a branch?", a: "A parallel timeline to experiment safely" },
            { q: "What does git add do?", a: "Stage changes for the next commit" },
            { q: "What's a Pull Request?", a: "A request to merge your changes" },
            { q: "How do you save a snapshot?", a: "git commit -m 'message'" },
          ].map((item, i) => (
            <div key={i} className="bg-card p-6 rounded-lg border-2 border-accent/30 glow-accent">
              <p className="font-mystical text-xl text-accent mb-3">{item.q}</p>
              <p className="font-body text-lg text-muted-foreground italic">→ {item.a}</p>
            </div>
          ))}
        </div>
      </div>
    ),
  },

  // Slide 23 - Award Titles
  {
    id: 23,
    content: (
      <div className="flex flex-col items-center gap-10 w-full max-w-5xl">
        <h2 className="font-mystical text-5xl font-bold text-primary text-glow-green">
          🏆 Digital Titles Earned
        </h2>
        <div className="grid grid-cols-3 gap-8 w-full">
          {[
            { icon: Clock, title: "⏳ Timekeeper", desc: "Commit Master" },
            { icon: GitBranch, title: "⚡ Branch Master", desc: "Parallel Universe Expert" },
            { icon: GitMerge, title: "💫 Timeline Stabilizer", desc: "Merge Conflict Resolver" },
          ].map((item, i) => (
            <div key={i} className="flex flex-col items-center gap-4 p-8 bg-card border-2 border-accent/30 rounded-lg glow-accent">
              <item.icon className="w-16 h-16 text-primary" />
              <h3 className="font-mystical text-2xl text-accent text-center">{item.title}</h3>
              <p className="font-body text-sm text-muted-foreground text-center">{item.desc}</p>
            </div>
          ))}
        </div>

      </div>
    ),
  },

  // Slide 24 - Resources
  {
    id: 24,
    content: (
      <div className="flex flex-col items-center gap-10 w-full max-w-4xl">
        <h2 className="font-mystical text-5xl font-bold text-primary text-glow-green">
          📚 Continue Your Journey
        </h2>
        <div className="grid grid-cols-1 gap-6 w-full">
          <div className="bg-card p-8 rounded-lg border-2 border-accent/30 glow-accent">
            <h3 className="font-mystical text-2xl text-accent mb-4 flex items-center gap-3">
              <BookOpen className="w-8 h-8" />
              Learning Resources
            </h3>
            <ul className="space-y-3 font-body text-lg text-foreground">
              <li>• <span className="text-primary">git-scm.com/docs</span> — Official Git Documentation</li>
              <li>• <span className="text-primary">lab.github.com</span> — GitHub Learning Lab</li>
              <li>• <span className="text-primary">learngitbranching.js.org</span> — Interactive Tutorial</li>
            </ul>
          </div>
          <div className="bg-card p-8 rounded-lg border-2 border-primary/30 glow-mystical">
            <h3 className="font-mystical text-2xl text-primary mb-4 flex items-center gap-3">
              <Zap className="w-8 h-8" />
              Practice Challenge
            </h3>
            <p className="font-body text-lg text-foreground">
              Create your own repository, experiment with branches, collaborate with friends, and submit your first real Pull Request to an open-source project!
            </p>
          </div>
        </div>
        <div className="bg-gradient-to-r from-primary/20 via-accent/20 to-primary/20 p-8 rounded-lg border-2 border-primary/30 w-full text-center">
          <p className="font-body text-2xl text-foreground italic">
            ✨ May your commits be meaningful and your merges conflict-free ✨
          </p>
        </div>
      </div>
    ),
  },

  // Slide 25 - Final Thank You
  {
    id: 25,
    content: (
      <div className="flex flex-col items-center justify-center gap-12 text-center">
        <TimeStone size="large" />
        <h2 className="font-mystical text-7xl font-bold text-primary text-glow-green">
          Thank You, Time Guardians! 🌀
        </h2>
        <p className="font-body text-3xl text-accent">
          The multiverse is safe... for now
        </p>
        <div className="flex items-center gap-8 mt-8">
          <Github className="w-16 h-16 text-primary" />
          <Terminal className="w-16 h-16 text-accent" />
          <GitBranch className="w-16 h-16 text-primary" />
        </div>
        <p className="font-body text-xl text-muted-foreground max-w-3xl">
          Share your workshop experience on social media with #TimeGuardians #GitMastery
        </p>
      </div>
    ),
  },
];