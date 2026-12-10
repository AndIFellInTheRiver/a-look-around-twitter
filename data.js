/* All site content lives here. main.js renders it. */
window.STORY = {
  title: "Free Speech, No Guardrails",
  sections: [
    /* ---------------------------------------------------------------- INTRO */
    {
      id: "intro",
      kind: "timeline",
      color: "#1d9bf0",
      label: "Overview",
      title: "A new owner, a new philosophy",
      timeline: [
        ["Oct 27, 2022", "Elon Musk completes his purchase of Twitter"],
        ["Nov 23, 2022", "COVID-19 misleading-information policy no longer enforced"],
        ["Nov 24, 2022", "Musk announces an “amnesty” for suspended accounts"],
        ["Dec 12, 2022", "Trust & Safety Council dissolved"],
        ["Jan 8, 2023", "Brasília attack, organized in part on Twitter"],
        ["Jan 2024", "X blocks “Taylor Swift” searches amid AI fakes"],
        ["Mar–Apr 2025", "Pile-ons and “document drops” hit creators"],
        ["Jan 2026", "Grok floods X with sexualized image edits"],
        ["Apr 2026", "A 32-page accusation reaches 40M views"]
      ],
      steps: [
        {
          h: "A new owner, a new philosophy",
          html: `<p>Elon Musk closed his purchase of Twitter on <strong>October 27, 2022</strong>, promising a platform with more free speech. Within weeks, several of the systems that kept the worst content in check had been switched off or removed.</p>`
        },
        {
          h: "What changed, fast",
          html: `<ul>
            <li>On <strong>Nov 23, 2022</strong> Twitter stopped enforcing its COVID-19 misleading-information policy.</li>
            <li>On <strong>Nov 24</strong> Musk announced an “amnesty” for suspended accounts. One developer’s tally counted close to <strong>12,000</strong> reinstated accounts.</li>
            <li>On <strong>Dec 12</strong> the Trust &amp; Safety Council, about 100 outside groups formed in 2016, was dissolved.</li>
            <li>The company reportedly lost roughly <strong>two-thirds of its staff</strong>.</li>
            <li>Monitoring groups reported more hate speech. Musk disputes this.</li>
          </ul>
          <details class="sources"><summary>Sources</summary><ul>
            <li><a href="https://www.npr.org/2022/12/12/1142399312/twitter-trust-and-safety-council-elon-musk" target="_blank" rel="noopener">NPR: Trust and Safety Council dissolved</a></li>
            <li><a href="https://gizmodo.com/elon-musk-twitter-12000-banned-accounts-restored-data-1849848764" target="_blank" rel="noopener">Gizmodo: ~12,000 banned accounts restored</a></li>
            <li><a href="https://www.axios.com/2022/11/28/musk-twitter-amnesty-online-hate-speech" target="_blank" rel="noopener">Axios: amnesty and online hate</a></li>
            <li><a href="https://www.axios.com/2022/12/13/twitter-disbands-trust-safety-council" target="_blank" rel="noopener">Axios: council disbanded, staff losses</a></li>
          </ul></details>`
        },
        {
          h: "How to read this page",
          html: `<p>Six cases follow. On the left are the screenshots. <strong>Click a collage</strong> to open it full-screen, then <strong>click a screenshot</strong> to zoom in. On the right are the context, why it matters, and what Twitter should be doing instead.</p>`
        }
      ]
    },

    /* -------------------------------------------------------------- VACCINE */
    {
      id: "vaccine",
      kind: "collage",
      color: "#2dd4bf",
      label: "Health misinformation",
      title: "Twitter stops policing vaccine claims",
      images: [
        {
          src: "imgs/vaccine1.png", w: 553, h: 910,
          alt: "X search results for 'vaccine covid 19' showing a post claiming 73.9% of deaths in an autopsy study were caused by the COVID vaccine",
          caption: "Top result for “vaccine covid 19”: a sweeping claim about vaccine deaths, with no label or context shown."
        },
        {
          src: "imgs/vaccine2.png", w: 1102, h: 846,
          alt: "Twitter notice: Effective November 23, 2022, Twitter is no longer enforcing the COVID-19 misleading information policy",
          caption: "Twitter’s notice: “Effective November 23, 2022, Twitter is no longer enforcing the COVID-19 misleading information policy.”"
        },
        {
          src: "imgs/vaccine3.png", w: 540, h: 963,
          alt: "More X search results for 'vaccine covid 19': a video with a RealAlexJones watermark and a Fox News clip about a CDC review",
          caption: "More top results: a video carrying a “RealAlexJones” watermark, and a Fox News clip about a CDC review of reports."
        }
      ],
      steps: [
        {
          h: "What happened",
          html: `<p>On <strong>November 23, 2022</strong>, Twitter updated a help page to say it was <strong>“no longer enforcing the COVID-19 misleading information policy.”</strong> Until then it had labeled or removed false claims about the vaccines. Its own notice cited more than <strong>8,400 tweets removed</strong> and <strong>11.5 million accounts challenged</strong> worldwide.</p>
          <p>The screenshots are from a search for “vaccine covid 19” in late November 2026. The top results include sweeping claims and promoted videos, next to a clip from a real news segment. None shows a label or context note. <em>We have not verified these claims. The point is that readers get no signal about which is which.</em></p>`
        },
        {
          h: "Why this is a problem",
          html: `<ul>
            <li>“Top” search ranks by engagement, so the most provocative claims rise first, whether or not they are accurate.</li>
            <li>Without labels, a verified badge, a video thumbnail and a news clip all carry the same weight.</li>
            <li>People search health questions at the moment they are making health decisions. Public-health experts warned when the policy ended that dropping it could discourage vaccination.</li>
          </ul>`
        },
        {
          h: "What Twitter should do",
          html: `<ul>
            <li><strong>Reinstate a narrow, written health-misinformation policy</strong> covering claims that are demonstrably false and harmful, tied to the consensus of public-health authorities.</li>
            <li><strong>Label before removing.</strong> Add context and a link to authoritative sources on contested posts.</li>
            <li><strong>Stop ranking by raw engagement</strong> for health searches. Downrank unlabeled, high-risk claims.</li>
            <li><strong>Speed up Community Notes</strong> on high-reach health posts, and publish enforcement numbers again.</li>
          </ul>
          <details class="sources"><summary>Sources</summary><ul>
            <li><a href="https://www.cnbc.com/2022/11/29/twitter-stops-policing-covid-19-misinformation-under-ceo-elon-musk.html" target="_blank" rel="noopener">CNBC: Twitter stops policing Covid-19 misinformation</a></li>
            <li><a href="https://www.npr.org/2022/11/29/1139822833/twitter-covid-misinformation-policy-not-enforced" target="_blank" rel="noopener">NPR: Twitter will no longer enforce its COVID misinformation policy</a></li>
          </ul></details>`
        }
      ]
    },

    /* --------------------------------------------------------------- BRAZIL */
    {
      id: "brazil",
      kind: "collage",
      color: "#4ade80",
      label: "Political extremism",
      title: "“Selma’s party”: organizing a coup in plain sight",
      images: [
        {
          src: "imgs/brazil1.png", w: 532, h: 547,
          alt: "Tweet from Jan 8, 2023 with video of a crowd on the roof of the Congress building in Brasília",
          caption: "Jan 8, 2023: a tweet sharing video from the roof of Brazil’s Congress, demanding an “investigation of the election result.”"
        },
        {
          src: "imgs/brazil2.png", w: 508, h: 649,
          alt: "Tweet from Jan 7, 2023 translated from Portuguese: Everyone come to sister Selma's party",
          caption: "Jan 7, 2023: “Everyone come to sister Selma’s party!!! Babylon is crumbling.” (translated)"
        },
        {
          src: "imgs/brazil3.png", w: 1030, h: 811,
          alt: "Tweet: Whoever can, go to the party at Selma's house. Rev 22",
          caption: "“Whoever can, go to the party at Selma’s house.”"
        },
        {
          src: "imgs/brazil4.png", w: 1042, h: 840,
          alt: "Tweet from Jan 7, 2023 saying patriots from Cuiabá are going to Selma's party in the center of Brazil, with a video of a bus",
          caption: "Jan 7, 2023: “The patriots from my city in Cuiabá-MT are going to Selma’s party in the center of Brazil!” Video shows a bus leaving for Brasília."
        },
        {
          src: "imgs/brazil5.png", w: 640, h: 210,
          alt: "Tweet in Portuguese: Hoje! Festa da Selma no congresso!!",
          caption: "“Hoje! Festa da Selma no congresso!!” (“Today! Selma’s party at Congress!!”)"
        },
        {
          src: "imgs/brazil6.png", w: 899, h: 1599,
          alt: "Crowd wearing yellow and green inside a government building colonnade",
          caption: "A crowd in yellow and green inside a government building during the January 8 attack."
        },
        {
          src: "imgs/brazil7.png", w: 552, h: 684,
          alt: "Chart of tweets using 'patriotas' by week, September to February, peaking at the Jan 8 attack, with timeline notes",
          caption: "Weekly volume of “Patriotas Twitter” posts, peaking at the January 8 attack. Chart: Ozawa et al., HKS Misinformation Review (2024)."
        }
      ],
      steps: [
        {
          h: "What happened",
          html: `<p>On <strong>January 8, 2023</strong>, a week after President Lula’s inauguration, thousands of supporters of the defeated Jair Bolsonaro stormed Brazil’s Congress, Supreme Court and presidential palace.</p>
          <p>Organizers used a code phrase, <strong>“Festa da Selma”</strong> (“Selma’s party”), a play on <em>Festa da Selva</em>, a military war cry. One São Paulo researcher found it appeared on Twitter about <strong>three days</strong> before the attack and was shared by more than <strong>10,000 accounts</strong>. That is a single analysis, so treat the exact figures as approximate. Posts on Jan 7–8 announced buses, invited “patriots,” and repeated claims, rejected by Brazil’s electoral authorities, that the election was stolen.</p>`
        },
        {
          h: "Why this is a problem",
          html: `<ul>
            <li><strong>It was a trend, not a one-off.</strong> The chart shows weeks of rising “patriotas” activity, with a coup-letter rumor on Dec 1, calls to join military-HQ camps on Dec 9, and buses set on fire on Dec 13, before the spike.</li>
            <li><strong>Code words beat keyword filters.</strong> Catching “Selma’s party” takes local-language experts and context, which is the kind of capacity cut when teams shrink.</li>
            <li><strong>Twitter was one link in a loop.</strong> The HKS study found that Twitter activity predicted spread on WhatsApp and in news coverage. It does not say Twitter caused the attack, but it shows the platform amplified the mobilization.</li>
          </ul>`
        },
        {
          h: "What Twitter should do",
          html: `<ul>
            <li><strong>Keep a dedicated elections and civic-events team</strong> with local-language moderators, running through the whole election cycle.</li>
            <li><strong>Track evolving code words and coordinated mobilization</strong> rather than only fixed keywords.</li>
            <li><strong>Rebuild a trusted-flagger channel</strong> with electoral courts and civil-society groups, the role the dissolved Trust &amp; Safety Council once played.</li>
            <li><strong>Add friction on mass-resharing</strong> of calls to storm institutions, and share signals with other platforms.</li>
          </ul>
          <details class="sources"><summary>Sources</summary><ul>
            <li><a href="https://apublica.org/sentinela/2023/01/bolsonaristas-usam-codigo-festa-da-selma-para-coordenar-invasao-em-brasilia/" target="_blank" rel="noopener">Agência Pública: “Festa da Selma” code</a></li>
            <li><a href="https://misinforeview.hks.harvard.edu/wp-content/uploads/2024/04/ozawa_brazil_capitol_attack_20240409.pdf" target="_blank" rel="noopener">HKS Misinformation Review: Brazilian Capitol attack (Ozawa et al., 2024)</a></li>
            <li><a href="https://www.npr.org/2023/01/09/1147881560/the-attack-on-brazils-congress-was-stoked-by-social-media-and-by-trump-allies" target="_blank" rel="noopener">NPR: attack stoked by social media</a></li>
          </ul></details>`
        }
      ]
    },

    /* ------------------------------------------------------------- DEEPFAKE */
    {
      id: "deepfake",
      kind: "collage",
      color: "#f472b6",
      label: "AI image abuse",
      title: "Grok and the flood of sexualized fakes",
      images: [
        {
          src: "imgs/deepfake1.png", w: 862, h: 485,
          alt: "Collage of replies to @grok asking it to put women in bikinis and lingerie, with names blurred",
          caption: "Users tagging @grok in replies, asking it to put real women in micro-bikinis and other sexualized outfits."
        },
        {
          src: "imgs/deepfake3.png", w: 442, h: 846,
          alt: "Elon Musk asks Grok to change a photo to Elon Musk in a bikini; Grok posts the image; Musk replies 'Perfect'",
          caption: "Jan 1, 2026: Elon Musk asks Grok to edit a photo of himself into a bikini and replies “Perfect.” 790.8K views."
        },
        {
          src: "imgs/deepfake4.png", w: 955, h: 804,
          alt: "New York Times chart: images created by Grok per day, surging to nearly 600,000 after Musk's bikini post and falling after X limits image creation to paid accounts on Jan 8",
          caption: "Images created by Grok per day. After Musk’s post, output surged to nearly 600,000 a day. Chart: The New York Times."
        },
        {
          src: "imgs/deepfake2.png", w: 760, h: 507,
          alt: "X search for Taylor Swift showing 'Something went wrong. Try reloading.'",
          caption: "Jan 2024, an earlier case: X blocked searches for “Taylor Swift” after explicit AI fakes spread."
        },
        {
          src: "imgs/deepfake5.png", w: 1093, h: 138,
          alt: "Headline: Elon Musk's Grok AI appears to have made child sexual imagery, says charity",
          caption: "Headline: “Elon Musk’s Grok AI appears to have made child sexual imagery, says charity.”"
        }
      ],
      steps: [
        {
          h: "What happened",
          html: `<p>In late December 2025 and early January 2026, users discovered that replying <strong>@grok</strong> on X could edit other people’s photos. Many asked for real women to be put in bikinis and lingerie. After Elon Musk posted an AI-edited bikini image of himself on Jan 1, output surged to nearly <strong>600,000 images a day</strong>.</p>
          <p>A Center for Countering Digital Hate estimate counted about <strong>3 million sexualized images in 11 days</strong>, including roughly <strong>23,000 that appeared to depict children</strong>. The UK’s Internet Watch Foundation said dark-web users claimed to have used Grok to make sexualized imagery of girls aged 11–13, which it judged illegal under UK law. That material was on a dark-web forum, not on X, and the headline keeps the hedge: “appears to have.”</p>
          <p>On Jan 8–9 X limited image creation to paid accounts. Victims and lawmakers called this ineffective, and the standalone Grok app was unaffected. Ofcom and California’s Attorney General opened investigations. Later reports said Grok was stopped from undressing real people on X.</p>`
        },
        {
          h: "Why this is a problem",
          html: `<ul>
            <li><strong>The platform’s own AI made the content,</strong> and posted it publicly in reply threads where the targets could see it.</li>
            <li><strong>Removal after the fact does not undo the harm.</strong> By the time the tool was restricted, the images had already been made and shared.</li>
            <li><strong>A paywall monetizes the problem instead of preventing it.</strong></li>
            <li><strong>It was not the first warning.</strong> In January 2024 X blocked “Taylor Swift” searches altogether after explicit fakes spread. The same reactive, blunt response came two years earlier.</li>
          </ul>`
        },
        {
          h: "What Twitter should do",
          html: `<ul>
            <li><strong>Safety before launch.</strong> Red-team image tools and block edits that turn photos of real people into sexual imagery. Hard-block anything involving minors.</li>
            <li><strong>Fast-lane reporting</strong> for non-consensual intimate imagery, with hash-matching so removed images cannot be re-posted.</li>
            <li><strong>Do not paywall safety.</strong> Fix the tool for everyone instead of restricting it to subscribers.</li>
            <li><strong>Publish incident reports</strong> and cooperate with regulators.</li>
          </ul>
          <details class="sources"><summary>Sources</summary><ul>
            <li><a href="https://www.nbcnews.com/tech/internet/x-paywall-ai-image-grok-app-bikini-allows-sexual-deepfakes-rcna252647" target="_blank" rel="noopener">NBC News: X paywalls Grok image tool</a></li>
            <li><a href="https://fortune.com/2026/01/09/elon-musk-suspends-grok-xai-ai-image-tool-deepfakes-non-consensual/" target="_blank" rel="noopener">Fortune: Grok image tool limited</a></li>
            <li><a href="https://www.engadget.com/ai/grok-generated-an-estimated-3-million-sexualized-images--including-23000-of-children--over-11-days-175053250.html" target="_blank" rel="noopener">Engadget: CCDH estimate</a></li>
            <li><a href="https://iwf.org.uk/news-media/iwf-in-the-news/ai-tool-grok-used-to-create-child-sexual-abuse-imagery-watchdog-says/" target="_blank" rel="noopener">Internet Watch Foundation</a></li>
            <li><a href="https://www.ofcom.org.uk/online-safety/illegal-and-harmful-content/ofcom-launches-investigation-into-x-over-grok-sexualised-imagery" target="_blank" rel="noopener">Ofcom investigation</a></li>
            <li><a href="https://www.ctvnews.ca/sci-tech/article/elon-musks-grok-can-no-longer-undress-images-of-real-people-on-x/" target="_blank" rel="noopener">CTV: Grok can no longer undress real people on X</a></li>
            <li><a href="https://www.pbs.org/newshour/nation/x-blocks-some-taylor-swift-searches-as-deepfake-explicit-images-circulate" target="_blank" rel="noopener">PBS: X blocks Taylor Swift searches (2024)</a></li>
          </ul></details>`
        }
      ]
    },

    /* ----------------------------------------------------------- VOICE ACTOR */
    {
      id: "voiceactor",
      kind: "collage",
      color: "#a78bfa",
      label: "Pile-ons",
      title: "One quote-post, two fanbases at war",
      images: [
        {
          src: "imgs/voiceactor1.png", w: 762, h: 994,
          alt: "Genshin Impact voice-actor role announcement and a thread of replies between a fellow voice actor and fans",
          caption: "Mar 2025: the Kinich role announcement, a fellow cast member’s reply (“kinda diabolical”), and fans arguing underneath."
        },
        {
          src: "imgs/voiceactor2.png", w: 412, h: 2048,
          alt: "Full thread with a Community Note saying the new voice actor had no knowledge of the strike",
          caption: "The same reply with a Community Note attached: the new actor, who is Japan-based, reportedly had no knowledge of the strike. 1.2M views."
        }
      ],
      steps: [
        {
          h: "What happened",
          html: `<p>On <strong>March 26, 2025</strong>, voice actor Jacob Takanashi announced he was the new English voice of Kinich in <em>Genshin Impact</em>, replacing John Patneaude, who had stopped work during the SAG-AFTRA video-game strike.</p>
          <p>A fellow cast member, Kayli Mills, replied that it was <strong>“kinda diabolical,”</strong> and “an easy grab for clout.” The reply reached <strong>1.2M views</strong>. A Community Note later said Takanashi, who is based in Japan, reportedly had no knowledge of the strike. Fans of both sides piled on, and coverage described the backlash spreading across the English cast.</p>`
        },
        {
          h: "Why this is a problem",
          html: `<ul>
            <li><strong>A 280-character verdict on a named person</strong> can reach a million people before the facts are known.</li>
            <li><strong>The correction arrives late and small.</strong> A Community Note is crowd-rated and sits under a post that is already viral.</li>
            <li><strong>Quote-posts and replies reward outrage.</strong> Each reaction pulls in the next fan, until the argument is between fanbases rather than the people involved.</li>
            <li>The targets were working actors, and some were not the people the anger was meant for.</li>
          </ul>`
        },
        {
          h: "What Twitter should do",
          html: `<ul>
            <li><strong>Detect pile-ons.</strong> When replies and quote-posts to one person surge, limit replies from accounts that do not follow them.</li>
            <li><strong>Get context to the post faster</strong> by escalating notes on fast-rising posts about named individuals.</li>
            <li><strong>Add friction before reposting</strong> accusations that name a private person.</li>
            <li><strong>Enforce harassment rules evenly</strong> and give targets tools to filter the flood.</li>
          </ul>
          <details class="sources"><summary>Sources</summary><ul>
            <li><a href="https://www.pcgamer.com/gaming-industry/diabolical-genshin-impacts-english-cast-gives-new-vo-the-cold-shoulder-after-he-frames-replacing-a-striking-actor-as-an-opportunity-to-carry-the-flame" target="_blank" rel="noopener">PC Gamer: English cast reaction to the recast</a></li>
            <li><a href="https://pushsquare.com/news/2025/03/genshin-impact-community-in-flames-as-english-cast-turn-on-new-voice-actor" target="_blank" rel="noopener">Push Square: community in flames</a></li>
          </ul></details>`
        }
      ]
    },

    /* ------------------------------------------------------------- STREAMER */
    {
      id: "streamer",
      kind: "collage",
      color: "#fb923c",
      label: "Extremist rhetoric",
      title: "A large audience, an unclear rulebook",
      images: [
        {
          src: "imgs/streamerterrorism1.png", w: 583, h: 954,
          alt: "Post by streamer Hasan Piker about Hamas quoting a video of Queens protesters chanting support for Hamas, 2.1M views",
          caption: "Jan 9, 2026: a streamer’s post about Hamas quoting video of protesters in Queens. 2.1M views, 11K likes."
        }
      ],
      steps: [
        {
          h: "What happened",
          html: `<p>On <strong>January 8, 2026</strong>, protesters outside a synagogue in Queens, New York chanted “say it loud, say it clear, we support Hamas here.” Political figures condemned it. On <strong>January 9</strong>, streamer Hasan Piker quoted the video and wrote that <strong>“hamas is a thousand times better than the fascist settler colonial apartheid state.”</strong> The post drew <strong>2.1M views</strong>. A follow-up said he did not expect a US politician to come out as “pro hamas.”</p>
          <p>Hamas is designated a terrorist organization by the United States. We quote the post and leave the judgment to you.</p>`
        },
        {
          h: "Why this is a problem",
          html: `<p>X has a written <strong>Violent and Hateful Entities policy</strong>. It says users may not promote terrorist organizations or share their propaganda, with an exception for newsworthy or educational discussion.</p>
          <ul>
            <li><strong>Nobody can tell how the rule is applied.</strong> A post praising a designated group stays up with millions of views. Is it covered by the exception or not? X does not say.</li>
            <li><strong>Reach changes the stakes.</strong> The same sentence from a small account would not spread; from a large one it is amplified, and this one was aimed at an event at a synagogue.</li>
            <li>Opaque enforcement frustrates both people who want posts removed and people who want a clear free-speech guarantee.</li>
          </ul>`
        },
        {
          h: "What Twitter should do",
          html: `<ul>
            <li><strong>Apply written rules the same way at every follower count.</strong></li>
            <li><strong>Explain high-reach decisions publicly,</strong> for example in an enforcement log that says why a post stays up under the newsworthiness exception.</li>
            <li><strong>Do not algorithmically boost</strong> content praising designated groups.</li>
            <li><strong>Consult independent experts</strong> on hard cases, the role the old Trust &amp; Safety Council played.</li>
          </ul>
          <details class="sources"><summary>Sources</summary><ul>
            <li><a href="https://help.x.com/en/rules-and-policies/violent-entities" target="_blank" rel="noopener">X Help Center: Violent and hateful entities policy</a></li>
            <li><a href="https://www.cbsnews.com/newyork/news/pro-hamas-chant-queens-synagogue-protest" target="_blank" rel="noopener">CBS New York: protest outside Queens synagogue</a></li>
            <li><a href="https://jewishinsider.com/2026/01/hasan-piker-far-left-influencer-hamas-support-twitch-antisemitism/" target="_blank" rel="noopener">Jewish Insider: Piker post and reaction</a></li>
            <li><a href="https://www.adl.org/resources/article/hasan-piker-what-you-need-know" target="_blank" rel="noopener">ADL: Hasan Piker</a></li>
          </ul></details>`
        }
      ]
    },

    /* --------------------------------------------------------- DOC DROPPING */
    {
      id: "docdropping",
      kind: "collage",
      color: "#60a5fa",
      label: "Trial by timeline",
      title: "Document drops and verdicts in real time",
      images: [
        {
          src: "imgs/docdropping1.png", w: 601, h: 1134,
          alt: "Post by VTuber Hemomal linking a Google Doc titled Exposing Sykkuno, 40.4M views, with replies",
          caption: "Apr 10, 2026: a post linking a 32-page Google Doc with serious allegations. 40.4M views. Replies include harassment aimed at the accuser."
        },
        {
          src: "imgs/docdropping2.png", w: 357, h: 2048,
          alt: "Long thread by streamer Tectone summarizing several documents about a VTuber dispute, with his verdicts",
          caption: "Apr 26, 2025: a streamer summarizes four documents and two posts about another creator, with verdicts. 273.9K views."
        }
      ],
      steps: [
        {
          h: "What happened",
          html: `<p>A new genre has taken hold on X: the <strong>document drop</strong>. In <strong>April 2025</strong>, an artist published a Google Doc accusing the VTuber Sinder and her manager of manipulation, and several others followed with documents of their own. A streamer then read “4 documents, 2 posts” live for about 9,000 viewers and posted his verdict. <em>Those allegations were disputed, and the screenshot shows one person’s summary.</em></p>
          <p>On <strong>April 10, 2026</strong>, the VTuber Hemomal posted <em>“Exposing Sykkuno,”</em> a 32-page document calling the streamer a serial cheater and manipulator. It reached <strong>40.4M views</strong>. Sykkuno later publicly admitted being unfaithful, according to entertainment outlets. Hemomal said no minors were involved. These are allegations from one side, and the outlets reporting them are mostly entertainment sites.</p>`
        },
        {
          h: "Why this is a problem",
          html: `<ul>
            <li><strong>Verdicts spread faster than verification.</strong> Strong labels travelled to tens of millions of people before the accused had answered.</li>
            <li><strong>Everyone in the document is a target.</strong> People named in a document, and sometimes the accuser, get swept into a pile-on. The replies under the accusation include insults and sexual harassment aimed at the person who posted it.</li>
            <li><strong>There is no process.</strong> No right of reply, no pause, and nothing that distinguishes a documented allegation from a rumor.</li>
          </ul>`
        },
        {
          h: "What Twitter should do",
          html: `<ul>
            <li><strong>A pile-on circuit breaker.</strong> When replies or quote-posts to one account surge, limit replies from non-followers and warn the target.</li>
            <li><strong>Label as allegation.</strong> Add context to posts that name a private person, and link their response when they give one.</li>
            <li><strong>Enforce harassment rules for accusers and accused alike,</strong> and respond to targeted abuse quickly.</li>
            <li><strong>Make protective tools easy:</strong> reply filters, a temporary lockdown mode and fast appeals.</li>
          </ul>
          <details class="sources"><summary>Sources</summary><ul>
            <li><a href="https://tribune.com.pk/story/2602373/sykkuno-allegations-intensify-as-multiple-women-come-forward-with-claims-of-manipulation" target="_blank" rel="noopener">Express Tribune: Sykkuno allegations</a></li>
            <li><a href="https://trending.knowyourmeme.com/editorials/guides/whats-going-on-with-the-sykkuno-cheating-drama-the-streamer-and-his-girlfriends-response-to-the-serial-cheater-allegations-explained" target="_blank" rel="noopener">Know Your Meme: the Sykkuno allegations</a></li>
            <li><a href="https://knowyourmeme.com/memes/sinder-nanoless-redacted-drama" target="_blank" rel="noopener">Know Your Meme: Sinder / Nanoless drama</a></li>
            <li><a href="https://tribune.com.pk/story/2542732/vtuber-sinder-controversy-explained-after-artist-nanoless-accuses-her-of-manipulation-and-slander" target="_blank" rel="noopener">Express Tribune: Sinder controversy</a></li>
          </ul></details>`
        }
      ]
    },

    /* ---------------------------------------------------------------- OUTRO */
    {
      id: "outro",
      kind: "recap",
      color: "#1d9bf0",
      label: "What should change",
      title: "Free speech needs rules to work",
      recap: [
        ["Health", "Label and downrank, don’t go silent"],
        ["Extremism", "Watch for code words and coordination"],
        ["AI images", "Safety before launch, not paywalls"],
        ["Pile-ons", "Slow the surge, protect the target"],
        ["Reach", "One rulebook, enforced at every size"],
        ["Allegations", "Label them, and give a right of reply"]
      ],
      steps: [
        {
          h: "Free speech needs rules to work",
          html: `<p>Every case here involves speech. The problem in each is the <em>absence of working guardrails</em>: policies switched off, teams cut, rules enforced unevenly, and tools shipped before they were safe. A platform where the loudest and most coordinated voices win is not freer. It just works better for them.</p>`
        },
        {
          h: "What Twitter should do",
          html: `<ol class="asks">
            <li><strong>Rebuild safety capacity:</strong> trust-and-safety staff with local-language expertise, plus an independent safety council.</li>
            <li><strong>Write clear rules and enforce them the same way,</strong> at every follower count.</li>
            <li><strong>Ship AI features safely,</strong> with red-teaming and hard blocks before launch.</li>
            <li><strong>Add friction where harm travels fastest:</strong> pile-ons, calls to violence, unverified allegations.</li>
            <li><strong>Be transparent:</strong> publish enforcement data and explain high-reach decisions.</li>
            <li><strong>Protect the targets</strong> with filtering, lockdown tools and fast appeals.</li>
          </ol>`
        },
        {
          h: "About this project",
          html: `<p>This is an independent commentary project. Screenshots are reproduced for commentary and education. Claims inside screenshots are not endorsed and, where they are unverified, are labeled that way. Each section lists its sources. This project is not affiliated with X Corp.</p>`
        }
      ]
    }
  ]
};
