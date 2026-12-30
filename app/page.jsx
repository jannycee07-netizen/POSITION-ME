const modules = [
  ["01", "LinkedIn Profile Optimisation", "Build a professional presence that communicates your skills, experience and value."],
  ["02", "Finding and Connecting With Your Ideal Clients", "Identify the people and businesses you want to reach and build meaningful connections."],
  ["03", "AI-Powered Content Creation", "Use AI to shape your ideas and create content that demonstrates your knowledge and work."],
  ["04", "Creating Pitches That Get Attention", "Communicate your value through clearer, more relevant pitches and outreach."],
  ["05", "Building Your Personal Website With ChatGPT", "Create a professional home for your skills, services, projects and experience."],
  ["06", "CV and Cover Letter Creation", "Present your experience clearly and tailor your applications to relevant opportunities."]
];

const bonuses = [
  ["20 useful AI prompts", "A practical prompt collection for freelancers."],
  ["7 AI platforms", "A guide to useful AI platforms and what to use them for."],
  ["CV templates", "Templates to help organise and present your experience."]
];

export default function Home() {
  return (
    <main>
      <header className="nav wrap">
        <a className="logo" href="#">POSITION<span>ME.</span></a>
        <nav aria-label="Main navigation"><a href="#about">About</a><a href="#curriculum">What You'll Learn</a><a href="#bonuses">Bonuses</a><a href="#resources">Resources</a><a href="#faqs">FAQs</a></nav>
        <a className="nav-cta" href="https://selar.com/9dt19i4zu3" target="_blank" rel="noreferrer">Enrol Now ↗</a>
      </header>

      <section className="hero">
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <p className="eyebrow"><i /> A PRACTICAL PERSONAL POSITIONING PROGRAMME</p>
            <h1>Position yourself.<br/><em>Grow your</em> opportunities.</h1>
            <p className="hero-lead">You have skills, knowledge and potential. Learn how to communicate your value, build your professional presence and position yourself for career and business opportunities.</p>
            <div className="hero-actions"><a className="button primary" href="https://selar.com/9dt19i4zu3" target="_blank" rel="noreferrer">Start your journey ↗</a><a className="text-link" href="#curriculum">Explore the programme ↓</a></div>
            <p className="hero-caption">FOR FREELANCERS · JOB SEEKERS · GROWING PROFESSIONALS</p>
          </div>
          <div className="hero-art">
            <div className="art-top"><span>YOUR NEXT CHAPTER</span><span>POSITION ME / 01</span></div>
            <div className="art-center"><div className="art-ring"><b>PM</b><small>LEARN · BUILD · POSITION</small></div></div>
            <div className="art-bottom"><b>Make your<br/>skills visible.</b><span>PERSONAL BRANDING<br/>& PROFESSIONAL GROWTH</span></div>
            <div className="art-stamp">POSITION<br/>WITH PURPOSE</div>
          </div>
        </div>
        <div className="hero-strip"><div className="wrap"><span>CLARITY</span><b>✳</b><span>VISIBILITY</span><b>✳</b><span>OPPORTUNITY</span><b>✳</b><span>ACTION</span></div></div>
      </section>

      <section className="intro section wrap" id="about">
        <p className="kicker">01 / THE IDEA</p>
        <div className="intro-content"><h2>Having a skill is one thing.<br/><em>Knowing how to position it</em> is another.</h2><p>POSITION ME is a practical learning experience for people who want to stop hiding their skills and start communicating their value with confidence. Whether you're pursuing remote roles, building a freelance career or growing professionally, learn how to present what you do and connect with the right opportunities.</p><a className="under-link" href="#curriculum">See what you'll learn ↗</a></div>
      </section>

      <section className="foundation">
        <div className="wrap foundation-grid">
          <div><p className="eyebrow light">START HERE · YOUR FOUNDATION</p><h2>Understanding Personal Branding <em>and Positioning.</em></h2><p className="light-copy">Before you optimise a profile or pitch a service, understand what you bring to the table, who needs it and how you want to be known.</p>
            <div className="pdf-list"><div><span>PDF 01</span><b>Foundational guide</b><small>Original PDF title to be added</small></div><div><span>PDF 02</span><b>Practical learning resource</b><small>Original PDF title to be added</small></div><div><span>PDF 03</span><b>Reflection and action resource</b><small>Original PDF title to be added</small></div></div>
            <p className="resource-note">We'll replace these temporary labels with the exact titles and details from your three PDFs.</p>
          </div>
          <div className="foundation-visual"><div className="paper paper-back"></div><div className="paper paper-front"><span>POSITION ME / FOUNDATION</span><b>Understand<br/>your value.</b><i>PERSONAL BRANDING<br/>& POSITIONING</i><small>LEARN · REFLECT · APPLY</small></div><div className="circle-word">START<br/>WITH<br/>YOU</div></div>
        </div>
      </section>

      <section className="curriculum section wrap" id="curriculum">
        <p className="kicker">02 / THE LEARNING PATH</p>
        <div className="curriculum-head"><div><p className="eyebrow">A STEP-BY-STEP LEARNING EXPERIENCE</p><h2>Learn it. Apply it.<br/><em>Position yourself.</em></h2></div><p>Move from understanding your value to showing it clearly across your professional profiles, content, pitches and applications.</p></div>
        <div className="module-grid">{modules.map(m=><article className="module" key={m[0]}><span className="module-no">{m[0]}</span><h3>{m[1]}</h3><p>{m[2]}</p><span className="module-arrow">↗</span></article>)}</div>
      </section>

      <section className="quote-band"><div className="wrap"><span>THE POSITION ME MINDSET</span><h2>Don't just tell people what you can do.<br/><em>Show them the value you can bring.</em></h2></div></section>

      <section className="bonuses section wrap" id="bonuses">
        <p className="kicker">03 / EXTRA RESOURCES</p><div className="bonus-head"><h2>More tools for<br/><em>your next step.</em></h2><p>Your learning comes with additional resources to help you put the lessons into practice.</p></div>
        <div className="bonus-grid">{bonuses.map((b,i)=><article className="bonus" key={b[0]}><span>BONUS 0{i+1}</span><div className="bonus-icon">{["✳","✦","▤"][i]}</div><h3>{b[0]}</h3><p>{b[1]}</p></article>)}</div>
      </section>

      <section className="creator" id="creator"><div className="wrap creator-grid"><div className="creator-mark">PM<span>.</span></div><div><p className="eyebrow light">MEET THE CREATOR</p><h2>Created with purpose<br/><em>by Jane Chinyere.</em></h2><p className="light-copy">POSITION ME grew from a simple belief: having a skill is not enough if people cannot clearly see, understand or recognise its value. Jane created this programme to help freelancers and job seekers become more intentional about their personal brand, communicate what they bring to the table and take practical steps towards opportunities.</p><a className="button light-button" href="mailto:janechinyere635@gmail.com">Get in touch ↗</a></div></div></section>

      <section className="resources section wrap" id="resources"><p className="kicker">04 / KEEP LEARNING</p><div className="bonus-head"><h2>Learn beyond<br/><em>the lessons.</em></h2><p>Explore practical demonstrations, helpful resources and learning updates as the POSITION ME resource library grows.</p></div><div className="resource-cards"><article><span>MEDIA</span><h3>Practical walkthroughs</h3><p>See ideas demonstrated through real tools and workflows.</p></article><article><span>RESOURCES</span><h3>Guides and learning notes</h3><p>Helpful materials to support your positioning journey.</p></article></div></section>

      <section className="faqs section wrap" id="faqs">
        <p className="kicker">05 / GOOD TO KNOW</p>
        <div className="bonus-head"><h2>Questions before<br/><em>you get started?</em></h2><p>Here are a few helpful details about the POSITION ME learning experience. If something is not covered, contact the support team before enrolling.</p></div>
        <div className="faq-list">
          <details><summary>Who is POSITION ME for?</summary><p>It is designed for freelancers, job seekers and growing professionals who want to communicate their skills more clearly and position themselves for relevant opportunities.</p></details>
          <details><summary>What will I learn?</summary><p>The programme begins with personal branding and positioning, then moves into LinkedIn profile optimisation, finding ideal clients, AI-powered content creation, pitching, building a personal website with ChatGPT, and creating CVs and cover letters.</p></details>
          <details><summary>Is AI part of the programme?</summary><p>Yes. AI is included in practical lessons on content creation and building a personal website with ChatGPT. The focus is on using tools to support how you present your skills and work.</p></details>
          <details><summary>What is included with the programme?</summary><p>The learning path includes the foundational section, six practical modules and three bonus resources: AI prompts for freelancers, a guide to seven AI platforms, and CV templates.</p></details>
          <details><summary>How do I enrol?</summary><p>Use any Enrol Now button on this page to visit the POSITION ME checkout on Selar. Review the current price and purchase/access terms there before completing payment.</p></details>
          <details><summary>Where can I get support?</summary><p>You can reach the support team by email or join the WhatsApp community using the links below.</p><p><a className="under-link" href="mailto:janechinyere635@gmail.com">Email support ↗</a> <a className="under-link" href="https://chat.whatsapp.com/CrKvrKIOkI19W3mBnW4XpX" target="_blank" rel="noreferrer">Join WhatsApp community ↗</a></p></details>
        </div>
      </section>

      <section className="final-cta"><div className="wrap"><p className="eyebrow light">YOUR NEXT STEP STARTS HERE</p><h2>Stop hiding your skills.<br/><em>Start positioning yourself.</em></h2><p>Take what you know, communicate your value and move towards the opportunities you want.</p><a className="button primary" href="https://selar.com/9dt19i4zu3" target="_blank" rel="noreferrer">Enrol in POSITION ME ↗</a></div></section>

      <footer className="footer"><div className="wrap footer-top"><a className="logo" href="#">POSITION<span>ME.</span></a><p>Stop hiding your skills. Start positioning yourself for opportunities.</p><div className="footer-links"><a href="mailto:janechinyere635@gmail.com">Email support</a><a href="https://chat.whatsapp.com/CrKvrKIOkI19W3mBnW4XpX" target="_blank" rel="noreferrer">WhatsApp community</a><a href="https://selar.com/9dt19i4zu3" target="_blank" rel="noreferrer">Enrolment</a></div></div><div className="wrap footer-bottom"><span>© {new Date().getFullYear()} POSITION ME. All rights reserved.</span><span>Built for people ready to show their value.</span></div></footer>
    </main>
  );
}