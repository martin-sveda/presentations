---
layout: center
highlighter: shiki
css: unocss
colorSchema: dark
transition: fade-out
title: "AI adoption beyond demo: Lessons from industrial R&D"
exportFilename: 2026-accelerate-tech-days
download: ./2026-12-02-ai-lessons.pdf
lineNumbers: false
drawings:
  persist: false
mdc: true
clicks: 0
preload: false
glowSeed: 229
routerMode: hash
hideWatermark: true
---


<div translate-x--14 max-w-170>

<h1>
  <strong>AI adoption beyond demo: Lessons from industrial R&D</strong>
</h1>


<div mt-8 text-sm opacity-60>
  Closing the gap between management enthusiasm, impressive individual experiments, and actual engineering-team adoption.
</div>
</div>


---
layout: intro
class: px-24
glowSeed: 205
hideWatermark: true
---

<div flex items-center gap-16 justify-center>
  <ZoomImage src="/msveda.jpg" w-40 h-40 rounded-full object-cover />
  <div flex flex-col gap-2>
    <span font-semibold text-3xl>Martin Sveda</span>
    <span text-lg opacity-70>Engineering Manager — Industrial I/O Firmware</span>
    <div text-sm opacity-60 mt-4 max-w-140>
My roles at Siemens:

- Lead our Brno R&D office, with about 40 engineers working on industrial automation.
- Manage firmware delivery for the ET 200SP project — Siemens’ flagship industrial I/O product.
- Help promote AI adoption in our organization.

I drive technical work rather than write code day-to-day. I need to understand problems fast, turn messy inputs into clear plans, and make data-driven decisions.
</div>
  </div>
</div>



---
layout: two-cols-header
glowSeed: 15
---

# The world I live in: ET 200SP I/O interface module

<span>A device that collects and provides I/O data in industrial automation</span>

::left::

<div mt-2 pr-4>

- HARD real-time requirements
- PROFINET industrial real-time bus
- Complex features to support industrial automation

Tech stack:
- C/C++ in FW dev; Python and C# in test automation
- CI/CD and HILs

The typical learning curve in this complex environment is approximately one year before a senior developer becomes really productive.

</div>

::right::

<div pl-4 mt-2 h-full flex items-start justify-center>

<ZoomImage src="ET200SP-frontal-transparent_small.png" rounded-lg border="2 solid white/10" shadow-lg max-w-full max-h-full />

</div>

<style>
.two-cols-header {
  grid-template-rows: auto minmax(0, 1fr) auto;
}
</style>





---
layout: section
glowSeed: 190
class: py-10
---

# 01 · The GOOD intentions

The road to hell is paved with good intentions

---
layout: two-cols-header
glowSeed: 95
---

# The AI journey begins

::left::

<div mt-4 flex flex-col gap-0>

<div v-click flex gap-4 relative pb-5>
  <div flex flex-col items-center>
    <div w-9 h-9 rounded-full flex items-center justify-center shrink-0 border="2 solid violet-500" bg="violet-800/20">
      <div i-carbon:chat text-violet-300 />
    </div>
    <div w-px flex-1 bg="white/10" />
  </div>
  <div pt-1>
    <div font-bold>The boom of OpenAI ChatGPT</div>
    <div text-sm opacity-70>First encounters with the AI wonderland: chat-only sessions involving Ctrl+C and Ctrl+V.</div>
  </div>
</div>

<div v-click flex gap-4 relative pb-5>
  <div flex flex-col items-center>
    <div w-9 h-9 rounded-full flex items-center justify-center shrink-0 border="2 solid sky-500" bg="sky-800/20">
      <div i-carbon:bullhorn text-sky-300 />
    </div>
    <div w-px flex-1 bg="white/10" />
  </div>
  <div pt-1>
    <div font-bold>Management attention</div>
    <div text-sm opacity-70>Sadly, it was more marketing than real results. But management became excited. AI was seen as the future of development.</div>
  </div>
</div>

<div v-click flex gap-4 relative pb-5>
  <div flex flex-col items-center>
    <div w-9 h-9 rounded-full flex items-center justify-center shrink-0 border="2 solid amber-500" bg="amber-800/20">
      <div i-carbon:chart-column-target text-amber-300 />
    </div>
    <div w-px flex-1 bg="white/10" />
  </div>
  <div pt-1>
    <div font-bold>High expectations were established</div>
    <div text-sm opacity-70>Suddenly, performance-improvement targets were established without a clear definition of what they meant. Performance was not measured before and now we want to increase it by XY %.</div>
  </div>
</div>

<div v-click flex gap-4 relative pb-5>
  <div flex flex-col items-center>
    <div w-9 h-9 rounded-full flex items-center justify-center shrink-0 border="2 solid pink-500" bg="pink-800/20">
      <div i-carbon:warning-alt text-pink-300 />
    </div>
    <div w-px flex-1 bg="white/10" />
  </div>
  <div pt-1>
    <div font-bold>AI hackathons & AI weeks</div>
    <div text-sm opacity-70>AI training, presentations, and expectations were suddenly everywhere. But the results from the first AI weeks were mostly disastrous.</div>
  </div>
</div>


</div>

::right::

<div mt-4 flex flex-col gap-0>


<div v-click flex gap-4 relative pb-5>
  <div flex flex-col items-center>
    <div w-9 h-9 rounded-full flex items-center justify-center shrink-0 border="2 solid violet-500" bg="violet-800/20">
      <div i-carbon:repeat text-violet-300 />
    </div>
  </div>
  <div pt-1>
    <div font-bold>AI remained the dominant narrative for management</div>
    <div text-sm opacity-70>Performance improvements and savings were discussed at every opportunity. It was all about riding the AI wave.</div>
  </div>
</div>

<div v-click flex gap-4 relative justify-center pl-13>
  <div flex flex-col items-center>
     <ZoomImage src="jensen-roland.jpg" rounded-lg border="2 solid white/10" shadow-lg w-64 h-auto/>
  </div>
</div>

</div>


---
layout: two-cols-header
layoutClass: py-10
glowSeed: 42
---

# Here comes the excitement

When managers are off the leash

::left::

<div mt-4 flex flex-col gap-0>


<div v-click flex gap-4 relative pb-5>
  <div flex flex-col items-center>
    <div w-9 h-9 rounded-full flex items-center justify-center shrink-0 border="2 solid violet-500" bg="violet-800/20">
      <div i-carbon:machine-learning-model text-violet-300 />
    </div>
    <div w-px flex-1 bg="white/10" />
  </div>
  <div pt-1>
    <div>New models on the block</div>
  </div>
</div>

<div v-click flex gap-4 relative pb-5>
  <div flex flex-col items-center>
    <div w-9 h-9 rounded-full flex items-center justify-center shrink-0 border="2 solid sky-500" bg="sky-800/20">
      <div i-carbon:terminal text-sky-300 />
    </div>
    <div w-px flex-1 bg="white/10" />
  </div>
  <div pt-1>
    <div>All those fancy /commands and context</div>
  </div>
</div>


<div v-click flex gap-4 relative pb-5>
  <div flex flex-col items-center>
    <div w-9 h-9 rounded-full flex items-center justify-center shrink-0 border="2 solid amber-500" bg="amber-800/20">
      <div i-carbon:magic-wand text-amber-300 />
    </div>
  </div>
  <div pt-1>
    <div>As managers, we started doing impressive things we previously had no time for.</div>
  </div>
</div>

<div v-click flex gap-4 relative pb-5>
  <div flex flex-col items-center>
    <div w-9 h-9 rounded-full flex items-center justify-center shrink-0 border="2 solid emerald-500" bg="emerald-800/20">
      <div i-carbon:screen text-emerald-300 />
    </div>
  </div>
  <div pt-1>
    <div>We showed the team what we built. And we expected them to see the same opportunity we saw.</div>
  </div>
</div>


<div v-click flex gap-4 relative pb-4>
  <div flex flex-col items-center>
    <div w-9 h-9 rounded-full flex items-center justify-center shrink-0 border="2 solid pink-500" bg="pink-800/20">
      <div i-carbon:chat text-pink-300 />
    </div>
  </div>
  <div pt-1>
    <div font-bold>But the response was...</div>
    <div text-sm opacity-70>These are scripts, applications, and management tasks. Not an embedded software with hard real-time requirements. Your examples do not prove that this will help us.</div>
  </div>
