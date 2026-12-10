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
        ["Nov 3–5, 2020", "Before Musk: #StopTheSteal and “STOP THE COUNT!” spread on Twitter"],
        ["Jan 6, 2021", "Before Musk: Capitol attack, organized in plain sight online"],
        ["Jan 8, 2021", "Before Musk: Twitter permanently suspends Trump"],
        ["Oct 27, 2022", "Elon Musk completes his purchase of Twitter"],
        ["Nov 19, 2022", "Musk reinstates Trump’s account after a poll"],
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
          h: "A new owner, a new approach",
          html: `<p>"The purpose of Twitter is to serve the public conversation. We serve our global audience
          by focusing on the needs of the people who use our service, and we put them first in every step
          we take. We want to be a global town square, where people from around the world come
          together in an open and free exchange of ideas. We must be a trusted and healthy place that
          supports free and open democratic debate." - Jack Dorsey, Previous CEO of Twitter</p>
          <p>Elon Musk closed his purchase of Twitter on <strong>October 27, 2022</strong>, promising a platform with more free speech. Within weeks, The old moderation systems were replaced with community notes.</p>`
        },
        {
          h: "What changed",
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
          html: `<p>Seven cases follow, one of them from before Musk’s ownership, for comparison. On the left are the screenshots. <strong>Click a collage</strong> to open it full-screen, then <strong>click a screenshot</strong> to zoom in. On the right are the context, why it matters, and what Twitter should be doing instead.</p>`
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
          <p>The screenshots are from a search for “vaccine covid 19” in late November 2026. The top results include sweeping claims and promoted videos, next to a clip from a real news segment. Twitter as platform failed to fact-check these claims. Leading to misinformation spreading. It puts the responsibility on users to provide community notes, but those takes time to be approved.</p>`
        },
        {
          h: "Why this is a problem",
          html: `<ul>
            <li>“Top” search ranks by engagement: comments, retweets, and likes. Creating a feedback loop where misleading information can gain visibility more easily.</li>
            <li>Without labels, a verified badge, a video thumbnail and a news clip all carry the same weight.</li>
            <li>People search health questions at the moment they are making health decisions. Public-health experts warned when the policy ended that dropping it could discourage vaccination.</li>
            <li>Twitter's algorithm chosen these misinformation posts to push to the top of search results. </li>
            <li>THis kind of misinformation can spread rapidly and discourage people from getting vaccinated. Leading to public health risks. Such as the recent measles outbreaks.</li>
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
            <li><a href="https://www.cureus.com/articles/379966-the-2025-united-states-measles-crisis-when-vaccine-hesitancy-meets-reality#!/" target="_blank" rel="noopener">Recent Measles Outbreaks</a></li>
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
          <p>Organizers used a code phrase, <strong>“Festa da Selma”</strong> (“Selma’s party”), a play on <em>Festa da Selva</em>, a military war cry. One São Paulo researcher found it appeared on Twitter about <strong>three days</strong> before the attack and was shared by more than <strong>10,000 accounts</strong>. Posts on Jan 7–8 announced buses, invited “patriots,” and repeated claims, rejected by Brazil’s electoral authorities, that the election was stolen.</p>`
        },
        {
          h: "Why this is a problem",
          html: `<ul>
            <li><strong>It was a trend, not a one-off.</strong> The chart shows weeks of rising “patriotas” activity, with a coup-letter rumor on Dec 1, calls to join military-HQ camps on Dec 9, and buses set on fire on Dec 13, before the spike.</li>
            <li><strong>Code words beat keyword filters.</strong> Catching “Selma’s party” takes local-language experts and context, which is the kind of capacity cut when teams shrink.</li>
            <li><strong>Twitter was one link in a loop.</strong> The HKS study found that Twitter activity predicted spread on WhatsApp and in news coverage. It does not say Twitter caused the attack, but it shows the platform amplified the mobilization.</li>
            <li><strong>It happened again.</strong> Three years after the US Capitol attack, similar tactics were used in Brazil. And twitter played a role in amplifying the misinformation. No actions taken, nothing learned from mistakes.</li>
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
            <li><a href="https://x.com/CamilaRjUsa/status/1612184654974533632" target="_blank" rel="noopener">Camila tweet Brazil</a></li>
            <li><a href="https://x.com/Alexand59517985/status/1611811555619864581" target="_blank" rel="noopener">Alexandre tweet Brazil</a></li>
            <li><a href="https://web.archive.org/web/20230108224316/https://twitter.com/mito_2018/status/1611512336833028096" target="_blank" rel="noopener">Wayback archive brazil tweet 1</li>
            <li><a href="https://web.archive.org/web/20230113042931/https://twitter.com/TaquesWalkyria/status/1611668321056727046" target="_blank" rel="noopener">Wayback archive brazil tweet 2</li>
            <li><a href="https://web.archive.org/web/20230125172415/https://twitter.com/vozdopovobrazil/status/1612159792302227458" target="_blank" rel="noopener">Wayback archive brazil tweet 3</li>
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
            <li><a href="https://www.nytimes.com/2026/01/22/technology/grok-x-ai-elon-musk-deepfakes.html" target="_blank" rel="noopener">NYTimes: Grok AI floods X with Sexual images</a></li>
            <li><a href="https://www.theguardian.com/commentisfree/2026/jan/06/elon-musk-grok-chatbot-children-x-owner" target="_blank" rel="noopener">The Guardian: Grok chatbot and sexualized images of children</a></li>
          </ul></details>`
        }
      ]
    },

    /* ------------------------------------------------------------- CAPITOL */
    {
      id: "capitol",
      kind: "collage",
      color: "#f87171",
      label: "Election disinformation",
      title: "January 6: the baseline from before Musk",
      images: [
        {
          src: "imgs/capitol4.png", w: 1269, h: 478,
          alt: "Tweet by Jack Posobiec on Nov 3, 2020 reading #StopTheSteal, 1,121 retweets and 5,067 likes",
          caption: "Nov 3, 2020, Election Day: the hashtag #StopTheSteal, posted by a verified account. 1,121 retweets, 5,067 likes."
        },
        {
          src: "imgs/capitol5.png", w: 1201, h: 574,
          alt: "Tweet by Donald Trump on Nov 5, 2020 reading STOP THE COUNT!, 37.9K retweets, 84.3K quote tweets, 175.5K likes",
          caption: "Nov 5, 2020: “STOP THE COUNT!” 37.9K retweets, 84.3K quote tweets, 175.5K likes."
        },
        {
          src: "imgs/capitol2.png", w: 1147, h: 555,
          alt: "Poster reading Operation Occupy The Capitol, Jan 6th 2021, All 50 States, 12:00pm, with hashtags WeAreTheStorm, 1776Rebel and OccupyCapitols",
          caption: "“Operation Occupy The Capitol,” Jan 6, 2021, 12:00pm. The poster circulated on 8kun, Gab, Twitter and other platforms, and was linked to QAnon accounts."
        },
        {
          src: "imgs/capitol3.png", w: 525, h: 813,
          alt: "Tweets from Jan 5 and 6, 2021: PATRIOTS, ARE YOU READY TO FIGHT; FIGHT! FIGHT! FIGHT!; 1 Navy Seal quoting a post asking how many Marines it would take to arrest 70% of Congress",
          caption: "Jan 5–6, 2021: “PATRIOTS, ARE YOU READY TO FIGHT,” “FIGHT! FIGHT! FIGHT!” and a quote-post asking “How many Marines would it take to arrest 70% of Congress?”"
        },
        {
          src: "imgs/capitol6.png", w: 1192, h: 460,
          alt: "Tweet by Donald Trump on Jan 6, 2021 at 8:17 AM: States want to correct their votes... All Mike Pence has to do is send them back to the States, AND WE WIN. Do it Mike, this is a time for extreme courage!",
          caption: "Jan 6, 2021, 8:17 AM: “All Mike Pence has to do is send them back to the States, AND WE WIN. Do it Mike, this is a time for extreme courage!”"
        },
        {
          src: "imgs/capitol1.png", w: 486, h: 760,
          alt: "Tweet by Lin Wood on Jan 6, 2021 at 11:23 AM: The time has come Patriots. TODAY IS OUR DAY, with a 1776 Again flag image",
          caption: "Jan 6, 2021, 11:23 AM: “The time has come Patriots… There will not be another chance… TODAY IS OUR DAY.”"
        },
        {
          src: "imgs/capitol7.png", w: 1075, h: 769,
          alt: "Ali Alexander filming himself with a view of the US Capitol and the crowd, saying he does not disavow or denounce the attack",
          caption: "Jan 6, 2021: Ali Alexander films himself overlooking the Capitol as the attack goes on: “I don’t disavow this. I do not denounce this.”"
        }
      ],
      steps: [
        {
          h: "What happened",
          html: `<p><strong>This case comes from before Musk.</strong> We include it because it is the event that trust-and-safety rules were built to prevent, and because the same pattern shows up in the Brazil case.</p>
          <p>On <strong>Election Day, Nov 3, 2020</strong>, the hashtag <strong>#StopTheSteal</strong> was already on Twitter, posted by a verified account. On <strong>Nov 5</strong>, President Trump tweeted <strong>“STOP THE COUNT!”</strong> On <strong>Dec 19</strong> he tweeted “Big protest in DC on January 6th. Be there, will be wild!” and on <strong>Dec 26</strong> activist Ali Alexander told followers “President Trump invited you so now it’s your turn to invite a fellow patriot.”</p>
          <p>On <strong>Jan 6, 2021</strong>, posts called on “patriots” to fight, a poster for “Operation Occupy The Capitol” was circulating online, and Trump tweeted at 8:17 AM that Vice President Pence could “send them back to the States.” Later that day Alexander filmed the attack and said he did not denounce it.</p>
          <p>Twitter <strong>permanently suspended Trump on Jan 8, 2021</strong>, citing the risk of further incitement of violence. On <strong>Nov 19, 2022</strong>, weeks after buying the company, Musk reinstated the account after a poll in which about 15 million accounts voted and 51.8% said yes.</p>`
        },
        {
          h: "Why this is a problem",
          html: `<ul>
            <li><strong>It was organized in plain sight.</strong> The DFRLab’s timeline notes that most of the material was posted openly on social platforms and forums, in the weeks before the attack.</li>
            <li><strong>The biggest reach came from big accounts.</strong> “STOP THE COUNT!” alone drew over 84,000 quote tweets and 175,000 likes, and the #StopTheSteal post came from the US president's account. Nothing was done to prevent the raid.</li>
            <li><strong>It is hard to prove cause.</strong> The same timeline warns that aggregate social-media metrics “do not illustrate causality” the way individual posts do. We are showing what was posted and when, not claiming Twitter alone caused the attack.</li>
            <li><strong>The suspension came after the harm, not before it,</strong> and the 2022 reinstatement shows how quickly a platform can reverse a safety decision once leadership changes. This is the same reactive pattern as the other cases.</li>
          </ul>`
        },
        {
          h: "What Twitter should do",
          html: `<ul>
            <li><strong>Apply incitement rules to the biggest accounts first.</strong> A call to “fight” from a head of state, with a date and a place, carries more risk than the same words from a small account.</li>
            <li><strong>Add friction on election-result claims,</strong> such as context labels and limits on resharing, while results are still being counted and certified.</li>
            <li><strong>Watch for event mobilization,</strong> for example posters, hashtags and dates that repeat across accounts, and share signals with other platforms where it is also spreading.</li>
            <li><strong>Write down reinstatement criteria.</strong> If a suspended account returns, publish what changed and how future violations will be handled, rather than deciding by poll.</li>
          </ul>
          <details class="sources"><summary>Sources</summary><ul>
            <li><a href="https://www.justsecurity.org/74622/stopthesteal-timeline-of-social-media-and-extremist-activities-leading-to-1-6-insurrection/" target="_blank" rel="noopener">Just Security / DFRLab: #StopTheSteal timeline of social media and extremist activities (Feb 2021)</a></li>
            <li><a href="https://eagleton.rutgers.edu/wp-content/uploads/2021/01/NCRI-Assessment-of-the-Capitol-Riots-2.pdf" target="_blank" rel="noopener">Rutgers Miller Center / NCRI: Assessment of the Capitol Riots (Jan 2021)</a></li>
            <li><a href="https://www.aljazeera.com/news/2022/11/20/elon-musk-reinstates-donald-trumps-twitter-account" target="_blank" rel="noopener">Al Jazeera: Musk reinstates Trump’s Twitter account</a></li>
            <li><a href="https://www.axios.com/2022/11/20/donald-trump-back-on-twitter-elon-musk" target="_blank" rel="noopener">Axios: Trump back on Twitter after Musk poll</a></li>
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
            <li><strong>A verdict on a named person</strong> can reach a million people before the facts are known.</li>
            <li><strong>The correction arrives late and small.</strong> A Community Note is crowd-rated and sits under a post that is already viral.</li>
            <li><strong>Quote-posts and replies reward outrage.</strong> Each reaction pulls in the next fan, until the argument is between fanbases rather than the people involved.</li>
            <li>The targets were working actors, and some were not the people the anger was meant for.</li>
            <li>Promoting fandom wars to drive traffic, disregarding the harm caused. The priority is given to engagement metrics.</li>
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
          <p><strong>Hamas is designated a terrorist organization by the United States.</strong> </p>`
        },
        {
          h: "Why this is a problem",
          html: `<p>X has a written <strong>Violent and Hateful Entities policy</strong>. It says users may not promote terrorist organizations or share their propaganda, with an exception for newsworthy or educational discussion.</p>
          <ul>
            <li><strong>Nobody can tell how the rule is applied.</strong> A post praising a designated group stays up with millions of views. Is it covered by the exception or not? X does not say.</li>
            <li><strong>Reach changes the stakes.</strong> The same sentence from a small account would not spread; from a large one it is amplified, and this one was aimed at an event at a synagogue.</li>
            <li>Opaque enforcement frustrates both people who want posts removed and people who want a clear free-speech guarantee.</li>
            <li>Similar to president Trump's incidents, the platform failed to prevent the spread of misinformation and hate speech. Popular individuals are given some sort of protection against consequences.</li>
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
        ["Health", "There needs to be preventive measures to stop misinformation from spreading, especially when it comes to medical knowledge."],
        ["Extremism", "Better system to detect and prevent calls to violence, restricting the reach of extremist content."],
        ["AI images", "Baseline safety rules for AI image tools, especially when it comes to sexualized content and minors."],
        ["Elections", "Increase moderation capacity and local-language expertise, especially during elections and civic events."],
        ["Pile-ons", "Restrict replies and quote-posts when a post about a named person surges, and give victims tools to filter spam and harassment."],
        ["Reach", "One standarized set of rules, applied the same way at every follower count, regardless of their social status."],
        ["Allegations", "Allow the accused to respond, allowing same exposure for both sides, and label posts as allegations until verified."],
      ],
      steps: [
        {
          h: "Free speech needs rules to work",
          html: `<p>Every case here involves speech. The problem in each is the <em>absence of working guardrails</em>: policies switched off, teams cut, rules enforced unevenly, and tools shipped before they were safe. X as a platform, to bring a global marketplace of ideas had lost its original mission. A malicious actor who’s promoted by the algorithm not because its ideas are good, but because of the outrage driving traffic for the site.</p>`
        },
        {
          h: "Free speech, monetized",
          html: `<p>The original mission of Free Speech and a global place to exchange ideas had been eroded by the drive for profit. For Twitter to accomplish this goal, it seeks to use the data it has to drive maximum amount of traffic to boost its advertising business. Selecting contents with no care for factual truth and its wellbeing of the user. Changes to the checkmark systems and its new monetization program shows how it is incentivizing users to post whatever can drive the most click, rather than genuine place to exchange ideas. It has turned its human user into a content machine that keeps pumping out individual posts similar to a digital piecework to whatever content is profitable.</p>`
        },
        {
          h: "About this project",
          html: `<p>This is an independent commentary project. Screenshots are reproduced for commentary and education. Claims inside screenshots are not endorsement from the author. Each section below has its sources. This project is not affiliated with X Corp (also known as Twitter)</p>
          <p>The website was made with the help of Claude. All words are written by Haoyu Lin and Xiaohui Chen.</p>`
        }
      ]
    }
  ]
};