</div>

<!--
  <div v-click rounded-lg overflow-hidden mt-0 style="border:2px solid var(--status-bad);background:rgba(198,40,59,.2)">
    <div px-4 py-2 flex items-center style="background:rgba(198,40,59,.2)">
      <div i-carbon:document text-xl mr-2 style="color:var(--status-bad)" />
      <span font-bold>But the response was...</span>
    </div>
    <div px-2 py-3 text-sm>
      These are scripts, applications, and management tasks. Not an embedded software with hard real-time requirements. Your examples do not prove that this will help us.
    </div>
  </div>
-->

</div>

::right::

<div mt-4 flex flex-col gap-0 m-8>

<script setup lang="ts">
import CopilotChatReplay from './components/copilot-chat/CopilotChatReplay.vue'
import session from './components/copilot-chat/sessions/firmware-review-demo.json'
</script>

<CopilotChatReplay
  :sessions="[session]"
  theme="dark"
  style="height: 350px"
/>

</div>


---
glowSeed: 140
---

# Show it the hard way

<PromptBubble label="Employee feedback" pt-5>
“The teams said our examples did not address their work. And instead of listening carefully, we did what enthusiastic former programmers do: we decided to <b>impress them even more.</b>”
</PromptBubble>


<div flex gap-4 relative pt-15 pb-5>
  <div flex flex-col items-center>
    <div w-9 h-9 rounded-full flex items-center justify-center shrink-0 border="2 solid violet-500" bg="violet-800/20">
      <div i-carbon:chat text-violet-300 />
    </div>
  </div>
  <div pt-1>
    We answered a question about relevance with an <b>**ABSURD**</b> demonstration of capability
    <div text-sm opacity-70>
 
- Run our entire codebase in a virtual environment? Overnight!
- Rewrite our TCP/IP stack from C to Rust? Overnight. This is fun!
- Fix a bug the team has been investigating for a week? Look, I found it and fixed it for you. Overnight!
</div>
  </div>
</div>



---
class: py-10
glowSeed: 175
---

#  The CRUEL lessons

<div mt-8 flex flex-col gap-0 max-w-220>

<div v-click flex gap-4 relative pb-10>
  <div flex flex-col items-center>
    <div w-9 h-9 rounded-full flex items-center justify-center shrink-0 border="2 solid pink-500" bg="pink-800/20">
      <div i-carbon:hearing text-pink-300 />
    </div>
    <div w-px flex-1 bg="white/10" />
  </div>
  <div pt-1>
    <div font-bold>We intended to inspire people</div>
    <div text-sm opacity-70>We made them feel that we were dismissing the difficulty of their work.</div>
  </div>
</div>

<div v-click flex gap-4 relative pb-10>
  <div flex flex-col items-center>
    <div w-9 h-9 rounded-full flex items-center justify-center shrink-0 border="2 solid amber-500" bg="amber-800/20">
      <div i-carbon:chat text-amber-300 />
    </div>
    <div w-px flex-1 bg="white/10" />
  </div>
  <div pt-1>
    <div font-bold>Their question was: ‘How does this help us deliver our product?’</div>
    <div text-sm opacity-70>Our answer was: ‘Look what else we can generate!’</div>
  </div>
</div>


<div v-click flex gap-4 relative pb-10>
  <div flex flex-col items-center>
    <div w-9 h-9 rounded-full flex items-center justify-center shrink-0 border="2 solid sky-500" bg="sky-800/20">
      <div i-carbon:roadmap text-sky-300 />
    </div>
  </div>
  <div pt-1>
    <div font-bold>The ultimate question we faced</div>
    <div text-sm opacity-70>How should we move from individual excitement to useful change in an engineering team?</div>
  </div>
</div>

</div>



---
layout: section
glowSeed: 190
class: py-10
---

# 02 · Hard Reset

Let's pretend the first time never happened


---
layout: two-cols-header
glowSeed: 80
---

# We made AI part of professional competence

Impressive examples were not enough. We needed to help people learn to work with AI.

::left::

<div mt-4 flex flex-col gap-0>

<div v-click flex gap-4 relative pb-5>
  <div flex flex-col items-center>
    <div w-9 h-9 rounded-full flex items-center justify-center shrink-0 border="2 solid violet-500" bg="violet-800/20">
      <div i-carbon:compass text-violet-300 />
    </div>
    <div w-px flex-1 bg="white/10" />
  </div>
  <div pt-1>
    <div font-bold>Task Framing</div>
    <div text-sm opacity-70>Define the goal, boundaries, constraints, and expected result.</div>
  </div>
</div>

<div v-click flex gap-4 relative pb-5>
  <div flex flex-col items-center>
    <div w-9 h-9 rounded-full flex items-center justify-center shrink-0 border="2 solid sky-500" bg="sky-800/20">
      <div i-carbon:data-structured text-sky-300 />
    </div>
    <div w-px flex-1 bg="white/10" />
  </div>
  <div pt-1>
    <div font-bold>Context Engineering</div>
    <div text-sm opacity-70>Provide relevant, structured, approved information.</div>
  </div>
</div>


<div v-click flex gap-4 relative pb-5>
  <div flex flex-col items-center>
    <div w-9 h-9 rounded-full flex items-center justify-center shrink-0 border="2 solid emerald-500" bg="emerald-800/20">
      <div i-carbon:tool-kit text-emerald-300 />
    </div>
    <div w-px flex-1 bg="white/10" />
  </div>
  <div pt-1>
    <div font-bold>Agent Enablement</div>
    <div text-sm opacity-70>Prepare tools, skills, prompts, and instructions.</div>
  </div>
</div>


<div v-click flex gap-4 relative pb-5>
  <div flex flex-col items-center>
    <div w-9 h-9 rounded-full flex items-center justify-center shrink-0 border="2 solid amber-500" bg="amber-800/20">
      <div i-carbon:user-role text-amber-300 />
    </div>
    <div w-px flex-1 bg="white/10" />
  </div>
  <div pt-1>
    <div font-bold>Autonomy Judgment</div>
    <div text-sm opacity-70>Decide what AI may do alone and where human control is needed.</div>
  </div>
</div>

</div>

::right::

<div mt-4 flex flex-col gap-0>


<div v-click flex gap-4 relative pb-5>
  <div flex flex-col items-center>
    <div w-9 h-9 rounded-full flex items-center justify-center shrink-0 border="2 solid emerald-500" bg="emerald-800/20">
      <div i-carbon:list-checked text-emerald-300 />
    </div>
    <div w-px flex-1 bg="white/10" />
  </div>
  <div pt-1>
    <div font-bold>Verification & Evals</div>
    <div text-sm opacity-70>Check correctness and quality against real requirements.</div>
  </div>
</div>


<div v-click flex gap-4 relative pb-5>
  <div flex flex-col items-center>
    <div w-9 h-9 rounded-full flex items-center justify-center shrink-0 border="2 solid violet-500" bg="violet-800/20">
      <div i-carbon:flow text-violet-300 />
    </div>
    <div w-px flex-1 bg="white/10" />
  </div>
  <div pt-1>
    <div font-bold>Orchestration</div>
    <div text-sm opacity-70>Connect steps into a controlled, repeatable workflow.</div>
  </div>
</div>


<div v-click flex gap-4 relative pb-5>
  <div flex flex-col items-center>
    <div w-9 h-9 rounded-full flex items-center justify-center shrink-0 border="2 solid sky-500" bg="sky-800/20">
      <div i-carbon:save text-sky-300 />
    </div>
  </div>
  <div pt-1>
    <div font-bold>Reliability & State</div>
    <div text-sm opacity-70>Preserve progress, decisions, and recoverability.</div>
  </div>
</div>

  <div v-click rounded-lg overflow-hidden mt-4 style="border:2px solid var(--status-bad);background:rgba(198,40,59,.2)">
    <div px-4 py-2 flex items-center style="background:rgba(198,40,59,.2)">
      <div i-carbon:document text-xl mr-2 style="color:var(--status-bad)" />
      <span font-bold>We named the skills. We hadn’t connected them to the work.</span>
    </div>
    <div px-4 py-3 text-sm>
      Our competence model left one question unanswered: <em>Which task on my desk would actually benefit from AI?</em>
    </div>
  </div>

</div>


---
layout: two-cols-header
glowSeed: 15
---

# Learning needs a real task

Learning is supported practice on real work, not just access to courses.

<div mt-4 />

<div flex justify-center mt-12>
  <div
    v-motion
    :initial="{ opacity: 0, y: 40 }"
    :enter="{ opacity: 1, y: 0, transition: { duration: 600 } }"
    grid grid-cols-3 gap-4 w-full text-sm
  >
    <div
      v-click="1"
      border="2 solid amber-500" bg="amber-800/20"
      rounded-lg overflow-hidden transition-all duration-500
      :class="$clicks === 5 ? 'opacity-40' : ''"
    >
      <div bg="amber-800/20" px-4 py-3 flex items-center>
        <div i-carbon:idea text-3xl mr-3 />
        <span font-bold>Real project need</span>
      </div>
      <div px-4 py-3 flex flex-col gap-2>
        <div flex items-center gap-2>
          <div i-carbon:checkmark-outline style="color:var(--status-good)" />
          <span>One competence</span>
        </div>
        <div flex items-center gap-2>
          <div i-carbon:checkmark-outline style="color:var(--status-good)" />
          <span>One habit</span>
        </div>
        <div flex items-center gap-2>
          <div i-carbon:checkmark-outline style="color:var(--status-good)" />
          <span>One real task</span>
        </div>
        <div flex items-center gap-2>
          <div i-carbon:checkmark-outline style="color:var(--status-good)" />
          <span>Clear evidence</span>
        </div>
        <div flex items-center gap-2>
          <div i-carbon:checkmark-outline style="color:var(--status-good)" />
          <span>The support needed</span>
        </div>
      </div>
    </div>
    <div
      v-click="3"
      border="2 solid pink-500" bg="pink-800/20"
      rounded-lg overflow-hidden transition-all duration-500
      :class="$clicks === 5 ? 'opacity-40' : ''"
      mt-10
    >
      <div bg="pink-800/20" px-4 py-3 flex items-center>
        <div i-carbon:3rd-party-connected text-3xl mr-3 />
        <span font-bold>Connect responsibilities</span>
      </div>
      <div px-4 py-3 flex flex-col gap-2>
        <div flex items-center gap-2>
          <div i-carbon:checkmark-outline style="color:var(--status-good)" />
          <span>Project leader</span>
        </div>
        <div flex items-center gap-2>
          <div i-carbon:checkmark-outline style="color:var(--status-good)" />
          <span>Employee and team leader</span>
        </div>
        <div flex items-center gap-2>
          <div i-carbon:checkmark-outline style="color:var(--status-good)" />
          <span>Employee</span>
        </div>
      </div>
    </div>
    <div
      v-click="2"
      border="2 solid sky-500" bg="sky-800/20"
      rounded-lg overflow-hidden transition-all duration-500
      :class="$clicks === 5 ? 'opacity-40' : ''"
    >
      <div bg="sky-800/20" px-4 py-3 flex items-center>
        <div i-carbon:user-feedback text-3xl mr-3 />
        <span font-bold>Make room for learning and review</span>
      </div>
      <div px-4 py-3 flex flex-col gap-2>
        <div flex items-center gap-2>
          <div i-carbon:checkmark-outline style="color:var(--status-good)" />
          <span>Value</span>
        </div>
        <div flex items-center gap-2>
          <div i-carbon:checkmark-outline style="color:var(--status-good)" />
          <span>Quality</span>
        </div>
        <div flex items-center gap-2>
          <div i-carbon:checkmark-outline style="color:var(--status-good)" />
          <span>Learning</span>
        </div>
        <div flex items-center gap-2>
          <div i-carbon:checkmark-outline style="color:var(--status-good)" />
          <span>Capacity</span>
        </div>
      </div>
    </div>
  </div>
</div>

<div
  v-click="4"
  mt-4 transition-all duration-500
  :class="$clicks < 4 ? 'opacity-0 scale-95' : 'opacity-100 scale-100'"
>
  <div flex items-center justify-center>
    <div relative>
      <div
        border="2 solid emerald-500" bg="emerald-800/20"
        rounded-lg p-4 w-full
      >
        <div text-center font-bold text-xl mb-3>Learning needs a relevant project purpose, focused practice, time and support, and evidence discussed in a Grow talk.</div>
      </div>
    </div>
  </div>
</div>




---
layout: two-cols-header
layoutClass: py-10
glowSeed: 96
---

# Get inspAIred - Learning from each other

How do we make useful experience available beyond the person who discovered it?

::left::

<div mt-4 flex flex-col gap-0>


<div flex gap-4 relative pb-5>
  <div flex flex-col items-center>
    <div w-9 h-9 rounded-full flex items-center justify-center shrink-0 border="2 solid violet-500" bg="violet-800/20">
      <div i-carbon:idea text-violet-300 />
    </div>
    <div w-px flex-1 bg="white/10" />
  </div>
  <div pt-1>
    <div>Present AI ideas and approaches (don't focus on the result)</div>
  </div>
</div>

<div v-click flex gap-4 relative pb-5>
  <div flex flex-col items-center>
    <div w-9 h-9 rounded-full flex items-center justify-center shrink-0 border="2 solid sky-500" bg="sky-800/20">
      <div i-carbon:chat text-sky-300 />
    </div>
    <div w-px flex-1 bg="white/10" />
  </div>
  <div pt-1>
    <div>Others can ask questions and discuss the approach</div>
  </div>
</div>


<div v-click flex gap-4 relative pb-5>
  <div flex flex-col items-center>
    <div w-9 h-9 rounded-full flex items-center justify-center shrink-0 border="2 solid emerald-500" bg="emerald-800/20">
      <div i-carbon:folder-shared text-emerald-300 />
    </div>
    <div w-px flex-1 bg="white/10" />
  </div>
  <div pt-1>
    <div>Connect this sharing with our common repository of reusable agents, skills, prompts, and MCP integrations</div>
  </div>
</div>

<div v-click flex gap-4 relative pb-5>
  <div flex flex-col items-center>
    <div w-9 h-9 rounded-full flex items-center justify-center shrink-0 border="2 solid amber-500" bg="amber-800/20">
      <div i-carbon:compass text-amber-300 />
    </div>
  </div>
  <div pt-1>
    <div>Make individual discoveries available for others to explore and adapt</div>
  </div>
</div>



</div>

::right::

<div mt-4 flex flex-col gap-0 m-8>

<div flex gap-4 relative justify-center pl-13>
  <div flex flex-col items-center>
     <ZoomImage src="get-inspaired.jpg" rounded-lg border="2 solid white/10" shadow-lg h-auto/>
  </div>
</div>


</div>



---
layout: two-cols-header
layoutClass: py-10
glowSeed: 130
---

# AI Ambassadors - help closer to the work

Who helps people move from an interesting idea to applying it themselves?


::left::

<div mt-4 flex flex-col gap-0>


<div flex gap-4 relative pb-5>
  <div flex flex-col items-center>
    <div w-9 h-9 rounded-full flex items-center justify-center shrink-0 border="2 solid amber-500" bg="amber-800/20">
      <div i-carbon:collaborate text-amber-300 />
    </div>
    <div w-px flex-1 bg="white/10" />
  </div>
  <div pt-1>
    <div>Enthusiastic practitioners providing AI help and guidance</div>
  </div>
</div>

<div v-click flex gap-4 relative pb-5>
  <div flex flex-col items-center>
    <div w-9 h-9 rounded-full flex items-center justify-center shrink-0 border="2 solid sky-500" bg="sky-800/20">
      <div i-carbon:headset text-sky-300 />
    </div>
    <div w-px flex-1 bg="white/10" />
  </div>
  <div pt-1>
    <div>A human support layer alongside courses, learning paths, and tools</div>
  </div>
</div>


<div v-click flex gap-4 relative pb-5>
  <div flex flex-col items-center>
    <div w-9 h-9 rounded-full flex items-center justify-center shrink-0 border="2 solid emerald-500" bg="emerald-800/20">
      <div i-carbon:connect text-emerald-300 />
    </div>
    <div w-px flex-1 bg="white/10" />
  </div>
  <div pt-1>
    <div>Help colleagues connect AI approaches to their own tasks and constraints</div>
  </div>
</div>

<PromptBubble v-click label="" color="amber" pt-5>
People need someone to turn to, not just something to watch or read.
</PromptBubble>


</div>

::right::

<div mt-4 flex flex-col gap-0 m-8>

<div flex gap-4 relative justify-center pl-13>
  <div flex flex-col items-center>
     <ZoomImage src="get-inspaired.jpg" rounded-lg border="2 solid white/10" shadow-lg h-auto/>
  </div>
</div>


</div>



---
layout: two-cols-header
layoutClass: py-10
glowSeed: 130
---

# Coachee - private feedback loop

How can people see what to improve in the way they work with AI?


::left::

<div mt-4 flex flex-col gap-0>


<div flex gap-4 relative pb-5>
  <div flex flex-col items-center>
    <div w-9 h-9 rounded-full flex items-center justify-center shrink-0 border="2 solid violet-500" bg="violet-800/20">
      <div i-carbon:fork text-violet-300 />
    </div>
    <div w-px flex-1 bg="white/10" />
  </div>
  <div pt-1>
    <div>Our internal fork of Microsoft's AI Engineering Coach with MANY improvements</div>
  </div>
</div>

<div v-click flex gap-4 relative pb-5>
  <div flex flex-col items-center>
    <div w-9 h-9 rounded-full flex items-center justify-center shrink-0 border="2 solid emerald-500" bg="emerald-800/20">
      <div i-carbon:renew text-emerald-300 />
    </div>
    <div w-px flex-1 bg="white/10" />
  </div>
  <div pt-1>
    <div>Observe habits, reflect, try one improvement, optionally share</div>
  </div>
</div>


<div v-click flex gap-4 relative pb-5>
  <div flex flex-col items-center>
    <div w-9 h-9 rounded-full flex items-center justify-center shrink-0 border="2 solid sky-500" bg="sky-800/20">
      <div i-carbon:locked text-sky-300 />
    </div>
    <div w-px flex-1 bg="white/10" />
  </div>
  <div pt-1>
    <div>Core analytics stay local. Sharing is your choice.</div>
  </div>
</div>

<PromptBubble v-click label="" pt-5>
A mirror for how we work with AI, not a scoreboard for people.
</PromptBubble>


</div>

::right::

<div mt-4 flex flex-col gap-0 m-8>

<div flex gap-4 relative justify-center>
  <div flex flex-col items-center>
     <ZoomImage src="coachee-1.png" rounded-lg border="2 solid white/10" shadow-lg h-auto/>
  </div>
</div>


</div>

<!--
We adapted Microsoft's open-source AI Engineering Coach into our internal
Coachee fork, adding learning, effectiveness, and competence-related features.
It is not an official Siemens product.

The reflection loop is Observe -> Reflect -> Improve -> optionally Share.
Review local sessions for context use, review behaviour, and repeated patterns.
Choose one useful finding and try a concrete action: better context, stronger
checks, fewer open threads, or a reusable skill. Share the method if useful;
private session data does not need to be shared.

The learning area connects Updates, Develop, Practice, and Progress.
Reading alone does not change an observed competence stage; later work
provides the evidence. Adoption levels and competence stages are indicative
guidance, not organizational role assessments.

Anti-patterns, context health, and signals of intent, validation, review,
and closure are heuristics, not proof of thorough review or engineering
correctness. Coachee is not a performance or mental-health rating.

Core analytics stay local, but not every feature is offline: optional
AI-assisted features use the configured model provider, and learning
discovery makes network requests. Sharing remains the employee's choice.
-->


---
layoutClass: py-10
glowSeed: 150
---

# Coachee - live demo

How can people see what to improve in the way they work with AI?

<div mt-4 flex flex-col gap-0 m-8>

<div grid grid-cols-3 gap-4>
  <div flex flex-col items-center>
     <ZoomImage src="coachee-2.png" rounded-lg border="2 solid white/10" shadow-lg max-w-full h-auto/>
  </div>
  <div flex flex-col items-center>
     <ZoomImage src="coachee-3.png" rounded-lg border="2 solid white/10" shadow-lg max-w-full h-auto/>
  </div>
  <div flex flex-col items-center>
     <ZoomImage src="coachee-5.jpeg" rounded-lg border="2 solid white/10" shadow-lg max-w-full h-auto/>
  </div>
</div>


</div>




---
layout: two-cols-header
layoutClass: py-10
glowSeed: 130
---

# From learning AI to delivering better work

<div mt-12 grid h-62 items-center style="grid-template-columns: minmax(0, 1fr) 72px minmax(0, 1.18fr) 96px minmax(0, 1.12fr)">
  <div grid grid-rows-2 h-full items-center>
    <div flex items-center gap-3>
      <div flex items-center justify-center w-11 h-11 shrink-0 rounded-xl bg="sky-800/20" text-sky-300>
        <div i-carbon:chip text-2xl />
      </div>
      <div>
        <div text-lg font-bold text-sky-300>What AI can do</div>
        <div text-sm opacity-80>Capabilities and limits</div>
      </div>
    </div>
    <div flex items-center gap-3>
      <div flex items-center justify-center w-11 h-11 shrink-0 rounded-xl bg="amber-800/20" text-amber-300>
        <div i-carbon:flag text-2xl />
      </div>
      <div>
        <div text-lg font-bold text-amber-300>Real project pain points</div>
        <div text-sm opacity-80>Actual tasks and priorities</div>
      </div>
    </div>
  </div>

  <svg v-click="1" class="h-full w-full" viewBox="0 0 72 248" aria-hidden="true" fill="none" stroke-width="2.5">
    <path d="M4 62 H17 C41 62 37 124 65 124 H72" stroke="#0ea5e9" />
    <path d="M4 186 H17 C41 186 37 124 65 124 H72" stroke="#f59e0b" />
    <circle cx="4" cy="62" r="3.5" fill="#0ea5e9" />
    <circle cx="4" cy="186" r="3.5" fill="#f59e0b" />
  </svg>

  <div v-click="1" rounded-2xl px-3 py-6 text-center style="border:1px solid var(--siemens-bright-petrol);background:linear-gradient(to bottom right,rgba(0,113,111,.2),black);box-shadow:0 0 34px rgba(0,204,204,.3)">
    <div i-carbon:user-role mx-auto text-3xl style="color:var(--siemens-bright-petrol)" />
    <div mt-2 text-2xl leading-tight font-bold>Project managers</div>
    <div mt-2 text-sm style="color:var(--siemens-bright-petrol)">Pick the right work.<br />Set expectations with the team.</div>
  </div>

  <svg v-click="2" class="h-full w-full" viewBox="0 0 96 248" aria-hidden="true" fill="none" stroke-width="2.5">
    <path d="M0 124 H17 C44 124 48 31 85 31 H92" stroke="#f59e0b" />
    <path d="M0 124 H17 C44 124 48 93 85 93 H92" stroke="#10b981" />
    <path d="M0 124 H17 C44 124 48 155 85 155 H92" stroke="#0ea5e9" />
    <path d="M0 124 H17 C44 124 48 217 85 217 H92" stroke="#ec4899" />
    <path d="M0 124 H17" stroke="var(--siemens-bright-petrol)" />
    <circle cx="17" cy="124" r="4" fill="var(--siemens-bright-petrol)" />
    <circle cx="92" cy="31" r="3.5" fill="#f59e0b" />
    <circle cx="92" cy="93" r="3.5" fill="#10b981" />
    <circle cx="92" cy="155" r="3.5" fill="#0ea5e9" />
    <circle cx="92" cy="217" r="3.5" fill="#ec4899" />
  </svg>

  <div v-click="2" relative pl-3 grid grid-rows-4 h-full items-center>
    <div absolute bottom-full left-3 mb-1 text-xs uppercase tracking-wide text="white/70">What could improve?</div>
    <div flex items-center gap-3 text-amber-300>
      <span i-carbon:timer shrink-0 text-2xl />
      <span text-lg font-bold>Faster turnaround</span>
    </div>
    <div flex items-center gap-3 text-emerald-300>
      <span i-carbon:list-checked shrink-0 text-2xl />
      <span text-lg font-bold>Stronger verification</span>
    </div>
    <div flex items-center gap-3 text-sky-300>
      <span i-carbon:template shrink-0 text-2xl />
      <span text-lg font-bold>More viable designs</span>
    </div>
    <div flex items-center gap-3 text-pink-300>
      <span i-carbon:compare shrink-0 text-2xl />
      <span text-lg font-bold>Clearer trade-offs</span>
    </div>
  </div>
</div>

<PromptBubble v-click="3" label="Takeaway" color="amber" mt-6>
Set expectations for the work, not for how often people use AI.
</PromptBubble>

<!--
We defined what people should learn and supported them with training, peer
sharing, and feedback. We still needed to connect those skills to project needs.
When we discussed a shared code-review agent, we found ourselves asking whether
the same rules made sense for every task.

Project managers know the real tasks, priorities, and pain points. When they
understand what AI can and cannot do, they can identify work worth trying it on
and set clearer expectations with the team: faster turnaround, stronger
verification, more viable design options, or clearer comparisons. Agree on what
would count as an improvement and how to check it. These are targets to test,
not gains to assume. The team still chooses the method and owns the quality.
-->


---
layout: two-cols-header
layoutClass: py-10
glowSeed: 130
---

# We assess projects, not prompt counts

How do we know whether individual AI experiments are becoming useful team practice?




---
layout: section
glowSeed: 190
class: py-10
---

# 03 · Personal lessons

What your managers will (probably) never tell you



---
layoutClass: py-10
glowSeed: 130
---

# Speed of coding is not a problem

<DeliveryFlowPipeline />


---
layout: default
class: px-12 py-9
glowSeed: 130
clicks: 4
---

# Polished does not mean correct

<div class="polished-story" :class="{ 'polished-reviewed': $clicks >= 3, 'polished-concluded': $clicks >= 4 }">
  <div class="polished-board">
    <div class="polished-card polished-request">
      <div class="polished-label">Your request</div>
      <div class="polished-prompt">“Make this firmware<br>code faster.”</div>
      <div v-click="2" class="polished-constraints">
        <div class="polished-label">What I didn't mention</div>
        <div class="polished-spec"><span>01</span> No dynamic allocation permitted</div>
        <div class="polished-spec"><span>02</span> Hard real-time deadline</div>
        <div class="polished-spec"><span>03</span> Tight RAM budget</div>
      </div>
    </div>
    <div v-click="1" class="polished-arrow" aria-label="Sent to AI">
      <span>AI</span>
      <div i-carbon:arrow-right text-4xl />
    </div>
    <div v-click="1" class="polished-card polished-result">
      <div class="polished-sticker">Looks mergeable!</div>
      <div class="polished-label">AI-generated solution</div>
      <div class="polished-solution">Added a lookup cache<br>backed by heap memory.</div>
      <div class="polished-benchmark"><span i-carbon:checkmark /> Faster on the benchmark</div>
      <div v-click="3" class="polished-review">
        <div><span i-carbon:close /> Heap allocation prohibited</div>
        <div><span i-carbon:help /> Worst-case timing unproven</div>
        <div><span i-carbon:help /> RAM budget not checked</div>
        <div class="polished-verdict">Not acceptable as delivered.</div>
      </div>
    </div>
  </div>
  <div v-click="4" class="polished-takeaway">
    <div>AI amplifies your specification. <strong>Including its gaps.</strong></div>
    <div class="polished-footnote">Data + context + goal + constraints → better starting point. Verification still required.</div>
  </div>
</div>

<style>
.polished-story {
  margin-top: 24px;
}
.polished-board {
  display: grid;
  grid-template-columns: 1fr 60px 1.08fr;
  gap: 16px;
  height: 306px;
  transition: opacity 400ms ease;
}
.polished-card {
  position: relative;
  padding: 22px;
  border: 1px solid rgba(255, 255, 255, .1);
  border-radius: 16px;
  background: rgba(255, 255, 255, .1);
}
.polished-label {
  margin-bottom: 14px;
  color: rgba(255, 255, 255, .7);
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.12em;
  text-transform: uppercase;
}
.polished-prompt,
.polished-solution {
  font-size: 23px;
  line-height: 1.35;
}
.polished-constraints {
  margin-top: 24px;
  padding-top: 17px;
  border-top: 1px dashed rgba(236, 72, 153, .35);
}
.polished-constraints .polished-label {
  margin-bottom: 12px;
  color: #f9a8d4;
}
.polished-spec {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-top: 10px;
  font-size: 14px;
}
.polished-spec > span {
  color: #f9a8d4;
  font-size: 10px;
  font-family: monospace;
}
.polished-arrow {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding-top: 66px;
  color: var(--siemens-bright-petrol);
  font-size: 12px;
  letter-spacing: 0.12em;
}
.polished-result {
  border-color: rgba(0, 204, 204, .35);
  background: rgba(0, 204, 204, .08);
  transition: border-color 400ms ease, background 400ms ease;
}
.polished-sticker {
  position: absolute;
  top: -13px;
  right: 14px;
  padding: 5px 11px;
  border: 1px solid rgba(0, 204, 204, .5);
  border-radius: 6px;
  background: var(--siemens-deep-blue);
  color: var(--siemens-bright-petrol);
  font-size: 12px;
  font-weight: 600;
  transform: rotate(5deg);
}
.polished-benchmark {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  margin-top: 15px;
  padding: 5px 9px;
  border-radius: 6px;
  background: rgba(0, 204, 204, .1);
  color: #7dd3fc;
  font-size: 13px;
  transition: opacity 400ms ease;
}
.polished-review {
  margin-top: 16px;
  font-size: 14px;
  line-height: 1.5;
}
.polished-review > div {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-top: 5px;
}
.polished-review span {
  flex-shrink: 0;
  color: #f9a8d4;
}
.polished-review .polished-verdict {
  margin-top: 12px;
  color: #f9a8d4;
  font-size: 17px;
  font-weight: 700;
}
.polished-reviewed .polished-result {
  border-color: rgba(236, 72, 153, .4);
  background: rgba(157, 23, 77, .2);
}
.polished-reviewed .polished-benchmark {
  opacity: 0.45;
}
.polished-reviewed .polished-sticker {
  border-color: rgba(236, 72, 153, .5);
  background: rgba(157, 23, 77, .2);
  color: #f9a8d4;
  text-decoration: line-through;
  text-decoration-thickness: 2px;
}
.polished-concluded .polished-board {
  opacity: 0.55;
}
.polished-takeaway {
  margin-top: 21px;
  text-align: center;
  font-size: 23px;
}
.polished-takeaway strong {
  color: var(--siemens-bright-green);
}
.polished-footnote {
  margin-top: 8px;
  color: rgba(255, 255, 255, .7);
  font-size: 12px;
}
</style>

<!--
Start: Let's give AI a simple engineering task.
[click] The benchmark improves. Nice explanation. Convincing result.
[click] Except this is our firmware. Those constraints were obvious - to me.
[click] It optimized what I asked for. It didn't establish what our product requires.
The benchmark does not prove worst-case timing; we are not claiming a measured deadline miss.
[click] We gave it an incomplete problem and got a polished answer to an incomplete problem.
Good inputs improve the starting point. They do not remove our responsibility to verify.
-->

---
layout: default
class: px-12 py-9
glowSeed: 130
clicks: 3
---

# AI is an amplifier. Not an authority.

<div class="judgement-summary">
  <div class="judgement-premise">
    <div class="judgement-quote">Garbage in, garbage out...</div>
    <div class="judgement-caveat">But good input does not guarantee a correct result.</div>
  </div>
  <div class="judgement-checks">
    <div v-click="1" class="judgement-check">
      <div class="judgement-step"><span>01</span> Before generation</div>
      <div class="judgement-heading">Frame the problem</div>
      <div class="judgement-detail">Provide useful data, context,<br>a clear goal and constraints.</div>
    </div>
    <div v-click="2" class="judgement-check">
      <div class="judgement-step"><span>02</span> Before acceptance</div>
      <div class="judgement-heading">Challenge the answer</div>
      <div class="judgement-detail">Question assumptions.<br>Understand system consequences.</div>
    </div>
    <div v-click="3" class="judgement-check judgement-verification">
      <div class="judgement-step"><span>03</span> Before delivery</div>
      <div class="judgement-heading">Verify the result</div>
      <div class="judgement-detail">Review and test against<br>real product requirements.</div>
    </div>
  </div>
  <div v-click="3" class="judgement-ownership">
    <div>AI can amplify my ideas. <span>And my mistakes.</span></div>
    <strong>I remain responsible for what I accept and deliver.</strong>
  </div>
</div>

<style>
.judgement-summary {
  margin-top: 27px;
}
.judgement-premise {
  padding-left: 18px;
  border-left: 3px solid #f9a8d4;
}
.judgement-quote {
  color: #f9a8d4;
  font-size: 30px;
  font-weight: 600;
  line-height: 1.3;
}
.judgement-caveat {
  margin-top: 9px;
  color: #ffffffb3;
  font-size: 17px;
}
.judgement-checks {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 16px;
  margin-top: 28px;
}
.judgement-check {
  padding: 21px 18px;
  border: 1px solid rgba(255, 255, 255, .1);
  border-radius: 14px;
  background: rgba(255, 255, 255, .1);
}
.judgement-step {
  display: flex;
  align-items: center;
  gap: 9px;
  color: rgba(255, 255, 255, .7);
  font-size: 10px;
  letter-spacing: 0.06em;
  text-transform: uppercase;
}
.judgement-step span {
  color: var(--siemens-bright-petrol);
  font-family: monospace;
  font-size: 13px;
}
.judgement-heading {
  margin-top: 17px;
  font-size: 20px;
  font-weight: 600;
}
.judgement-detail {
  margin-top: 10px;
  color: #ffffffb3;
  font-size: 14px;
  line-height: 1.6;
}
.judgement-verification {
  border-color: rgba(0, 255, 185, .35);
  background: rgba(0, 255, 185, .08);
}
.judgement-ownership {
  margin-top: 29px;
  text-align: center;
  font-size: 18px;
}
.judgement-ownership span {
  color: #f9a8d4;
}
.judgement-ownership strong {
  display: block;
  margin-top: 9px;
  color: var(--siemens-bright-green);
  font-size: 23px;
}
</style>

<!--
I find it useful to think of AI as an amplifier, not an authority.
Garbage in, garbage out - but the reverse is not a guarantee.
[click] Useful context, data, a clear goal and constraints improve my starting point.
[click] When my assumptions are wrong, AI can take me further in the wrong direction, very quickly.
I still need enough understanding to recognize architectural consequences and challenge the answer.
[click] Generating an answer is not evidence that it is correct.
Engineering judgement, review and verification remain my responsibility.
-->


---
layout: default
class: px-12 py-9
glowSeed: 130
clicks: 2
---

# Don’t outsource the reading

<div class="mt-7 border-l-3 border-pink-300 pl-4">
  <div class="text-2xl font-semibold">AI gave us more output. It didn’t give us more <span class="text-pink-300">brain tokens.</span></div>
  <div class="mt-2 text-base text-white/70">Each of us has one more thing to share. The team gets everyone’s extra reading.</div>
</div>

<div class="mt-7 grid grid-cols-2 gap-4">
  <div v-click="1" class="rounded-xl border border-white/10 bg-white/10 p-5">
    <div class="text-xs uppercase tracking-wide text-white/70"><span class="mr-2 font-mono text-amber-300">01</span> Before you share</div>
    <div class="my-3 text-xl font-semibold">Is it worth their time?</div>
    <div class="text-base leading-relaxed text-white/80">Read it yourself. Who needs it now, and what would it help them do?</div>
    <div class="mt-4 border-t border-white/10 pt-3 text-sm font-semibold text-amber-200">No clear benefit? Keep it for later.</div>
  </div>
  <div v-click="2" class="rounded-xl border border-emerald-300/30 bg-emerald-300/10 p-5">
    <div class="text-xs uppercase tracking-wide text-white/70"><span class="mr-2 font-mono text-emerald-300">02</span> When you share</div>
    <div class="my-3 text-xl font-semibold">Is the point clear at a glance?</div>
    <div class="text-base leading-relaxed text-white/80">Lead with the conclusion and why it matters. Make the ask explicit, even if it’s “no action needed.”</div>
    <div class="mt-4 border-t border-white/10 pt-3 text-sm font-semibold text-emerald-200">Link the details. Don’t bury the point.</div>
  </div>
</div>

<div v-click="2" class="mt-6 text-center text-xl font-semibold" style="color: var(--siemens-bright-green)">
  Do the deep work. Don’t make everyone else dig for the point.
</div>

<!--
We meant well. We had ideas, generated code, and ran deep investigations.
We wanted to show the team what we’d found. Even the boss can produce slop:
I sent a startup analysis I was proud of and expected applause.

Each of us saw one thing worth sharing. Everyone else got another thing
to read while trying to finish their own work.

[click] An idea can be good and still not be useful to this team right now.
If I can’t say who needs it or what it helps them do, I can keep it for later.

[click] When it is worth sharing, don’t make people dig to find out
what you found, why it matters, or what you need from them. A long analysis
can be valuable. Just don’t make reading it the price of getting the point.
-->


---
layout: default
class: px-12 py-9
glowSeed: 130
clicks: 3
---

# Is AI a good tool for everyone?

<div class="role-shift" :class="{ 'role-shift-ai': $clicks >= 1, 'role-shift-judgement': $clicks >= 2 }">
  <div class="role-shift-premise">We built teams where a few people defined the work and many implemented it.</div>
  <div class="role-shift-flow">
    <div class="role-shift-card role-shift-define">
      <div class="role-shift-step"><span>01</span> Open-ended problem</div>
      <div class="role-shift-heading">Define the work</div>
      <div class="role-shift-detail">Investigate, weigh trade-offs, and decide what good looks like.</div>
      <div v-click="2" class="role-shift-label">Someone still has to make the call.</div>
    </div>
    <span class="role-shift-arrow" aria-hidden="true">&rarr;</span>
    <div class="role-shift-card role-shift-implement">
      <div class="role-shift-step"><span>02</span> Clear specification</div>
      <div class="role-shift-heading">Implement the decision</div>
      <div class="role-shift-detail">Turn agreed requirements into working code.</div>
      <div v-click="1" class="role-shift-label">AI can speed up this part.</div>
    </div>
  </div>
  <div v-click="3" class="role-shift-takeaway">
    <strong>We may need fewer roles focused mainly on implementation.</strong>
    <div>Some good developers may not want to make that shift. Others may try and struggle.</div>
  </div>
</div>

<style>
.role-shift {
  margin-top: 27px;
}
.role-shift-premise {
  padding-left: 18px;
  border-left: 3px solid var(--siemens-bright-petrol);
  color: rgba(255, 255, 255, .7);
  font-size: 20px;
  line-height: 1.45;
}
.role-shift-flow {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 44px minmax(0, 1fr);
  align-items: center;
  margin-top: 26px;
}
.role-shift-card {
  align-self: stretch;
  padding: 20px;
  border: 1px solid rgba(255, 255, 255, .1);
  border-radius: 14px;
  background: rgba(255, 255, 255, .1);
  transition: border-color 240ms ease, background-color 240ms ease;
}
.role-shift-step {
  display: flex;
  align-items: center;
  gap: 9px;
  color: rgba(255, 255, 255, .7);
  font-size: 11px;
  letter-spacing: 0.06em;
  text-transform: uppercase;
}
.role-shift-step span {
  color: var(--siemens-bright-petrol);
  font-family: monospace;
  font-size: 13px;
}
.role-shift-heading {
  margin-top: 12px;
  font-size: 24px;
  font-weight: 600;
}
.role-shift-detail {
  margin-top: 6px;
  color: #ffffffb3;
  font-size: 16px;
  line-height: 1.45;
}
.role-shift-arrow {
  color: rgba(255, 255, 255, .7);
  text-align: center;
  font-size: 26px;
}
.role-shift-label {
  margin-top: 15px;
  font-size: 15px;
  font-weight: 600;
}
.role-shift-ai .role-shift-implement {
  border-color: rgba(0, 255, 185, .35);
  background: rgba(0, 255, 185, .08);
}
.role-shift-implement .role-shift-label {
  color: var(--siemens-bright-green);
}
.role-shift-judgement .role-shift-define {
  border-color: rgba(0, 204, 204, .4);
  background: rgba(0, 204, 204, .08);
}
.role-shift-define .role-shift-label {
  color: var(--siemens-bright-petrol);
}
.role-shift-takeaway {
  margin-top: 25px;
  padding: 12px 17px;
  border-left: 3px solid #ec4899;
  background: rgba(157, 23, 77, .2);
  font-size: 16px;
  line-height: 1.45;
}
.role-shift-takeaway strong {
  display: block;
  margin-bottom: 4px;
  color: #f9a8d4;
  font-size: 21px;
}
</style>

<!--
We built teams where a few people defined the work and many implemented it. I trust some developers to deliver against a clear spec, but I've seen them struggle when I give them a problem instead of a spec.
[click] AI can speed up implementation when the task is well specified. It doesn't take all the hard work out of implementing and testing firmware.
[click] Someone still has to investigate and own the trade-offs. In one DMA fix, moving code to uncached memory made the symptom go away but slowed the system down. On a separate task, I gave a developer example prompts. They didn't understand the prompt, couldn't write one themselves, and didn't spot that the AI output was unusable. I'd given them more instructions, not a way to investigate.
[click] If we can get the same implementation work done with fewer people, we may need fewer roles built around it. That puts some good developers in a difficult position. They haven't got worse at their jobs; the work may be changing. As managers, we spent years rewarding people for delivering what we asked for. We owe them a real chance to practise solving open-ended problems, but I don't expect everyone to want that work or everyone who tries to make the transition.
-->

---
layout: default
class: px-12 py-9
glowSeed: 130
clicks: 5
---

# What should I do next?

<div class="mars-learning">
  <div class="mars-traverse">
    <svg class="mars-scene" viewBox="0 0 448 228" role="img" aria-label="Illustration of NASA’s Curiosity rover crossing Mars along a four-waypoint route">
      <defs>
        <linearGradient id="learning-mars-ground" x2="0" y2="1">
          <stop offset="0" stop-color="#92400e" stop-opacity=".67" />
          <stop offset="1" stop-color="var(--siemens-deep-blue)" stop-opacity=".08" />
        </linearGradient>
        <linearGradient id="learning-rover-deck" x2="0" y2="1">
          <stop offset="0" stop-color="#ffffff" />
          <stop offset="1" stop-color="#ffffffb3" />
        </linearGradient>
        <g id="learning-rover-wheel">
          <path d="M-7-10H0V10H-7C-17 10-17-10-7-10Z" fill="var(--siemens-deep-blue)" stroke="#ffffffb3" stroke-width=".8" />
          <path d="M-11-8h6m-9 4h6m-7 4h6m-5 4h6m-3 4h6" fill="none" stroke="#ffffffb3" stroke-width="1" />
          <ellipse rx="7.5" ry="10" fill="var(--siemens-deep-blue)" stroke="#ffffffb3" stroke-width="1" />
          <ellipse rx="5" ry="7" fill="none" stroke="#ffffffb3" stroke-width=".8" />
          <path d="M0-7V7M-5 0H5M-3.5-5l7 10m0-10-7 10" stroke="#ffffffb3" stroke-width=".65" />
          <ellipse rx="2.3" ry="3" fill="#ffffffb3" />
        </g>
      </defs>
      <path d="M8 179 64 154 111 161 174 118 207 131 270 88 313 98 362 65 442 95V228H8Z" fill="url(#learning-mars-ground)" />
      <path d="M8 179 64 154 111 161 174 118 207 131 270 88 313 98 362 65 442 95M8 203l67-19 38 4 79-46 47 4 60-35 40 4 29-17 74 14M148 218l48-23 30 3 74-44 51-9 41-25 50 12" fill="none" stroke="#f59e0b" stroke-opacity=".48" />
      <path d="M36 205 111 190 228 150 351 107" fill="none" stroke="#fcd34d" stroke-width="1.5" stroke-dasharray="4 6" />
      <g v-for="(point, index) in [[36, 205], [111, 190], [228, 150], [351, 107]]" :key="index" class="mars-stop" :class="{ 'mars-stop-reached': $clicks >= index }" :transform="`translate(${point[0]}, ${point[1]})`">
        <circle r="12" />
        <text text-anchor="middle" y="4">{{ index + 1 }}</text>
      </g>
      <g class="mars-rover" :style="{ '--rover-position': ['0px, 120px', '53px, 105px', '170px, 65px', '293px, 22px'][Math.min($clicks, 3)] }">
        <g opacity=".82">
          <use href="#learning-rover-wheel" x="18" y="40" />
          <use href="#learning-rover-wheel" x="57" y="35" />
          <use href="#learning-rover-wheel" x="95" y="30" />
        </g>
        <g stroke="var(--siemens-deep-blue)" stroke-width="1.2" stroke-linejoin="round">
          <path d="M9 27 31 9 99 5 116 16 94 33Z" fill="url(#learning-rover-deck)" />
          <path d="M9 27 94 33 94 46 16 41Z" fill="#ffffffb3" />
          <path d="M94 33 116 16 114 33 94 46Z" fill="#ffffffb3" />
          <path d="M26 22 41 13 65 12 52 23ZM63 24 78 11 94 10 103 16 90 26Z" fill="var(--siemens-deep-blue)" />
          <path d="M32 32l19 1v8l-19-2Zm30 2 22 2v7l-22-2Z" fill="var(--siemens-deep-blue)" />
          <path d="m35 35 13 1m-13 1 13 1m18-1 14 1m-14 1 14 1" fill="none" stroke="#ffffffb3" stroke-width=".75" />
          <path d="m100 33 10-8-1 5-9 8Z" fill="var(--siemens-deep-blue)" />
          <path d="M12 24 29 10 38 11 38 16 22 29Z" fill="#ffffffb3" />
          <path d="m16 23 14-11m-10 13 14-12m-11 14 14-12" fill="none" stroke="#ffffffb3" stroke-width=".9" />
          <path d="M51 17V9m-8 0 14-4 8 2-14 5Z" fill="#ffffffb3" stroke="var(--siemens-deep-blue)" />
          <path d="M72 24 74 1 73-9 81-9 81 4 79 24Z" fill="#ffffffb3" />
          <path d="M68-10 81-14 90-11 90-4 78 0 68-3Z" fill="#ffffffb3" />
          <path d="m78-7 12-4v7L78 0Z" fill="var(--siemens-deep-blue)" />
          <circle cx="85" cy="-6" r="2.1" fill="var(--siemens-bright-green)" stroke="none" />
        </g>
        <path d="M57 39 43 48 31 55M43 48 68 53M57 39 86 40 104 50M109 33 121 40 129 34" fill="none" stroke="var(--siemens-deep-blue)" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" />
        <path d="M57 39 43 48 31 55M43 48 68 53M57 39 86 40 104 50M109 33 121 40 129 34" fill="none" stroke="#ffffffb3" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
        <circle cx="57" cy="39" r="2.6" fill="#ffffffb3" stroke="var(--siemens-deep-blue)" />
        <path d="m126 32 5-2 3 4-5 3Z" fill="#ffffffb3" stroke="var(--siemens-deep-blue)" />
        <use href="#learning-rover-wheel" x="31" y="55" />
        <use href="#learning-rover-wheel" x="68" y="53" />
        <use href="#learning-rover-wheel" x="104" y="50" />
      </g>
      <text x="13" y="24" class="mars-caption">CURIOSITY · MARS TRAVERSE</text>
    </svg>
    <ol class="mars-waypoints">
      <li v-click="1"><span>01</span><div><strong>Don’t wait for a map</strong><small>Start before you have all the answers.</small></div></li>
      <li v-click="2"><span>02</span><div><strong>Pick a real problem</strong><small>Start with something you don’t know how to solve.</small></div></li>
      <li v-click="3"><span>03</span><div><strong>Run a small experiment</strong><small>Use AI where it helps. Measure what actually happens.</small></div></li>
      <li v-click="4"><span>04</span><div><strong>Explain what you learned</strong><small>What failed, what changed your mind, and what’s next?</small></div></li>
    </ol>
  </div>
  <div class="mars-quote" role="blockquote" mt-16 v-click="5">“Don’t start with <em>‘give me time to experiment.’</em> Bring me a real problem, the smallest useful test, and what its result would help you decide. If it’s worth doing, I’ll help make room for it.”</div>
</div>

<style>
.mars-learning {
  margin-top: 19px;
}
.mars-traverse {
  display: grid;
  grid-template-columns: 1.06fr 1fr;
  align-items: center;
  gap: 30px;
  margin: 17px 0 18px;
}
.mars-scene {
  display: block;
  width: 100%;
}
.mars-caption,
.mars-stop text {
  font-family: monospace;
  font-size: 11px;
}
.mars-caption {
  fill: #fcd34d;
  letter-spacing: 2px;
}
.mars-stop circle {
  fill: var(--siemens-deep-blue);
  stroke: #f59e0b;
}
.mars-stop text {
  fill: #ffffffb3;
}
.mars-stop-reached circle {
  fill: var(--siemens-bright-green);
  stroke: var(--siemens-bright-green);
}
.mars-stop-reached text {
  fill: var(--siemens-deep-blue);
}
.mars-rover {
  transform: translate(var(--rover-position));
  transition: transform 480ms ease;
}
.mars-waypoints {
  display: grid;
  gap: 19px;
  margin: 0;
  padding: 0;
  list-style: none;
}
.mars-waypoints li {
  display: grid;
  grid-template-columns: 32px 1fr;
  margin: 0;
  line-height: 1.35;
}
.mars-waypoints span {
  margin-top: 4px;
  color: var(--siemens-bright-petrol);
  font: 14px monospace;
}
.mars-waypoints strong,
.mars-waypoints small {
  display: block;
}
.mars-waypoints strong {
  font-size: 20px;
}
.mars-waypoints small {
  margin-top: 3px;
  color: #ffffffb3;
  font-size: 15px;
}
.mars-quote {
  padding-left: 16px;
  border-left: 3px solid #f9a8d4;
  color: #f9a8d4;
  font-size: 20px;
  font-weight: 600;
  line-height: 1.45;
}
@media (prefers-reduced-motion: reduce) {
  .mars-rover {
    transition: none;
  }
}
</style>

<!--
Don't wait for a map. We don't know exactly how our roles will change. Curiosity doesn't just drive around Mars: it asks a question, makes a measurement, and uses the answer to choose its next move.
[click] Start with your next real task, not the next AI tool. Take on a problem you'd usually wait for someone else to define.
[click] Bring me the smallest useful test and tell me what decision it would help you make. If it's worth doing, I'll help make room for it.
[click] Come back and explain the problem from the system down to the code. Tell me what you tried, where you got stuck, what the evidence showed, and why you'd take the next step. Ruling out a plausible cause counts as progress, even if the bug is still open.
Experimenting won't guarantee your next role. It will help you find where you can contribute before you have to make that choice under pressure.
-->

<!-- QUESTIONS -->
---
class: py-10
hideWatermark: true
---

<RetroGhosts
  :initial-count="3"
  :max-count="12"
  :initial-delay="6000"
  :appearance-interval="2900"
  :fade-in-duration="1000"
  :movement-speed="38"
  :size="42"
/>


<div flex>
  <div flex-1>
    <div mt-50 />
    <div text="[48px]">
      Thank you
    </div>
    <div mt-4 text-lg opacity-70>Questions?</div>
  </div>
</div>

---
hideWatermark: true
---

# Simplified color palette

<div text-sm opacity-70 mt--5 mb-4>
Siemens and status colors stay. Accent utilities use five families with one shade per role.
</div>

<div grid grid-cols-2 gap-3 text-xs>
  <section rounded-xl border="1 solid white/10" bg="white/10" p-3>
    <div mb-2 text-sm font-bold uppercase tracking-wide opacity-70>Siemens colors</div>
    <div grid grid-cols-2 gap-2>
      <div rounded-md px-2 py-1 text-white style="background:#000028"><div>Deep blue</div><div opacity-70>#000028</div></div>
      <div rounded-md px-2 py-1 text-white style="background:#009999"><div>Petrol</div><div opacity-70>#009999</div></div>
      <div rounded-md px-2 py-1 text-white style="background:#00716f"><div>Dark petrol</div><div opacity-70>#00716f</div></div>
      <div rounded-md px-2 py-1 text-white style="background:#00cccc"><div>Bright petrol</div><div opacity-70>#00cccc</div></div>
      <div rounded-md px-2 py-1 text-black style="background:#00ffb9"><div>Bright green</div><div opacity-70>#00ffb9</div></div>
      <div rounded-md px-2 py-1 text-black style="background:#ffd732"><div>Yellow</div><div opacity-70>#ffd732</div></div>
    </div>
    <div mt-3 mb-2 text-sm font-bold uppercase tracking-wide opacity-70>Status colors</div>
    <div grid grid-cols-2 gap-2>
      <div rounded-md px-2 py-1 text-white style="background:#0f8f67"><div>Good</div><div opacity-70>#0f8f67</div></div>
      <div rounded-md px-2 py-1 text-white style="background:#b76100"><div>Warn</div><div opacity-70>#b76100</div></div>
      <div rounded-md px-2 py-1 text-white style="background:#c6283b"><div>Bad</div><div opacity-70>#c6283b</div></div>
      <div rounded-md px-2 py-1 text-white style="background:#1f6feb"><div>Info</div><div opacity-70>#1f6feb</div></div>
    </div>
    <div mt-3 mb-2 text-sm font-bold uppercase tracking-wide opacity-70>Neutrals</div>
    <div grid grid-cols-3 gap-2>
      <div rounded-md bg-black px-2 py-2>Black</div>
      <div rounded-md bg-white px-2 py-2 text-black>White</div>
      <div rounded-md border="2 solid white/10" bg-black px-2 py-2>Image edge · white/10</div>
    </div>
    <div mt-2 text-xs>
      <span text="white/70">Subtitle: white/70 (#ffffffb3, about #b3b3b3)</span>
      <span opacity-60> · Image edge: white/10</span>
    </div>
  </section>

  <section rounded-xl border="1 solid white/10" bg="white/10" p-3>
    <div mb-2 text-sm font-bold uppercase tracking-wide opacity-70>Accent utilities</div>
    <div grid grid-cols-4 gap-2 text-xs opacity-70>
      <div></div>
      <div>Text · 300</div>
      <div>Border · 500</div>
      <div>Fill · 800/20</div>
    </div>
    <div grid grid-cols-4 gap-2 mt-1>
      <div flex items-center font-bold>Violet</div>
      <div rounded-md px-2 py-3 text="#c4b5fd" style="background:#000028;color:#c4b5fd">#c4b5fd</div>
      <div rounded-md px-2 py-3 style="background:#000028;border:2px solid #8b5cf6">#8b5cf6</div>
      <div rounded-md px-2 py-3 text-white style="background:rgba(91,33,182,0.2)">#5b21b6</div>
      <div flex items-center font-bold>Amber</div>
      <div rounded-md px-2 py-3 text="#fcd34d" style="background:#000028;color:#fcd34d">#fcd34d</div>
      <div rounded-md px-2 py-3 style="background:#000028;border:2px solid #f59e0b">#f59e0b</div>
      <div rounded-md px-2 py-3 text-white style="background:rgba(146,64,14,0.2)">#92400e</div>
      <div flex items-center font-bold>Emerald</div>
      <div rounded-md px-2 py-3 text="#6ee7b7" style="background:#000028;color:#6ee7b7">#6ee7b7</div>
      <div rounded-md px-2 py-3 style="background:#000028;border:2px solid #10b981">#10b981</div>
      <div rounded-md px-2 py-3 text-white style="background:rgba(6,95,70,0.2)">#065f46</div>
      <div flex items-center font-bold>Pink</div>
      <div rounded-md px-2 py-3 text="#f9a8d4" style="background:#000028;color:#f9a8d4">#f9a8d4</div>
      <div rounded-md px-2 py-3 style="background:#000028;border:2px solid #ec4899">#ec4899</div>
      <div rounded-md px-2 py-3 text-white style="background:rgba(157,23,77,0.2)">#9d174d</div>
      <div flex items-center font-bold>Sky</div>
      <div rounded-md px-2 py-3 text="#7dd3fc" style="background:#000028;color:#7dd3fc">#7dd3fc</div>
      <div rounded-md px-2 py-3 style="background:#000028;border:2px solid #0ea5e9">#0ea5e9</div>
      <div rounded-md px-2 py-3 text-white style="background:rgba(7,89,133,0.2)">#075985</div>
    </div>
    <div mt-3 text-xs opacity-70>Use: text-*-300 · border-*-500 · bg-*-800/20</div>
  </section>
</div>

