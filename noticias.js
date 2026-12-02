window.NOTICIAS_AUTO = [
  {
    "title": "A new form of memory helps robots learn complex skills",
    "link": "https://news.mit.edu/2026/new-form-memory-helps-robots-learn-complex-skills-1201",
    "description": "If “to err is human,” you could say robots are superhuman. They’re more error-prone than we are, even&nbsp;when tasked with things like home and factory chores that we might consider easy.One reason for these mistakes is...",
    "abstract": "If “to err is human,” you could say robots are superhuman. They’re more error-prone than we are, even&nbsp;when tasked with things like home and factory chores that we might consider easy.One reason for these mistakes is that robots struggle to&nbsp;extract relevant details from the past and act on them in real-time, even with vision-language models (VLMs), which interpret visual inputs, such as videos and images, along with natural language.&nbsp;Recent approaches use AI agents, which are semi-autonomous programs based on VLMs, that, in this case, decide when robots should interpret specific details from a long history of camera frames. However, this can lead to errors, high compute costs, and poor reactivity.A new approach, called “Workspace Models” from researchers at MIT’s Computer Science and Artificial Intelligence Laboratory (CSAIL) and Carnegie Mellon University’s Machine Learning Department (MLD), reformulates the agentic pipeline used to compress history for robots. Instead of relying on a VLM to search through data on the spot, these large VLMs do the reasoning offline. During that process, these models teach the robot how to memorize key details by training a smaller module (also called the Workspace Model) that enables robotic arms, for example, to plan their next move in milliseconds in response to changes in their environment.Two heads are better than oneWorkspace Models learn how to recall key details by essentially converting a history of observations into high-dimensional data points, called “latent vectors,” which encode information relevant for predicting future actions. At training time, this involves two VLMs: one to review videos, while another extracts spatial data from the images in the video. The Workspace Model is tasked with compressing the observations it’s seen so far into latent vectors that effectively contain this “salient” information picked earlier by the VLMs. The Workspace Model then trains another small model, called a policy, that predicts actions from the latent vectors.At test time, the Workspace Model and a policy work in tandem to achieve fast responsiveness to what it sees on camera. That’s because the VLMs offloaded a kind of muscle memory to a more lightweight model. Without much thought, the robot can quickly place a block, for example, back in a drawer, simply by reacting to changes in visual and position-based inputs.Nitish Dashora, a CSAIL researcher and lead author on a&nbsp;paper presenting on this, says the system provides a considerable latency (how quickly the robot can react) upgrade over agentic approaches. “Today we’re seeing more people use frontier models to power robots, but they take a long time to run,” adds Dashora, who is also a PhD student in MIT’s Department of Electrical Engineering and Computer Science (EECS). “If we want robots to surpass human performance one day, we might want to look towards a lighter, more compact system to do tasks, like what you see with our approach.”Their experiments show the performance upgrade Workspace Models give robots. Across virtual and real-world tests on a robotic arm, the system successfully picked up and put away cubes about 92 percent of the time, roughly 25 percentage points higher than the next-best approach, which used an agent to look up particular keyframes. The reason? CSAIL and MLD’s system encoded salient details better than its competitors.In these demos, the Workspace Models system was the fastest among models capable of long-term memory reasoning. And that skill would be especially useful in dynamic environments like kitchens, where a robot would need to quickly recall salient info when doing memory-intensive chores.A “latent harness”While CSAIL and MLD’s approach doesn’t use AI agents, it potentially clarifies their role in operating robots.“It might be more efficient if agents don’t actually control robots,” Dashora says. “They could instead act as meta-learners, orchestrating what the models learn.” The agents would basically choose which muscle memory skills to give a robot, helping the machine do chores as humans do: without thinking too hard about it.Dashora and his colleagues’ system also puts a spin on key infrastructure within AI agents called “harnesses.” They typically strap a model into a particular task and decide when to call tools. Workspace Models flip that: frontier models decide offline which computations matter, and those are distilled into lightweight modules.The system could unlock further gains in efficiency and accuracy with a few tweaks. Currently, it takes in long sequences of inputs that scale up computation, but a recurrent approach could reduce overhead by ensuring the system takes in less data. And to improve Workspace Models’ spatial understanding and task execution, the team intends to train it using robotics-specific VLMs.Pulkit Agrawal, MIT EECS associate professor and CSAIL principal investigator, is another author on this paper who views the work as a novel approach to robot memory. “It's often the case that a robot’s next action depends on something it saw many steps ago, but how can it learn what to remember? The naive solution of simply keeping all experience in memory doesn't work because robotics is data-constrained, and it requires a lot of data to distinguish what memory is important,” he says. “If robots are unable to make this distinction, they can overfit and fail when they have to manipulate new objects, function in new environments, and be reliable in the messy real world. Workspace Models provide a solution to this problem.”“During inference, large-scale foundation models can form agentic harnesses to iteratively answer questions by making robots actively engage with the environment. But they’re slow and computationally expensive,” adds Sarvesh Patil, a robotics researcher at Carnegie Mellon who wasn’t involved with the paper. “Workspace Models amortize both of these costs to training time and mitigate the need for deliberative supervision at inference, resulting in tremendous time and cost savings at deployment. In the future, we can have robotic policies with long-term memory and reasoning via workspace models, working in real time to make robots safer and more effective in their environments.”&nbsp;This project was supervised by Agrawal, who leads the Improbable AI Lab at CSAIL, and Max Simchowitz, a former postdoc at CSAIL who is now an assistant professor at Carnegie Mellon. They wrote the paper with Dashora, Carnegie Mellon master’s student Douglas Chen, and two CSAIL affiliates: Idan Shenfeld Amit SM ’24, PhD ’26 and Technical Associate John Marangola. They presented their work at the Conference on Robot Learning in November.&nbsp;The research was supported, in part, by Korea’s&nbsp;Ministry of Trade, Industry, and Energy, and is based on work supported by the U.S. National Science Foundation.",
    "pubDate": "Tue, 01 Dec 2026 16:35:00 -0500",
    "category": "ai_tech",
    "provider": "press",
    "source": "MIT News AI"
  },
  {
    "title": "Children, AI, and chatbots",
    "link": "https://news.mit.edu/2026/children-ai-and-chatbots-1201",
    "description": "The recent Arthur Miller Lecture on Science and Ethics focused on advances in children's toys with artificial intelligence capabilities and the implications for childhood and society.“Artificial Companions: What AI Toys ...",
    "abstract": "The recent Arthur Miller Lecture on Science and Ethics focused on advances in children's toys with artificial intelligence capabilities and the implications for childhood and society.“Artificial Companions: What AI Toys Mean for the Future of Childhood,” held Monday, Oct. 26, in the MIT Welcome Center, featured research presentations and a panel discussion moderated by&nbsp;Eden Medina, professor and head of MIT’s&nbsp;Program in Science, Technology, and Society (STS). The event gathered leaders from industry and academia to discuss artificial intelligence, AI safety, and the technology’s effective use.&nbsp;In opening remarks, Medina described a world in which AI’s prominence couldn’t be understated.“This is an important topic, and it is a timely one, as we are in a moment both where AI seems to be everywhere, and where we are interacting with computers in ways that seem to be human, and doing so with increasing frequency,” she began.&nbsp;Medina drew a sharp contrast between recent “smart” children’s devices like Furbies and Tamagotchis, and toys being produced with AI-enabled features.“The capabilities of these older toys cannot compare to the new capabilities that AI has opened for the toy industry, including a new generation of toys that can respond to children's voice, touch, and gestures, and learn how to respond to children through increasing interactions over time,” she continued.The&nbsp;annual lecture series honors the memory of Arthur Miller ’45, noted for his distinguished work in electronic measurement and instrumentation. Presented by STS, each lecture focuses on research and ideas at the intersection of science and ethics, and is made possible by the Miller family’s generosity.&nbsp;AI, devices, and impactsOpening the lecture, each panelist spoke for 10 minutes on a related topic before sitting for a conversation with one another and attendees.&nbsp;Panelists included:&nbsp;Mimi Ito, professor at the University of California at Irvine, where she directs the&nbsp;Connected Learning Lab;Mike Rizkalla, CEO and founder of&nbsp;Snorble, a technology company that designs interactive, screen-free smart companion devices for children; andSherry Turkle, the Abby Rockefeller Mauzé Professor of the Social Studies of Science and Technology in STS and founding director of the MIT Initiative on Technology and Self.Rizkalla’s presentation, titled “Joy, Laughter, and Love,” described physical AI and its increasing prominence in children’s toy design, beginning with his role in animation and continuing through his work at Snorble.&nbsp;A self-described AI optimist, he highlighted some of the successes related to physical AI and its development. “From 2010 to 2020, there was less than $4 billion investment in physical AI and humanoid robotics. And then in 2020, we had $4.9 billion,” he reported.However, Rizkalla continues, the work is not without its challenges.&nbsp;“Capital and incentives are completely misaligned,” Rizkalla said. “You know, when we talk about the idea of where capital is going, and in terms of the opportunity for builders, we're seeing that a lot of focus is not necessarily on human characteristics or things that actually help with humanity; it's more about things that can be quick wins.”Ito then delivered the talk “AI for Social, Cultural, and Community Connection.” Beginning with an anecdote about her family’s immersion in the digital ecosystem — “Alexa was at the dinner table with us,” she recalled — Ito described technology’s impact on her family specifically and on society more broadly.&nbsp;“One of the ways that we can understand these changes is a growth in children's agency over time,” she said. “I think it's important to situate what's happening with [generative AI] within this broader trend that we've been seeing for decades now about digital tools providing all of us, but especially young people who may not have had the ability to reach out to others with shared interests, or to trade and exchange things like they do with Pokemon.”Turkle opened her presentation by reminding the audience of how AI can get things wrong. “I just want to share that I was recently introduced to a group like this as a professor at STS, and as a former poetry editor of The New Yorker,” Turkle began. Turkle, it turns out, has never been a poetry editor at The New Yorker.AI is “de-skilling” children, Turkle said. “I’m interviewing kids [for a research project, and], they also feel like they don't know how to do very much, or they worry that they don't know themselves how to do very much,” she added.&nbsp;Shared differences and approaches to AI&nbsp;The evening concluded with a panel discussion. Asked about their central concerns regarding AI and toys, each panelist offered a unique perspective.&nbsp;“One of the challenges, I think, when it comes to this technology is that because it is a statistical model, what it inherently is trying to do is, it's trying to solve and keep, as Sherry pointed out, keep that relationship going,” Rizkalla said. “I think that there are opportunities where, in the future, we will see models that have a certain development structure or a certain format that allow us to see some real value in all facets.”&nbsp;Turkle took issue with some of Snorble's features, which, despite working offline and excluding generative AI in its design, will tell users “I love you.” Turkle finds this aspect of its operation problematic.&nbsp;“I think that this use of the first person in chatbots has got to go,” Turkle said of chatbot design features that appear to give them agency and human-like personas. “Maybe that engagement comes at too high a price for kids.”&nbsp;Having the conversation with others in the space, Turkle continued, was cause for optimism.&nbsp;Ito, meanwhile, lauded the possibilities for AI to assist children with developmental challenges. “There are ways that AI can support social relational stuff,” she said. “I've always thought Pokemon, you know, was a concrete manifestation of a Japanese cultural approach towards non-human creatures and the way that we can bond and engage socially.”&nbsp;In speaking with the audience about AI guardrails, panelists agreed on the need for guidelines, with Turkle advocating for comprehensive protections and Ito and Rizkalla advising moderation.&nbsp;&nbsp;“In terms of guardrails around AI, I think that there's an aspect and there's a sense of because it's so vast in terms of what it can do, we kind of need to focus on incentive,” Rizkalla said. “The incentives between capital, between builders, and between the outcomes for our family are misaligned.”&nbsp;“These age-based total bans are problematic,” Ito noted, “because kids don't magically become good internet citizens at 13.” The bans, Ito continued, “disproportionately harm some of the most vulnerable groups, like disabled kids, neurodivergent kids, where online sociability is a lifeline to social connection.”&nbsp;Turkle argued for the value of protections because of the potential harm for children. “I think you have to really make a strong case for why you want a nonexistent thing to say to a child, ‘I love you, I'm your person,’” she said.&nbsp;Participants also described exciting new research underway in the field. Ito described colleagues’ work on a National Institutes of Health-supported investigation into how multilingual, low-income families are using AI and technology. Rizkalla lauds AI’s potential to help children read and engage better with one another. Ultimately, participants agreed that the responsibility for moderating access to and engagement with technology is a human one.&nbsp;“The rule is that you decide what's important to your family, and decide technology access and norms around that,” Ito said.&nbsp;",
    "pubDate": "Tue, 01 Dec 2026 17:00:00 -0500",
    "category": "ai_tech",
    "provider": "press",
    "source": "MIT News AI"
  },
  {
    "title": "A hidden cost of weight-loss drugs may have a surprisingly simple solution",
    "link": "https://www.sciencedaily.com/releases/2026/11/261128193128.htm",
    "description": "Combining the popular weight-loss drug tirzepatide with resistance training can significantly reduce lean tissue loss while actually increasing muscle strength. The landmark study suggests that lifting weights could be k...",
    "abstract": "Combining the popular weight-loss drug tirzepatide with resistance training can significantly reduce lean tissue loss while actually increasing muscle strength. The landmark study suggests that lifting weights could be key to unlocking healthier, more functional weight loss.",
    "pubDate": "Tue, 01 Dec 2026 19:31:53 EST",
    "category": "longevity",
    "provider": "press",
    "source": "ScienceDaily Longevity"
  },
  {
    "title": "Popular artificial sweetener contains a chemical that can break apart human DNA",
    "link": "https://www.sciencedaily.com/releases/2026/12/261202040211.htm",
    "description": "A chemical found in the popular artificial sweetener sucralose and produced during its digestion can damage DNA in human cells, laboratory experiments reveal. Researchers also uncovered concerning effects on gut health a...",
    "abstract": "A chemical found in the popular artificial sweetener sucralose and produced during its digestion can damage DNA in human cells, laboratory experiments reveal. Researchers also uncovered concerning effects on gut health and gene activity, raising fresh questions about the sweetener’s safety.",
    "pubDate": "Wed, 02 Dec 2026 04:02:11 EST",
    "category": "longevity",
    "provider": "press",
    "source": "ScienceDaily Longevity"
  },
  {
    "title": "A star exploded nearly 850 years ago but somehow survived",
    "link": "https://www.sciencedaily.com/releases/2026/11/261130004243.htm",
    "description": "Astronomers have captured the most detailed view yet of a mysterious supernova remnant created by a stellar explosion witnessed in 1181. Its spectacular, firework-like streaks are actually chains of enormous gas knots re...",
    "abstract": "Astronomers have captured the most detailed view yet of a mysterious supernova remnant created by a stellar explosion witnessed in 1181. Its spectacular, firework-like streaks are actually chains of enormous gas knots resembling pearls on a string, each spanning several times the width of our solar system’s planetary region. A surviving “zombie star” sits almost perfectly at its center, providing intriguing clues about the rare explosion.",
    "pubDate": "Tue, 01 Dec 2026 08:26:31 EST",
    "category": "astro",
    "provider": "press",
    "source": "ScienceDaily Space"
  },
  {
    "title": "Scientists grow potatoes in simulated Moon soil with remarkable results",
    "link": "https://www.sciencedaily.com/releases/2026/12/261201005903.htm",
    "description": "Future astronauts could grow their own potatoes on the Moon using little more than lunar soil and recycled organic waste. NASA-funded researchers discovered that adding 30% vermicompost to simulated lunar soil allowed po...",
    "abstract": "Future astronauts could grow their own potatoes on the Moon using little more than lunar soil and recycled organic waste. NASA-funded researchers discovered that adding 30% vermicompost to simulated lunar soil allowed potatoes to grow just as successfully as those cultivated in Earth soil. The potatoes maintained their nutritional quality and showed no significant increase in naturally occurring toxins.",
    "pubDate": "Tue, 01 Dec 2026 22:25:23 EST",
    "category": "astro",
    "provider": "press",
    "source": "ScienceDaily Space"
  },
  {
    "title": "Mitochondrial mutation, drift and selection during human development and aging",
    "link": "https://www.nature.com/articles/s41588-026-02858-7",
    "description": "Nature Genetics, Published online: 02 December 2026; doi:10.1038/s41588-026-02858-7Analysis of mitochondrial DNA mutations in over 7,000 clonal genomes from human blood and other tissues reveals how mutation, genetic dri...",
    "abstract": "Nature Genetics, Published online: 02 December 2026; doi:10.1038/s41588-026-02858-7Analysis of mitochondrial DNA mutations in over 7,000 clonal genomes from human blood and other tissues reveals how mutation, genetic drift and selection shape heteroplasmy throughout life, and assesses their value as natural markers of cell lineage.",
    "pubDate": "2026-12-02T12:04:57.680363",
    "category": "genetics",
    "provider": "nature",
    "source": "Nature Genetics"
  },
  {
    "title": "Mapping whole-tissue spatial multi-omics at single-cell resolution with STEP",
    "link": "https://www.nature.com/articles/s41588-026-02846-x",
    "description": "Nature Genetics, Published online: 02 December 2026; doi:10.1038/s41588-026-02846-xThis study introduces STEP, a computational framework that integrates probabilistic inference with deep learning for the integration of h...",
    "abstract": "Nature Genetics, Published online: 02 December 2026; doi:10.1038/s41588-026-02846-xThis study introduces STEP, a computational framework that integrates probabilistic inference with deep learning for the integration of histology, spatially resolved transcriptomics, and single-cell and/or multi-omics data.",
    "pubDate": "2026-12-02T12:04:57.680336",
    "category": "genetics",
    "provider": "nature",
    "source": "Nature Genetics"
  },
  {
    "title": "Multi-omics analysis of human bone marrow across fetal and adult stages informs strategies for in vitro B lymphopoiesis",
    "link": "https://www.nature.com/articles/s41588-026-02836-z",
    "description": "Nature Genetics, Published online: 02 December 2026; doi:10.1038/s41588-026-02836-zThe authors present a single-cell multi-omics analysis of human B cell development using fetal and adult bone marrow, and a human iPS cel...",
    "abstract": "Nature Genetics, Published online: 02 December 2026; doi:10.1038/s41588-026-02836-zThe authors present a single-cell multi-omics analysis of human B cell development using fetal and adult bone marrow, and a human iPS cell-based in vitro technique to generate B cell precursors from human induced pluripotent stem cells.",
    "pubDate": "2026-12-02T12:04:57.680312",
    "category": "genetics",
    "provider": "nature",
    "source": "Nature Genetics"
  },
  {
    "title": "Anomalous diffusion and localization in a disorder-free atomic mixture",
    "link": "https://www.nature.com/articles/s41567-026-03539-2",
    "description": "Nature Physics, Published online: 02 December 2026; doi:10.1038/s41567-026-03539-2Whether quantum interference can disrupt diffusion without external disorder remains unclear. A temperature-driven crossover from diffusio...",
    "abstract": "Nature Physics, Published online: 02 December 2026; doi:10.1038/s41567-026-03539-2Whether quantum interference can disrupt diffusion without external disorder remains unclear. A temperature-driven crossover from diffusion to subdiffusion has now been observed in an ultracold mixture of heavy and light Fermi gases.",
    "pubDate": "2026-12-02T12:04:57.598188",
    "category": "physics",
    "provider": "nature",
    "source": "Nature Physics"
  },
  {
    "title": "Hidden phase boundary reveals multicomponent superconductivity in UTe2",
    "link": "https://www.nature.com/articles/s41567-026-03517-8",
    "description": "Nature Physics, Published online: 02 December 2026; doi:10.1038/s41567-026-03517-8Multiple forms of superconducting order can in principle coexist within a single material, but demonstrating this coexistence has proved d...",
    "abstract": "Nature Physics, Published online: 02 December 2026; doi:10.1038/s41567-026-03517-8Multiple forms of superconducting order can in principle coexist within a single material, but demonstrating this coexistence has proved difficult. Now, multicomponent superconductivity has been demonstrated in UTe2 under the application of hydrostatic pressure, as well as under an applied magnetic field.",
    "pubDate": "2026-12-02T12:04:57.598165",
    "category": "physics",
    "provider": "nature",
    "source": "Nature Physics"
  },
  {
    "title": "Hole- and electron-doped infinite-layer cuprate superconductors",
    "link": "https://www.nature.com/articles/s41586-026-11486-4",
    "description": "Nature, Published online: 01 December 2026; doi:10.1038/s41586-026-11486-4Hole- and electron-doped infinite-layer cuprate superconductors",
    "abstract": "Nature, Published online: 01 December 2026; doi:10.1038/s41586-026-11486-4Hole- and electron-doped infinite-layer cuprate superconductors",
    "pubDate": "2026-12-02T12:04:57.470941",
    "category": "bio",
    "provider": "nature",
    "source": "Nature"
  },
  {
    "title": "Warning: this product contains fluorocarbons",
    "link": "https://www.nature.com/articles/d41586-026-03726-4",
    "description": "Nature, Published online: 01 December 2026; doi:10.1038/d41586-026-03726-4The FDA proposes warning labels on products containing fluorocarbons and a reader shares a tip for keeping moisture out of thermometers, in our we...",
    "abstract": "Nature, Published online: 01 December 2026; doi:10.1038/d41586-026-03726-4The FDA proposes warning labels on products containing fluorocarbons and a reader shares a tip for keeping moisture out of thermometers, in our weekly dip into Nature’s archive.",
    "pubDate": "2026-12-02T12:04:57.470926",
    "category": "bio",
    "provider": "nature",
    "source": "Nature"
  },
  {
    "title": "Preprints are surging: how will science deal with the deluge?",
    "link": "https://www.nature.com/articles/d41586-026-03881-8",
    "description": "Nature, Published online: 02 December 2026; doi:10.1038/d41586-026-03881-8Some researchers argue that unreviewed manuscripts posted online are the future of science.",
    "abstract": "Nature, Published online: 02 December 2026; doi:10.1038/d41586-026-03881-8Some researchers argue that unreviewed manuscripts posted online are the future of science.",
    "pubDate": "2026-12-02T12:04:57.470874",
    "category": "bio",
    "provider": "nature",
    "source": "Nature"
  },
  {
    "title": "Corrections to the scientific record need to be meaningful and timely, but not rushed",
    "link": "https://www.nature.com/articles/d41586-026-03892-5",
    "description": "Nature, Published online: 02 December 2026; doi:10.1038/d41586-026-03892-5A high-level committee says journals take too long to correct the scientific record. Improvements will need the involvement of funders and institu...",
    "abstract": "Nature, Published online: 02 December 2026; doi:10.1038/d41586-026-03892-5A high-level committee says journals take too long to correct the scientific record. Improvements will need the involvement of funders and institutions, too.",
    "pubDate": "2026-12-02T12:04:57.470848",
    "category": "bio",
    "provider": "nature",
    "source": "Nature"
  },
  {
    "title": "Challenges posed by extrachromosomal DNA in cancer",
    "link": "https://www.nature.com/articles/s41588-026-02814-5",
    "description": "Nature Genetics, Published online: 01 December 2026; doi:10.1038/s41588-026-02814-5By untethering tumor DNA from chromosomal constraints, extrachromosomal DNA (ecDNA) imparts an architectural feature that underpins the a...",
    "abstract": "Nature Genetics, Published online: 01 December 2026; doi:10.1038/s41588-026-02814-5By untethering tumor DNA from chromosomal constraints, extrachromosomal DNA (ecDNA) imparts an architectural feature that underpins the aggressiveness of many cancers. This review discusses the unique biology of ecDNA and highlights its therapeutic potential.",
    "pubDate": "2026-12-01T13:08:23.763375",
    "category": "genetics",
    "provider": "nature",
    "source": "Nature Genetics"
  },
  {
    "title": "Root microbiota enhance rice salt tolerance via a specific bacterial metabolite",
    "link": "https://www.nature.com/articles/s41588-026-02847-w",
    "description": "Nature Genetics, Published online: 01 December 2026; doi:10.1038/s41588-026-02847-wThis study reveals how a rice gene OsLEA12 shapes the root microbiota to enhance salt tolerance, identifying a beneficial bacterium and i...",
    "abstract": "Nature Genetics, Published online: 01 December 2026; doi:10.1038/s41588-026-02847-wThis study reveals how a rice gene OsLEA12 shapes the root microbiota to enhance salt tolerance, identifying a beneficial bacterium and its metabolite that improve ion balance and plant performance under salt stress.",
    "pubDate": "2026-12-01T13:08:23.763353",
    "category": "genetics",
    "provider": "nature",
    "source": "Nature Genetics"
  },
  {
    "title": "Chinese scientists are flocking home: the transition isn’t always easy",
    "link": "https://www.nature.com/articles/d41586-026-03880-9",
    "description": "Nature, Published online: 01 December 2026; doi:10.1038/d41586-026-03880-9Academics are returning to China at a higher rate than in the past. Although many find opportunities, some are struggling with the change.",
    "abstract": "Nature, Published online: 01 December 2026; doi:10.1038/d41586-026-03880-9Academics are returning to China at a higher rate than in the past. Although many find opportunities, some are struggling with the change.",
    "pubDate": "2026-12-01T13:08:23.458730",
    "category": "bio",
    "provider": "nature",
    "source": "Nature"
  },
  {
    "title": "Regulators must keep testing AI systems even after initial release",
    "link": "https://www.nature.com/articles/d41586-026-03910-6",
    "description": "Nature, Published online: 01 December 2026; doi:10.1038/d41586-026-03910-6Regulators must keep testing AI systems even after initial release",
    "abstract": "Nature, Published online: 01 December 2026; doi:10.1038/d41586-026-03910-6Regulators must keep testing AI systems even after initial release",
    "pubDate": "2026-12-01T13:08:23.458718",
    "category": "bio",
    "provider": "nature",
    "source": "Nature"
  },
  {
    "title": "AI could broaden the search for Nobel-worthy science",
    "link": "https://www.nature.com/articles/d41586-026-03908-0",
    "description": "Nature, Published online: 01 December 2026; doi:10.1038/d41586-026-03908-0AI could broaden the search for Nobel-worthy science",
    "abstract": "Nature, Published online: 01 December 2026; doi:10.1038/d41586-026-03908-0AI could broaden the search for Nobel-worthy science",
    "pubDate": "2026-12-01T13:08:23.458707",
    "category": "bio",
    "provider": "nature",
    "source": "Nature"
  },
  {
    "title": "Researchers need more transparency on philanthropic commitments",
    "link": "https://www.nature.com/articles/d41586-026-03911-5",
    "description": "Nature, Published online: 01 December 2026; doi:10.1038/d41586-026-03911-5Researchers need more transparency on philanthropic commitments",
    "abstract": "Nature, Published online: 01 December 2026; doi:10.1038/d41586-026-03911-5Researchers need more transparency on philanthropic commitments",
    "pubDate": "2026-12-01T13:08:23.458696",
    "category": "bio",
    "provider": "nature",
    "source": "Nature"
  },
  {
    "title": "Protected areas must take future ecosystem change into account",
    "link": "https://www.nature.com/articles/d41586-026-03909-z",
    "description": "Nature, Published online: 01 December 2026; doi:10.1038/d41586-026-03909-zProtected areas must take future ecosystem change into account",
    "abstract": "Nature, Published online: 01 December 2026; doi:10.1038/d41586-026-03909-zProtected areas must take future ecosystem change into account",
    "pubDate": "2026-12-01T13:08:23.458662",
    "category": "bio",
    "provider": "nature",
    "source": "Nature"
  },
  {
    "title": "At MIT, Darío Gil SM ’00, PhD ’03 says, “we are in the middle of a computing revolution”",
    "link": "https://news.mit.edu/2026/mit-dario-gil-says-we-are-middle-computing-revolution-1130",
    "description": "“We are in the middle of a computing revolution that is going to transform the practice of science and engineering in the United States and the world,” said Darío Gil SM ’00, PhD ’03, U.S. Under Secretary for Science at ...",
    "abstract": "“We are in the middle of a computing revolution that is going to transform the practice of science and engineering in the United States and the world,” said Darío Gil SM ’00, PhD ’03, U.S. Under Secretary for Science at the U.S. Department of Energy, during the 2026 Nano Summit, hosted by MIT.nano.In a conversation with MIT Provost Anantha Chandrakasan, Gil discussed the Genesis Mission, a national initiative to harness artificial intelligence for breakthroughs in energy, discovery science, and national security. The Genesis Mission has identified 33 national science and technology challenges, spanning areas from energy and physical sciences to health and space, and selected 297 projects to address them. Fifteen are from MIT.&nbsp;Gil said the effort depends on partnership. “We want to do something as ambitious as transforming how we do science and engineering. We’ve got to do it, from the beginning, together, collaboratively,” he said, calling for collaboration across government, industry philanthropy, universities, and states.&nbsp;Part of the work is building the computing infrastructure to accelerate scientific discovery. Gil pointed to fusion, the electric grid, biology, and drug discovery as areas where AI could shorten the path to results, and argued for developing open-source, open-weight models and shared datasets that researchers can customize, adapt, and study. He said national laboratories and universities are well-placed to lead.&nbsp;“I am very optimistic that if we equip all of you [national laboratories and universities] with the computing necessary, with the knowledge and the methodology with which to do that, you have both the problem selection, the domain expertise, unique instruments to carry this out. Then you push that frontier forward in a way that feels very different than the current state, where it feels like the entire frontier in AI is being created elsewhere,” he said.Gil also stressed the need to prepare the next generation of scientists and engineers with the expertise in both their chosen field and AI. “We’ve got to have a way to motivate, inspire, and support a whole new generation of our fellow citizens going into science and engineering.”New approaches to discoverySupporting the next generation of scientists and engineers is a central mission of MIT.nano, and a theme reflected throughout the 2026 Nano Summit. “How can we rethink the way we discover, so that we can achieve what isn’t possible today?” asked Vladimir Bulović, director of MIT.nano and the Fariborz Masseh (1990) Professor of Emerging Technologies, in his opening remarks. “Many of the technologies that will define the next decade will begin at the nanoscale, but the next breakthroughs will not come from nanoscience alone; indeed, they’ll emerge because of connections across the disciplines that provide new approaches to discover.”One of these approaches is using AI for materials discovery. In a session chaired by MIT Lammot du Pont Professor of Chemical Engineering Heather Kulik, MIT faculty discussed using AI to revolutionize the study of quantum materials and to generate new materials based on target functionality. Markus Buehler, the Jerry McAfee (1940) Professor in Engineering at MIT, also spoke about the open-source model. “It is really a golden age for open-access science, a chance to share everything,” he said. “This will accelerate progress.”Speeding to scaleHow can we speed the process all the way to scaling of real commercial products? Autonomous laboratories have accelerated the predication and synthesis of new materials, said Richard Gottscho, former executive vice president and CTO at Lam Research, but turning those results into reliable, functional devices remains a challenge. “If we want to speed up innovation, we have to close this slowest learning loop,” he said.&nbsp;Livia Racz, associate head of the Advanced Technology Division at MIT Lincoln Laboratory, echoed the need to accelerate the path from research to production. “We need to enable broadly accessible, fast, hands-on microelectronics innovation,” she said. Racz challenged the audience to consider how the semiconductor industry could develop an AI-enabled mini-fab that generates the data needed to get from rapid fabrication to real-world applications.Accelerating innovation through shared facilitiesAs Gil stressed, the way to accelerate and evolve with AI must be through collaboration. Introducing the session with leaders of shared experimental facilities at MIT, Harvard University, and Stanford University, Bulović asked, “What does it take to manage and provide the opportunities that shared facilities bring together for their users?” The speakers highlighted four foci that collectively support the next generation of research advancements and technology translation: workforce development, the startup ecosystem, coordination among facilities, and the expected transformational impact of the agentic AI.Jorg Scholvin, associate director for Fab.nano, described the many educational entry points into MIT.nano — undergraduate classes, first-year seminars, hands-on lab tours, graduate-level projects, and startups. “The unique catalyst that we have as a shared facility is the lab spaces and the hands-on experience,” said Scholvin. “We are in an ideal position to assist with workforce development and amplify the training impact.”&nbsp;William Wilson, executive director of the Center for Nanoscale Systems at Harvard University, discussed the role of the shared experimental university facilities in supporting startups and commercializing new technologies. “Shared facilities on university campuses have become the innovation infrastructure for new deep-tech technologies,” he said. “We have become innovation accelerators.”Accelerating innovation by coordinating the capabilities among the different institutions was the focus for Anna Osherov, associate director for Charcterization.nano, who introduced Hydra — an online platform being developed by MIT.nano with support from the Northeast Microelectronics Coalition Hub (NEMC) — that aims to unify multiple lab management systems in one place, giving researchers a real-time, broad view of available regional equipment and resources that can help them accelerate their advancements.Shared access facilities generate massive amounts of data, but putting it to use is another matter. “We lack the infrastructure to apply it in a meaningful way,” said Mary Tang, managing director at the Stanford University Nanofabrication Facility. She described how university nanofacilities should collaborate to develop shared approaches to AI integration with industry engagement, aiming to enhance research productivity and prepare researchers to effectively engage with the agentic-assisted research.From 1,600 facility users, 1,600 storiesThe next generation of scientists and engineers is already working on the next set of discoveries. At MIT.nano alone, facility users come from over 40 departments, labs, and centers at MIT, in addition to external users from other academic institutions, government, startups, and industry, totaling approximately 1,600 researchers. The breadth of that research was on display in the final session of the 2026 Nano Summit, where students, postdocs, and industry researchers presented work on atomic scale materials design, quantum computing, superconducting materials, red blood cell development, and more.&nbsp;“The hardest thing for us, at MIT.nano,” concluded Bulović, “is choosing what not to focus on in a particular day, as there is so much about which to be inspired.”",
    "pubDate": "Mon, 30 Nov 2026 16:00:00 -0500",
    "category": "ai_tech",
    "provider": "press",
    "source": "MIT News AI"
  },
  {
    "title": "Scientists challenge a Nobel Prize-winning theory of how we hear",
    "link": "https://www.sciencedaily.com/releases/2026/11/261130004227.htm",
    "description": "New research challenges a Nobel Prize-winning understanding of hearing, revealing that low-frequency sounds trigger synchronized vibrations across distant regions of the inner ear. The discovery could transform scientist...",
    "abstract": "New research challenges a Nobel Prize-winning understanding of hearing, revealing that low-frequency sounds trigger synchronized vibrations across distant regions of the inner ear. The discovery could transform scientists’ understanding of how we process sound and lead to significant improvements in cochlear implant technology.",
    "pubDate": "Mon, 30 Nov 2026 07:34:53 EST",
    "category": "longevity",
    "provider": "press",
    "source": "ScienceDaily Longevity"
  },
  {
    "title": "Multi-ancestry genome-wide association study of adolescent-onset depression",
    "link": "https://www.nature.com/articles/s41588-026-02849-8",
    "description": "Nature Genetics, Published online: 30 November 2026; doi:10.1038/s41588-026-02849-8This study identifies genetic variants linked to adolescent-onset depression, revealing age-specific biological mechanisms, drug repurpos...",
    "abstract": "Nature Genetics, Published online: 30 November 2026; doi:10.1038/s41588-026-02849-8This study identifies genetic variants linked to adolescent-onset depression, revealing age-specific biological mechanisms, drug repurposing targets and links to puberty timing.",
    "pubDate": "2026-11-30T23:50:00.130160",
    "category": "genetics",
    "provider": "nature",
    "source": "Nature Genetics"
  },
  {
    "title": "Multiview learning of mutational patterns improves pancancer prediction of homologous recombination deficiency and platinum response",
    "link": "https://www.nature.com/articles/s41588-026-02861-y",
    "description": "Nature Genetics, Published online: 30 November 2026; doi:10.1038/s41588-026-02861-yHRD-Fuse is a multiview artificial intelligence model trained on pancancer whole-genome sequences that integrates multiple variant classe...",
    "abstract": "Nature Genetics, Published online: 30 November 2026; doi:10.1038/s41588-026-02861-yHRD-Fuse is a multiview artificial intelligence model trained on pancancer whole-genome sequences that integrates multiple variant classes to improve prediction of homologous recombination deficiency and platinum therapy response.",
    "pubDate": "2026-11-30T23:50:00.130139",
    "category": "genetics",
    "provider": "nature",
    "source": "Nature Genetics"
  },
  {
    "title": "Hall effect of trions",
    "link": "https://www.nature.com/articles/s41567-026-03541-8",
    "description": "Nature Physics, Published online: 30 November 2026; doi:10.1038/s41567-026-03541-8Trions, three charged particles tethered together by Coulomb interactions, are observed to move together in magnetic fields, even though t...",
    "abstract": "Nature Physics, Published online: 30 November 2026; doi:10.1038/s41567-026-03541-8Trions, three charged particles tethered together by Coulomb interactions, are observed to move together in magnetic fields, even though the magnetic forces acting on the constituent positive and negative charges point in opposite directions.",
    "pubDate": "2026-11-30T23:50:00.055697",
    "category": "physics",
    "provider": "nature",
    "source": "Nature Physics"
  },
  {
    "title": "What 580,000 ChatGPT messages reveal about how scientists use AI",
    "link": "https://www.nature.com/articles/d41586-026-03898-z",
    "description": "Nature, Published online: 30 November 2026; doi:10.1038/d41586-026-03898-zStudy from OpenAI finds that scientists are using AI models to aid understanding, write papers, analyse results and develop software.",
    "abstract": "Nature, Published online: 30 November 2026; doi:10.1038/d41586-026-03898-zStudy from OpenAI finds that scientists are using AI models to aid understanding, write papers, analyse results and develop software.",
    "pubDate": "2026-11-30T23:49:58.816536",
    "category": "bio",
    "provider": "nature",
    "source": "Nature"
  },
  {
    "title": "Fisheries are smarter — but will they be sustainable?",
    "link": "https://www.nature.com/articles/d41586-026-03886-3",
    "description": "Nature, Published online: 30 November 2026; doi:10.1038/d41586-026-03886-3Use of AI, satellite Internet and robotics can boost catches and protect species in a warming climate, if a balance is struck.",
    "abstract": "Nature, Published online: 30 November 2026; doi:10.1038/d41586-026-03886-3Use of AI, satellite Internet and robotics can boost catches and protect species in a warming climate, if a balance is struck.",
    "pubDate": "2026-11-30T23:49:58.816526",
    "category": "bio",
    "provider": "nature",
    "source": "Nature"
  },
  {
    "title": "How gaps in biology’s ‘infinite library’ inspired Frances Arnold’s winning work",
    "link": "https://www.nature.com/articles/d41586-026-03883-6",
    "description": "Nature, Published online: 30 November 2026; doi:10.1038/d41586-026-03883-6An unconventional account of the Nobel-prizewinning chemist’s life and career shows how literary ideas have driven biological discovery.",
    "abstract": "Nature, Published online: 30 November 2026; doi:10.1038/d41586-026-03883-6An unconventional account of the Nobel-prizewinning chemist’s life and career shows how literary ideas have driven biological discovery.",
    "pubDate": "2026-11-30T23:49:58.816515",
    "category": "bio",
    "provider": "nature",
    "source": "Nature"
  },
  {
    "title": "Biologists are learning to love quantum computers. Here’s why",
    "link": "https://www.nature.com/articles/d41586-026-03882-7",
    "description": "Nature, Published online: 30 November 2026; doi:10.1038/d41586-026-03882-7Quantum computing is starting to assist developments in the life sciences — and might even have found its killer application.",
    "abstract": "Nature, Published online: 30 November 2026; doi:10.1038/d41586-026-03882-7Quantum computing is starting to assist developments in the life sciences — and might even have found its killer application.",
    "pubDate": "2026-11-30T23:49:58.816499",
    "category": "bio",
    "provider": "nature",
    "source": "Nature"
  },
  {
    "title": "Author Correction: Assembly of functionally integrated human forebrain spheroids",
    "link": "https://www.nature.com/articles/s41586-026-11472-w",
    "description": "Nature, Published online: 30 November 2026; doi:10.1038/s41586-026-11472-wAuthor Correction: Assembly of functionally integrated human forebrain spheroids",
    "abstract": "Nature, Published online: 30 November 2026; doi:10.1038/s41586-026-11472-wAuthor Correction: Assembly of functionally integrated human forebrain spheroids",
    "pubDate": "2026-11-30T23:49:58.816483",
    "category": "bio",
    "provider": "nature",
    "source": "Nature"
  },
  {
    "title": "Author Correction: A cell identity switch allows residual BCC to survive Hedgehog pathway inhibition",
    "link": "https://www.nature.com/articles/s41586-026-11468-6",
    "description": "Nature, Published online: 30 November 2026; doi:10.1038/s41586-026-11468-6Author Correction: A cell identity switch allows residual BCC to survive Hedgehog pathway inhibition",
    "abstract": "Nature, Published online: 30 November 2026; doi:10.1038/s41586-026-11468-6Author Correction: A cell identity switch allows residual BCC to survive Hedgehog pathway inhibition",
    "pubDate": "2026-11-30T23:49:58.816462",
    "category": "bio",
    "provider": "nature",
    "source": "Nature"
  },
  {
    "title": "A new model helps AI and humans team up effectively",
    "link": "https://news.mit.edu/2026/new-model-helps-ai-and-humans-team-up-effectively-1130",
    "description": "Even the most capable AI assistant won’t improve the accuracy of a human decision-maker if the human doesn’t realize the AI is telling them something they already know. In fact, this misunderstanding can hurt the team’s ...",
    "abstract": "Even the most capable AI assistant won’t improve the accuracy of a human decision-maker if the human doesn’t realize the AI is telling them something they already know. In fact, this misunderstanding can hurt the team’s performance.That’s a key finding from a new MIT study that explored how humans can effectively collaborate with AI assistants, like radiologists who consider AI recommendations when making diagnoses or real estate agents who use AI to evaluate housing prices.&nbsp;The researchers built a modeling framework that captures how a human’s behavioral biases and an AI model’s underlying mechanisms jointly determine the outcome of their collaboration.&nbsp;Their framework shows that human-AI teams can underperform if the human is unaware that the AI is reinforcing their beliefs — especially if those beliefs are incorrect. Performance can also be hindered if the human overreacts or underreacts to the AI’s information because they place the wrong level of trust in the model.Taking their model a step further, the researchers applied this framework to identify when certain interventions will improve performance, such as designing the right human-AI interfaces to calibrate trust.For instance, the framework could be used to pinpoint situations where a radiologist would be likely to assume their incorrect diagnosis is verified because the AI agrees with them. In this case, the interface could surface the model’s uncertainty to the radiologist and prompt them to seek other information sources.&nbsp;The framework can also guide the development of AI models that are trained to compensate for the knowledge gaps of their human collaborators.&nbsp;“We are interested in situations where humans and machines, together, can be better than either one alone, and that is inherently about effective collaboration. Our framework can be used to understand when your human-AI team is going to benefit from the assistance or when it is going to impair performance, but it can also be used to feed back into the way people design these systems,” says Dan Huttenlocher, dean of the MIT Schwarzman College of Computing, the Panasonic Professor of Electrical Engineering and Computer Science (EECS), and a co-author of this study.He is joined on the paper by lead author Dingwen Kong, an EECS graduate student in the Laboratory of Information and Decision Systems (LIDS) at MIT; Liang Lyu, an EECS graduate student in LIDS; Saurabh Amin, professor of civil and environmental engineering, co-director of the MIT Operations Research Center, and a principal investigator in LIDS; Amine Bennouna PhD ’24, a former MIT postdoc who is now an assistant professor at Northwestern University; and Asu Ozdaglar, deputy dean of academics for the MIT Schwarzman College of Computing, department head of EECS, and a principal investigator in LIDS. The research will be presented at the Conference on Neural Information Processing Systems.A clean frameworkWhether AI assistance helps human decision-makers in practice remains an open question.While exploring the scientific literature, the researchers found studies where AI assistance improves accuracy, others where it degrades performance, and many where it led to no improvements.“There was no clean modeling framework that allows us to accurately understand and map the conditions under which AI might hurt the collaboration, or when it could increase the accuracy of the team,” Amin explains.So, the researchers set out to develop one.In AI collaboration, the human and model each hold some information only they know. A human radiologist possesses expertise diagnosing fractures from X-rays based on training and clinical experience.&nbsp;On the other hand, the AI assistant has knowledge of edge cases or patients with rare characteristics the radiologist may have never encountered in practice.“To collaborate effectively, the human needs to combine these two information sources to make a final decision,” Kong says.The researchers zeroed in on two forms of human behavioral bias that interfere with that combination process.The first, correlation neglect, occurs when the human is unaware of how much overlap exists between the information the AI is providing and their own knowledge. This can cause the human to double-count this shared evidence.“If the AI is just repeating to you exactly what you are thinking, it will reinforce your belief without any true, new evidence. It is just an echo chamber, and you become more convinced it is telling you the right thing when it might not be,” says Bennouna.The second form of bias is the human’s tendency of over-trust or under-trust in the model because they are not fully aware of its true capabilities.Effective AI deploymentThe researchers developed a framework to capture the ways in which these two forms of bias, along with the underlying mechanisms of the model, determine how well the team performs.The framework shows that when correlation neglect is high and there is a lot of overlap between information the human and AI possess, the team will perform worse than either would on their own. Performance suffers more if the AI is more capable, since it provides stronger evidence to reinforce the human’s beliefs.Interestingly, the researchers found that some undertrust in the AI can counteract correlation neglect and improve the team’s performance.“We can calibrate the trust level in an optimal way to account for these misspecifications and make the system work more effectively,” Ozdaglar adds.For instance, in a situation where the framework identifies a high level of correlation neglect, one could warn the human collaborator about the AI to reduce their trust level. In situations with a low level of correlation neglect, one could encourage the human to use AI to increase their trust in the system.The framework could also inform the development of AI models specifically designed to boost team performance. It shows engineers when they should train a model using examples that differ from a human collaborator’s expertise in a particular application.The researchers applied their framework to a real-world case study, in which participants answered multiple choice questions about physics, math, and moral quandaries, with and without the help of AI.&nbsp;They found that the level of information overlap between the model and human varies widely, and that more capable models had less overlapping knowledge with humans. For instance, the&nbsp;participants tended to know less about physics equations than a powerful AI model did, but they had more knowledge about human morals.&nbsp;“Conceptually, they both have low overlap values, but for very different reasons,” Lyu says.&nbsp;While AI assistance improved the&nbsp;participants’ accuracy overall, the researchers found that study participants generally underutilized AI models in situations where they could improve team performance. Calibrating the humans’ level of trust boosted team performance by 2.6 percentage points, with higher gains when a model is more capable.Moving forward, the researchers want to continue expanding their framework and evaluate it in more domains, including AI-assisted diagnosis by radiologists.“This is a very first step in understanding how AI should be designed and deployed in a way that helps humans flourish and make better decisions,” says Ozdaglar. “We want AI to be a general-purpose technology, but there are some interventions that are needed based on the task at hand and the domain we are working in. Where you deploy matters and with AI, one size does not fit all.”",
    "pubDate": "Mon, 30 Nov 2026 00:00:00 -0500",
    "category": "ai_tech",
    "provider": "press",
    "source": "MIT News AI"
  },
  {
    "title": "The Moon needs its own official time: scientists can’t agree on what it should be",
    "link": "https://www.nature.com/articles/d41586-026-03889-0",
    "description": "Nature, Published online: 30 November 2026; doi:10.1038/d41586-026-03889-0Space agencies and metrologists want a standardized lunar time but can't agree on how best to define it.",
    "abstract": "Nature, Published online: 30 November 2026; doi:10.1038/d41586-026-03889-0Space agencies and metrologists want a standardized lunar time but can't agree on how best to define it.",
    "pubDate": "2026-11-30T10:48:16.281418",
    "category": "bio",
    "provider": "nature",
    "source": "Nature"
  },
  {
    "title": "Memory loss may not be the first warning sign of Alzheimer’s",
    "link": "https://www.sciencedaily.com/releases/2026/11/261127203635.htm",
    "description": "Alzheimer’s disease may begin undermining the brain’s ability to adapt long before it affects memory. Researchers discovered that animal models struggled with changing rules months before showing signs of memory impairme...",
    "abstract": "Alzheimer’s disease may begin undermining the brain’s ability to adapt long before it affects memory. Researchers discovered that animal models struggled with changing rules months before showing signs of memory impairment. Calming an overactive brain circuit restored cognitive flexibility and reduced the buildup of Alzheimer’s-related amyloid-beta.",
    "pubDate": "Sun, 29 Nov 2026 08:17:14 EST",
    "category": "longevity",
    "provider": "press",
    "source": "ScienceDaily Longevity"
  },
  {
    "title": "Black hole collisions may obey a surprisingly simple law of nature",
    "link": "https://www.sciencedaily.com/releases/2026/11/261126063330.htm",
    "description": "Physicists may have uncovered a surprisingly simple rule governing one of the universe’s most violent phenomena: black hole collisions. Instead of relying on enormously complex calculations, researchers found that the pr...",
    "abstract": "Physicists may have uncovered a surprisingly simple rule governing one of the universe’s most violent phenomena: black hole collisions. Instead of relying on enormously complex calculations, researchers found that the principle of maximizing entropy could predict the mass and spin of the resulting black hole with remarkable accuracy.",
    "pubDate": "Sun, 29 Nov 2026 06:03:12 EST",
    "category": "astro",
    "provider": "press",
    "source": "ScienceDaily Space"
  },
  {
    "title": "Ice at Mars’ north pole is far cleaner than scientists thought",
    "link": "https://www.sciencedaily.com/releases/2026/11/261127203631.htm",
    "description": "The ice at Mars’ north pole contains far less dust than scientists previously believed, potentially revealing new clues about the planet’s ancient climate. Researchers discovered layers of relatively clean ice separated ...",
    "abstract": "The ice at Mars’ north pole contains far less dust than scientists previously believed, potentially revealing new clues about the planet’s ancient climate. Researchers discovered layers of relatively clean ice separated by dustier layers, with dust concentrations closer to 3% rather than 25% in exposed older ice. These frozen deposits could hold valuable records of dramatic Martian ice ages.",
    "pubDate": "Sun, 29 Nov 2026 07:55:28 EST",
    "category": "astro",
    "provider": "press",
    "source": "ScienceDaily Space"
  },
  {
    "title": "Yale scientists may have found a shortcut to the anti-aging benefits of eating less",
    "link": "https://www.sciencedaily.com/releases/2026/11/261128010416.htm",
    "description": "Yale researchers have discovered that moderate calorie restriction reduces an immune protein linked to aging and chronic inflammation, apparently independently of weight loss. Blocking this protein could potentially mimi...",
    "abstract": "Yale researchers have discovered that moderate calorie restriction reduces an immune protein linked to aging and chronic inflammation, apparently independently of weight loss. Blocking this protein could potentially mimic some of the benefits of eating less and help people stay healthier for longer.",
    "pubDate": "Sat, 28 Nov 2026 08:44:12 EST",
    "category": "longevity",
    "provider": "press",
    "source": "ScienceDaily Longevity"
  },
  {
    "title": "James Webb discovers a nearly pristine galaxy from 13 billion years ago",
    "link": "https://www.sciencedaily.com/releases/2026/11/261126063322.htm",
    "description": "Astronomers have discovered an extraordinarily primitive galaxy from 13 billion years ago that may carry the chemical fingerprints of the universe’s first stars. The discovery could solve a decades-old mystery surroundin...",
    "abstract": "Astronomers have discovered an extraordinarily primitive galaxy from 13 billion years ago that may carry the chemical fingerprints of the universe’s first stars. The discovery could solve a decades-old mystery surrounding ancient galaxies near the Milky Way and reveal how the building blocks of life first spread across the cosmos.",
    "pubDate": "Fri, 27 Nov 2026 20:30:16 EST",
    "category": "astro",
    "provider": "press",
    "source": "ScienceDaily Space"
  },
  {
    "title": "Want your research cited in patents? Publishing open access increases your chances",
    "link": "https://www.nature.com/articles/d41586-026-03754-0",
    "description": "Nature, Published online: 27 November 2026; doi:10.1038/d41586-026-03754-0Studies are more likely to be cited in patents if they are freely available — legitimately or otherwise — researchers have found.",
    "abstract": "Nature, Published online: 27 November 2026; doi:10.1038/d41586-026-03754-0Studies are more likely to be cited in patents if they are freely available — legitimately or otherwise — researchers have found.",
    "pubDate": "2026-11-27T23:04:59.980919",
    "category": "bio",
    "provider": "nature",
    "source": "Nature"
  },
  {
    "title": "Author Correction: Artificial intelligence-enabled clinical phenotyping of human brown fat",
    "link": "https://www.nature.com/articles/s41586-026-11411-9",
    "description": "Nature, Published online: 27 November 2026; doi:10.1038/s41586-026-11411-9Author Correction: Artificial intelligence-enabled clinical phenotyping of human brown fat",
    "abstract": "Nature, Published online: 27 November 2026; doi:10.1038/s41586-026-11411-9Author Correction: Artificial intelligence-enabled clinical phenotyping of human brown fat",
    "pubDate": "2026-11-27T23:04:59.980906",
    "category": "bio",
    "provider": "nature",
    "source": "Nature"
  },
  {
    "title": "Audio long read: The world’s most precious brain samples — and what they teach us about being human",
    "link": "https://www.nature.com/articles/d41586-026-03900-8",
    "description": "Nature, Published online: 27 November 2026; doi:10.1038/d41586-026-03900-8Rare neurons taken from living humans are helping researchers test how brain cells behave in their natural environment.",
    "abstract": "Nature, Published online: 27 November 2026; doi:10.1038/d41586-026-03900-8Rare neurons taken from living humans are helping researchers test how brain cells behave in their natural environment.",
    "pubDate": "2026-11-27T23:04:59.980895",
    "category": "bio",
    "provider": "nature",
    "source": "Nature"
  },
  {
    "title": "One type of physical activity is linked to a 20% higher dementia risk",
    "link": "https://www.sciencedaily.com/releases/2026/11/261125045246.htm",
    "description": "A massive study has revealed that exercising for pleasure and performing physical labor at work may have surprisingly different implications for brain health. While recreational exercise was linked to a 24% lower dementi...",
    "abstract": "A massive study has revealed that exercising for pleasure and performing physical labor at work may have surprisingly different implications for brain health. While recreational exercise was linked to a 24% lower dementia risk, physically demanding work was associated with a 20% higher risk, suggesting that the context of movement matters.",
    "pubDate": "Fri, 27 Nov 2026 03:45:06 EST",
    "category": "longevity",
    "provider": "press",
    "source": "ScienceDaily Longevity"
  },
  {
    "title": "Sequential digital cognitive screening and plasma biomarkers for detection of Alzheimer’s disease",
    "link": "https://www.nature.com/articles/s43587-026-01290-0",
    "description": "Nature Aging, Published online: 27 November 2026; doi:10.1038/s43587-026-01290-0Researchers tested a sequential triaging approach that combined digital cognitive assessments and blood tests for the detection of Alzheimer...",
    "abstract": "Nature Aging, Published online: 27 November 2026; doi:10.1038/s43587-026-01290-0Researchers tested a sequential triaging approach that combined digital cognitive assessments and blood tests for the detection of Alzheimer’s disease. They found these two tools could save more than 60% of individuals from detailed cognitive evaluations and up to 85% from needing amyloid brain scans.",
    "pubDate": "2026-11-27T14:31:21.048536",
    "category": "longevity",
    "provider": "nature",
    "source": "Nature Aging"
  },
  {
    "title": "Decoding the role of cellular senescence in wounds",
    "link": "https://www.nature.com/articles/s43587-026-01294-w",
    "description": "Nature Aging, Published online: 27 November 2026; doi:10.1038/s43587-026-01294-wStudies that involve the direct manipulation of senescent cells, either by addition or elimination, in wound models have yielded conflicting...",
    "abstract": "Nature Aging, Published online: 27 November 2026; doi:10.1038/s43587-026-01294-wStudies that involve the direct manipulation of senescent cells, either by addition or elimination, in wound models have yielded conflicting results. This inconsistency probably reflects the inherently dynamic nature of wound healing and the complexity of targeting cellular senescence. In this Comment, we systematically evaluate current studies with respect to timing, experimental design and interventional strategies to clarify the role of various senescent-cell subpopulations in the wound healing process.",
    "pubDate": "2026-11-27T14:31:21.048503",
    "category": "longevity",
    "provider": "nature",
    "source": "Nature Aging"
  },
  {
    "title": "Genome-wide association analyses of suicidality identify 77 loci and implicate subcortical brain regions and synaptic pathways",
    "link": "https://www.nature.com/articles/s41588-026-02789-3",
    "description": "Nature Genetics, Published online: 27 November 2026; doi:10.1038/s41588-026-02789-3Multi-ancestry genome-wide association meta-analyses of suicidal ideation and behaviors identify 77 risk loci, including 59 previously un...",
    "abstract": "Nature Genetics, Published online: 27 November 2026; doi:10.1038/s41588-026-02789-3Multi-ancestry genome-wide association meta-analyses of suicidal ideation and behaviors identify 77 risk loci, including 59 previously unreported for these phenotypes. Prioritized genes implicate synaptic pathways and neuronal populations in subcortical brain regions.",
    "pubDate": "2026-11-27T14:31:21.011890",
    "category": "genetics",
    "provider": "nature",
    "source": "Nature Genetics"
  },
  {
    "title": "Human TRAF6 deficiency causes osteopetrosis, lymphoproliferation and immune deficiency",
    "link": "https://www.nature.com/articles/s41588-026-02833-2",
    "description": "Nature Genetics, Published online: 27 November 2026; doi:10.1038/s41588-026-02833-2An inborn error of immunity reveals that human tumor necrosis factor receptor-associated factor 6 is nonredundant for host defense agains...",
    "abstract": "Nature Genetics, Published online: 27 November 2026; doi:10.1038/s41588-026-02833-2An inborn error of immunity reveals that human tumor necrosis factor receptor-associated factor 6 is nonredundant for host defense against bacterial and viral infections, while constraining polyclonal expansion of CD4+ T cells.",
    "pubDate": "2026-11-27T14:31:21.011864",
    "category": "genetics",
    "provider": "nature",
    "source": "Nature Genetics"
  },
  {
    "title": "Differential active adhesion and a capillary instability drive global eversion and dissemination of bacterial colonies",
    "link": "https://www.nature.com/articles/s41567-026-03530-x",
    "description": "Nature Physics, Published online: 27 November 2026; doi:10.1038/s41567-026-03530-xChemical gradients help shape bacterial colonies. Now it is shown that these gradients can lead to a nonlinear shape instability in a colo...",
    "abstract": "Nature Physics, Published online: 27 November 2026; doi:10.1038/s41567-026-03530-xChemical gradients help shape bacterial colonies. Now it is shown that these gradients can lead to a nonlinear shape instability in a colony of Neisseria gonorrhoeae.",
    "pubDate": "2026-11-27T14:31:20.943507",
    "category": "physics",
    "provider": "nature",
    "source": "Nature Physics"
  },
  {
    "title": "Chemical gradients turn bacterial aggregates inside out",
    "link": "https://www.nature.com/articles/s41567-026-03531-w",
    "description": "Nature Physics, Published online: 27 November 2026; doi:10.1038/s41567-026-03531-wWhen a Neisseria gonorrhoeae aggregate grows large enough, cell–cell adhesion in the oxygen-deprived core is weaker than among peripheral ...",
    "abstract": "Nature Physics, Published online: 27 November 2026; doi:10.1038/s41567-026-03531-wWhen a Neisseria gonorrhoeae aggregate grows large enough, cell–cell adhesion in the oxygen-deprived core is weaker than among peripheral cells. This differential adhesion drives the inner cells to stream outward, causing colony eversion.",
    "pubDate": "2026-11-27T14:31:20.943482",
    "category": "physics",
    "provider": "nature",
    "source": "Nature Physics"
  },
  {
    "title": "Why the incoming US Congress should ban the development of self-improving AI",
    "link": "https://www.nature.com/articles/d41586-026-03849-8",
    "description": "Nature, Published online: 27 November 2026; doi:10.1038/d41586-026-03849-8Voters are demanding greater control over this new technology. Political leaders must respond by keeping humans in charge of AI development.",
    "abstract": "Nature, Published online: 27 November 2026; doi:10.1038/d41586-026-03849-8Voters are demanding greater control over this new technology. Political leaders must respond by keeping humans in charge of AI development.",
    "pubDate": "2026-11-27T14:31:20.853778",
    "category": "bio",
    "provider": "nature",
    "source": "Nature"
  },
  {
    "title": "Postcards from your graves",
    "link": "https://www.nature.com/articles/d41586-026-03523-z",
    "description": "Nature, Published online: 27 November 2026; doi:10.1038/d41586-026-03523-zA disastrous outcome.",
    "abstract": "Nature, Published online: 27 November 2026; doi:10.1038/d41586-026-03523-zA disastrous outcome.",
    "pubDate": "2026-11-27T14:31:20.853763",
    "category": "bio",
    "provider": "nature",
    "source": "Nature"
  },
  {
    "title": "Life-saving cancer drug pumped out by a plant",
    "link": "https://www.nature.com/articles/d41586-026-03801-w",
    "description": "Nature, Published online: 27 November 2026; doi:10.1038/d41586-026-03801-wIn a proof-of-concept study, scientists have coaxed a tobacco-related plant to synthesize the chemotherapy drug paclitaxel.",
    "abstract": "Nature, Published online: 27 November 2026; doi:10.1038/d41586-026-03801-wIn a proof-of-concept study, scientists have coaxed a tobacco-related plant to synthesize the chemotherapy drug paclitaxel.",
    "pubDate": "2026-11-27T14:31:20.853749",
    "category": "bio",
    "provider": "nature",
    "source": "Nature"
  },
  {
    "title": "Brain area’s mysterious role in speech decoded at last",
    "link": "https://www.nature.com/articles/d41586-026-03800-x",
    "description": "Nature, Published online: 27 November 2026; doi:10.1038/d41586-026-03800-xWernicke’s area is known for processing spoken words, but brain recordings reveal that it also makes a crucial contribution to a related cognitive...",
    "abstract": "Nature, Published online: 27 November 2026; doi:10.1038/d41586-026-03800-xWernicke’s area is known for processing spoken words, but brain recordings reveal that it also makes a crucial contribution to a related cognitive task.",
    "pubDate": "2026-11-27T14:31:20.853733",
    "category": "bio",
    "provider": "nature",
    "source": "Nature"
  },
  {
    "title": "The haunting loveliness of boglands: Books in brief",
    "link": "https://www.nature.com/articles/d41586-026-03885-4",
    "description": "Nature, Published online: 27 November 2026; doi:10.1038/d41586-026-03885-4Andrew Robinson reviews five of the best science picks.",
    "abstract": "Nature, Published online: 27 November 2026; doi:10.1038/d41586-026-03885-4Andrew Robinson reviews five of the best science picks.",
    "pubDate": "2026-11-27T14:31:20.853704",
    "category": "bio",
    "provider": "nature",
    "source": "Nature"
  },
  {
    "title": "Chromosome ‘glue’ could boost fertility by stabilizing ageing eggs",
    "link": "https://www.nature.com/articles/d41586-026-03874-7",
    "description": "Nature, Published online: 26 November 2026; doi:10.1038/d41586-026-03874-7A system tested in mice mimics a protein that declines with age and could help to improve fertility treatments in future.",
    "abstract": "Nature, Published online: 26 November 2026; doi:10.1038/d41586-026-03874-7A system tested in mice mimics a protein that declines with age and could help to improve fertility treatments in future.",
    "pubDate": "2026-11-27T04:39:41.152678",
    "category": "bio",
    "provider": "nature",
    "source": "Nature"
  },
  {
    "title": "Magic state cultivation on a superconducting quantum processor",
    "link": "https://www.science.org/doi/abs/10.1126/science.aee7961?af=R",
    "description": "Science, Volume 394, Issue 6827, Page 1007-1012, November 2026.",
    "abstract": "Science, Volume 394, Issue 6827, Page 1007-1012, November 2026.",
    "pubDate": "2026-11-26T22:41:52.109815",
    "category": "physics",
    "provider": "science",
    "source": "Science"
  },
  {
    "title": "Shared patterns of human milk composition link mammary gland function to infant growth",
    "link": "https://www.science.org/doi/abs/10.1126/science.aee7240?af=R",
    "description": "Science, Volume 394, Issue 6827, November 2026.",
    "abstract": "Science, Volume 394, Issue 6827, November 2026.",
    "pubDate": "2026-11-26T22:41:52.109803",
    "category": "physics",
    "provider": "science",
    "source": "Science"
  },
  {
    "title": "Mitochondrial profiling links tumor genotype to metabolic and immune vulnerabilities in liver cancer",
    "link": "https://www.science.org/doi/abs/10.1126/science.aeb7608?af=R",
    "description": "Science, Volume 394, Issue 6827, Page 972-981, November 2026.",
    "abstract": "Science, Volume 394, Issue 6827, Page 972-981, November 2026.",
    "pubDate": "2026-11-26T22:41:52.109790",
    "category": "physics",
    "provider": "science",
    "source": "Science"
  },
  {
    "title": "Priming of AGO2 by type I interferons balances inflammation and antiviral immunity",
    "link": "https://www.science.org/doi/abs/10.1126/science.adx9551?af=R",
    "description": "Science, Volume 394, Issue 6827, November 2026.",
    "abstract": "Science, Volume 394, Issue 6827, November 2026.",
    "pubDate": "2026-11-26T22:41:52.109777",
    "category": "physics",
    "provider": "science",
    "source": "Science"
  },
  {
    "title": "The original researchers would like a word",
    "link": "https://www.science.org/doi/abs/10.1126/science.aej2312?af=R",
    "description": "Science, Volume 394, Issue 6827, Page 946-946, November 2026.",
    "abstract": "Science, Volume 394, Issue 6827, Page 946-946, November 2026.",
    "pubDate": "2026-11-26T22:41:52.109763",
    "category": "physics",
    "provider": "science",
    "source": "Science"
  },
  {
    "title": "The absent-minded physicist who bested them all",
    "link": "https://www.science.org/doi/abs/10.1126/science.aem8414?af=R",
    "description": "Science, Volume 394, Issue 6827, Page 945-945, November 2026.",
    "abstract": "Science, Volume 394, Issue 6827, Page 945-945, November 2026.",
    "pubDate": "2026-11-26T22:41:52.109743",
    "category": "physics",
    "provider": "science",
    "source": "Science"
  },
  {
    "title": "Has AI just cracked Internet encryption? Rumoured ‘bombshell’ stuns scientists",
    "link": "https://www.nature.com/articles/d41586-026-03875-6",
    "description": "Nature, Published online: 26 November 2026; doi:10.1038/d41586-026-03875-6AI-generated algorithms could be about to break public-key cryptography, the technology central to commerce, banking and privacy.",
    "abstract": "Nature, Published online: 26 November 2026; doi:10.1038/d41586-026-03875-6AI-generated algorithms could be about to break public-key cryptography, the technology central to commerce, banking and privacy.",
    "pubDate": "2026-11-26T22:41:50.391988",
    "category": "bio",
    "provider": "nature",
    "source": "Nature"
  },
  {
    "title": "Editorial Expression of Concern: Dual control of nuclear EIN3 by bifurcate MAPK cascades in C2H4 signalling",
    "link": "https://www.nature.com/articles/s41586-026-11475-7",
    "description": "Nature, Published online: 26 November 2026; doi:10.1038/s41586-026-11475-7Editorial Expression of Concern: Dual control of nuclear EIN3 by bifurcate MAPK cascades in C2H4 signalling",
    "abstract": "Nature, Published online: 26 November 2026; doi:10.1038/s41586-026-11475-7Editorial Expression of Concern: Dual control of nuclear EIN3 by bifurcate MAPK cascades in C2H4 signalling",
    "pubDate": "2026-11-26T22:41:50.391943",
    "category": "bio",
    "provider": "nature",
    "source": "Nature"
  },
  {
    "title": "Too much of this common nutrient could be accelerating blood vessel aging",
    "link": "https://www.sciencedaily.com/releases/2026/11/261124055847.htm",
    "description": "Researchers have uncovered a kidney protein that may hold an important key to vascular aging and longevity. The protein helps prevent excess phosphate from accumulating in the blood and gradually turning flexible blood v...",
    "abstract": "Researchers have uncovered a kidney protein that may hold an important key to vascular aging and longevity. The protein helps prevent excess phosphate from accumulating in the blood and gradually turning flexible blood vessels rigid. In animal models, a deficiency accelerated blood vessel aging and significantly shortened lifespan, while reducing dietary phosphate helped lessen the damage.",
    "pubDate": "Wed, 25 Nov 2026 22:53:48 EST",
    "category": "longevity",
    "provider": "press",
    "source": "ScienceDaily Longevity"
  },
  {
    "title": "Deep beneath Australia, hidden caves could unlock the secrets of alien worlds",
    "link": "https://www.sciencedaily.com/releases/2026/11/261124055901.htm",
    "description": "Scientists have solved the mystery of strange trenches scattered across Australia’s vast Nullarbor Plain, revealing an extensive hidden world beneath the surface. These subtle landscape features are created as deeply bur...",
    "abstract": "Scientists have solved the mystery of strange trenches scattered across Australia’s vast Nullarbor Plain, revealing an extensive hidden world beneath the surface. These subtle landscape features are created as deeply buried cave systems slowly collapse upward over millions of years. The discovery could help researchers locate unexplored caves containing ancient environmental records and unusual life forms.",
    "pubDate": "Thu, 26 Nov 2026 06:06:15 EST",
    "category": "astro",
    "provider": "press",
    "source": "ScienceDaily Space"
  },
  {
    "title": "Age-related impairment of oncogenic surveillance promotes liver tumor initiation",
    "link": "https://www.nature.com/articles/s43587-026-01275-z",
    "description": "Nature Aging, Published online: 26 November 2026; doi:10.1038/s43587-026-01275-zUsing a mouse model of oncogene-induced senescence in hepatocytes, Yan, Zhu and colleagues report that aging weakens senescence immunosurvei...",
    "abstract": "Nature Aging, Published online: 26 November 2026; doi:10.1038/s43587-026-01275-zUsing a mouse model of oncogene-induced senescence in hepatocytes, Yan, Zhu and colleagues report that aging weakens senescence immunosurveillance, enabling liver tumors lacking the initiating oncogene mutation. Spp1+ macrophage depletion or senolytic treatment reduces tumor incidence in aged mice.",
    "pubDate": "2026-11-26T13:22:18.996144",
    "category": "longevity",
    "provider": "nature",
    "source": "Nature Aging"
  },
  {
    "title": "A brown planthopper effector promotes virulence by targeting the rice resistance protein BPH6",
    "link": "https://www.nature.com/articles/s41588-026-02859-6",
    "description": "Nature Genetics, Published online: 26 November 2026; doi:10.1038/s41588-026-02859-6Brown planthoppers use a gut protein, GPS6, to directly target and suppress the rice resistance protein BPH6, overcoming host defenses. T...",
    "abstract": "Nature Genetics, Published online: 26 November 2026; doi:10.1038/s41588-026-02859-6Brown planthoppers use a gut protein, GPS6, to directly target and suppress the rice resistance protein BPH6, overcoming host defenses. This reveals a key mechanism in the plant–insect arms race and imposes a fitness cost on the insect.",
    "pubDate": "2026-11-26T13:22:17.855288",
    "category": "genetics",
    "provider": "nature",
    "source": "Nature Genetics"
  },
  {
    "title": "A faint progenitor system for the faint Iax supernova 2024vjm",
    "link": "https://www.nature.com/articles/s41550-026-03024-z",
    "description": "Nature Astronomy, Published online: 26 November 2026; doi:10.1038/s41550-026-03024-zA Euclid space mission pre-explosion image shows that SN 2024vjm, one of the faintest supernovae, came from a faint white dwarf system. ...",
    "abstract": "Nature Astronomy, Published online: 26 November 2026; doi:10.1038/s41550-026-03024-zA Euclid space mission pre-explosion image shows that SN 2024vjm, one of the faintest supernovae, came from a faint white dwarf system. The weak explosion produced slow ejecta, explaining why the faintest thermonuclear supernovae fade slowly.",
    "pubDate": "2026-11-26T13:22:16.705748",
    "category": "astro",
    "provider": "nature",
    "source": "Nature Astronomy"
  },
  {
    "title": "Lower central dark matter densities in nearby galaxies than predicted by simulations",
    "link": "https://www.nature.com/articles/s41550-026-03017-y",
    "description": "Nature Astronomy, Published online: 26 November 2026; doi:10.1038/s41550-026-03017-yIn 136 nearby galaxies, dark matter profiles derived from motions of stars and gas yield central densities below cosmological prediction...",
    "abstract": "Nature Astronomy, Published online: 26 November 2026; doi:10.1038/s41550-026-03017-yIn 136 nearby galaxies, dark matter profiles derived from motions of stars and gas yield central densities below cosmological predictions. This discrepancy increases with galaxy mass and provides a benchmark for galaxy-formation models.",
    "pubDate": "2026-11-26T13:22:16.705730",
    "category": "astro",
    "provider": "nature",
    "source": "Nature Astronomy"
  },
  {
    "title": "Orangutans face bleak future after Indonesia’s devastating wildfires",
    "link": "https://www.nature.com/articles/d41586-026-03828-z",
    "description": "Nature, Published online: 26 November 2026; doi:10.1038/d41586-026-03828-zThe super El Niño intensified Indonesian fires, which ravaged the habitat of the critically endangered Bornean orangutan.",
    "abstract": "Nature, Published online: 26 November 2026; doi:10.1038/d41586-026-03828-zThe super El Niño intensified Indonesian fires, which ravaged the habitat of the critically endangered Bornean orangutan.",
    "pubDate": "2026-11-26T13:22:16.656605",
    "category": "bio",
    "provider": "nature",
    "source": "Nature"
  },
  {
    "title": "Navigating grief in academia: ways to find balance",
    "link": "https://www.nature.com/articles/d41586-026-02752-6",
    "description": "Nature, Published online: 26 November 2026; doi:10.1038/d41586-026-02752-6Pamela Yeh found it hard to manage grief and the demands of her work. Here are some steps that helped her to ease the burden.",
    "abstract": "Nature, Published online: 26 November 2026; doi:10.1038/d41586-026-02752-6Pamela Yeh found it hard to manage grief and the demands of her work. Here are some steps that helped her to ease the burden.",
    "pubDate": "2026-11-26T13:22:16.656582",
    "category": "bio",
    "provider": "nature",
    "source": "Nature"
  },
  {
    "title": "Astronomers may have discovered a black hole born before the first stars",
    "link": "https://www.sciencedaily.com/releases/2026/11/261122060346.htm",
    "description": "A mysterious object named Phoebe, detected when it briefly magnified a distant star, could be a primordial black hole formed just after the Big Bang. With an estimated mass only three times that of the Moon, it may be a ...",
    "abstract": "A mysterious object named Phoebe, detected when it briefly magnified a distant star, could be a primordial black hole formed just after the Big Bang. With an estimated mass only three times that of the Moon, it may be a 13-billion-year-old cosmic relic that offers new clues to the mystery of dark matter.",
    "pubDate": "Wed, 25 Nov 2026 21:00:33 EST",
    "category": "astro",
    "provider": "press",
    "source": "ScienceDaily Space"
  },
  {
    "title": "What is the Riemann hypothesis? A guide to the famed conjecture that rules prime numbers",
    "link": "https://www.nature.com/articles/d41586-026-03854-x",
    "description": "Nature, Published online: 25 November 2026; doi:10.1038/d41586-026-03854-xThe biggest problem in mathematics has to do with a statistical test familiar to scientists.",
    "abstract": "Nature, Published online: 25 November 2026; doi:10.1038/d41586-026-03854-xThe biggest problem in mathematics has to do with a statistical test familiar to scientists.",
    "pubDate": "2026-11-25T17:40:17.284969",
    "category": "bio",
    "provider": "nature",
    "source": "Nature"
  },
  {
    "title": "How arteries keep their shape in the face of overgrowth-inducing mutations",
    "link": "https://www.nature.com/articles/d41586-026-03491-4",
    "description": "Nature, Published online: 25 November 2026; doi:10.1038/d41586-026-03491-4Why do cancer-associated mutations cause some blood vessels to develop abnormally, but not arteries? The answer lies in the identity and maturity ...",
    "abstract": "Nature, Published online: 25 November 2026; doi:10.1038/d41586-026-03491-4Why do cancer-associated mutations cause some blood vessels to develop abnormally, but not arteries? The answer lies in the identity and maturity of the affected cells.",
    "pubDate": "2026-11-25T17:40:17.284960",
    "category": "bio",
    "provider": "nature",
    "source": "Nature"
  },
  {
    "title": "An in situ redox-converted molecule for all-perovskite tandem solar cells",
    "link": "https://www.nature.com/articles/s41586-026-11465-9",
    "description": "Nature, Published online: 25 November 2026; doi:10.1038/s41586-026-11465-9An in situ redox-converted molecule for all-perovskite tandem solar cells",
    "abstract": "Nature, Published online: 25 November 2026; doi:10.1038/s41586-026-11465-9An in situ redox-converted molecule for all-perovskite tandem solar cells",
    "pubDate": "2026-11-25T17:40:17.284941",
    "category": "bio",
    "provider": "nature",
    "source": "Nature"
  },
  {
    "title": "Dual proofs of legendary Riemann hypothesis stun mathematicians",
    "link": "https://www.nature.com/articles/d41586-026-03853-y",
    "description": "Nature, Published online: 25 November 2026; doi:10.1038/d41586-026-03853-yExperts say the AI and human-written proofs will need careful checking — plus, the fallout from the COP31 climate conference.",
    "abstract": "Nature, Published online: 25 November 2026; doi:10.1038/d41586-026-03853-yExperts say the AI and human-written proofs will need careful checking — plus, the fallout from the COP31 climate conference.",
    "pubDate": "2026-11-25T17:40:17.284932",
    "category": "bio",
    "provider": "nature",
    "source": "Nature"
  },
  {
    "title": "Can Beijing scale up its smart-city ambitions?",
    "link": "https://www.nature.com/articles/d41586-026-03470-9",
    "description": "Nature, Published online: 25 November 2026; doi:10.1038/d41586-026-03470-9The world’s leading science city is testing AI and intelligent transport at scale, but linking data across its innovation hubs remains a challenge...",
    "abstract": "Nature, Published online: 25 November 2026; doi:10.1038/d41586-026-03470-9The world’s leading science city is testing AI and intelligent transport at scale, but linking data across its innovation hubs remains a challenge.",
    "pubDate": "2026-11-25T15:51:11.677906",
    "category": "bio",
    "provider": "nature",
    "source": "Nature"
  },
  {
    "title": "Saving Nepal’s wild orchids — in photos",
    "link": "https://www.nature.com/articles/d41586-026-03475-4",
    "description": "Nature, Published online: 25 November 2026; doi:10.1038/d41586-026-03475-4Prized for their ornamental and medicinal value, hundreds of orchids are illegally harvested and sold each year. Now, conservationist Reshu Bashya...",
    "abstract": "Nature, Published online: 25 November 2026; doi:10.1038/d41586-026-03475-4Prized for their ornamental and medicinal value, hundreds of orchids are illegally harvested and sold each year. Now, conservationist Reshu Bashyal is leading an effort to protect them.",
    "pubDate": "2026-11-25T15:51:11.677875",
    "category": "bio",
    "provider": "nature",
    "source": "Nature"
  },
  {
    "title": "How Singapore has turned a nation into a smart-city testing ground",
    "link": "https://www.nature.com/articles/d41586-026-03472-7",
    "description": "Nature, Published online: 25 November 2026; doi:10.1038/d41586-026-03472-7The city-state’s compact size and centralized governance allow digital infrastructure to be introduced with unusual speed and consistency.",
    "abstract": "Nature, Published online: 25 November 2026; doi:10.1038/d41586-026-03472-7The city-state’s compact size and centralized governance allow digital infrastructure to be introduced with unusual speed and consistency.",
    "pubDate": "2026-11-25T15:51:11.677858",
    "category": "bio",
    "provider": "nature",
    "source": "Nature"
  },
  {
    "title": "The leading cities in the world for high-quality research in 2025",
    "link": "https://www.nature.com/articles/d41586-026-03468-3",
    "description": "Nature, Published online: 25 November 2026; doi:10.1038/d41586-026-03468-3A decade of data on the top-performing science cities in the Nature Index.",
    "abstract": "Nature, Published online: 25 November 2026; doi:10.1038/d41586-026-03468-3A decade of data on the top-performing science cities in the Nature Index.",
    "pubDate": "2026-11-25T15:51:11.677826",
    "category": "bio",
    "provider": "nature",
    "source": "Nature"
  },
  {
    "title": "The Mona Lisa Lottery",
    "link": "https://www.nature.com/articles/d41586-026-03521-1",
    "description": "Nature, Published online: 25 November 2026; doi:10.1038/d41586-026-03521-1Worth the wait.",
    "abstract": "Nature, Published online: 25 November 2026; doi:10.1038/d41586-026-03521-1Worth the wait.",
    "pubDate": "2026-11-25T14:12:20.638164",
    "category": "bio",
    "provider": "nature",
    "source": "Nature"
  },
  {
    "title": "Succumbing to certainty is a failure in science",
    "link": "https://www.nature.com/articles/d41586-026-03837-y",
    "description": "Nature, Published online: 25 November 2026; doi:10.1038/d41586-026-03837-yResearchers can face pressure from policymakers and politicians to provide single, definitive answers to complex challenges. They should resist, s...",
    "abstract": "Nature, Published online: 25 November 2026; doi:10.1038/d41586-026-03837-yResearchers can face pressure from policymakers and politicians to provide single, definitive answers to complex challenges. They should resist, says Andy Stirling.",
    "pubDate": "2026-11-25T12:57:05.647879",
    "category": "bio",
    "provider": "nature",
    "source": "Nature"
  },
  {
    "title": "Gut microbes can adapt to our ageing bodies",
    "link": "https://www.nature.com/articles/d41586-026-03268-9",
    "description": "Nature, Published online: 25 November 2026; doi:10.1038/d41586-026-03268-9A study of more than 10,000 individuals reveals specific mutations in gut bacteria that arise during human ageing, but few mutations associated wi...",
    "abstract": "Nature, Published online: 25 November 2026; doi:10.1038/d41586-026-03268-9A study of more than 10,000 individuals reveals specific mutations in gut bacteria that arise during human ageing, but few mutations associated with disease.",
    "pubDate": "2026-11-25T12:57:05.647841",
    "category": "bio",
    "provider": "nature",
    "source": "Nature"
  },
  {
    "title": "From sketch to publication-ready flowchart: how AI tools can bridge the gap",
    "link": "https://www.nature.com/articles/d41586-026-03513-1",
    "description": "Nature, Published online: 25 November 2026; doi:10.1038/d41586-026-03513-1The use of generative AI is a practical way to translate hand-drawn scientific diagrams into digital formats without handing over total control, e...",
    "abstract": "Nature, Published online: 25 November 2026; doi:10.1038/d41586-026-03513-1The use of generative AI is a practical way to translate hand-drawn scientific diagrams into digital formats without handing over total control, explains Ensar Aydemir.",
    "pubDate": "2026-11-25T12:57:05.647826",
    "category": "bio",
    "provider": "nature",
    "source": "Nature"
  },
  {
    "title": "Physicists just sent an unblockable message through a brick wall using gravity",
    "link": "https://www.sciencedaily.com/releases/2026/11/261123005343.htm",
    "description": "Scientists have successfully transmitted a message through a brick wall using nothing but gravity, an old elevator, and an incredibly sensitive detector. By moving a massive counterweight between two positions, researche...",
    "abstract": "Scientists have successfully transmitted a message through a brick wall using nothing but gravity, an old elevator, and an incredibly sensitive detector. By moving a massive counterweight between two positions, researchers encoded the word \"Gravity\" into tiny changes in gravitational pull. Unlike Wi-Fi or radio signals, gravity passes through ordinary barriers without being blocked, offering a potentially revolutionary way to communicate.",
    "pubDate": "Tue, 24 Nov 2026 21:29:38 EST",
    "category": "astro",
    "provider": "press",
    "source": "ScienceDaily Space"
  },
  {
    "title": "Physicists trap antimatter in a breakthrough that could explain why the universe exists",
    "link": "https://www.sciencedaily.com/releases/2026/11/261124055849.htm",
    "description": "Positrons are the antimatter counterpart of an electron. Physicists trapped a positron and cooled it to temperatures near absolute zero. Positron is suspended in a wall-free trap, safely separated from ordinary matter. T...",
    "abstract": "Positrons are the antimatter counterpart of an electron. Physicists trapped a positron and cooled it to temperatures near absolute zero. Positron is suspended in a wall-free trap, safely separated from ordinary matter. Team will conduct most precise comparison yet between matter and antimatter. Any difference between the electron and positron could expose cracks in the Standard Model of particle physics.",
    "pubDate": "Wed, 25 Nov 2026 05:06:22 EST",
    "category": "astro",
    "provider": "press",
    "source": "ScienceDaily Space"
  },
  {
    "title": "A space telescope hunting for dark matter just discovered something unexpected",
    "link": "https://www.sciencedaily.com/releases/2026/11/261124055852.htm",
    "description": "ESA’s Euclid space telescope has discovered its first previously unknown comet, despite being designed to study distant galaxies and the mysteries of the dark Universe. The icy object is approximately 1.3 billion kilomet...",
    "abstract": "ESA’s Euclid space telescope has discovered its first previously unknown comet, despite being designed to study distant galaxies and the mysteries of the dark Universe. The icy object is approximately 1.3 billion kilometers from Earth and follows an unusual orbit that takes thousands of years to complete.",
    "pubDate": "Wed, 25 Nov 2026 05:35:04 EST",
    "category": "astro",
    "provider": "press",
    "source": "ScienceDaily Space"
  },
  {
    "title": "Author Correction: Periodic radio and X-ray emission from an accreting white dwarf binary",
    "link": "https://www.nature.com/articles/s41550-026-03027-w",
    "description": "Nature Astronomy, Published online: 25 November 2026; doi:10.1038/s41550-026-03027-wAuthor Correction: Periodic radio and X-ray emission from an accreting white dwarf binary",
    "abstract": "Nature Astronomy, Published online: 25 November 2026; doi:10.1038/s41550-026-03027-wAuthor Correction: Periodic radio and X-ray emission from an accreting white dwarf binary",
    "pubDate": "2026-11-25T11:48:03.709264",
    "category": "astro",
    "provider": "nature",
    "source": "Nature Astronomy"
  },
  {
    "title": "‘If we can solve Riemann, what can’t we do?’: mathematicians shocked and excited by AI breakthroughs",
    "link": "https://www.nature.com/articles/d41586-026-03835-0",
    "description": "Nature, Published online: 25 November 2026; doi:10.1038/d41586-026-03835-0Awe, anxiety and opportunity: mathematics community shares mixed emotions following the solution of the field’s biggest unsolved problem.",
    "abstract": "Nature, Published online: 25 November 2026; doi:10.1038/d41586-026-03835-0Awe, anxiety and opportunity: mathematics community shares mixed emotions following the solution of the field’s biggest unsolved problem.",
    "pubDate": "2026-11-25T11:48:03.664535",
    "category": "bio",
    "provider": "nature",
    "source": "Nature"
  },
  {
    "title": "The world has a golden chance to improve HIV prevention: don’t squander it",
    "link": "https://www.nature.com/articles/d41586-026-03809-2",
    "description": "Nature, Published online: 25 November 2026; doi:10.1038/d41586-026-03809-2Generic versions of an effective HIV drug have been approved, and an HIV vaccine is on the horizon. Now is no time for funders to take their foot ...",
    "abstract": "Nature, Published online: 25 November 2026; doi:10.1038/d41586-026-03809-2Generic versions of an effective HIV drug have been approved, and an HIV vaccine is on the horizon. Now is no time for funders to take their foot off the pedal.",
    "pubDate": "2026-11-25T11:48:03.664520",
    "category": "bio",
    "provider": "nature",
    "source": "Nature"
  },
  {
    "title": "A powerful HIV vaccine is finally within reach — thanks to these super antibodies",
    "link": "https://www.nature.com/articles/d41586-026-03718-4",
    "description": "Nature, Published online: 25 November 2026; doi:10.1038/d41586-026-03718-4Potent immune responses against diverse HIV strains have ignited the field, but major hurdles remain.",
    "abstract": "Nature, Published online: 25 November 2026; doi:10.1038/d41586-026-03718-4Potent immune responses against diverse HIV strains have ignited the field, but major hurdles remain.",
    "pubDate": "2026-11-25T11:48:03.664496",
    "category": "bio",
    "provider": "nature",
    "source": "Nature"
  },
  {
    "title": "Bone force loading extends lifespan in mice",
    "link": "https://www.nature.com/articles/s43587-026-01303-y",
    "description": "Nature Aging, Published online: 25 November 2026; doi:10.1038/s43587-026-01303-yBone force loading extends lifespan in mice",
    "abstract": "Nature Aging, Published online: 25 November 2026; doi:10.1038/s43587-026-01303-yBone force loading extends lifespan in mice",
    "pubDate": "2026-11-25T10:51:16.079131",
    "category": "longevity",
    "provider": "nature",
    "source": "Nature Aging"
  },
  {
    "title": "Uncovering directionally and temporally variable genes with STAVAG",
    "link": "https://www.nature.com/articles/s41588-026-02853-y",
    "description": "Nature Genetics, Published online: 25 November 2026; doi:10.1038/s41588-026-02853-yThis study introduces the concepts of directionally and temporally variable genes and develops STAVAG to identify them, prioritizing cand...",
    "abstract": "Nature Genetics, Published online: 25 November 2026; doi:10.1038/s41588-026-02853-yThis study introduces the concepts of directionally and temporally variable genes and develops STAVAG to identify them, prioritizing candidate genes for downstream experiments and potential clinical applications.",
    "pubDate": "2026-11-25T10:51:16.043014",
    "category": "genetics",
    "provider": "nature",
    "source": "Nature Genetics"
  },
  {
    "title": "Supersolid crystals of dipolar excitons in a lattice",
    "link": "https://www.nature.com/articles/s41567-026-03522-x",
    "description": "Nature Physics, Published online: 25 November 2026; doi:10.1038/s41567-026-03522-xSupersolids have previously been observed in weakly interacting scenarios. Now several supersolid phases are demonstrated in a strongly co...",
    "abstract": "Nature Physics, Published online: 25 November 2026; doi:10.1038/s41567-026-03522-xSupersolids have previously been observed in weakly interacting scenarios. Now several supersolid phases are demonstrated in a strongly correlated system of dipolar excitons confined to a lattice with long-range hopping.",
    "pubDate": "2026-11-25T10:51:16.007895",
    "category": "physics",
    "provider": "nature",
    "source": "Nature Physics"
  },
  {
    "title": "Coherent manipulation of interacting electron qubits on solid neon",
    "link": "https://www.nature.com/articles/s41567-026-03529-4",
    "description": "Nature Physics, Published online: 25 November 2026; doi:10.1038/s41567-026-03529-4Electrons on the surface of solid neon have been established as high-quality individual qubits. Now two-qubit gates have been demonstrated...",
    "abstract": "Nature Physics, Published online: 25 November 2026; doi:10.1038/s41567-026-03529-4Electrons on the surface of solid neon have been established as high-quality individual qubits. Now two-qubit gates have been demonstrated using the strong coupling between electrons confined in close proximity to each other.",
    "pubDate": "2026-11-25T10:51:16.007871",
    "category": "physics",
    "provider": "nature",
    "source": "Nature Physics"
  },
  {
    "title": "New nose drops restore youthful memory and fight Alzheimer’s in aging mice",
    "link": "https://www.sciencedaily.com/releases/2026/11/261123005337.htm",
    "description": "A revolutionary new nasal treatment has restored youthful learning and memory performance in aging mice while preventing severe cognitive decline in mice with Alzheimer’s-like disease. Developed using technology similar ...",
    "abstract": "A revolutionary new nasal treatment has restored youthful learning and memory performance in aging mice while preventing severe cognitive decline in mice with Alzheimer’s-like disease. Developed using technology similar to COVID-19 mRNA vaccines, the nose drops stimulate production of a brain-protecting protein that strengthens neurons and supports memory. Remarkably, the treatment preserved brain function without removing Alzheimer’s-associated plaques, suggesting a completely different way to combat cognitive decline.",
    "pubDate": "Tue, 24 Nov 2026 18:31:52 EST",
    "category": "longevity",
    "provider": "press",
    "source": "ScienceDaily Longevity"
  },
  {
    "title": "A black hole the size of an atom could destroy an entire star",
    "link": "https://www.sciencedaily.com/releases/2026/11/261122060332.htm",
    "description": "MIT scientists have discovered that tiny black holes left over from the Big Bang could slowly devour stars from within, eventually triggering spectacular explosions visible across galaxies. Detecting these unusual cosmic...",
    "abstract": "MIT scientists have discovered that tiny black holes left over from the Big Bang could slowly devour stars from within, eventually triggering spectacular explosions visible across galaxies. Detecting these unusual cosmic events could reveal the existence of primordial black holes and help solve the mystery of dark matter.",
    "pubDate": "Tue, 24 Nov 2026 15:58:15 EST",
    "category": "astro",
    "provider": "press",
    "source": "ScienceDaily Space"
  },
  {
    "title": "Agentic system personalizes physical controls to help users “DJ their art”",
    "link": "https://news.mit.edu/2026/tangimap-agentic-system-personalizes-physical-controls-help-users-dj-their-art-1124",
    "description": "In 2017, Apple removed the home button from its iPhones. Users lost a convenient, tangible control — part of a larger shift to digital buttons, knobs, and sliders we also see in cars (like with radio presets and air cond...",
    "abstract": "In 2017, Apple removed the home button from its iPhones. Users lost a convenient, tangible control — part of a larger shift to digital buttons, knobs, and sliders we also see in cars (like with radio presets and air conditioning) and kitchens (see smart fridges).We can’t leave physical controls behind entirely, though. They tend to be more convenient and efficient&nbsp;— think of how you can use a physical gaming controller without looking at it — and, at times, more precise, like when you use a dial to get the volume just right. But tangible controls are typically preprogrammed to do a specific thing, minimizing their usefulness.A new system called “TangiMap,” co-developed by an MIT graduate student and researcher at MIT’s Computer Science and Artificial Intelligence Laboratory (CSAIL), helps bring tangible control back to your software. The system personalizes the physical controls on everyday devices by mapping digital widgets onto tangible inputs, turning things like editing photos, animation, performing music, and creating 3D models into more dynamic and tactile experiences. Just as a DJ’s pads switch between triggering cues, loops, and samples, TangiMap gives a device’s controls entirely new roles.But how, exactly? TangiMap relies on an AI agent, or semi-autonomous programs that “think” and complete well-defined tasks, to find and act on context about the software you’re using, your tendencies, and the device used to control that program. To gather the required context, the agent can draw on sources such as the program’s API (the rules that let programs talk to each other), an MCP server (a standard that connects AI agents to apps), or a screenshot interpreted by a vision-language model. Then, the agent uses a large language model to put all the info it's gathered into a file before mapping specific digital functions to physical controls.“TangiMap builds on our broader vision of reprogramming common objects to be more dynamic,” says Yunyi Zhu ’20, MEng ’21, a doctoral student in the MIT Department of Electrical Engineering and Computer Science and a CSAIL researcher whose advisor is MIT Associate Professor Stefanie Mueller. “Here, AI agents help us adapt physical controls to whatever we’re working on. We want to bring back physical controls so we can interact with our devices eyes-free, the way you adjust a car’s volume without looking away from the road. Physical controls also let you adjust several settings at once, like tweaking brightness and contrast together when editing an image, which is hard to do on a screen.”The system helped the researchers turn a standard mixer into a photo-editing controller. That way, they could adjust color in Adobe Lightroom, with a complementary visualization of those controls displayed on their screen. The team did the same with sound-mixing software, so that performers can adjust their music in real-time with their own inputs to knobs and faders.&nbsp;The researchers also reprogrammed a simpler mixer to work with the 3D modeling program Blender. Their interface included an area where users can type in a prompt, and once the model was generated, users could adjust features like shininess on a mixer using physical controls. Within Adobe’s Character Animator software, TangiMap connected specific expressions and movements to buttons on a control pad so users could animate (or “puppeteer”) a cartoon character live.Zhu and co-author Chang Xiao, an assistant professor at Boston University, presented their tool at the ACM Symposium on User Interface Software and Technology earlier this month.Zhu and Xiao created a custom user interface (UI) for each application. While that adds another layer of personalization to the creative process, the team is hoping to create a more streamlined system that helps the designer to generate the UI for their device by taking a picture.The researchers are also considering the physical aspects of user interactions. They want to use more ergonomic devices and also ensure that TangiMap accounts for where users position their hands when doing different tasks. For example, users typically hold a mixer differently when they’re using it to make music than, say, when playing a video game. You may want controls mapped closer or further apart, depending on what you’re doing.Zhu is hoping to do a user study to get more feedback about TangiMap, and whether this kind of “smart DJing” could indeed improve those experiences. But the dynamic reprogramming she ultimately envisions is even more ambitious.“The same way our phones and computers generalize to a range of tasks, we want other objects to be more intelligent,” she says. “I would like to build physical items that use an AI agent as a brain to decide what to reprogram into. They could understand what to transform into, given a specific situation.”A chemical jar, for instance, could tell you if it’s sealed correctly when asked, and when you want to see what it’s typically used for, the container would instead display that information. While that kind of versatility and interactivity is a ways off, more powerful agents and more intricate fabrication pipelines could bring everyday objects to life.Their work was supported, in part, by Google’s Gemini Academic Program Award.",
    "pubDate": "Tue, 24 Nov 2026 14:30:00 -0500",
    "category": "ai_tech",
    "provider": "press",
    "source": "MIT News AI"
  },
  {
    "title": "The brain keeps the score: how trauma leaves molecular scars in cells",
    "link": "https://www.nature.com/articles/d41586-026-03821-6",
    "description": "Nature, Published online: 24 November 2026; doi:10.1038/d41586-026-03821-6Large postmortem study identifies epigenetic changes in the brain linked to post-traumatic stress disorder.",
    "abstract": "Nature, Published online: 24 November 2026; doi:10.1038/d41586-026-03821-6Large postmortem study identifies epigenetic changes in the brain linked to post-traumatic stress disorder.",
    "pubDate": "2026-11-24T15:54:10.063813",
    "category": "bio",
    "provider": "nature",
    "source": "Nature"
  },
  {
    "title": "Richard of Wallingford and his Rectangulus",
    "link": "https://www.nature.com/articles/d41586-026-03725-5",
    "description": "Nature, Published online: 24 November 2026; doi:10.1038/d41586-026-03725-5The life of the man who brought trigonometry to England, and experiments begin on a newly completed accelerator at CERN, in our weekly dip into Na...",
    "abstract": "Nature, Published online: 24 November 2026; doi:10.1038/d41586-026-03725-5The life of the man who brought trigonometry to England, and experiments begin on a newly completed accelerator at CERN, in our weekly dip into Nature’s archive.",
    "pubDate": "2026-11-24T15:54:10.063767",
    "category": "bio",
    "provider": "nature",
    "source": "Nature"
  },
  {
    "title": "How acidic compounds in human sweat open a mosquito ion channel",
    "link": "https://www.nature.com/articles/d41586-026-03381-9",
    "description": "Nature, Published online: 24 November 2026; doi:10.1038/d41586-026-03381-9Structures of a mosquito receptor bound to acids from human skin could inspire tactics to stifle the attraction of malaria-carrying mosquitoes to ...",
    "abstract": "Nature, Published online: 24 November 2026; doi:10.1038/d41586-026-03381-9Structures of a mosquito receptor bound to acids from human skin could inspire tactics to stifle the attraction of malaria-carrying mosquitoes to humans.",
    "pubDate": "2026-11-24T14:10:39.740052",
    "category": "bio",
    "provider": "nature",
    "source": "Nature"
  },
  {
    "title": "Blend public cash and private innovation to unlock drug development",
    "link": "https://www.nature.com/articles/d41586-026-03723-7",
    "description": "Nature, Published online: 24 November 2026; doi:10.1038/d41586-026-03723-7Common health conditions lack medicines and treatments because industry finds them too risky to invest in. Here’s what would help.",
    "abstract": "Nature, Published online: 24 November 2026; doi:10.1038/d41586-026-03723-7Common health conditions lack medicines and treatments because industry finds them too risky to invest in. Here’s what would help.",
    "pubDate": "2026-11-24T12:54:05.533939",
    "category": "bio",
    "provider": "nature",
    "source": "Nature"
  },
  {
    "title": "Cannabis users develop psychosis years earlier, and the gap grows with age",
    "link": "https://www.sciencedaily.com/releases/2026/11/261123005346.htm",
    "description": "A major analysis of 149 studies found that cannabis users develop psychosis an average of 2.5 years earlier than non-users, with the difference growing to more than six years among adults 30 and older. Researchers warn t...",
    "abstract": "A major analysis of 149 studies found that cannabis users develop psychosis an average of 2.5 years earlier than non-users, with the difference growing to more than six years among adults 30 and older. Researchers warn that cannabis-related psychiatric risks may accumulate over time, challenging the belief that using marijuana after adolescence is relatively safe.",
    "pubDate": "Tue, 24 Nov 2026 05:57:44 EST",
    "category": "longevity",
    "provider": "press",
    "source": "ScienceDaily Longevity"
  },
  {
    "title": "Ancient rocks from the Moon’s far side rewrite the Solar System’s violent past",
    "link": "https://www.sciencedaily.com/releases/2026/11/261121221136.htm",
    "description": "Scientists studying ancient rocks from the Moon’s far side have uncovered surprising evidence that challenges decades of thinking about the Solar System’s violent past. Instead of a single catastrophic bombardment, aster...",
    "abstract": "Scientists studying ancient rocks from the Moon’s far side have uncovered surprising evidence that challenges decades of thinking about the Solar System’s violent past. Instead of a single catastrophic bombardment, asteroid impacts appear to have declined gradually over billions of years, revealing new clues about Earth's early evolution and the origins of life.",
    "pubDate": "Tue, 24 Nov 2026 05:24:43 EST",
    "category": "astro",
    "provider": "press",
    "source": "ScienceDaily Space"
  },
  {
    "title": "Exhaustive rearrangement of an enhancer reveals that dependency-syntax encodes tissue specificity",
    "link": "https://www.nature.com/articles/s41588-026-02838-x",
    "description": "Nature Genetics, Published online: 24 November 2026; doi:10.1038/s41588-026-02838-xExhaustive rearrangement of an enhancer, tested by bulk and single-cell assays in whole embryos, reveals that transcription factor bindin...",
    "abstract": "Nature Genetics, Published online: 24 November 2026; doi:10.1038/s41588-026-02838-xExhaustive rearrangement of an enhancer, tested by bulk and single-cell assays in whole embryos, reveals that transcription factor binding site order, orientation and spacing (syntax) control enhancer activity and tissue specificity.",
    "pubDate": "2026-11-24T11:46:01.251078",
    "category": "genetics",
    "provider": "nature",
    "source": "Nature Genetics"
  },
  {
    "title": "Rich quantum phase diagram revealed in semimetallic rhombohedral graphene",
    "link": "https://www.nature.com/articles/s41567-026-03456-4",
    "description": "Nature Physics, Published online: 24 November 2026; doi:10.1038/s41567-026-03456-4Previous studies of rhombohedral graphene have focused on a single topological and flat conduction or valence band isolated by strong elec...",
    "abstract": "Nature Physics, Published online: 24 November 2026; doi:10.1038/s41567-026-03456-4Previous studies of rhombohedral graphene have focused on a single topological and flat conduction or valence band isolated by strong electric fields. Rhombohedral hexalayer graphene is now found to host various quantum phenomena in the correlated semimetallic regime, featuring symmetry breaking, electric-field-driven band inversion, dual-carrier superconductivity and ferroelectric orbital magnetism.",
    "pubDate": "2026-11-24T11:46:01.210348",
    "category": "physics",
    "provider": "nature",
    "source": "Nature Physics"
  },
  {
    "title": "AI is ‘the end of mathematics as we know it’ — where does the field go next?",
    "link": "https://www.nature.com/articles/d41586-026-03719-3",
    "description": "Nature, Published online: 24 November 2026; doi:10.1038/d41586-026-03719-3Mathematicians are bracing for a future when their profession could be mostly delegated to machines.",
    "abstract": "Nature, Published online: 24 November 2026; doi:10.1038/d41586-026-03719-3Mathematicians are bracing for a future when their profession could be mostly delegated to machines.",
    "pubDate": "2026-11-24T11:46:01.123984",
    "category": "bio",
    "provider": "nature",
    "source": "Nature"
  },
  {
    "title": "Pakistani astronaut to become first foreign visitor to China’s space station",
    "link": "https://www.nature.com/articles/d41586-026-03829-y",
    "description": "Nature, Published online: 24 November 2026; doi:10.1038/d41586-026-03829-yMuhammad Zeeshan Ali is flying this week to the Tiangong module aboard a Chinese spacecraft.",
    "abstract": "Nature, Published online: 24 November 2026; doi:10.1038/d41586-026-03829-yMuhammad Zeeshan Ali is flying this week to the Tiangong module aboard a Chinese spacecraft.",
    "pubDate": "2026-11-24T11:46:01.123972",
    "category": "bio",
    "provider": "nature",
    "source": "Nature"
  },
  {
    "title": "Submission caps aren’t enough to tackle AI slop",
    "link": "https://www.nature.com/articles/d41586-026-03823-4",
    "description": "Nature, Published online: 24 November 2026; doi:10.1038/d41586-026-03823-4Submission caps aren’t enough to tackle AI slop",
    "abstract": "Nature, Published online: 24 November 2026; doi:10.1038/d41586-026-03823-4Submission caps aren’t enough to tackle AI slop",
    "pubDate": "2026-11-24T10:46:42.557619",
    "category": "bio",
    "provider": "nature",
    "source": "Nature"
  },
  {
    "title": "Himalayan disasters demand biodiversity conservation across borders",
    "link": "https://www.nature.com/articles/d41586-026-03825-2",
    "description": "Nature, Published online: 24 November 2026; doi:10.1038/d41586-026-03825-2Himalayan disasters demand biodiversity conservation across borders",
    "abstract": "Nature, Published online: 24 November 2026; doi:10.1038/d41586-026-03825-2Himalayan disasters demand biodiversity conservation across borders",
    "pubDate": "2026-11-24T10:46:42.557606",
    "category": "bio",
    "provider": "nature",
    "source": "Nature"
  },
  {
    "title": "The science on AI consciousness must acknowledge uncertainty",
    "link": "https://www.nature.com/articles/d41586-026-03822-5",
    "description": "Nature, Published online: 24 November 2026; doi:10.1038/d41586-026-03822-5The science on AI consciousness must acknowledge uncertainty",
    "abstract": "Nature, Published online: 24 November 2026; doi:10.1038/d41586-026-03822-5The science on AI consciousness must acknowledge uncertainty",
    "pubDate": "2026-11-24T10:46:42.557596",
    "category": "bio",
    "provider": "nature",
    "source": "Nature"
  },
  {
    "title": "Fight AI slop without punishing legitimate researchers",
    "link": "https://www.nature.com/articles/d41586-026-03824-3",
    "description": "Nature, Published online: 24 November 2026; doi:10.1038/d41586-026-03824-3Fight AI slop without punishing legitimate researchers",
    "abstract": "Nature, Published online: 24 November 2026; doi:10.1038/d41586-026-03824-3Fight AI slop without punishing legitimate researchers",
    "pubDate": "2026-11-24T10:46:42.557580",
    "category": "bio",
    "provider": "nature",
    "source": "Nature"
  },
  {
    "title": "COP31 went down in flames over fossil fuels — it sends an important message",
    "link": "https://www.nature.com/articles/d41586-026-03827-0",
    "description": "Nature, Published online: 23 November 2026; doi:10.1038/d41586-026-03827-0Nature reporter James Dinneen reflects on the first international climate summit to collapse since 2009.",
    "abstract": "Nature, Published online: 23 November 2026; doi:10.1038/d41586-026-03827-0Nature reporter James Dinneen reflects on the first international climate summit to collapse since 2009.",
    "pubDate": "2026-11-24T00:42:19.144941",
    "category": "bio",
    "provider": "nature",
    "source": "Nature"
  },
  {
    "title": "Many languages, one common neural code",
    "link": "https://news.mit.edu/2026/many-languages-one-common-neural-code-1123",
    "description": "Languages take on thousands of forms. Some are tonal, like Vietnamese, where shifts in pitch convey distinct meanings. English relies on precise word orders, but this matters less for Russian, where words can be swapped ...",
    "abstract": "Languages take on thousands of forms. Some are tonal, like Vietnamese, where shifts in pitch convey distinct meanings. English relies on precise word orders, but this matters less for Russian, where words can be swapped without changing the intended message.&nbsp;Despite so much variety in the linguistic kingdom, an MIT study has found that the human brain may process all sorts of languages in a universal way.Artificial intelligence made this finding possible. In the study published today in Nature Neuroscience, the researchers used multilingual models to predict how the human brain responds to various languages. Those models also helped the researchers detect a shared brain process across people who collectively spoke 21 different languages.“Of course, there are many differences in the ways humans converse with each other. But our team found that there is something fundamentally similar in how the brain communicates,” says Evelina Fedorenko, who is an investigator at MIT’s McGovern Institute for Brain Research, an associate professor of brain and cognitive sciences, and the senior author of the paper.The study is the first to use multilingual models to predict brain responses across many languages. As researchers develop AI language tools to diagnose brain disorders, this work can extend their benefit to speakers of more languages, and may one day even keep endangered ones from vanishing.Parsing the linguistic mindLanguage allows us to share our thoughts about the outside world and the ones we create in our minds. That power lives within a network of brain regions located in the left hemisphere.“Every language is managed by these same parts of the brain,” explains Andrea Gregor de Varda, the lead author of the new study, a postdoc in the Fedorenko lab, and fellow in the K. Lisa Yang Integrative Computational Neuroscience (ICoN) Center.While scientists know that all languages activate the same parts of the brain, de Varda and Fedorenko wanted to know if that meant the brain processes them in the same way.For example, they wondered, does the brain of someone who speaks Korean operate comparably to the brains of a Hindi or Spanish speaker?It’s extremely hard to answer that question if you lack the right tools, de Varda says. And they needed one capable of creating a common code for comparing all sorts of languages — a task that is well-suited to artificial intelligence.Where AI meets the brainLarge language models (LLMs) —&nbsp;such as those powering ChatGPT and Claude — interpret language much like the human brain, although they weren’t designed to do so. That surprising similarity is allowing de Varda and others in the field to wield these tools as a piercing lens into the human mind. Such studies often explore LLMs’ ability to learn or make sense of linguistic elements, such as grammar and meaning, to glean insights into how the brain might handle communication. But early LLMs used to work within a single language. The MIT researchers thought another class of models might help expand that scope.“Multilingual language models are LLMs that can process hundreds of languages at once,” explains Fedorenko. Like other AIs of their kind, multilingual models ingest words or phrases and output numbers that scientists can extract. “Those numbers show how the model represents that bit of language,” she says. Now the team could study many languages at once using a single numerical code from the models. But the extent to which the models aligned with the human mind still lurked in the unknowns. De Varda believed he could coax an answer into light through a computational approach.Using machine learning, he merged two data sources: the multilingual models’ code and scans of people’s brains as they performed linguistic tasks. The product was an AI tool known as an encoding model. It takes a multilingual model’s code, say, for a sentence, and predicts how the human brain might light up in response to the same input.Encoding models at the time only existed for a handful of languages including English, French, and Chinese. But de Varda sought to test whether those models could be extended to more — and importantly, understudied ones. Doing so could reveal new aspects in which AI mirrors the human brain, and even detect a shared neural component across speakers of various languages.A mental bridge between languagesThe Fedorenko lab already had preexisting brain imaging data from speakers of 12 languages: Afrikaans, Dutch, Farsi, French, Lithuanian, Marathi, Norwegian, Romanian, Spanish, Tamil, Turkish, and Vietnamese. They recruited speakers of nine additional ones for their new study —&nbsp;Italian, Portuguese, German, Russian, Polish, Hindi, Arabic, Mandarin, and Korean — and recorded their brain activity while they listened to stories from “Alice in Wonderland” in their native language. By coupling that brain imaging data with outputs from multilingual models, the team created encoding models for those 21 languages.“We found that the encoding models accurately predicted brain responses in all of the languages we studied —&nbsp;even in Marathi and Lithuanian, that, in contrast to English, we only have a limited amount of data on,” says Fedorenko. “The fact that there’s this emergent similarity between models and humans across so many languages is really quite exciting.”Another finding was more interesting still. Even though the researchers trained an encoding model in a single language, it could predict brain activity for a language it had never seen before. For example, an encoding model trained to predict brain responses in French could also predict responses in Vietnamese, without ever being trained in Vietnamese. It was a truly fascinating discovery, de Varda says, because this was only possible if all the speakers’ brains were representing language in a shared way: a neural thread binding human communication.What was that shared component? Dissecting different linguistic features across all the languages suggested that it has something to do with meaning. “That’s the intended power of communication, right? To share meaning; new information or our feelings about the world. So it’s fascinating we see that reflected in this work,” says Fedorenko.In science, this new study gives brain researchers some explanations for long-held curiosities among them. In society, it could steer emerging technologies into a more inclusive direction. Scientists are starting to explore clinical uses of AI language tools, such as those that can detect cognitive decline based on brain activity patterns during language.&nbsp;But most of those studies, and the methods clinicians use today, are in common and well-studied languages like English. By showing how AI and the human brain overlap across many diverse languages, this new research may be a step toward clinical tools that do not leave most speakers out.In another vein, reversing the Fedorenko lab’s approach might help preserve languages on the brink of extinction. “Say you had one single speaker of a language that is dying out. You might imagine a case in which we can train a model in the opposite direction: give it images of that speaker’s brain, and it could translate those into language,” notes Fedorenko.De Varda adds that there are features that clearly differ between languages, too, and that those must be somehow represented in the brain and even LLMs. Defining those differences in future research, he says, might unearth new fragments of knowledge to complete the puzzle of the linguistic mind.",
    "pubDate": "Mon, 23 Nov 2026 16:15:00 -0500",
    "category": "ai_tech",
    "provider": "press",
    "source": "MIT News AI"
  },
  {
    "title": "Chemistry giant George Whitesides dies: one of the most influential researchers of his generation",
    "link": "https://www.nature.com/articles/d41586-026-03808-3",
    "description": "Nature, Published online: 23 November 2026; doi:10.1038/d41586-026-03808-3Beloved intellectual mentored hundreds of scientists and switched fields many times to solve global challenges.",
    "abstract": "Nature, Published online: 23 November 2026; doi:10.1038/d41586-026-03808-3Beloved intellectual mentored hundreds of scientists and switched fields many times to solve global challenges.",
    "pubDate": "2026-11-23T19:52:34.145942",
    "category": "bio",
    "provider": "nature",
    "source": "Nature"
  },
  {
    "title": "Author Correction: Abundant ammonia and nitrogen-rich soluble organic matter in samples from asteroid (101955) Bennu",
    "link": "https://www.nature.com/articles/s41550-026-03052-9",
    "description": "Nature Astronomy, Published online: 23 November 2026; doi:10.1038/s41550-026-03052-9Author Correction: Abundant ammonia and nitrogen-rich soluble organic matter in samples from asteroid (101955) Bennu",
    "abstract": "Nature Astronomy, Published online: 23 November 2026; doi:10.1038/s41550-026-03052-9Author Correction: Abundant ammonia and nitrogen-rich soluble organic matter in samples from asteroid (101955) Bennu",
    "pubDate": "2026-11-23T16:46:54.857380",
    "category": "astro",
    "provider": "nature",
    "source": "Nature Astronomy"
  },
  {
    "title": "Architecture of the poxvirus early-transcription machinery and portal complex",
    "link": "https://www.nature.com/articles/s41586-026-11458-8",
    "description": "Nature, Published online: 23 November 2026; doi:10.1038/s41586-026-11458-8Architecture of the poxvirus early-transcription machinery and portal complex",
    "abstract": "Nature, Published online: 23 November 2026; doi:10.1038/s41586-026-11458-8Architecture of the poxvirus early-transcription machinery and portal complex",
    "pubDate": "2026-11-23T16:46:54.806206",
    "category": "bio",
    "provider": "nature",
    "source": "Nature"
  },
  {
    "title": "Continuous N-to-C Peptide Synthesis",
    "link": "https://www.nature.com/articles/s41586-026-11448-w",
    "description": "Nature, Published online: 23 November 2026; doi:10.1038/s41586-026-11448-wContinuous N-to-C Peptide Synthesis",
    "abstract": "Nature, Published online: 23 November 2026; doi:10.1038/s41586-026-11448-wContinuous N-to-C Peptide Synthesis",
    "pubDate": "2026-11-23T16:46:54.806192",
    "category": "bio",
    "provider": "nature",
    "source": "Nature"
  },
  {
    "title": "Hexa-substituted benzene synthesis with non-classical carbocations",
    "link": "https://www.nature.com/articles/s41586-026-11449-9",
    "description": "Nature, Published online: 23 November 2026; doi:10.1038/s41586-026-11449-9Hexa-substituted benzene synthesis with non-classical carbocations",
    "abstract": "Nature, Published online: 23 November 2026; doi:10.1038/s41586-026-11449-9Hexa-substituted benzene synthesis with non-classical carbocations",
    "pubDate": "2026-11-23T16:46:54.806167",
    "category": "bio",
    "provider": "nature",
    "source": "Nature"
  },
  {
    "title": "How to make climate anxiety your superpower",
    "link": "https://www.nature.com/articles/d41586-026-03818-1",
    "description": "Nature, Published online: 23 November 2026; doi:10.1038/d41586-026-03818-1Climate change can provoke anxiety in many. Here’s how one Nature reporter channelled his anxiety into action.",
    "abstract": "Nature, Published online: 23 November 2026; doi:10.1038/d41586-026-03818-1Climate change can provoke anxiety in many. Here’s how one Nature reporter channelled his anxiety into action.",
    "pubDate": "2026-11-23T15:52:45.553074",
    "category": "bio",
    "provider": "nature",
    "source": "Nature"
  },
  {
    "title": "‘Mozart of maths’ Terence Tao is your guide to what underpins reality",
    "link": "https://www.nature.com/articles/d41586-026-03720-w",
    "description": "Nature, Published online: 23 November 2026; doi:10.1038/d41586-026-03720-wA Fields Medallist reveals how curiosity about numbers can lead to solutions in the real world.",
    "abstract": "Nature, Published online: 23 November 2026; doi:10.1038/d41586-026-03720-wA Fields Medallist reveals how curiosity about numbers can lead to solutions in the real world.",
    "pubDate": "2026-11-23T15:52:45.553058",
    "category": "bio",
    "provider": "nature",
    "source": "Nature"
  },
  {
    "title": "A galactic shock wave could rewrite the map of the Milky Way",
    "link": "https://www.sciencedaily.com/releases/2026/11/261122060329.htm",
    "description": "A surprising discovery suggests the Milky Way may be making stars in places where most galaxies cannot. Scientists found evidence that a massive rotating structure near the galactic center is creating powerful shock wave...",
    "abstract": "A surprising discovery suggests the Milky Way may be making stars in places where most galaxies cannot. Scientists found evidence that a massive rotating structure near the galactic center is creating powerful shock waves that trigger star formation rather than suppress it. Even more unexpectedly, part of the Norma spiral arm may not be a spiral arm at all, but a vast region where new stars are being born.",
    "pubDate": "Mon, 23 Nov 2026 06:41:39 EST",
    "category": "astro",
    "provider": "press",
    "source": "ScienceDaily Space"
  },
  {
    "title": "Two monster black holes from the dawn of time defy explanation",
    "link": "https://www.sciencedaily.com/releases/2026/11/261122060342.htm",
    "description": "Astronomers have discovered the oldest known compact pair of quasars, powered by two enormous black holes that existed just 900 million years after the Big Bang. Weighing an astonishing 1.5 billion and 400 million times ...",
    "abstract": "Astronomers have discovered the oldest known compact pair of quasars, powered by two enormous black holes that existed just 900 million years after the Big Bang. Weighing an astonishing 1.5 billion and 400 million times the mass of the Sun, these cosmic giants somehow grew to incredible sizes far earlier than current theories can explain.",
    "pubDate": "Mon, 23 Nov 2026 06:21:06 EST",
    "category": "astro",
    "provider": "press",
    "source": "ScienceDaily Space"
  },
  {
    "title": "Ayanna Howard thinks ‘everyone has to be part of’ building ethical AI tools",
    "link": "https://www.nature.com/articles/d41586-026-03721-9",
    "description": "Nature, Published online: 23 November 2026; doi:10.1038/d41586-026-03721-9The researcher and educator explains why she’s optimistic about the future of work and what individuals can do to thrive alongside artificial inte...",
    "abstract": "Nature, Published online: 23 November 2026; doi:10.1038/d41586-026-03721-9The researcher and educator explains why she’s optimistic about the future of work and what individuals can do to thrive alongside artificial intelligence.",
    "pubDate": "2026-11-23T12:53:52.298582",
    "category": "bio",
    "provider": "nature",
    "source": "Nature"
  },
  {
    "title": "It’s our duty to promote ourselves: even to other scientists. Am I wrong?",
    "link": "https://www.nature.com/articles/d41586-026-02203-2",
    "description": "Nature, Published online: 23 November 2026; doi:10.1038/d41586-026-02203-2A jury weighs in on whether it’s a researcher’s responsibility to convince colleagues that their work matters — or whether others should come to t...",
    "abstract": "Nature, Published online: 23 November 2026; doi:10.1038/d41586-026-02203-2A jury weighs in on whether it’s a researcher’s responsibility to convince colleagues that their work matters — or whether others should come to them instead.",
    "pubDate": "2026-11-23T12:53:52.298567",
    "category": "bio",
    "provider": "nature",
    "source": "Nature"
  },
  {
    "title": "A draft mouse pangenome graph reference",
    "link": "https://www.nature.com/articles/s41588-026-02842-1",
    "description": "Nature Genetics, Published online: 23 November 2026; doi:10.1038/s41588-026-02842-1Three base-level graph-based mouse pangenomes built on the C57BL/6J mouse telomere-to-telomere backbone provide resources for improved al...",
    "abstract": "Nature Genetics, Published online: 23 November 2026; doi:10.1038/s41588-026-02842-1Three base-level graph-based mouse pangenomes built on the C57BL/6J mouse telomere-to-telomere backbone provide resources for improved alignment, reduced reference bias, more accurate variant calling and downstream functional genomics.",
    "pubDate": "2026-11-23T11:43:02.752368",
    "category": "genetics",
    "provider": "nature",
    "source": "Nature Genetics"
  },
  {
    "title": "Build for the future climate — or waste trillions of dollars",
    "link": "https://www.nature.com/articles/d41586-026-03722-8",
    "description": "Nature, Published online: 23 November 2026; doi:10.1038/d41586-026-03722-8Development planning needs a permanent system that connects climate projections to the decisions that shape what infrastructure gets built.",
    "abstract": "Nature, Published online: 23 November 2026; doi:10.1038/d41586-026-03722-8Development planning needs a permanent system that connects climate projections to the decisions that shape what infrastructure gets built.",
    "pubDate": "2026-11-23T11:43:02.611007",
    "category": "bio",
    "provider": "nature",
    "source": "Nature"
  },
  {
    "title": "AI-driven technique could help engineers design analog chips faster and with less expense",
    "link": "https://news.mit.edu/2026/ai-driven-technique-could-help-engineers-design-analog-chips-faster-and-less-expensive-1123",
    "description": "A new technique developed by MIT researchers could help engineers use artificial intelligence to streamline the design and innovation of analog integrated circuits, semiconductor chips that perform vital functions like c...",
    "abstract": "A new technique developed by MIT researchers could help engineers use artificial intelligence to streamline the design and innovation of analog integrated circuits, semiconductor chips that perform vital functions like communication and power management in electronic devices.In the future, this method could allow engineers to prototype faster, explore a wider range of chip designs, and discover new design schemes that might improve the performance and energy efficiency of robots, medical monitors, or industrial sensors.Designing analog integrated circuits that meet specific requirements is usually a cumbersome manual process due to the enormous number of possibilities. Frontier generative AI models have shown success in automating the process, but using these resource-intensive, cloud-hosted models could expose proprietary circuit design and semiconductor foundry data to malicious users.The MIT method, called Small LM Iterating on Circuits, or SLIC (pronounced “slick”), enables engineers to train a small language model to perform analog circuit design as well as or better than a frontier large language model (LLM).&nbsp;This small model is inexpensive and efficient enough to run on a laptop. Because it’s trained and deployed locally, it can use a company’s circuit design data without raising privacy risks.&nbsp;When compared to complementary baselines and open-weight frontier LLMs, a small model trained by SLIC more effectively generated designs that achieved the circuit objectives.&nbsp;“We’ve provided an alternative option to automate analog circuit design. With our technique, engineers can train a small, locally deployable model, using their own confidential data, and then deploy it in their own environment to ensure their assets remain protected,” says Yan Xu, an electrical engineering and computer science (EECS) graduate student and lead author of a paper on this technique.She is joined on the paper by senior author Ruonan Han, a professor of EECS and a member of the MIT Research Laboratory of Electronics; Zhengqi Gao PhD ’26; Wenjie Lu PhD ’18, a former MIT postdoc who is now a principal research scientist at Analog Devices, Inc.; Xin Zhang, a research manager at IBM Research; Duane S. Boning, the Clarence J. LeBel Professor in EECS and MIT vice provost for international activities; and others at IBM Research and Analog Devices. The research will be presented at the 2026 Conference on Neural Information Processing Systems.&nbsp;“Through some specialized training and area-specific research, we can use much smaller models that consume far fewer resources to achieve almost the same results as flagship models in analog circuit design,” says Han. “This opens many more possibilities in the design of complex chips, especially if we care about costs, data privacy, and customization.”Mimicking human learningAnalog integrated circuits enable a device to interact with the physical world. For instance, these circuits boost incoming wireless signals in smartphones and process outputs from sensors that track a car’s engine temperature.&nbsp;Real-world signals tend to be unpredictable, so engineers must balance a wide and complex array of targets and tradeoffs to maximize analog circuit performance. This has made the design problem especially challenging for AI models.“To design a circuit, engineers find a good starting point based on their intuition and then, drawing on their knowledge of circuit design, tune a few knobs toward the performance they want,” says Xu. “There is no universal way to solve every circuit design problem.”Even if a powerful, cloud-based model could design a circuit as well as a human, most companies would be reluctant to send their foundry-specific data to external AI service providers.With SLIC, the MIT researchers created a training method that teaches a smaller, less expensive, faster language model to design analog integrated circuits that meet user specifications.&nbsp;The SLIC model uses a few billion parameters, making it several thousand times smaller than frontier models that use trillions of parameters and require enormous amounts of computational resources.&nbsp;“We tried to mimic the behavior of how a human learns to design a circuit,” Xu says.They used a technique called multi-turn reinforcement learning with verifiable rewards, where a model works through a multi-step task while adapting to environmental feedback.&nbsp;When given an analog circuit optimization task, SLIC uses a large LLM to generate several demonstrations of the open source design process. Then SLIC then uses these demonstrations to guide the small model in mimicking this design process.&nbsp;After the small model gains some initial knowledge about circuit design, SLIC lets it practice by tackling a new design problem on its own.The model makes an initial guess of the design parameters, performs simulations, evaluates the results, and iteratively refines the design using knowledge it gained about analog circuits.Once a design achieves the user’s goals, SLIC prioritizes additional marginal gains. This means the model keeps learning to make improvements that boost performance even when several designs meet the user-defined targets.&nbsp;An interpretable processImportantly, because SLIC employs models that describe their reasoning using natural language, the user can understand the decisions it makes along the way.“Although the whole process is automated, the user can see what is going on inside the model. This could help the user gain some new ideas about circuit design, and it also adds a lot of confidence about the decision-making process,” Han says.An engineer could utilize SLIC by adapting the researchers’ trained model to their data using a fine-tuning process. Or they could employ the SLIC training process to build their own model with company data, allowing for more customization.“We are seeing an increasing demand for analog chips, but the speed of design has not kept up. This research is trying to bring new capabilities to AI to solve a problem that industry has been stuck on for decades,” Lu says.When the researchers tested SLIC’s ability to design a circuit that met desired performance metrics, their small model came close to matching the performance of the latest GPT model (GPT-6-Astra). It did this while using a fraction of the computational resources.&nbsp;The researchers also found that the SLIC model maintained its performance when tackling previously unseen circuit structures and adapting to more advanced technology nodes (design and manufacturing rules) and real commercial processes.Because SLIC teaches a model the general chip design process, the system is not tied to any company. This makes it a more scalable approach that could be used by many organizations for a range of circuit applications.“The knowledge the model has gained about circuit design is universal in nature. That is the powerful aspect of this tool,” Han says.In the future, the researchers want to explore self-improving models that can independently learn to handle more diverse topologies and design targets. They also want to use SLIC to build a multi-agent framework, in which many small language models work on different parts of a complex circuit design task.“Yan’s work shows that a locally deployable model can learn transferable design behavior and iterate with a circuit simulator to improve a design, which could reduce repetitive manual tuning for engineers. This is the kind of work the MIT-IBM Computing Research Lab makes possible. We see it as opening the door to more sophisticated custom design, including RF and microwave circuits, in the settings where industry actually works,” says Zhang.This research is funded, in part, by Analog Device, Inc., IBM, and the John L. Ocampo Endowment Fund of MACOM Technology Solutions.",
    "pubDate": "Mon, 23 Nov 2026 00:00:00 -0500",
    "category": "ai_tech",
    "provider": "press",
    "source": "MIT News AI"
  },
  {
    "title": "Scientists discover a hidden eye disease that slowly steals night vision",
    "link": "https://www.sciencedaily.com/releases/2026/11/261119194547.htm",
    "description": "Scientists have discovered a new genetic eye disease that can silently damage peripheral and night vision while leaving central sight largely unaffected for years. The condition may be detectable through an unusual diffi...",
    "abstract": "Scientists have discovered a new genetic eye disease that can silently damage peripheral and night vision while leaving central sight largely unaffected for years. The condition may be detectable through an unusual difficulty adjusting to darkness, offering a potential early warning sign before irreversible retinal damage occurs.",
    "pubDate": "Sun, 22 Nov 2026 05:48:36 EST",
    "category": "longevity",
    "provider": "press",
    "source": "ScienceDaily Longevity"
  },
  {
    "title": "Alzheimer’s breakthrough exposes a hidden flaw in the brain’s cleanup system",
    "link": "https://www.sciencedaily.com/releases/2026/11/261120075600.htm",
    "description": "Scientists have identified a gene that helps the brain’s immune cells contain harmful plaques linked to Alzheimer’s, potentially revealing a new way to fight the disease. When the gene malfunctioned in mice, toxic buildu...",
    "abstract": "Scientists have identified a gene that helps the brain’s immune cells contain harmful plaques linked to Alzheimer’s, potentially revealing a new way to fight the disease. When the gene malfunctioned in mice, toxic buildup accelerated and cognitive abilities declined, raising hopes that restoring its function could help protect the brain.",
    "pubDate": "Sat, 21 Nov 2026 22:00:27 EST",
    "category": "longevity",
    "provider": "press",
    "source": "ScienceDaily Longevity"
  },
  {
    "title": "AI uncovers hidden bladder cancer warning signs years before diagnosis",
    "link": "https://www.sciencedaily.com/releases/2026/11/261120075604.htm",
    "description": "Scientists have developed an AI tool that can uncover hidden warning signs of bladder cancer up to five years before diagnosis, identifying 85% of cases in a major study involving nearly 70,000 patients. By revealing sub...",
    "abstract": "Scientists have developed an AI tool that can uncover hidden warning signs of bladder cancer up to five years before diagnosis, identifying 85% of cases in a major study involving nearly 70,000 patients. By revealing subtle patterns that conventional screening misses, the technology could help doctors detect cancer earlier and spare patients unnecessary invasive procedures.",
    "pubDate": "Sat, 21 Nov 2026 22:43:18 EST",
    "category": "longevity",
    "provider": "press",
    "source": "ScienceDaily Longevity"
  },
  {
    "title": "A mysterious gap hints at black holes born from stars that never exploded",
    "link": "https://www.sciencedaily.com/releases/2026/11/261121221126.htm",
    "description": "Massive stars may be quietly collapsing into black holes without ever producing the spectacular supernova explosions scientists typically expect. A surprising pattern in 257 black hole mergers suggests these mysterious s...",
    "abstract": "Massive stars may be quietly collapsing into black holes without ever producing the spectacular supernova explosions scientists typically expect. A surprising pattern in 257 black hole mergers suggests these mysterious stellar disappearances could explain the origins of a large population of black holes throughout the universe.",
    "pubDate": "Sun, 22 Nov 2026 06:46:42 EST",
    "category": "astro",
    "provider": "press",
    "source": "ScienceDaily Space"
  },
  {
    "title": "BepiColombo finally reaches Mercury after eight-year odyssey",
    "link": "https://www.nature.com/articles/d41586-026-03803-8",
    "description": "Nature, Published online: 21 November 2026; doi:10.1038/d41586-026-03803-8European and Japanese probes will trace different paths around the planet to study its surface and its surroundings.",
    "abstract": "Nature, Published online: 21 November 2026; doi:10.1038/d41586-026-03803-8European and Japanese probes will trace different paths around the planet to study its surface and its surroundings.",
    "pubDate": "2026-11-21T19:37:28.290115",
    "category": "bio",
    "provider": "nature",
    "source": "Nature"
  },
  {
    "title": "NASA's powerful Moon rocket engine roars through a dramatic 200-second test",
    "link": "https://www.sciencedaily.com/releases/2026/11/261120075551.htm",
    "description": "NASA has successfully tested a powerful RS-25 rocket engine, firing it for 200 seconds to gather data that could make future Moon missions safer and more reliable. The test supports preparations for the 2028 Artemis IV M...",
    "abstract": "NASA has successfully tested a powerful RS-25 rocket engine, firing it for 200 seconds to gather data that could make future Moon missions safer and more reliable. The test supports preparations for the 2028 Artemis IV Moon landing and NASA’s ultimate ambition of sending astronauts to Mars.",
    "pubDate": "Fri, 20 Nov 2026 07:55:51 EST",
    "category": "astro",
    "provider": "press",
    "source": "ScienceDaily Space"
  },
  {
    "title": "A giant star swallowed another star. James Webb reveals the aftermath",
    "link": "https://www.sciencedaily.com/releases/2026/11/261120075556.htm",
    "description": "Astronomers have witnessed a spectacular cosmic collision in the Andromeda galaxy, where a small star spiraled into a giant star 18,000 times brighter than the Sun, triggering a violent eruption. NASA’s James Webb Space ...",
    "abstract": "Astronomers have witnessed a spectacular cosmic collision in the Andromeda galaxy, where a small star spiraled into a giant star 18,000 times brighter than the Sun, triggering a violent eruption. NASA’s James Webb Space Telescope captured the aftermath just 47 days later, revealing new details about how two stars can merge into one.",
    "pubDate": "Sat, 21 Nov 2026 09:53:40 EST",
    "category": "astro",
    "provider": "press",
    "source": "ScienceDaily Space"
  },
  {
    "title": "Time may be far stranger than we realize. Scientists have a way to test it",
    "link": "https://www.sciencedaily.com/releases/2026/11/261120075558.htm",
    "description": "Time may be far stranger than we realize, and scientists have proposed a way to detect clocks experiencing multiple flows of time simultaneously. Using atomic clocks with dramatically enhanced sensitivity, researchers ho...",
    "abstract": "Time may be far stranger than we realize, and scientists have proposed a way to detect clocks experiencing multiple flows of time simultaneously. Using atomic clocks with dramatically enhanced sensitivity, researchers hope to reveal a never-before-observed quantum effect that could transform our understanding of time and gravity.",
    "pubDate": "Sat, 21 Nov 2026 10:09:46 EST",
    "category": "astro",
    "provider": "press",
    "source": "ScienceDaily Space"
  },
  {
    "title": "After 8 years in space, a groundbreaking X-ray telescope finally opens its eyes",
    "link": "https://www.sciencedaily.com/releases/2026/11/261120075547.htm",
    "description": "After eight years and 10 billion kilometers in space, a groundbreaking X-ray telescope heading to Mercury has captured its first cosmic observations and is performing even better than scientists expected. The instrument ...",
    "abstract": "After eight years and 10 billion kilometers in space, a groundbreaking X-ray telescope heading to Mercury has captured its first cosmic observations and is performing even better than scientists expected. The instrument could soon reveal Mercury's hidden chemical secrets and transform our understanding of how the solar system's smallest planet formed.",
    "pubDate": "Fri, 20 Nov 2026 21:11:14 EST",
    "category": "astro",
    "provider": "press",
    "source": "ScienceDaily Space"
  },
  {
    "title": "NASA’s Voyager 1 is now so far away that light takes 24 hours to reach it",
    "link": "https://www.sciencedaily.com/releases/2026/11/261120075554.htm",
    "description": "NASA’s Voyager 1 has reached an extraordinary milestone, traveling 16.1 billion miles from Earth to become the first spacecraft so distant that its signals take a full day to reach us. Nearly 50 years after launch, the a...",
    "abstract": "NASA’s Voyager 1 has reached an extraordinary milestone, traveling 16.1 billion miles from Earth to become the first spacecraft so distant that its signals take a full day to reach us. Nearly 50 years after launch, the aging probe continues its historic journey through interstellar space, pushing the limits of human exploration despite dwindling power and technical challenges.",
    "pubDate": "Fri, 20 Nov 2026 21:24:22 EST",
    "category": "astro",
    "provider": "press",
    "source": "ScienceDaily Space"
  },
  {
    "title": "New approach enables physically consistent AI models of chaotic systems",
    "link": "https://news.mit.edu/new-approach-enables-physically-consistent-ai-models-chaotic-systems-1120",
    "description": "Modeling of complex, chaotic processes such as weather and climate patterns and turbulent flows in aviation or in ocean currents has advanced enormously in recent years. However, such models are still prone to drift into...",
    "abstract": "Modeling of complex, chaotic processes such as weather and climate patterns and turbulent flows in aviation or in ocean currents has advanced enormously in recent years. However, such models are still prone to drift into physically impossible predictions over time.Now, researchers with MIT’s Laboratory for Information and Decision Systems (LIDS) have found a way to introduce physics-based restrictions on machine learning models that can ensure that such models never exceed realistic bounds, based on what is actually possible in the real world. This new approach, using information that is now being made freely available by the team, could significantly improve the usefulness and reliability of such models, which besides climate and weather are also used in a wide range of industrial processes, aeronautics, and hydrology.The new findings are published in the Proceedings of the National Academy of Sciences (PNAS) in a paper by MIT graduate student Sunbochen Tang and MIT professors Navid Azizan and Themistoklis Sapsis.&nbsp;“Lack of guarantees for a bounded response has always been a major obstacle on formulating data-driven models for complex nonlinear systems,” says Sapsis, a professor of mechanical engineering and LIDS affiliate. The approach the team has developed, he says, “paves the way for applying the most advanced machine-learning architectures for prediction and control in a plethora of real-world problems, even those characterized by intrinsic instabilities.”Developing reliable models for complex dynamical systems is important across many domains.&nbsp;In fluid dynamics, turbulent flows can disrupt air travel, reduce the efficiency of wind turbines, and affect fuel economy of vehicles. Similarly, in weather forecasting, the chaotic nature of atmospheric dynamics makes accurate long-term predictions difficult.&nbsp;“Tiny differences in the starting conditions can lead to dramatically different outcomes in a chaotic system,” Azizan says. “That makes predicting its behavior far into the future extremely difficult.” And yet, there are always physical constraints on the kinds of changes that are possible in the real world.“Chaos does not mean anything can happen. These systems often remain bounded, and their models should, too.” But how to introduce those boundaries into the models has been a thorny problem, says Azizan, the Hayes Associate Professor in the Department of Mechanical Engineering and the Institute for Data, Systems, and Society, and a principal investigator in LIDS.“A model can match the data over a short period and still fail when you let it run for a long time,” he says. “Small errors can accumulate until the simulation produces values that grow without limit,” producing predictions that could never actually occur in real systems.“It’s a fundamental problem with many of the existing machine learning models,” he says. “It’s a question that comes up frequently in different domains: how can we embed physical constraints into these models in a way that preserves their flexibility, but ensures physically meaningful outputs?”“We want to preserve the chaos without the artificial runaway behavior that the real system does not have,” he says. “Our approach gives the model room to learn complex dynamics while guaranteeing that its trajectories stay bounded.” This is the first work that establishes such formal guarantees for machine learning models of chaos.Previous attempts to prevent unrealistic results from such models have often been based on “imposing penalties or incentives during training,” says Tang, a doctoral student in the Department of Aeronautics and Astronautics and LIDS, using functions that are often designed based on privileged information about the system. But as these only apply during the training process for the model, “there’s no guarantee that the model will satisfy the underlying constraints intended by such incentives at test time” once it is dealing with new inputs when it is actually used. “The model could still produce unbounded predictions,” he says.To illustrate why simply imposing arbitrary limits would not be a satisfactory solution to the prediction stability issue, Tang explains, “you can cap the predictions, for example, by setting an arbitrary limit on physical quantities, such as 100 degrees for temperature. That’s one possible way to keep predictions bounded, but it could restrict the model from representing complex and nontrivial features that should be learned directly from the data.”He says that “what sets our approach apart is that we formulate energy-based constraints. We let the model learn an energy-like function,” based on real-world chaotic systems, where energy dissipation helps keep trajectories bounded despite their complex behaviors. “Specifically, the model learns an energy-like function, along with a boundary where its chaotic behavior should be confined to. We then add a projection layer, a component that adjusts how the model predicts the system will evolve, to enforce energy dissipation as a hard constraint. Outside this boundary, the energy-like quantity must decrease, so the simulated system is drawn toward the bounded region. That way, we can establish theoretical guarantees that the model prediction remains bounded over arbitrarily long forecast windows.”The team tested their approach on a variety of different well-known physical systems, ranging from simple textbook cases to highly complex multidimensional systems, and found that their approach closely matched the true outcomes, while conventional approaches soon deviated into impossible predictions.Azizan adds that “the fundamental difference between our approach and the existing approaches is what we call hard constraining versus soft constraining.” While many of the current approaches “try to incentivize the model to satisfy the constraints, they’re not treated as hard constraints. Our approach is based on the concept of hard-constrained neural networks,” so that what comes out “is always physically consistent, even if it’s a completely new case the model hasn’t seen.”“AI models shine in scenarios where there’s a large amount of data available,” Azizan says, for example with images or with text, both of which are abundantly available on the internet. However, he says, “for a lot of physical systems, data is not as abundant.” For such cases where the data is limited, he says, “these physics-constrained approaches can help a lot, because the physics of the problem is another source of information.”The new approach is broadly useful for any chaotic systems. “This is readily applicable to a wide range of neural network architectures,” Tang says. They plan to continue testing it on ever-larger systems. “We’re trying to see how well this would work on data-driven models of realistic weather systems.”“The projection layer is modular: it is model-agnostic and can work with different neural network architectures,” Azizan says. “We hope other researchers and practitioners will build on it and test it on larger and even more complex problems.” The paper, along with open-source code, is now accessible online at PNAS.A follow-up work this year by members of the team was presented at the Learning for Dynamics and Control conference. The paper won the conference’s Best Paper Award.“Trustworthy and reliable AI needs more than just evidence that a model usually works,” Azizan says. “For high-stakes applications, you need guarantees about the properties that must always hold. In this work, we established one such guarantee: boundedness. Our broader goal is to make principles part of how AI models are built, not just how they are tested.”",
    "pubDate": "Fri, 20 Nov 2026 15:00:00 -0500",
    "category": "ai_tech",
    "provider": "press",
    "source": "MIT News AI"
  },
  {
    "title": "Q&A: Enabling more human-like interactions and understanding in multimodal foundation models",
    "link": "https://news.mit.edu/2026/qa-enabling-more-human-interactions-understanding-multimodal-foundation-models-1120",
    "description": "Humans experience and interact with the world through sensory information. This could mean learning correspondences between the sound of bird chirps and the word “robin,” or being able to visually identify and follow you...",
    "abstract": "Humans experience and interact with the world through sensory information. This could mean learning correspondences between the sound of bird chirps and the word “robin,” or being able to visually identify and follow your friend “Sarah” in a crowd of people. In many cases, people are able to draw on their latent “multimodal” knowledge — information across multiple data types, from audio to video to text or spoken word — to perform these tasks without many, or sometimes even any, examples.Multimodal foundation models of artificial intelligence are increasingly gaining capabilities that mimic this. However, their apparent multimodal fluency often belies their actual understanding. An MIT-IBM Computing Research Lab team, co-led by Jim Glass, senior research scientist in the MIT Computer Science and Artificial Intelligence Laboratory, has been investigating critical failures of state-of-the-art multimodal models and developing benchmarks and data-efficient methods to overcome these performance gaps with limited supervision. He speaks about this work in the following interview.Q:&nbsp;What were your goals for this project, and why would you opt to address AI models’ weaknesses over scaling to larger models?&nbsp;&nbsp;&nbsp;A: This project has been going on for many years now, with roughly the same MIT-IBM team of speech and vision experts. We've wanted to explore the relationship between perception (things that you see and hear) and language, largely speaking: We have all of this absorbed knowledge and language skills, text-based, in the form of a large language model, so we wanted to know how you can relate them without using a whole bunch of annotated training data. Sometimes the models have seen certain phenomena, a latent representation of something that they have internally, but maybe due to subsequent fine-tuning or something, it disappears, so, developing techniques to try to make this capability re-emerge is a useful thing.&nbsp;As you study these publicly available models, you can see weaknesses even in big ones, so I think it's important to try to address these limitations. If you had an unlimited budget, you could go out and create the annotations that you need, but it's also good to be able to try to get these models to learn more on their own. We’ve done that by creating novel benchmarks that we can evaluate against, then developing techniques that perform better on these benchmarks, and getting these models to learn on their own. Throughout our research collaboration — and this has very much been a strong collaboration between MIT and IBM — we have continued to release public benchmarks for people to use, and that's a lasting artifact.I think the overriding themes are multimodalities with language models, trying to address the shortcomings of these models, and trying to develop techniques that do not require a lot of annotated data to complete tasks better.Q:&nbsp;Can you walk us through how the project has evolved?A: When we first started this project, we were trying to build models that could learn correspondences automatically, not telling the machine anything more than, “This audio caption goes with this picture,” sort of like reading a picture book to a child who's learning language. We would just show it these matching examples, and we'd show it mismatching examples. They could learn that the sequence of sounds that says “lighthouse” corresponds to a picture of a lighthouse, without any text being involved.Moving beyond speech was to include general audio, and then we started looking at video instead of still images. We would train the model, showing it matching video sequences with the corresponding audio stream and then mismatching ones, and make it reconstruct them. We would also mask some of the images or the audio, and have the model reconstruct it. The model would learn strong relationships; then, far beyond speech, it would learn what parrots sound like, or electric guitars versus acoustic guitars, for example.Then, when these large language models started coming out — and this was in the early days, before it had been done by the big companies — we started to learn correspondences between audio and language. Since that time, these large multimodal models have become available, and we've started looking at what some of the limitations of these models are, and are trying to improve upon them with these more or less supervised techniques.Q:&nbsp;What would you say are some recent highlights of your work?A: Our IPLoc research was looking at the fact that these state-of-the-art models, like GPT-40, can't localize specific objects, given just a few-shot examples. We came up with this technique where we would train it with a pseudonym substitution. There's an example there where we replaced “airplane” with “Elizabeth.” It forces the model to not fall back on things that it had previously learned about and pay more attention to the visual context.Then, we had an audio-based paper, OmniR1, that was looking at audio-large language models, so these are models that can listen to something and talk about them. One of the disturbing things we found is some of these benchmarks are multiple-choice answers. A lot of times, these models aren't really listening to the sound, but they're almost gaming the question by looking at the answer. What animal is roaring in this audio — like a chipmunk, a lion, an alligator, and a chickadee, or something? It's not even really paying attention to the audio, [but] just going, “Oh, lion.” Part of the reason people do that is that it’s simple to evaluate, whereas if you asked for a text response, you’d somehow have to grade whether it’s accurate. Do you get humans to evaluate it, which can be expensive and time-consuming, or do you use some other language model to be the judge that can have its own set of issues as well? One way to address that is to evaluate these models on a variety of different kinds of benchmarks.We realized you could feed random noise, and they were still doing quite well, which shows that they're just paying attention to the question. So, we tried to develop some methods to have it pay more attention to the audio and minimize this behavior.Q:&nbsp;Given resource constraints, what is your approach to adapting these large foundation models, and what blend of AI and algorithmic methods do you use that don't require extensive annotated data?A: These days, we can't create one of these very large foundation models ourselves. We don't have the resources to do that, so we're tending to use these available models and trying to adapt them, train them in a weakly supervised way, methods that don't require as much data, like our work on test-time reinforcement learning.Our project was not monolithic, in the sense that we're not all working on one thing. It's more like a thousand flowers bloom, so there's no one particular way that we're approaching things.Q:&nbsp;In the near future, how do you see multimodal research evolving in your MIT-IBM research team?A: Over the years, we probably produced two dozen or so significant collaborative papers, and during this work, it was amazing to me that the machines could learn these correspondences without being told anything. No one had ever shown that machines could do it before we did that. Some of our early work combining audio with large language models was fun, too: seeing the model talk about what it heard and then having a conversation with it. Now, we are starting to take this for granted, but at the time, it was fun to see.Moving forward, for the coming year, with our MIT-IBM collaboration, we're going to switch gears a little bit and focus more on what's known as full-duplex spoken dialogue systems. These are models that are listening while they’re talking, so it’s more like how humans operate, and this is quite different from what we’ve been doing up until now, which is joint audio-visual work, which we will also continue.&nbsp;Now, we’ll be focusing on the speech side of things. These full-duplex models have suddenly become an interesting thing to look at, because they would move you away from the rigid turn-taking approach that is used right now when you're talking to some of these models. Ultimately, I think they will be more natural to interact with.&nbsp;These full-duplex models are just starting to emerge, and some of the ones that are publicly available aren't as good as the big, large language models. They can handle some of these low-level communication skills, but they're still missing some things, like the concept of time, or knowledge depth. So, we're working on trying to address some of these issues.This research has been conducted in coordination with the MIT-IBM Computing Research Lab teams of Rogerio Feris, Brian Kingsbury, and Samuel Thomas of IBM Research, and Hilde Kuehne of the University of Tuebingen, who is an MIT-IBM affiliated researcher.&nbsp;",
    "pubDate": "Fri, 20 Nov 2026 16:00:00 -0500",
    "category": "ai_tech",
    "provider": "press",
    "source": "MIT News AI"
  },
  {
    "title": "Briefing Chat: Voyager 1 is now one ‘light day’ from Earth — setting a cosmic record",
    "link": "https://www.nature.com/articles/d41586-026-03806-5",
    "description": "Nature, Published online: 20 November 2026; doi:10.1038/d41586-026-03806-5Nature staff discuss the probe’s epic journey — plus, how vampire bats survive on a blood-only diet.",
    "abstract": "Nature, Published online: 20 November 2026; doi:10.1038/d41586-026-03806-5Nature staff discuss the probe’s epic journey — plus, how vampire bats survive on a blood-only diet.",
    "pubDate": "2026-11-20T17:46:23.143370",
    "category": "bio",
    "provider": "nature",
    "source": "Nature"
  },
  {
    "title": "Following the “mathocalypse,” mathematicians consider the future",
    "link": "https://news.mit.edu/2026/following-mathocalypse-mathematicians-consider-future-1120",
    "description": "It’s been a tumultuous year for math. Big open questions that have occupied mathematicians for decades are now being solved in a matter of hours by artificial intelligence agents that companies deploy by the thousands to...",
    "abstract": "It’s been a tumultuous year for math. Big open questions that have occupied mathematicians for decades are now being solved in a matter of hours by artificial intelligence agents that companies deploy by the thousands to work on a single problem in tireless lockstep.&nbsp;AI’s relentless rise is raising existential questions for the field: How will the tools affect humans’ understanding of mathematical concepts? In the face of AI’s brute-force productivity, will mathematicians still have jobs? And what will all this mean for mathematics as an intellectual pursuit?&nbsp;At MIT, mathematicians grappled with these and other questions at a panel discussion on Monday titled “AI and Society: The Future of Math.” Leading mathematicians from MIT, Harvard University, Northwestern University, and New York University — each experts in their respective fields — sat down for a conversation that touched on the quality of AI math, how AI is challenging long-established research norms, and the evolving opportunities for mathematicians, whether they embrace the machines or remain “AI vegans.”The wide-ranging discussion, which took place in a packed lecture hall in MIT’s Building 3, was moderated by science writer Kevin Hartnett, author of “The Proof in the Code,” and featured Jacopo Borga, the Cecil and Ida Green Career Development Assistant Professor of Mathematics at MIT; Michael Hopkins, the George Putnam Professor of Pure and Applied Mathematics at Harvard University; Bryna Kra, the Sarah Rebecca Roland Professor of Mathematics at Northwestern University; and Tristan Buckmaster, professor of mathematics at New York University's Courant Institute of Mathematical Sciences.As the panelists shared their various and at times conflicting perspectives on AI’s impact, one thing was clear:“Math has changed more in the last two months than in the last 100 years,” said Kra, who cautioned that AI’s power will change what it is to be a mathematician and what it will take to advance human knowledge in meaningful ways. “It’s like the first sentence in ‘A Tale of Two Cities’: ‘It was the best of times, it was the worst of times.’ It’s a really exciting moment … and also scary.”AI’s sprintArtificial intelligence has made steady strides over the last decade thanks in large part to mathematicians themselves, who out of curiosity have been honing AI models to solve problems with known solutions. These early exercises proved successful, most notably in 2025. That summer, at the International Mathematical Olympiad, Google DeepMind’s AI models achieved gold-medal status by quickly finding solutions to most of the problems that were posed to the world’s best high school mathematicians.&nbsp;Around that same time, other mathematicians found that some AI systems could solve problems with known solutions, but in ways that were slightly improved compared to the solutions that human mathematicians had derived.&nbsp;In 2026, AI’s power took a quantum leap. In several instances, scientists found that models could solve open-ended research questions — mathematical problems that had no known answer. Then, in September, OpenAI made a field-shaking announcement: The company focused thousands of its AI agents on a singular challenge, and after 88 hours, the agents produced a proof related to the Navier-Stokes equation — a Millienum Prize Problem that is one of seven unsolvable mathematical Holy Grails.&nbsp;OpenAI’s sudden interest in the Navier-Stokes challenge coincided with work by Tristan Buckmaster, one of the panelists. After a year of progress, he and his collaborator, at rival AI behemoth Anthropic, were on the cusp of solving the problem when OpenAI made its announcement.OpenAI’s sprint to be first to the proof opened up a huge debate, about whether proper credit was given, whether the mathematicians’ data was leaked, how the AI agents arrived at their solution, whether that solution makes any meaningful sense, and above all, how AI will change mathematical research.&nbsp;A month later, the company doubled down, releasing 722 manuscripts, organized into categories that ran the gamut of mathematical topics. The manuscripts claimed to have used AI entirely to solve many of math’s major, unsolved problems — an achievement that has widely been coined the “mathocalypse.”&nbsp;But many mathematicians insist that it isn’t just about whether a problem can be solved, but also, how. And, they say, when they’ve looked into the details of AI proofs, it’s not clear how the agents arrived at their conclusions.&nbsp;“The papers themselves are nonsense,”&nbsp;Hopkins said during Monday’s discussion, noting that AI-generated proofs contain “strange ideas.” He continued: “There still is a sense of AI math versus human math.”“For math to be important, it has to have human understanding,” Buckmaster added.&nbsp;New normsFor mathematicians like Kra, this moment in math’s history presents an opportunity to let go of certain long-held norms of mathematical research, such as competition among research groups and the prestige of being the first to prove an idea, also known as priority.“It shouldn’t matter that you’re first,” Kra said. “Speed should not be a priority. It’s not about the proof production anymore. We need to find other ways to assess understanding.”However, “We can throw away priority, but people are going to want to be pioneers,” Hopkins countered, noting the challenge that mathematicians will now face in making in-roads where AI has already clear-cut.&nbsp;Kra, however, struck a hopeful counterpoint:&nbsp;“You can be a pioneer in different ways, for instance in communicating [how a proof came to be],” said Kra, who helped this year to draft the Leiden Declaration on Artificial Intelligence and Mathematics — a statement signed by mathematicians around the world that calls for action to address the risks that AI poses to mathematical research. “Communication of math is even more important now.”&nbsp;Indeed, the panelists have already seen a subtle shift in what is expected of a mathematician, at all levels, from undergraduate students to early and established career mathematicians.&nbsp;“The interview is becoming more important,” said Kra, noting that it’s no longer enough to accept, hire, or promote a mathematician based on ideas they have written or published — they have to also show that they understand and can explain those ideas to another person.&nbsp;Human mathAI is also making mathematicians question the role of academic journals, which have long been the benchmark for evaluating and validating mathematical advances.“Ninety percent of how we’ve judged [mathematicians] are through journals,” says Jacopo Borga, who is an early-career mathematician at MIT. “I’m not sure that’s how we should do this anymore. We should come up with a new metric and let it evolve.”Kra, who is a managing editor of a specialty journal, is seeing a huge increase in the number of papers submitted, primarily reporting results that were generated or assisted by AI. To deal with the deluge, that particular journal has had to hire an additional managing editor.&nbsp;Where journal editors have traditionally prioritized publishing new proofs that push the field forward, Kra sees that, in response to AI “slop,” some publications are putting more value on exposition — the section of a paper that explains the reasoning behind a conjecture or proof. For now, humans have the advantage over AI in communicating mathematical ideas.“There’s a real art to exposition, if you can explain something in a clear and elegant way,” Hopkins echoed.&nbsp;Kra noted that there are experimental journals coming online now, that are designed to highlight uniquely human contributions to mathematics. For instance, there are journals that publish expositions, such as papers that explain an old result in a new way that modern mathematicians can understand.“There is a lot of opportunity to curate and translate knowledge,” said Hopkins, who shared that one of his students has been working to prove a theorem from the 1970s. The original language and construction from that decades-old theorem, he said, was just as foreign as some of AI’s proofs today.&nbsp;In noting novel approaches journals are taking in response to AI, Kra also mentioned Mathematical Discourse, a new peer-reviewed “video journal” that will feature videos of people giving talks about mathematical research. The journal’s preliminary site states that “giving a mathematical talk captures the human side of mathematics in a unique way, and supporting these human aspects of our discipline will be ever more important in the coming years.”“A new kind of mathematician”The rise of AI may be hitting especially hard for students, who are still learning the fundamentals in the presence of so many AI shortcuts.&nbsp;“Mathematics is probably the slowest science you can do,” said Borga, to appreciative laughs from the audience. “Students today are bombarded by [conflicting messages of] what they should do, and are overwhelmed. We need to give them space to learn.”How they should learn could be a matter of personal belief.&nbsp;“There is a big faction of my group who are ‘AI vegans’ [people who do not use AI], while others are using it,” said Hopkins, who is finding ways to support both groups.He also highlighted one particular student, who seemed to be a sort of “horse whisperer of AI.” This student has good mathematical instincts, Hopkins said, but struggles with execution. They are motivated by curiosity, rather than being first to a solution, and have a way of prompting AI to produce interesting insights.&nbsp;“This may be a new kind of mathematician,” Hopkins said.&nbsp;As AI forces the field of mathematics to adapt and change its centuries-long ways of pursuing knowledge, Borga and others see the moment as a new beginning, rather than math’s end.“The castle is collapsing,” Borga says. “There’s open ground to explore.”“AI is going to affect everyone (beyond mathematicians),” said Buckmaster, who urged&nbsp;students to stay the course “rather than escape or jump ship to another field. … Think of new ways to be creative and communicate your ideas,” he said. “Just do what you love.”The panel discussion,&nbsp;co-sponsored by the Department of Mathematics, is the first of a planned series hosted by MITHIC and SERC exploring how AI is reshaping our personal and professional lives.",
    "pubDate": "Fri, 20 Nov 2026 10:20:00 -0500",
    "category": "ai_tech",
    "provider": "press",
    "source": "MIT News AI"
  },
  {
    "title": "This simple habit is linked to a 33% lower risk of Alzheimer's",
    "link": "https://www.sciencedaily.com/releases/2026/11/261118065536.htm",
    "description": "Reading for pleasure may have surprisingly powerful benefits for the brain, with studies linking it to better memory, reduced stress, improved mental health, and a lower risk of dementia. Researchers highlight findings t...",
    "abstract": "Reading for pleasure may have surprisingly powerful benefits for the brain, with studies linking it to better memory, reduced stress, improved mental health, and a lower risk of dementia. Researchers highlight findings that just five minutes of fiction can reduce stress by up to 20%, while reading has also been associated with a 33% lower risk of Alzheimer's disease.",
    "pubDate": "Fri, 20 Nov 2026 07:06:07 EST",
    "category": "longevity",
    "provider": "press",
    "source": "ScienceDaily Longevity"
  },
  {
    "title": "US science academy urges journals to fix errors more quickly",
    "link": "https://www.nature.com/articles/d41586-026-03787-5",
    "description": "Nature, Published online: 20 November 2026; doi:10.1038/d41586-026-03787-5Long-awaited report makes recommendations for strengthening the reliability of the scientific record.",
    "abstract": "Nature, Published online: 20 November 2026; doi:10.1038/d41586-026-03787-5Long-awaited report makes recommendations for strengthening the reliability of the scientific record.",
    "pubDate": "2026-11-20T14:06:03.821285",
    "category": "bio",
    "provider": "nature",
    "source": "Nature"
  },
  {
    "title": "‘Incredibly frustrating’: prestigious fellowship applications close in just 21 hours",
    "link": "https://www.nature.com/articles/d41586-026-03805-6",
    "description": "Nature, Published online: 20 November 2026; doi:10.1038/d41586-026-03805-6The Humboldt Foundation says that applications for its fellowships have increased markedly in the past two years, but they did not anticipate the ...",
    "abstract": "Nature, Published online: 20 November 2026; doi:10.1038/d41586-026-03805-6The Humboldt Foundation says that applications for its fellowships have increased markedly in the past two years, but they did not anticipate the influx this month.",
    "pubDate": "2026-11-20T14:06:03.821272",
    "category": "bio",
    "provider": "nature",
    "source": "Nature"
  },
  {
    "title": "Fraud helps little fire ants to survive and conquer",
    "link": "https://www.nature.com/articles/d41586-026-03776-8",
    "description": "Nature, Published online: 20 November 2026; doi:10.1038/d41586-026-03776-8Invasive ants in China overcome larger rivals with a crafty stratagem and vigorous attack.",
    "abstract": "Nature, Published online: 20 November 2026; doi:10.1038/d41586-026-03776-8Invasive ants in China overcome larger rivals with a crafty stratagem and vigorous attack.",
    "pubDate": "2026-11-20T14:06:03.821240",
    "category": "bio",
    "provider": "nature",
    "source": "Nature"
  },
  {
    "title": "How AI is affecting science careers",
    "link": "https://www.nature.com/articles/d41586-026-03680-1",
    "description": "Nature, Published online: 20 November 2026; doi:10.1038/d41586-026-03680-1Join a free webinar to discuss how the technology is changing researchers' roles, their skills and job security.",
    "abstract": "Nature, Published online: 20 November 2026; doi:10.1038/d41586-026-03680-1Join a free webinar to discuss how the technology is changing researchers' roles, their skills and job security.",
    "pubDate": "2026-11-20T14:06:03.821200",
    "category": "bio",
    "provider": "nature",
    "source": "Nature"
  },
  {
    "title": "Scientists turn Moon dust into LEGO-like bricks for future lunar bases",
    "link": "https://www.sciencedaily.com/releases/2026/11/261119194525.htm",
    "description": "Scientists have found a way to 3D-print Moon dust into LEGO-like bricks, raising the possibility of building lunar bases using materials already on the Moon. The experimental blocks still need to be strengthened, but the...",
    "abstract": "Scientists have found a way to 3D-print Moon dust into LEGO-like bricks, raising the possibility of building lunar bases using materials already on the Moon. The experimental blocks still need to be strengthened, but the technology could transform how humans construct permanent settlements beyond Earth.",
    "pubDate": "Fri, 20 Nov 2026 07:34:56 EST",
    "category": "astro",
    "provider": "press",
    "source": "ScienceDaily Space"
  },
  {
    "title": "Two massive stars may be secretly feeding the Milky Way’s supermassive black hole",
    "link": "https://www.sciencedaily.com/releases/2026/11/261119194605.htm",
    "description": "Astronomers have traced mysterious gas clouds near the Milky Way's central supermassive black hole to a massive pair of stars whose colliding winds appear to create dense clumps of material. These clouds may eventually f...",
    "abstract": "Astronomers have traced mysterious gas clouds near the Milky Way's central supermassive black hole to a massive pair of stars whose colliding winds appear to create dense clumps of material. These clouds may eventually feed the black hole, revealing a surprising connection between stellar activity and the growth of cosmic giants.",
    "pubDate": "Fri, 20 Nov 2026 00:41:16 EST",
    "category": "astro",
    "provider": "press",
    "source": "ScienceDaily Space"
  },
  {
    "title": "Ruminations on a last movement",
    "link": "https://www.nature.com/articles/d41586-026-03519-9",
    "description": "Nature, Published online: 20 November 2026; doi:10.1038/d41586-026-03519-9Keeping a note.",
    "abstract": "Nature, Published online: 20 November 2026; doi:10.1038/d41586-026-03519-9Keeping a note.",
    "pubDate": "2026-11-20T12:50:12.981042",
    "category": "bio",
    "provider": "nature",
    "source": "Nature"
  },
  {
    "title": "‘I had felt overconfident’: senior scientists reveal mistakes that aided discovery",
    "link": "https://www.nature.com/articles/d41586-026-03590-2",
    "description": "Nature, Published online: 20 November 2026; doi:10.1038/d41586-026-03590-2Five experienced researchers, including a Nobel prizewinner, revisit the dead ends, bloopers and moments of stubborn certainty that shaped their s...",
    "abstract": "Nature, Published online: 20 November 2026; doi:10.1038/d41586-026-03590-2Five experienced researchers, including a Nobel prizewinner, revisit the dead ends, bloopers and moments of stubborn certainty that shaped their science.",
    "pubDate": "2026-11-20T12:50:12.981026",
    "category": "bio",
    "provider": "nature",
    "source": "Nature"
  },
  {
    "title": "Multiancestry genome-wide association and integrative multiomics analyses implicate key pathways in endometriosis",
    "link": "https://www.nature.com/articles/s41588-026-02810-9",
    "description": "Nature Genetics, Published online: 20 November 2026; doi:10.1038/s41588-026-02810-9Multiancestry genome-wide association coupled with integrative multiomics analyses identify risk loci for endometriosis and implicate key...",
    "abstract": "Nature Genetics, Published online: 20 November 2026; doi:10.1038/s41588-026-02810-9Multiancestry genome-wide association coupled with integrative multiomics analyses identify risk loci for endometriosis and implicate key genes and pathways underlying its pathogenesis, including roles for immune cell types and cellular proliferation.",
    "pubDate": "2026-11-20T11:45:32.030907",
    "category": "genetics",
    "provider": "nature",
    "source": "Nature Genetics"
  },
  {
    "title": "How to turn impostor syndrome into a superpower",
    "link": "https://www.nature.com/articles/d41586-026-03465-6",
    "description": "Nature, Published online: 20 November 2026; doi:10.1038/d41586-026-03465-6A nagging sense that you don’t belong can keep you grounded and might help to improve your performance.",
    "abstract": "Nature, Published online: 20 November 2026; doi:10.1038/d41586-026-03465-6A nagging sense that you don’t belong can keep you grounded and might help to improve your performance.",
    "pubDate": "2026-11-20T11:45:31.896061",
    "category": "bio",
    "provider": "nature",
    "source": "Nature"
  },
  {
    "title": "Author Correction: SARS-CoV-2 mRNA vaccines sensitize tumours to immune checkpoint blockade",
    "link": "https://www.nature.com/articles/s41586-026-10974-x",
    "description": "Nature, Published online: 20 November 2026; doi:10.1038/s41586-026-10974-xAuthor Correction: SARS-CoV-2 mRNA vaccines sensitize tumours to immune checkpoint blockade",
    "abstract": "Nature, Published online: 20 November 2026; doi:10.1038/s41586-026-10974-xAuthor Correction: SARS-CoV-2 mRNA vaccines sensitize tumours to immune checkpoint blockade",
    "pubDate": "2026-11-20T11:45:31.896049",
    "category": "bio",
    "provider": "nature",
    "source": "Nature"
  },
  {
    "title": "The nature of the Norma arm as a bar-driven star-forming shock front",
    "link": "https://www.nature.com/articles/s41550-026-03010-5",
    "description": "Nature Astronomy, Published online: 20 November 2026; doi:10.1038/s41550-026-03010-5The Norma spiral arm reveals that stars can form under very diverse conditions in the Universe. Galaxy simulations suggest that masers, ...",
    "abstract": "Nature Astronomy, Published online: 20 November 2026; doi:10.1038/s41550-026-03010-5The Norma spiral arm reveals that stars can form under very diverse conditions in the Universe. Galaxy simulations suggest that masers, historically attributed to the Norma arm and more recently associated with bar orbits, may actually trace the Galactic bar shock front.",
    "pubDate": "2026-11-20T10:49:44.650373",
    "category": "astro",
    "provider": "nature",
    "source": "Nature Astronomy"
  },
  {
    "title": "Author Correction: m6A epitranscriptomic regulation of tissue homeostasis during primate aging",
    "link": "https://www.nature.com/articles/s43587-026-01298-6",
    "description": "Nature Aging, Published online: 20 November 2026; doi:10.1038/s43587-026-01298-6Author Correction: m6A epitranscriptomic regulation of tissue homeostasis during primate aging",
    "abstract": "Nature Aging, Published online: 20 November 2026; doi:10.1038/s43587-026-01298-6Author Correction: m6A epitranscriptomic regulation of tissue homeostasis during primate aging",
    "pubDate": "2026-11-20T09:47:29.159674",
    "category": "longevity",
    "provider": "nature",
    "source": "Nature Aging"
  },
  {
    "title": "Lifting weights reduces muscle loss from obesity drugs",
    "link": "https://www.nature.com/articles/d41586-026-03751-3",
    "description": "Nature, Published online: 20 November 2026; doi:10.1038/d41586-026-03751-3Resistance exercise could help middle-aged and older individuals to maintain muscle mass and strength during weight-loss treatment.",
    "abstract": "Nature, Published online: 20 November 2026; doi:10.1038/d41586-026-03751-3Resistance exercise could help middle-aged and older individuals to maintain muscle mass and strength during weight-loss treatment.",
    "pubDate": "2026-11-20T06:53:51.541027",
    "category": "bio",
    "provider": "nature",
    "source": "Nature"
  },
  {
    "title": "AI helps researchers investigate how thousands of medical studies share code",
    "link": "https://news.mit.edu/2026/ai-helps-researchers-investigate-how-medical-studies-share-code-1119",
    "description": "The data and code that underpin a research study can tell us what was actually done, and how. In a medical study, for example, how were patients selected for inclusion? How were missing values handled? How were the resul...",
    "abstract": "The data and code that underpin a research study can tell us what was actually done, and how. In a medical study, for example, how were patients selected for inclusion? How were missing values handled? How were the results evaluated?&nbsp;Access to a study's data and code help researchers to answer these questions, to examine the methods, and to build on the work.&nbsp;“Studies involve many choices about how to prepare data, develop models, and evaluate performance. These are sometimes called ‘researcher degrees of freedom,’” says Tom Pollard, a research scientist at MIT's Laboratory for Computational Physiology and Computer Science and Artificial Intelligence Laboratory. “The choices we make affect the results, and a methods section in a paper can only capture so much detail.”While sharing code can be a first step, in order for code to be understood and reused, it must be sufficiently structured and described. The problem is that, right now, there is little guidance for researchers on what constitutes a well-organized, well-described collection of code.&nbsp;This is where an international team led by researchers at MIT and Dana-Farber Cancer Institute sought to help, by examining how code is currently shared in clinical prediction studies. Such studies develop or evaluate models to estimate patient outcomes, such as the risk of developing a disease. Because these models inform decisions about patient care, researchers need to be able to scrutinize how they were built and tested.Using large language models (LLMs), the researchers examined nearly 4,000 papers to identify statements about shared code. They then followed the statements to assess hundreds of associated code repositories.Their review revealed two key gaps: Code sharing remains uncommon, and making code public does not consistently mean providing the documentation and supporting information needed for reuse. The open-access findings, recently published in Nature Medicine, are informing TRIPOD-Code, a reporting guideline being developed to clarify what researchers should share.Following the codeTRIPOD-Code builds on TRIPOD and TRIPOD+AI, checklists that help researchers report how clinical prediction models were developed and evaluated. To understand current code-sharing practices, the team identified studies citing either guideline. The review included almost 4,000 studies that developed, updated, or validated prediction models, and whose full texts were available through PubMed Central’s open-access collection.&nbsp;“The challenge was that the information was highly inconsistent. First, we had to identify whether or not a paper shared code” says Thomas Sounack, the study’s first author. He adds that authors “discuss and link to code from a paper in many different ways.”The team used an LLM to help screen papers, identify statements about code availability, and extract links. Software then retrieved the linked repositories — online collections of code and related files — for further assessment.The workflow went beyond checking whether a link existed. It also assessed repositories against characteristics such as completeness of documentation, software requirements, and terms of reuse.“The real benefit of LLMs is their ability to process unstructured information such as text. These models helped us work with information that was scattered across papers and software repositories, rather than neatly organized in a table,” says Pollard, who is a senior author of the study. “That allowed us to examine how code was being shared in much more detail across a large collection of studies.”Human reviewers evaluated the work of the LLMs. Two researchers independently checked 500 papers and a separate sample of repositories, resolving disagreements before comparing their assessments with the automated results.&nbsp;Agreement was stronger for concrete characteristics, such as whether a license file was present, than for judgments about the adequacy of documentation. Because classification errors remain possible, the authors emphasize the overall patterns rather than treating every count as exact.Inconsistent code sharingOnly about 1 in 8 studies reported sharing code. Where code was shared, the contents of repositories varied widely.Some repositories were “extremely well-organized and -documented, while others gave almost no guidance at all,” Sounack says. Good code sharing, he explains, means “giving enough information to understand what the code does and be able to run it to reproduce the results reported in the paper.”Practices also varied substantially across journals and countries. Among journals, the proportion of studies sharing code ranged from zero to more than 70 percent. Some journals with low sharing rates nevertheless had written code-sharing policies, suggesting that policies alone may not be enough to motivate code sharing.The review also helped to identify examples of effective practice. Some researchers, for example, provided synthetic datasets to assist with code reuse where the original patient records could not be shared publicly.Setting a standard for code sharingResearchers who share code are already making an effort to make their work transparent. But clinical prediction research brings together people from medicine, statistics, and computer science, whose expectations for documenting and sharing code may differ.TRIPOD-Code aims to establish a consensus. Through an expert review process, the team is developing guidance on which elements of shared analytical code should be considered essential.“We want to give researchers practical guidance on how to share code, and give journals clearer expectations to communicate to authors,” Pollard says. “The review gives us evidence to inform those discussions.\"",
    "pubDate": "Thu, 19 Nov 2026 17:15:00 -0500",
    "category": "ai_tech",
    "provider": "press",
    "source": "MIT News AI"
  },
  {
    "title": "Interpenetrating bottlebrush elastomer for low-loss soft ultrasonic interfaces",
    "link": "https://www.science.org/doi/abs/10.1126/science.aef9553?af=R",
    "description": "Science, Volume 394, Issue 6826, Page 895-900, November 2026.",
    "abstract": "Science, Volume 394, Issue 6826, Page 895-900, November 2026.",
    "pubDate": "2026-11-19T20:43:03.773838",
    "category": "physics",
    "provider": "science",
    "source": "Science"
  },
  {
    "title": "A neural code for generative speech production in human Wernicke’s area",
    "link": "https://www.science.org/doi/abs/10.1126/science.aef8963?af=R",
    "description": "Science, Volume 394, Issue 6826, November 2026.",
    "abstract": "Science, Volume 394, Issue 6826, November 2026.",
    "pubDate": "2026-11-19T20:43:03.773826",
    "category": "physics",
    "provider": "science",
    "source": "Science"
  },
  {
    "title": "Quiet within, chaos without: Turbulence shelters drive selective particle capture and release",
    "link": "https://www.science.org/doi/abs/10.1126/science.aee9889?af=R",
    "description": "Science, Volume 394, Issue 6826, Page 884-889, November 2026.",
    "abstract": "Science, Volume 394, Issue 6826, Page 884-889, November 2026.",
    "pubDate": "2026-11-19T20:43:03.773812",
    "category": "physics",
    "provider": "science",
    "source": "Science"
  },
  {
    "title": "The fate of poised pre-mRNAs shapes mitochondrial activity and cellular differentiation",
    "link": "https://www.science.org/doi/abs/10.1126/science.aee8018?af=R",
    "description": "Science, Volume 394, Issue 6826, November 2026.",
    "abstract": "Science, Volume 394, Issue 6826, November 2026.",
    "pubDate": "2026-11-19T20:43:03.773798",
    "category": "physics",
    "provider": "science",
    "source": "Science"
  },
  {
    "title": "A thalamo-amygdalar circuit drives female vulnerability to chronic pain after early-life stress",
    "link": "https://www.science.org/doi/abs/10.1126/science.adx5757?af=R",
    "description": "Science, Volume 394, Issue 6826, Page 864-869, November 2026.",
    "abstract": "Science, Volume 394, Issue 6826, Page 864-869, November 2026.",
    "pubDate": "2026-11-19T20:43:03.773784",
    "category": "physics",
    "provider": "science",
    "source": "Science"
  },
  {
    "title": "Digital doubles and the modern crisis of identity",
    "link": "https://www.science.org/doi/abs/10.1126/science.ael6252?af=R",
    "description": "Science, Volume 394, Issue 6826, Page 842-843, November 2026.",
    "abstract": "Science, Volume 394, Issue 6826, Page 842-843, November 2026.",
    "pubDate": "2026-11-19T20:43:03.773763",
    "category": "physics",
    "provider": "science",
    "source": "Science"
  },
  {
    "title": "University students are biggest spreaders of COVID",
    "link": "https://www.nature.com/articles/d41586-026-03746-0",
    "description": "Nature, Published online: 19 November 2026; doi:10.1038/d41586-026-03746-0Undergraduates were the first group to spread genetic variants of SARS-CoV-2 during the pandemic, mega-analysis finds.",
    "abstract": "Nature, Published online: 19 November 2026; doi:10.1038/d41586-026-03746-0Undergraduates were the first group to spread genetic variants of SARS-CoV-2 during the pandemic, mega-analysis finds.",
    "pubDate": "2026-11-19T17:46:42.235733",
    "category": "bio",
    "provider": "nature",
    "source": "Nature"
  },
  {
    "title": "Calcium catalysed nucleophilic fluorination",
    "link": "https://www.nature.com/articles/s41586-026-11445-z",
    "description": "Nature, Published online: 19 November 2026; doi:10.1038/s41586-026-11445-zCalcium catalysed nucleophilic fluorination",
    "abstract": "Nature, Published online: 19 November 2026; doi:10.1038/s41586-026-11445-zCalcium catalysed nucleophilic fluorination",
    "pubDate": "2026-11-19T17:46:42.235688",
    "category": "bio",
    "provider": "nature",
    "source": "Nature"
  },
  {
    "title": "More tropical cyclones hit peak fury at the worst possible time",
    "link": "https://www.nature.com/articles/d41586-026-03748-y",
    "description": "Nature, Published online: 19 November 2026; doi:10.1038/d41586-026-03748-yClimate change is creating conditions that pump up the intensity of hurricanes and typhoons just as the storms reach the coast.",
    "abstract": "Nature, Published online: 19 November 2026; doi:10.1038/d41586-026-03748-yClimate change is creating conditions that pump up the intensity of hurricanes and typhoons just as the storms reach the coast.",
    "pubDate": "2026-11-19T16:53:05.054229",
    "category": "bio",
    "provider": "nature",
    "source": "Nature"
  },
  {
    "title": "People entering old age now have better memory than their parents did",
    "link": "https://www.nature.com/articles/d41586-026-03783-9",
    "description": "Nature, Published online: 19 November 2026; doi:10.1038/d41586-026-03783-9Older people today maintain memory function for longer than previous generations did, according to a study of 219,000 adults.",
    "abstract": "Nature, Published online: 19 November 2026; doi:10.1038/d41586-026-03783-9Older people today maintain memory function for longer than previous generations did, according to a study of 219,000 adults.",
    "pubDate": "2026-11-19T15:46:28.496977",
    "category": "bio",
    "provider": "nature",
    "source": "Nature"
  },
  {
    "title": "Study reveals data centers’ long-distance damage to air quality",
    "link": "https://news.mit.edu/2026/study-reveals-data-centers-long-distance-damage-air-quality-1119",
    "description": "The rapid expansion of data centers for artificial intelligence causes negative health and air quality impacts in regions far from where the brick-and-mortar facilities are located, according to a new study by MIT resear...",
    "abstract": "The rapid expansion of data centers for artificial intelligence causes negative health and air quality impacts in regions far from where the brick-and-mortar facilities are located, according to a new study by MIT researchers.The team estimates that additional air pollution from the electricity demands of data centers in 2023 resulted in about 650 premature deaths across the United States.&nbsp;Some Midwestern states had among the highest estimated rates of premature deaths per capita attributable to data centers, even though much of the data center electricity demand was concentrated in Virginia and Texas.The researchers built a modeling framework that captures how the electricity demanded by data centers propagates through the nation’s interconnected power grid. The model also considers how atmospheric conditions impact the formation of air pollution in different regions.The framework&nbsp;identifies power plants across the country whose emissions increase in response to data center electricity demand. In parts of the Midwest, these emissions combine with atmospheric conditions that favor the formation of fine particulate matter, a pollutant that can cause heart attacks, stroke, and lung disease.The researchers say these results underscore the importance of considering unintended regional health impacts of data centers, and how the location and operations of these facilities affect public health on a broader scale.“When people think about the negative impacts of data centers, they usually focus on the neighbors. But our study indicates that the air quality impacts of data centers are very widespread across a large region. Even if you don’t think you are affected because there is not a data center near you, think again,” says Noelle Selin, a professor in the MIT Institute for Data, Systems, and Society (IDSS) and the Department of Earth, Atmospheric and Planetary Sciences (EAPS); director of the Center for Sustainability Science and Strategy; and senior author of the study.Selin is joined on the paper by Yuang (Albert) Chen, an MIT graduate student; as well as others at MIT, the University of California at Irvine, and Yale University. The research appears today in Environmental Research Letters.Capturing regional impactsThe Lawrence Berkeley National Laboratory&nbsp;estimated that electricity demands of data centers represented about 4 percent of total U.S. energy demand in 2023 and resulted in about 4.4 percent of the nation’s overall emissions.&nbsp;That proportion has likely increased as new data centers continue to be built at a rapid pace.Many prior studies&nbsp;estimate impacts using average electricity-grid emissions. Like those studies, the researchers assume data centers draw power to run computing tasks 24/7.&nbsp;Their approach also identifies which generators respond to that additional demand hour by hour, allowing them to trace where the resulting emissions and health impacts occur, Chen explains.“Generators that respond to additional electricity demand are often natural gas plants, although the response varies by place and hour,” he says.To drill down on regional health impacts, the MIT researchers developed a modeling approach that enables them to identify which generators are contributing to data center electricity demand within each modeled region.&nbsp;This allows them to incorporate a spatial component into the analysis.They built an electricity system model that simulates how much electricity each generator produces and pumps into the grid every hour. This model also considers how that electricity is transmitted between regions.&nbsp;It gives the researchers data on emissions of nitrogen oxides (NOx) and sulfur dioxide (SO2) for each generator across the United States. NOx contributes to the formation of ground-level ozone, or smog, while both NOx and SO2 contribute to the formation of fine particulate matter (PM2.5) in the atmosphere.“It was a challenge to gather all the data,” Chen says. “There are more than 10,000 generators in the U.S. grid, and we needed to make sure the data provided for each generator is valid and validated across other data sources.”The researchers incorporated these data into a chemical transport model. This model simulates how pollutants form and travel through the atmosphere across regions.&nbsp;From there, they translated the additional air pollution from data center operations into premature mortality rates using evidence from epidemiological literature.The model estimates that emissions from data centers caused about 650 premature deaths in 2023 (513 from PM2.5 and 137 from smog), which represents about 5.3 percent of the nation’s total electricity-related mortality.&nbsp;“While it is not surprising that any additional source of air pollution will result in mortalities, with data centers, when and where these deaths are occurring are different than you might expect,” Selin says.A pollution mismatchThe premature mortality rates were highest in Iowa, Nevada, South Dakota, and Kansas, but the bulk of the electricity demand was concentrated in northern Virginia and in Texas. Premature mortality rates in Virginia and Texas are only about half as much as most Midwestern states.One reason for this mismatch is the interconnected nature of the power grid, Chen says.&nbsp;Generators that respond to the increased electricity demand in Virginia are likely located in the Ohio Valley, where there is a higher proportion of older power plants that generate more emissions from burning coal and natural gas.&nbsp;“Different regions have different mixes of power. If you turn on a major new demand source, by plugging a data center into the grid, you might have to fire up your really dirty power plant to meet that new demand,” Selin says.Plus, due to atmospheric conditions, many pollutants generated in these regions are transported to downwind states.Midwest states like Nebraska and Iowa are traditionally agricultural regions. Additional ammonia in the atmosphere from fertilizer enhances the formation of PM2.5.&nbsp;The estimated health impacts also extend to&nbsp;Kansas, South Dakota, Missouri, and Arkansas, illustrating that the effects can reach states with relatively few data centers.The study shows that rural populations are expected to have significantly higher mortality risk from data center electricity demand than urban populations, Chen says.“When people are thinking about data center siting and operations, it is important to consider more than just things like land and energy prices. They should also take air quality considerations into the equation,” he says. “This is a good baseline to think about where we should build data centers and how we should supply those data centers with electricity.”In the future, the researchers want to consider air quality impacts of onsite generation — a growing trend where data centers incorporate power plants that supply electricity. They could also study the flexibility of data center operations, and how adaptively adjusting electricity demand could impact air quality.&nbsp;This research was funded, in part, by the MIT Energy Initiative Society of Energy Scholars and the MIT Martin Family Society of Fellows for Sustainability.",
    "pubDate": "Thu, 19 Nov 2026 09:00:00 -0500",
    "category": "ai_tech",
    "provider": "press",
    "source": "MIT News AI"
  },
  {
    "title": "AI is turbocharging cyberattacks — can computer scientists catch up?",
    "link": "https://www.nature.com/articles/d41586-026-03775-9",
    "description": "Nature, Published online: 19 November 2026; doi:10.1038/d41586-026-03775-9Cybersecurity researchers who don’t use the technology for spotting software bugs now 'risk falling behind'.",
    "abstract": "Nature, Published online: 19 November 2026; doi:10.1038/d41586-026-03775-9Cybersecurity researchers who don’t use the technology for spotting software bugs now 'risk falling behind'.",
    "pubDate": "2026-11-19T14:09:31.419398",
    "category": "bio",
    "provider": "nature",
    "source": "Nature"
  },
  {
    "title": "Author Correction: Replication-stress-induced chromatin loops protect fork stability",
    "link": "https://www.nature.com/articles/s41586-026-11436-0",
    "description": "Nature, Published online: 19 November 2026; doi:10.1038/s41586-026-11436-0Author Correction: Replication-stress-induced chromatin loops protect fork stability",
    "abstract": "Nature, Published online: 19 November 2026; doi:10.1038/s41586-026-11436-0Author Correction: Replication-stress-induced chromatin loops protect fork stability",
    "pubDate": "2026-11-19T14:09:31.419383",
    "category": "bio",
    "provider": "nature",
    "source": "Nature"
  },
  {
    "title": "Author Correction: Pharmacological inhibition of METTL1 as a therapy against solid and blood cancers",
    "link": "https://www.nature.com/articles/s41586-026-11421-7",
    "description": "Nature, Published online: 19 November 2026; doi:10.1038/s41586-026-11421-7Author Correction: Pharmacological inhibition of METTL1 as a therapy against solid and blood cancers",
    "abstract": "Nature, Published online: 19 November 2026; doi:10.1038/s41586-026-11421-7Author Correction: Pharmacological inhibition of METTL1 as a therapy against solid and blood cancers",
    "pubDate": "2026-11-19T14:09:31.419374",
    "category": "bio",
    "provider": "nature",
    "source": "Nature"
  },
  {
    "title": "Retraction Note: Detection of anisotropic cosmic structures on a gigaparsec scale",
    "link": "https://www.nature.com/articles/s41586-026-11388-5",
    "description": "Nature, Published online: 19 November 2026; doi:10.1038/s41586-026-11388-5Retraction Note: Detection of anisotropic cosmic structures on a gigaparsec scale",
    "abstract": "Nature, Published online: 19 November 2026; doi:10.1038/s41586-026-11388-5Retraction Note: Detection of anisotropic cosmic structures on a gigaparsec scale",
    "pubDate": "2026-11-19T14:09:31.419326",
    "category": "bio",
    "provider": "nature",
    "source": "Nature"
  },
  {
    "title": "AI is ditching hallucinated references — and other bad habits",
    "link": "https://www.nature.com/articles/d41586-026-03753-1",
    "description": "Nature, Published online: 19 November 2026; doi:10.1038/d41586-026-03753-1An analysis finds that many undesirable LLM behaviours dissipate after about 16 months.",
    "abstract": "Nature, Published online: 19 November 2026; doi:10.1038/d41586-026-03753-1An analysis finds that many undesirable LLM behaviours dissipate after about 16 months.",
    "pubDate": "2026-11-19T12:52:48.128601",
    "category": "bio",
    "provider": "nature",
    "source": "Nature"
  },
  {
    "title": "Sore throat? The brain has surprising control over how ill you feel",
    "link": "https://www.nature.com/articles/d41586-026-03774-w",
    "description": "Nature, Published online: 19 November 2026; doi:10.1038/d41586-026-03774-wThe brain might decode pathogens, store memories of previous illnesses and prepare the body for future threats.",
    "abstract": "Nature, Published online: 19 November 2026; doi:10.1038/d41586-026-03774-wThe brain might decode pathogens, store memories of previous illnesses and prepare the body for future threats.",
    "pubDate": "2026-11-19T11:46:22.119334",
    "category": "bio",
    "provider": "nature",
    "source": "Nature"
  },
  {
    "title": "Optimizing phenotype scale improves genetic analyses in large-scale biobanks",
    "link": "https://www.nature.com/articles/s41588-026-02826-1",
    "description": "Nature Genetics, Published online: 19 November 2026; doi:10.1038/s41588-026-02826-1SIQReg is a data-driven approach for optimizing phenotype scale transformation that substantially reduces scale-dependent heterogeneity w...",
    "abstract": "Nature Genetics, Published online: 19 November 2026; doi:10.1038/s41588-026-02826-1SIQReg is a data-driven approach for optimizing phenotype scale transformation that substantially reduces scale-dependent heterogeneity while preserving biologically plausible nonadditive signals and improving power to detect additive signals.",
    "pubDate": "2026-11-19T10:48:14.405732",
    "category": "genetics",
    "provider": "nature",
    "source": "Nature Genetics"
  },
  {
    "title": "Tracing genetic risk of neurodegenerative disease through variants affecting microglial function",
    "link": "https://www.nature.com/articles/s41588-026-02839-w",
    "description": "Nature Genetics, Published online: 19 November 2026; doi:10.1038/s41588-026-02839-wWe combined pooled differentiation of 261 human induced pluripotent stem cell lines into microglia-like cells with single-cell transcript...",
    "abstract": "Nature Genetics, Published online: 19 November 2026; doi:10.1038/s41588-026-02839-wWe combined pooled differentiation of 261 human induced pluripotent stem cell lines into microglia-like cells with single-cell transcriptomics, cellular phenotyping and CRISPR screening to trace neurodegenerative risk variants through to microglial function. This approach identified genetic drivers that influence microglial differentiation, migration and phagocytosis, including disease-relevant effects at LRRK2 and TREM2.",
    "pubDate": "2026-11-19T10:48:14.405716",
    "category": "genetics",
    "provider": "nature",
    "source": "Nature Genetics"
  },
  {
    "title": "Limited genomic predictability of complex trait evolution despite genotype-phenotype stability",
    "link": "https://www.science.org/doi/abs/10.1126/science.aee0342?af=R",
    "description": "Science, Volume 394, Issue 6825, November 2026.",
    "abstract": "Science, Volume 394, Issue 6825, November 2026.",
    "pubDate": "2026-11-18T20:42:20.981803",
    "category": "physics",
    "provider": "science",
    "source": "Science"
  },
  {
    "title": "This featherweight, flying robot carries its own sensors and computers",
    "link": "https://news.mit.edu/2026/featherweight-flying-robot-carries-its-own-sensors-and-computers-1118",
    "description": "Over the past decade, MIT researchers have developed aerial microrobots with bumblebee-like speed, agility, and durability, for tasks like precision agriculture or search-and-rescue. But these featherweight microrobots c...",
    "abstract": "Over the past decade, MIT researchers have developed aerial microrobots with bumblebee-like speed, agility, and durability, for tasks like precision agriculture or search-and-rescue. But these featherweight microrobots couldn’t carry the electronics needed for navigation, forcing them to remain connected to a motion-capture system in the lab.Now, the researchers have designed a flapping-wing microrobot with onboard sensors and computation, which can follow a complex trajectory and land precisely on a sunflower outside the lab’s motion capture environment.While the robot is still connected to an offboard power source, this demonstration highlights the potential of aerial microrobots to be used for precision agriculture in the future.&nbsp;For instance, flying microrobots could weave through a field of almond trees or blueberry bushes to carefully pollinate delicate blossoms in regions where natural pollinator populations have been decimated by habitat loss. They could also hover near plants without causing damage, monitoring crop health and spotting pests before they become widespread.To enable onboard sensing and computation, the researchers developed a method to expand the artificial muscles that power the robot’s wings, increasing the net payload so the tiny robot could carry the necessary electronics.They also designed a sensor suite that can rapidly estimate the robot’s position and orientation without relying on an offboard motion capture system, and a miniature electronics package to securely hold the tiny computational components on the nimble vehicle.“This is a really important milestone for the research community. This is the first demonstration of an aerial microrobot that is sensory and compute autonomous. There are many situations, like pollination or industrial surveillance, where you can’t use a larger robot. Small-scale robots are uniquely positioned for these types of tasks, and if this thread of technology becomes successful in the future, it could be very promising,” says Kevin Chen, an associate professor in the Department of Electrical Engineering and Computer Science (EECS), head of the Soft and Micro Robotics Laboratory within the Research Laboratory of Electronics (RLE), and co-corresponding author of a paper on the robot.He is joined on the paper by co-lead authors and MIT graduate students Yi-Hsuan (Nemo) Hsiao, Quang Phuc Kieu, and Zhongtao Guan; co-corresponding authors Jonathan P. How, a Ford&nbsp;Professor of Aeronautics and Astronautics and a principal investigator in the Laboratory for Information and Decision Systems (LIDS) and the Aerospace Controls Laboratory (ACL)&nbsp;at MIT; Elizabeth Farrell Helbling, an assistant professor at Cornell University; and others at MIT. The research appears today in Science Robotics.Increasing the payloadThe MIT researchers previously developed a&nbsp;swift, agile aerial microrobot with four wings, each powered by a set of soft actuators, or artificial muscles, that flap the wings rapidly so the bot can perform detailed maneuvers.&nbsp;The robot, roughly the same size and shape as a microcassette, weighs less than a paperclip.To bring this tiny robot closer to real-world applications, the researchers need it to carry the additional weight from electronics for onboard sensing and computation, while still being fast, maneuverable, and robust to collisions.In this research, they developed a method to scale up the artificial muscles without hampering the robot’s performance. They carefully tuned the radius and length of the soft actuators, increasing their size by 50 percent while boosting the robot’s net lift forces by 46 percent.&nbsp;“It is very difficult to scale up the actuators without causing the output power of the system to go down, which reduces the lift forces. We tuned the geometry of the robot very precisely so lift proportionally increases with the additional actuator weight,” Chen explains.&nbsp;They were able to achieve a lift-to-weight ratio of 1.9, giving the robot more than enough lift force to carry the onboard electronics package they developed, which weighs only 244 milligrams.&nbsp;The tiny electronics package contains the sensors, and microcontroller needed for onboard sensing and computation.&nbsp;The researchers incorporated an inertial measurement unit to estimate attitude, an optical flow sensor to estimate lateral flight speed and position, and a time-of-flight sensor to measure height.But without the precision of the attached motion capture system, the robot does not know its absolute position, causing it to drift off course.Speedy sensingTo overcome this challenge, the team designed a sensing algorithm to calculate the robot orientation, angular velocity, and position extremely quickly, simplifying the calculations to reduce the computational cost.They found that estimating position continuously at a faster rate yielded higher performance than a more accurate, slower estimation.“We spent a lot of time optimizing the selection of the sensors and position estimators so the robot would have very low drift. Our robot can now fly with positional accuracy that is comparable to flying with offboard cameras,” says Hsiao.&nbsp;They integrated the sensors and computing components into a tiny electronics package, which they attached to a fiberglass substrate so it wouldn’t be thrown off by vibrations of the robot.“When you are talking about a computer which is that small, everything must be thought through carefully. There are so many factors to consider; it must do both perception and control, while fitting onto the robot and running fast enough that the vehicle will remain stable during flight,” How says.They tested the offboard computation capabilities of the aerial microrobot through a series of flight demonstrations, including hovering at different heights and following point-to-point trajectories. The robot maneuvered quickly and precisely, with positional errors of only a few centimeters.In addition, they demonstrated the robot’s potential for artificial pollination by using a joystick to send high-level position setpoints, guiding the aerial vehicle around several plants before carefully landing on a sunflower.&nbsp;“This is quite difficult to do, even if you do have a motion-capture system,” Hsiao says.The researchers analyzed the vehicle’s power expenditures and found the electronics only consume about 6 percent of the total power, with the rest fueling the robot’s artificial muscles and wings.&nbsp;They identified ways to further reduce power consumption from the electronics. This would allow for the addition of more components, like a camera that would enable the robot to recognize objects.The researchers are now working toward two goals: putting a camera onboard for autonomous object recognition and obstacle avoidance; and integrating power electronics and batteries onto the tiny robot, which would enable untethered flight in an outdoor environment.&nbsp;This research was funded by the U.S. National Science Foundation (NSF), U.S. Office of Naval Research, U.S. Air Force Office of Scientific Research, MathWorks, and a Zakhartchenko Fellowship.",
    "pubDate": "Wed, 18 Nov 2026 14:00:00 -0500",
    "category": "ai_tech",
    "provider": "press",
    "source": "MIT News AI"
  },
  {
    "title": "Kings of the jungle? This early human had surprising survival skills that rivalled ours",
    "link": "https://www.nature.com/articles/d41586-026-03777-7",
    "description": "Nature, Published online: 18 November 2026; doi:10.1038/d41586-026-03777-7Teeth found in south China challenge the idea that Homo erectus was limited to woodlands and savannahs.",
    "abstract": "Nature, Published online: 18 November 2026; doi:10.1038/d41586-026-03777-7Teeth found in south China challenge the idea that Homo erectus was limited to woodlands and savannahs.",
    "pubDate": "2026-11-18T17:47:14.604989",
    "category": "bio",
    "provider": "nature",
    "source": "Nature"
  },
  {
    "title": "Tropical land-use intensification reshapes biodiversity in expected and unexpected ways",
    "link": "https://www.nature.com/articles/d41586-026-03602-1",
    "description": "Nature, Published online: 18 November 2026; doi:10.1038/d41586-026-03602-1Global agricultural demand has increased over the past few decades, driving land-use intensification in some of the world’s most biodiverse region...",
    "abstract": "Nature, Published online: 18 November 2026; doi:10.1038/d41586-026-03602-1Global agricultural demand has increased over the past few decades, driving land-use intensification in some of the world’s most biodiverse regions. An assessment of some 40,000 species, from soil microorganisms to vertebrates, in Sumatra, Indonesia, reveals that agricultural intensification threatens biodiversity through species loss and changes in community composition across different spatial scales.",
    "pubDate": "2026-11-18T17:47:14.604972",
    "category": "bio",
    "provider": "nature",
    "source": "Nature"
  },
  {
    "title": "First observation of a giant star swallowing its neighbour",
    "link": "https://www.nature.com/articles/d41586-026-03784-8",
    "description": "Nature, Published online: 18 November 2026; doi:10.1038/d41586-026-03784-8Finding provides new insights into what happens within stellar mergers — plus, using quantum physics to securely pinpoint someone’s location.",
    "abstract": "Nature, Published online: 18 November 2026; doi:10.1038/d41586-026-03784-8Finding provides new insights into what happens within stellar mergers — plus, using quantum physics to securely pinpoint someone’s location.",
    "pubDate": "2026-11-18T17:47:14.604913",
    "category": "bio",
    "provider": "nature",
    "source": "Nature"
  },
  {
    "title": "A grant to hand out more grants — and build a research area",
    "link": "https://www.nature.com/articles/d41586-026-03689-6",
    "description": "Nature, Published online: 18 November 2026; doi:10.1038/d41586-026-03689-6A rapid microgrants scheme called the Field Building Accelerator aims to launch new scientific fields.",
    "abstract": "Nature, Published online: 18 November 2026; doi:10.1038/d41586-026-03689-6A rapid microgrants scheme called the Field Building Accelerator aims to launch new scientific fields.",
    "pubDate": "2026-11-18T15:45:16.743198",
    "category": "bio",
    "provider": "nature",
    "source": "Nature"
  },
  {
    "title": "Conference networking made simple, in three short videos",
    "link": "https://www.nature.com/articles/d41586-026-03678-9",
    "description": "Nature, Published online: 18 November 2026; doi:10.1038/d41586-026-03678-9Working the room is a skill you can practise and prepare for. Here’s how.",
    "abstract": "Nature, Published online: 18 November 2026; doi:10.1038/d41586-026-03678-9Working the room is a skill you can practise and prepare for. Here’s how.",
    "pubDate": "2026-11-18T15:45:16.743121",
    "category": "bio",
    "provider": "nature",
    "source": "Nature"
  },
  {
    "title": "Comparing plasma p-tau217 and plasma p-tau217/Aβ42 with CSF biomarkers for assessing Alzheimer’s disease pathology",
    "link": "https://www.nature.com/articles/s43587-026-01259-z",
    "description": "Nature Aging, Published online: 18 November 2026; doi:10.1038/s43587-026-01259-zBlood tests for Alzheimer’s disease, including regulatory authorized p-tau217 and p-tau217/AB42, are accessible and cost-effective diagnosti...",
    "abstract": "Nature Aging, Published online: 18 November 2026; doi:10.1038/s43587-026-01259-zBlood tests for Alzheimer’s disease, including regulatory authorized p-tau217 and p-tau217/AB42, are accessible and cost-effective diagnostic tools. This study shows that they perform similarly to authorized cerebrospinal fluid tests in detecting Alzheimer’s disease pathology in patients.",
    "pubDate": "2026-11-18T14:05:58.135872",
    "category": "longevity",
    "provider": "nature",
    "source": "Nature Aging"
  },
  {
    "title": "Author Correction: ZDHHC11-mediated palmitoylation alleviates chondrocyte senescence and serves as a therapeutic target for osteoarthritis",
    "link": "https://www.nature.com/articles/s43587-026-01299-5",
    "description": "Nature Aging, Published online: 18 November 2026; doi:10.1038/s43587-026-01299-5Author Correction: ZDHHC11-mediated palmitoylation alleviates chondrocyte senescence and serves as a therapeutic target for osteoarthritis",
    "abstract": "Nature Aging, Published online: 18 November 2026; doi:10.1038/s43587-026-01299-5Author Correction: ZDHHC11-mediated palmitoylation alleviates chondrocyte senescence and serves as a therapeutic target for osteoarthritis",
    "pubDate": "2026-11-18T14:05:58.135844",
    "category": "longevity",
    "provider": "nature",
    "source": "Nature Aging"
  },
  {
    "title": "The right to do wrong",
    "link": "https://www.nature.com/articles/d41586-026-03517-x",
    "description": "Nature, Published online: 18 November 2026; doi:10.1038/d41586-026-03517-xAn equal chance.",
    "abstract": "Nature, Published online: 18 November 2026; doi:10.1038/d41586-026-03517-xAn equal chance.",
    "pubDate": "2026-11-18T14:05:54.341179",
    "category": "bio",
    "provider": "nature",
    "source": "Nature"
  },
  {
    "title": "Are you a budding science sleuth? Take our plagiarism quiz to test your skills",
    "link": "https://www.nature.com/articles/d41586-026-03040-z",
    "description": "Nature, Published online: 18 November 2026; doi:10.1038/d41586-026-03040-zSleuths and publishers seize on ‘tortured phrases’ to detect research fraud. Sometimes they can raise a smile.",
    "abstract": "Nature, Published online: 18 November 2026; doi:10.1038/d41586-026-03040-zSleuths and publishers seize on ‘tortured phrases’ to detect research fraud. Sometimes they can raise a smile.",
    "pubDate": "2026-11-18T14:05:54.341166",
    "category": "bio",
    "provider": "nature",
    "source": "Nature"
  },
  {
    "title": "MIT discovers that aging weakens the brain’s nighttime cleaning system",
    "link": "https://www.sciencedaily.com/releases/2026/11/261114202137.htm",
    "description": "MIT researchers have discovered that the brain’s natural waste-removal system becomes significantly less effective during sleep as people age. The decline is linked to weaker deep-sleep brain waves and changes in blood f...",
    "abstract": "MIT researchers have discovered that the brain’s natural waste-removal system becomes significantly less effective during sleep as people age. The decline is linked to weaker deep-sleep brain waves and changes in blood flow, potentially offering new clues about why aging increases the risk of Alzheimer's disease and dementia. Surprisingly, some older adults retain the same powerful cleansing waves seen in younger people.",
    "pubDate": "Wed, 18 Nov 2026 07:06:44 EST",
    "category": "longevity",
    "provider": "press",
    "source": "ScienceDaily Longevity"
  },
  {
    "title": "A little-known protein could be a powerful weapon against Alzheimer’s",
    "link": "https://www.sciencedaily.com/releases/2026/11/261114202233.htm",
    "description": "Scientists have uncovered a powerful natural defense against Alzheimer’s disease that could open the door to new treatments. By boosting a protein called SORLA, researchers significantly reduced toxic tau tangles, protec...",
    "abstract": "Scientists have uncovered a powerful natural defense against Alzheimer’s disease that could open the door to new treatments. By boosting a protein called SORLA, researchers significantly reduced toxic tau tangles, protected connections between brain cells, and prevented some of the brain shrinkage associated with neurodegeneration in mice. Removing the protein made the damage worse, highlighting its critical protective role.",
    "pubDate": "Wed, 18 Nov 2026 06:53:30 EST",
    "category": "longevity",
    "provider": "press",
    "source": "ScienceDaily Longevity"
  },
  {
    "title": "NASA pushes Mars helicopter blades beyond the speed of sound",
    "link": "https://www.sciencedaily.com/releases/2026/11/261117033920.htm",
    "description": "NASA has successfully tested Mars helicopter rotor blades at supersonic speeds, boosting potential lift by 30% and overcoming a major obstacle to more powerful aircraft on the Red Planet. The breakthrough could enable ne...",
    "abstract": "NASA has successfully tested Mars helicopter rotor blades at supersonic speeds, boosting potential lift by 30% and overcoming a major obstacle to more powerful aircraft on the Red Planet. The breakthrough could enable next-generation helicopters to carry heavier scientific equipment, fly farther, and explore places beyond the reach of traditional rovers.",
    "pubDate": "Tue, 17 Nov 2026 22:16:19 EST",
    "category": "astro",
    "provider": "press",
    "source": "ScienceDaily Space"
  },
  {
    "title": "How to make AI data centres more sustainable",
    "link": "https://www.nature.com/articles/d41586-026-03708-6",
    "description": "Nature, Published online: 18 November 2026; doi:10.1038/d41586-026-03708-6Tech companies and governments face opposition over data centres’ expansion, in part because of their huge power requirements. They must not be po...",
    "abstract": "Nature, Published online: 18 November 2026; doi:10.1038/d41586-026-03708-6Tech companies and governments face opposition over data centres’ expansion, in part because of their huge power requirements. They must not be powered with fossil fuels.",
    "pubDate": "2026-11-18T12:51:34.718199",
    "category": "bio",
    "provider": "nature",
    "source": "Nature"
  },
  {
    "title": "At-home microbiome tests are taking off. Can they be trusted?",
    "link": "https://www.nature.com/articles/d41586-026-03710-y",
    "description": "Nature, Published online: 18 November 2026; doi:10.1038/d41586-026-03710-yOur reporter mailed off her poo to find out what two companies say about her microbiome. Here’s what she found.",
    "abstract": "Nature, Published online: 18 November 2026; doi:10.1038/d41586-026-03710-yOur reporter mailed off her poo to find out what two companies say about her microbiome. Here’s what she found.",
    "pubDate": "2026-11-18T11:48:19.303948",
    "category": "bio",
    "provider": "nature",
    "source": "Nature"
  },
  {
    "title": "Regularized ensemble polygenic risk prediction with GWAS summary statistics",
    "link": "https://www.nature.com/articles/s41588-026-02844-z",
    "description": "Nature Genetics, Published online: 18 November 2026; doi:10.1038/s41588-026-02844-zPUMAS-ensemble combines multiple polygenic risk scores using genome-wide association study summary statistics, improving genetic risk pre...",
    "abstract": "Nature Genetics, Published online: 18 November 2026; doi:10.1038/s41588-026-02844-zPUMAS-ensemble combines multiple polygenic risk scores using genome-wide association study summary statistics, improving genetic risk prediction across traits and ancestry groups without requiring individual-level training data.",
    "pubDate": "2026-11-18T10:50:07.308794",
    "category": "genetics",
    "provider": "nature",
    "source": "Nature Genetics"
  },
  {
    "title": "Excess intergalactic heating around a dual quasar system 2.8 Gyr after the Big Bang",
    "link": "https://www.nature.com/articles/s41550-026-03025-y",
    "description": "Nature Astronomy, Published online: 18 November 2026; doi:10.1038/s41550-026-03025-yThe thermal Sunyaev–Zel’dovich effect allows the detection of extremely hot gas outflows in a two-quasar system 2.8 billion years after ...",
    "abstract": "Nature Astronomy, Published online: 18 November 2026; doi:10.1038/s41550-026-03025-yThe thermal Sunyaev–Zel’dovich effect allows the detection of extremely hot gas outflows in a two-quasar system 2.8 billion years after the Big Bang. The gas has enough energy to dictate the evolution of the entire large-scale environment.",
    "pubDate": "2026-11-18T10:50:05.141957",
    "category": "astro",
    "provider": "nature",
    "source": "Nature Astronomy"
  },
  {
    "title": "Helping AI text detectors keep up with changing conditions",
    "link": "https://news.mit.edu/2026/helping-ai-text-detectors-keep-up-with-changing-conditions-1118",
    "description": "A teacher who believes a student’s term paper may have been written by a large language model (LLM) can use a tool for detecting artificial intelligence-generated text to help confirm their suspicions. But the teacher ma...",
    "abstract": "A teacher who believes a student’s term paper may have been written by a large language model (LLM) can use a tool for detecting artificial intelligence-generated text to help confirm their suspicions. But the teacher may want to think twice before putting all their trust in the detector.&nbsp;Researchers from MIT and Cornell University showed that such detection tools, which are AI models themselves, can be fooled by AI-generated text disguised to appear as if it were written by a human. Detectors can also fail to identify AI text due to natural shifts in writing habits over time or the emergence of new LLMs.In a new paper, the researchers demonstrated how a special training technique makes an AI detector more accurate and resilient to deception, even as human and AI writing constantly changes.They employed a method called test-time adaptation, which allows a deployed detection model to learn from new, unlabeled data by adjusting its inner workings on the fly. In this way, the model adapts to unseen inputs without being retrained from scratch.In experiments, a commercial detector could only identify about 27 percent of AI-generated text that had been disguised, while the new approach achieved 93 percent accuracy.This method could help educators, editors, publishers, and hiring managers flag LLM-generated writing that people try to pass off as human-written. It could also be used by cybersecurity experts to prevent email phishing scams or identify search engine optimization fraud.“There are many high-stakes contexts where people really care about the identity of the author, from scientific publishing to short story competitions. We’ve shown that test-time adaptation allows your AI detector to be much more robust, even with continual adversarial behavior by AI users,” says study co-author Manish Raghavan, the Drew Houston (2005) Career Development Professor at the MIT Sloan School of Management, who also holds an MIT Schwarzman College of Computing shared position in the Department of Electrical Engineering and Computer Science (EECS), and is a principal investigator in the Laboratory for Information and Decision Systems (LIDS).He is joined on the paper by lead author Kevin Ren, graduate student at Cornell Tech, and senior author Nikhil Garg, an assistant professor at Cornell Tech. The research will be presented at the Conference on Neural Information Processing Systems.Duping the detectorsThe proliferation of LLMs that generate human-like text has led to a plethora of commercial AI-detection tools to help people identify whether a piece of writing was authored by a human.But these detection tools can fail when the text they evaluate significantly differs from the text they were taught to identify. This is known as a distribution shift.Detector developers typically train their models by gathering text from the internet that they know to be either AI- or human-generated. They train the model to tell the difference.&nbsp;However, once the detector is released, people might change the way they write or the way they use AI to generate text.&nbsp;For instance, a human in 2030 may write about different topics using new analogies that weren’t common for someone writing in 2010. A detector trained with 2010 data might be unfamiliar with this new writing style and incorrectly mark human-written text as AI-generated.The release of a detection model also creates a cat-and-mouse game between its developers and users who want to bypass it. These individuals can run AI-generated text through an automated “humanizer” software tool that modifies it to appear human-written to the detector.“After the company releases a model, a bunch of ‘humanizers’ pop up to try to beat it, so the company tries to incorporate this humanized text into their training so the detector can identify it, and so on. It’s like rinse-and-repeat. The cycle can go on forever,” says Ren.The researchers explored whether test-time adaptation (TTA) can make an AI detector resilient to these distribution shifts.Adaptation in actionIn TTA, instead of freezing the model so it can’t change during deployment, researchers allow that model to adapt itself to incoming data after it has been released. For an AI text detector, these data are new pieces of text uploaded by users.&nbsp;These data are unlabeled, so the detector developers don’t know which data were written by humans versus AI models. But these new data represent contemporary human and AI writing — exactly what the developers want the model to be able to predict.&nbsp;With enough examples, the detector learns to identify patterns to determine which data are AI-generated and which are human-generated.The researchers studied TTA by creating datasets to contain a certain amount of AI-generated and human-generated text, but they don’t provide those labels to the model. They also used LLMs to generate some examples that resemble text written by AI to specifically evade a detector.&nbsp;Then they performed the TTA training process and tested the model on ground-truth data.In experiments designed to mimic the natural shift in human language over time, a detector that used TTA was 85 percent accurate, while traditional methods only achieved 73 percent accuracy.And when it came to writing designed to thwart detection tools, existing methods could only identify about 27 percent, while TTA enabled the model to catch more than 93 percent of disguised text.“TTA has the potential to really help deployed AI-detection models in terms of being able to proactively address this iterative ‘gaming’ behavior by adversarial AI users,” Ren says.Adapting to shifts in human writing behavior is a more difficult TTA problem, since the shifts are slower and occur in more subtle ways, he adds.The researchers caution that TTA may not always be an effective solution as future LLMs produce more natural-sounding language and it becomes harder to find verifiable human text to use for training.“It isn’t entirely clear if this will be a solvable problem,” Raghavan says. “There are some big, open questions about how you should think about science, writing, and art in a world where it is infeasible to tell the difference between human-generated content and AI content.”In the future, the researchers want to explore similar strategic domains where TTA could be useful and build better benchmarking tools to help engineers improve these AI detection models in a dynamic fashion.This project used API credits provided by Pangram to use their AI text detectors.&nbsp;",
    "pubDate": "Wed, 18 Nov 2026 00:00:00 -0500",
    "category": "ai_tech",
    "provider": "press",
    "source": "MIT News AI"
  },
  {
    "title": "Putting a spotlight on AI, society, and humanity",
    "link": "https://news.mit.edu/2026/putting-spotlight-ai-society-humanity-1117",
    "description": "MIT students are going to office hours less often. They’re spending less time working through problem sets, and with one another. Those were among the findings of MIT’s recent report on&nbsp;artificial intelligence and e...",
    "abstract": "MIT students are going to office hours less often. They’re spending less time working through problem sets, and with one another. Those were among the findings of MIT’s recent report on&nbsp;artificial intelligence and education, and they are one reason a growing number of MIT faculty are concerned about how generative AI is both changing how people work and affecting how they think, learn, and relate to one another.For the&nbsp;MIT Human Insight Collaborative (MITHIC), those questions have become a central focus, and MITHIC is working with collaborators across the Institute, including the Social and Ethical Responsibilities of Computing (SERC), to help MIT address them.Launched in 2024 as a strategic initiative, MITHIC brings together scholars, artists, educators, and researchers to explore the human dimensions of the defining challenges of our time. Since its launch, MITHIC has supported 67 projects across 31 MIT units, offering a total of $5.5 million in funding.Roughly a third of those projects are focused on AI, society, and humanity — a topic that MITHIC faculty co-lead Heather Paxson says has become an increasingly important part of the initiative.“When we refer to AI and society, we’re not only speaking about individual ethical decision-making or how to retrain workers. We’re looking at how AI is reshaping sociality, how we&nbsp;relate to one another,” says Paxson, a professor of anthropology and the associate dean of the School of Humanities, Arts, and Social Sciences (SHASS).&nbsp;Eroding “creative friction”&nbsp;Building upon this focus, an&nbsp;AI and Society Forum took place on campus earlier this year. Co-organized by MITHIC, SHASS, SERC, and the MIT Generative AI Impact Consortium (MGAIC), the event featured presentations and panels concentrating on jobs, democracy, and AI.&nbsp;On campus, the report on AI and education warned that AI is eroding the “creative friction” that has long defined an MIT education: students debating ideas and challenging one another, their professors, and their teaching assistants, in class and out of it.MITHIC faculty co-lead Seth Mnookin, a science writing professor and head of Comparative Media Studies Program/Writing (CMS/W), said, “The report wasn’t saying that AI is here and we all need to adapt. It was saying that we need to be asking more fundamental questions.”&nbsp;&nbsp;“When the United States entered World War II in 1941, the Institute’s newly minted scientists and engineers helped shape that era through science and technology,” Mnookin said. “We’re at a similarly consequential moment with AI. The difference is that this time, the questions that matter most can’t be answered by technologists alone. That’s where the humanities, arts, and social sciences come in.”Crossing disciplines in the pursuit of answersMITHIC is supporting a range of interdisciplinary projects through its SHASS+ Connectivity Fund, in which a SHASS scholar partners with a researcher in another part of MIT.&nbsp;In the context of the 2026 U.S. midterm elections, political science professors Adam Berinsky and Charles Stewart III and MIT Sloan School of Management Assistant Professor Chara Podimata are studying how large language models (LLMs) have become intermediaries of democratic knowledge.&nbsp;The ongoing project, which has demonstrated how voters in Alaska’s midterms who conducted their pre-election research using Anthropic’s AI model, Claude, may have received incomplete information about candidates and their views, was recently featured in The New York Times.&nbsp;“AI is becoming part of the way people encounter and make sense of political information, and yet we know relatively little about what that information environment actually looks like, how it differs for different user demographics, political identities, and geographies,” Podimata told the Times.In another project, CMS/W Professor Eric Klopfer and brain and cognitive sciences Professor Pawan Sinha are co-leading research that’s measuring AI’s near- and long-term effects on cognition.Meeting at the intersection of AI, education, and neuroscience, the professors are examining whether generative AI is increasing the human brain’s consumption of information but offloading cognitive function, or supporting an increase in cognitive function when used as part of the creative process. They recently gathered experts on the topic for an event on the MIT campus, “AI and the Brain.”In the field of arts and technology, Anna Huang, a professor of music technology holding an MIT Schwarzman College of Computing shared position with the Department of Electrical Engineering and Computer Science, Joe Paradiso, a professor at the MIT Media Lab, are examining how incorporating AI impacts the creative process and live performance experience.Their project, “Live Musician-AI Improvisation, Tuning the Social Aesthetics in Human-AI Partnerships” explores the question: what happens when human composers and contemporary machine learning systems improvise to make music together?&nbsp;As part of their project, a collective of MIT musicians, ethnomusicologists, and engineers meets for regular sessions to experiment with improvisation frameworks like stopping to discuss how technology impacts authorship and musical direction, ensemble dynamics, and other cornerstones of improvisation. Faculty will ultimately incorporate their takeaways into a future course or practicum on AI-improvisation.Teaching and scholarship in an AI eraSHASS faculty and academic staff are also leading new MITHIC initiatives to help broaden instruction and community dialogue about the intersection of AI and society.&nbsp;Graham Jones, professor of anthropology, and Arvind Satyanarayan, associate professor of computer science, used MITHIC’s SHASS+ Connectivity funding to help launch a course, 6.S061/21A.S02 (Humane User Experience Design), in which students examine how AI systems are designed and grapple with the consequences of AI agents entering into socio-cultural relationships with people through their ability to mimic human thought and speech.“The crux of our collaboration is the term 'humane.' It’s a bit of a double-entendre, meaning both human-serving or benevolent, and humanlike,” Jones said at the inaugural MITHIC Annual Event. “What’s interesting is that our students are discovering that there’s a fundamental tension between building a system that’s good for people and one that seems human, because real people can develop dangerous dependencies.”Another project, “Rebuilding Computing and Society at MIT,” is supported by MITHIC’s Education Impact Fund (EIF). Led by Dwai Banerjee, associate professor of science, technology, and society, the initiative revitalized the Computing and Society concentration launched in 2019. The HASS concentration had gone dormant, listing classes no longer being offered and with minimal student interest. The concentration now features current classes across 11 SHASS units in which students can explore computing through different humanistic and social science angles.Banerjee, who serves as the concentration’s advisor, is also working with lecturer and research affiliate Mariel Garcia-Montes PhD ’26 to find ways to connect the concentration instructors and campus initiatives on computing and society. MIT senior Daniel Gonzalez is also part of the project, developing a research and outreach program that centers undergraduate voices in computing and society efforts across the Institute.Another MITHIC project funded by the EIF, “Review of Generative AI Assistive and Resistant Communication Assignments and Supporting Workshops,” is led by Michael Trice, a lecturer in MIT’s Writing, Rhetoric, and Professional Communication (WRAP) program.The project is responding to a consistent SHASS faculty request for additional training and skills needed “to fully address generative AI concerns in their classes.”&nbsp;Trice is creating a bank of faculty resources and facilitating workshops and visiting lectures on generative AI and writing. These include a talk given earlier this fall by John Gallagher from the University of Illinois, who presented findings from a large-scale survey on AI-usage and writing conducted with undergraduates at his institution in 2026.Meeting the momentMIT leaders agree that MITHIC, now in its third year, is playing a central role in the Institute meeting the moment, as AI presents both extraordinary potential and disturbing risks.&nbsp;“There has never been a more important time for constructive collaboration between science and technology and the human-centered disciplines,” MIT President Sally Kornbluth recently said. “Through MITHIC, MIT is giving faculty the support to reach out across disciplines and pursue their dreams.”Agustín Rayo, dean of SHASS and co-chair of MITHIC, agrees. “MIT is uniquely placed to help us understand this extraordinary moment and to generate the values, tools, and policies that we will need to shape AI so that it becomes a force for good,” he said. “It is essential that we deploy AI technology in a way that elevates human existence, rather than diminishing it.”At the recent SHASS 75th Anniversary Symposium, Provost Anantha Chandrakasan said given the rapid development of AI, an understanding of the ethical implications and societal impact of implementing new technologies is especially urgent.“SHASS provides an essential perspective on questions concerning how technology can be developed thoughtfully and deployed responsibly, with the aim of improving human well-being,” said Chandrakasan, who also serves as MITHIC co-chair.Looking ahead, MITHIC and SERC are developing a series of events that pair humanists or social scientists with colleagues in a single field, starting with mathematics, to examine what AI is changing about how that field produces knowledge and trains its next generation.“The question isn’t whether AI will change these fields,” Mnookin said. “It’s whether we understand what’s at stake before it does.”",
    "pubDate": "Tue, 17 Nov 2026 15:40:00 -0500",
    "category": "ai_tech",
    "provider": "press",
    "source": "MIT News AI"
  },
  {
    "title": "Meet the ‘celestial bodies of fathomless powerful darkness’",
    "link": "https://www.nature.com/articles/d41586-026-03750-4",
    "description": "Nature, Published online: 17 November 2026; doi:10.1038/d41586-026-03750-4Astronomers report a rare pair of extremely bright black holes that were gobbling gas less than one billion years after the Big Bang.",
    "abstract": "Nature, Published online: 17 November 2026; doi:10.1038/d41586-026-03750-4Astronomers report a rare pair of extremely bright black holes that were gobbling gas less than one billion years after the Big Bang.",
    "pubDate": "2026-11-17T19:53:17.589196",
    "category": "bio",
    "provider": "nature",
    "source": "Nature"
  },
  {
    "title": "Dinosaur’s rest break leaves a lasting impression",
    "link": "https://www.nature.com/articles/d41586-026-03749-x",
    "description": "Nature, Published online: 17 November 2026; doi:10.1038/d41586-026-03749-xA fossilized print records marks left by the feet and bum of a juvenile reptile that measured one metre at the hip.",
    "abstract": "Nature, Published online: 17 November 2026; doi:10.1038/d41586-026-03749-xA fossilized print records marks left by the feet and bum of a juvenile reptile that measured one metre at the hip.",
    "pubDate": "2026-11-17T17:51:57.107326",
    "category": "bio",
    "provider": "nature",
    "source": "Nature"
  },
  {
    "title": "‘Light and sound’ therapy for Alzheimer’s flops in long-anticipated trial",
    "link": "https://www.nature.com/articles/d41586-026-03770-0",
    "description": "Nature, Published online: 17 November 2026; doi:10.1038/d41586-026-03770-0A closely watched study found no cognitive benefit from a brain-stimulating headset designed to treat Alzheimer’s disease.",
    "abstract": "Nature, Published online: 17 November 2026; doi:10.1038/d41586-026-03770-0A closely watched study found no cognitive benefit from a brain-stimulating headset designed to treat Alzheimer’s disease.",
    "pubDate": "2026-11-17T16:50:38.208825",
    "category": "bio",
    "provider": "nature",
    "source": "Nature"
  },
  {
    "title": "Is academia’s risk-averse culture stifling scientific discovery?",
    "link": "https://www.nature.com/articles/d41586-026-03772-y",
    "description": "Nature, Published online: 17 November 2026; doi:10.1038/d41586-026-03772-yFear of failure can cause researchers to stay within their comfort zone, impacting innovation, argues Nessa Carey.",
    "abstract": "Nature, Published online: 17 November 2026; doi:10.1038/d41586-026-03772-yFear of failure can cause researchers to stay within their comfort zone, impacting innovation, argues Nessa Carey.",
    "pubDate": "2026-11-17T15:42:37.489426",
    "category": "bio",
    "provider": "nature",
    "source": "Nature"
  },
  {
    "title": "The origins of scrotal asymmetry",
    "link": "https://www.nature.com/articles/d41586-026-03279-6",
    "description": "Nature, Published online: 17 November 2026; doi:10.1038/d41586-026-03279-6Why does the left testicle tend to hang lower than the right? And a small village with a surprisingly ambitious museum, in our weekly dip into Nat...",
    "abstract": "Nature, Published online: 17 November 2026; doi:10.1038/d41586-026-03279-6Why does the left testicle tend to hang lower than the right? And a small village with a surprisingly ambitious museum, in our weekly dip into Nature’s archive.",
    "pubDate": "2026-11-17T15:42:37.489402",
    "category": "bio",
    "provider": "nature",
    "source": "Nature"
  },
  {
    "title": "Open up peer review to early-career researchers",
    "link": "https://www.nature.com/articles/d41586-026-03707-7",
    "description": "Nature, Published online: 17 November 2026; doi:10.1038/d41586-026-03707-7The peer-review process lacks participation from those most immersed in day-to-day research. An initiative from Nature Portfolio is helping to cha...",
    "abstract": "Nature, Published online: 17 November 2026; doi:10.1038/d41586-026-03707-7The peer-review process lacks participation from those most immersed in day-to-day research. An initiative from Nature Portfolio is helping to change that, with benefits for science.",
    "pubDate": "2026-11-17T14:02:21.546462",
    "category": "bio",
    "provider": "nature",
    "source": "Nature"
  },
  {
    "title": "New US Congress should ‘reimagine’ science — not just return to the past",
    "link": "https://www.nature.com/articles/d41586-026-03709-5",
    "description": "Nature, Published online: 17 November 2026; doi:10.1038/d41586-026-03709-5For science policy to be effective, the public must be engaged in the process of funding research.",
    "abstract": "Nature, Published online: 17 November 2026; doi:10.1038/d41586-026-03709-5For science policy to be effective, the public must be engaged in the process of funding research.",
    "pubDate": "2026-11-17T14:02:21.546429",
    "category": "bio",
    "provider": "nature",
    "source": "Nature"
  },
  {
    "title": "ESA’s Hera spacecraft is flying rectangles around NASA’s asteroid crash site",
    "link": "https://www.sciencedaily.com/releases/2026/11/261115085545.htm",
    "description": "Europe’s Hera spacecraft has arrived at the scene of NASA’s historic asteroid collision to uncover what really happened when a spacecraft slammed into Dimorphos in 2022. Its close-up investigation could reveal whether th...",
    "abstract": "Europe’s Hera spacecraft has arrived at the scene of NASA’s historic asteroid collision to uncover what really happened when a spacecraft slammed into Dimorphos in 2022. Its close-up investigation could reveal whether the impact left a crater or reshaped the asteroid entirely, providing crucial clues for protecting Earth from future threats.",
    "pubDate": "Tue, 17 Nov 2026 05:45:41 EST",
    "category": "astro",
    "provider": "press",
    "source": "ScienceDaily Space"
  },
  {
    "title": "A mysterious twist in the universe’s oldest light could reveal new physics",
    "link": "https://www.sciencedaily.com/releases/2026/11/261116023348.htm",
    "description": "Scientists have spotted hints of a mysterious rotation in the universe’s oldest light that could reveal new physics and shed light on dark matter and dark energy. A new technique developed at UC San Diego could help rule...",
    "abstract": "Scientists have spotted hints of a mysterious rotation in the universe’s oldest light that could reveal new physics and shed light on dark matter and dark energy. A new technique developed at UC San Diego could help rule out misleading telescope errors, bringing researchers closer to determining whether the strange signal is real.",
    "pubDate": "Tue, 17 Nov 2026 07:14:04 EST",
    "category": "astro",
    "provider": "press",
    "source": "ScienceDaily Space"
  },
  {
    "title": "The world’s most precious brain samples — and what they teach us about being human",
    "link": "https://www.nature.com/articles/d41586-026-03711-x",
    "description": "Nature, Published online: 17 November 2026; doi:10.1038/d41586-026-03711-xHow do human neurons behave in their natural environment? To answer that question, you need rare brain samples taken from living humans — and very...",
    "abstract": "Nature, Published online: 17 November 2026; doi:10.1038/d41586-026-03711-xHow do human neurons behave in their natural environment? To answer that question, you need rare brain samples taken from living humans — and very steady hands.",
    "pubDate": "2026-11-17T12:44:53.022178",
    "category": "bio",
    "provider": "nature",
    "source": "Nature"
  },
  {
    "title": "Aged natural killer cells get back into shape",
    "link": "https://www.nature.com/articles/s43587-026-01288-8",
    "description": "Nature Aging, Published online: 17 November 2026; doi:10.1038/s43587-026-01288-8Aging natural killer (NK) cells might retain their killing machinery yet struggle to deploy it. Liu and colleagues now link this defect to r...",
    "abstract": "Nature Aging, Published online: 17 November 2026; doi:10.1038/s43587-026-01288-8Aging natural killer (NK) cells might retain their killing machinery yet struggle to deploy it. Liu and colleagues now link this defect to retinoid-associated lipid remodeling, and show that inhibiting fatty acyl chain elongation restores the mechanical features of NK cells that are essential for antitumor activity in preclinical models of human cancers.",
    "pubDate": "2026-11-17T11:38:17.450704",
    "category": "longevity",
    "provider": "nature",
    "source": "Nature Aging"
  },
  {
    "title": "Evolutionary lineage-specific and heterochromatin-independent repression of transposon-derived sequences",
    "link": "https://www.nature.com/articles/s41588-026-02823-4",
    "description": "Nature Genetics, Published online: 17 November 2026; doi:10.1038/s41588-026-02823-4This study identifies SCAN zinc-finger proteins as rapidly evolving transcription factors that target lineage-specific transposable eleme...",
    "abstract": "Nature Genetics, Published online: 17 November 2026; doi:10.1038/s41588-026-02823-4This study identifies SCAN zinc-finger proteins as rapidly evolving transcription factors that target lineage-specific transposable elements and restrict their regulatory activity without canonical repressive chromatin modifications.",
    "pubDate": "2026-11-17T11:38:16.729711",
    "category": "genetics",
    "provider": "nature",
    "source": "Nature Genetics"
  },
  {
    "title": "Integrated QTL mapping and CRISPR screening in pooled iPSC-derived microglia reveals genetic drivers of neurodegenerative risk",
    "link": "https://www.nature.com/articles/s41588-026-02843-0",
    "description": "Nature Genetics, Published online: 17 November 2026; doi:10.1038/s41588-026-02843-0This study presents a scalable framework for understanding the genetic determinants of gene expression and cellular phenotype in stem-cel...",
    "abstract": "Nature Genetics, Published online: 17 November 2026; doi:10.1038/s41588-026-02843-0This study presents a scalable framework for understanding the genetic determinants of gene expression and cellular phenotype in stem-cell-derived microglia-like cells and linking these to neurodegenerative disease.",
    "pubDate": "2026-11-17T11:38:16.729689",
    "category": "genetics",
    "provider": "nature",
    "source": "Nature Genetics"
  },
  {
    "title": "How measuring the state of nature can reverse biodiversity loss",
    "link": "https://www.nature.com/articles/d41586-026-03714-8",
    "description": "Nature, Published online: 17 November 2026; doi:10.1038/d41586-026-03714-8A collective effort by governments, communities and businesses to track the impacts of conservation and restoration is essential to maintaining na...",
    "abstract": "Nature, Published online: 17 November 2026; doi:10.1038/d41586-026-03714-8A collective effort by governments, communities and businesses to track the impacts of conservation and restoration is essential to maintaining nature and the services it provides.",
    "pubDate": "2026-11-17T10:49:53.094149",
    "category": "bio",
    "provider": "nature",
    "source": "Nature"
  },
  {
    "title": "Should we move from artificial intelligence to artificial life?",
    "link": "https://www.nature.com/articles/d41586-026-03743-3",
    "description": "Nature, Published online: 17 November 2026; doi:10.1038/d41586-026-03743-3Should we move from artificial intelligence to artificial life?",
    "abstract": "Nature, Published online: 17 November 2026; doi:10.1038/d41586-026-03743-3Should we move from artificial intelligence to artificial life?",
    "pubDate": "2026-11-17T10:49:53.094140",
    "category": "bio",
    "provider": "nature",
    "source": "Nature"
  },
  {
    "title": "AI wearables could exploit people’s most vulnerable moments",
    "link": "https://www.nature.com/articles/d41586-026-03742-4",
    "description": "Nature, Published online: 17 November 2026; doi:10.1038/d41586-026-03742-4AI wearables could exploit people’s most vulnerable moments",
    "abstract": "Nature, Published online: 17 November 2026; doi:10.1038/d41586-026-03742-4AI wearables could exploit people’s most vulnerable moments",
    "pubDate": "2026-11-17T10:49:53.094131",
    "category": "bio",
    "provider": "nature",
    "source": "Nature"
  },
  {
    "title": "The prospect of a ‘super’ El Niño demands better ocean monitoring",
    "link": "https://www.nature.com/articles/d41586-026-03744-2",
    "description": "Nature, Published online: 17 November 2026; doi:10.1038/d41586-026-03744-2The prospect of a ‘super’ El Niño demands better ocean monitoring",
    "abstract": "Nature, Published online: 17 November 2026; doi:10.1038/d41586-026-03744-2The prospect of a ‘super’ El Niño demands better ocean monitoring",
    "pubDate": "2026-11-17T10:49:53.094117",
    "category": "bio",
    "provider": "nature",
    "source": "Nature"
  },
  {
    "title": "Learning the language of machine learning",
    "link": "https://news.mit.edu/2026/learning-language-of-machine-learning-jacob-andreas-1117",
    "description": "When deploying deep learning models in high-stakes scenarios, researchers would like to understand how they work. Today, this requires unraveling an enormously complex network of internal processing nodes to understand w...",
    "abstract": "When deploying deep learning models in high-stakes scenarios, researchers would like to understand how they work. Today, this requires unraveling an enormously complex network of internal processing nodes to understand what the model knows and how it will likely behave in practice.Jacob Andreas would rather have the models explain themselves.&nbsp;The newly tenured associate professor develops techniques that enable artificial intelligence models to communicate accurately about what they learned from their training data, in language humans can understand.“Rather than needing to use all these external tools to try and understand what is going on under the hood, maybe we can train models to talk about themselves in a way that is accurate,” says Andreas, an associate professor in the Department of Electrical Engineering and Computer Science (EECS) and a member of the Computer Science and Artificial Intelligence Laboratory (CSAIL).By studying how machines come to understand language, Andreas and his group work toward building intelligent systems that can learn about the world from human guidance and communicate effectively with human collaborators. They develop methods to make the training process more natural and efficient, so AI models learn in a way that is more like human learning.Ultimately, he and his group want to help people design more accurate and robust deep-learning models that are better suited for their intended application.&nbsp;“We used to debug systems just by looking at their parameters and figuring out whether they make sense or not. Now, we need ‘mind-reading tools’ that can take this really complicated neural computation and translate it for us because it is just not in a language that we, as humans, know how to speak,” he says.A love of languageAndreas’ fascination with language blossomed at a young age. As a child growing up in the San Francisco Bay Area, he was a voracious reader of any book he could get his hands on.&nbsp;One such book, passed along to him by a family friend, contained a pivotal scene where the main character hacked into a computer system to save the day.That piqued his interest in computers. A few years later, his father brought home a simple BASIC Engine that Andreas could run on their home computer, and he started immersing himself in the world of computer programming.Andreas chose to major in computer science as an undergraduate at Columbia University but wasn’t sure if he wanted to pursue a career as a researcher, as a software engineer, or at a startup.His friends signed up for research projects in faculty labs, so Andreas figured he would try that, too.“I just blast emailed everyone in the computer science department who was working on anything vaguely AI-related, and the natural language processing faculty got back to me first. That is how I wound up in the field where I am now,” he says.Working in the lab of Michael Collins, the Vikram S. Pandit Professor of Computer Science at Columbia University, Andreas completed an undergraduate thesis project on machine translation. His project involved adapting existing statistical techniques for representing the meaning of language into more powerful AI systems that could translate passages of text.“I always felt like these deeper questions about how thought works or how to model the world were closer to the surface in language processing problems than in the other tasks that AI people were working on at the time,” he recalls.A seismic shiftHe wanted to keep exploring deep questions, so Andreas enrolled in graduate school at the University of California at Berkeley to pursue a career as an academic researcher.&nbsp;Before starting his PhD studies, he spent a year earning a master’s degree at Cambridge University in England. In that historic environment, he was inspired to contemplate the nature of language learning as he worked on computational translation problems.Those studies fueled his research when he joined the lab of Berkeley professor of computer science Dan Klein.&nbsp;Andreas began his studies at the time when neural networks were starting to take off. The field of natural language processing was making a seismic shift from statistical methods to this new world of deep learning.&nbsp;Statistical methods utilize transparent, mathematical formulas to analyze text, while deep learning techniques use opaque algorithms to automatically learn complex meanings from massive amounts of text data.“It was fun to be there as we made this transition to the modern toolkit, and learning and inventing all of that stuff when it was still new,” Andreas says.He began collaborating with scientists in computer vision labs to tackle increasingly complex questions about language learning. Together, they designed AI systems that excelled at generating natural language by teaching those systems to “see” and understand the world around them.&nbsp;“This was all super-exciting because there really hadn’t been a common set of tools for working with both language and vision data. Then, all of a sudden, neural networks gave us this common language,” he recalls.He completed a thesis project on the use of neural module networks, which are small fragments of neural networks that perform specific tasks, like localizing objects or logical reasoning, in a larger AI system. But it was the more speculative projects he tackled alongside his thesis, like interpretability and creating natural language descriptions of an AI model’s internal states, that would drive the focus of his group at MIT.Faculty focusAfter spending a year at the startup Semantic Machines (which spun out of his lab at Berkeley), Andreas joined the MIT faculty in 2019.“It felt like this was a fantastic opportunity to be in the homeland of AI research and collaborate with all these amazing, established people, but also do something new and figure out what the modern era in machine learning was going to look like,” he says.His group focuses on two main areas. First, they are studying the science of large language models to understand the algorithms these models deploy as they learn and process information.&nbsp;The tools they develop help scientists and researchers better predict how a trained model will behave in the real world. For instance, one family of techniques they developed trains large language models to explain what is going on inside other neural networks using language a human could understand.&nbsp;These techniques can assign a natural language description to every information-processing node in a massive neural network. For example, one such description might represent an individual node that identifies&nbsp;“patches of grass near animals” in input images.&nbsp;“That work serves as a jumping off point for a bunch of higher-level questions we ask about how these models represent meaning,” he says.On the other side, his team designs new algorithms for training machine-learning models, and for predicting how specific datasets or examples will affect different aspects of model behavior.&nbsp;“We don’t have a good scientific theory of what is going to happen when you train a model on a particular dataset. This is a big challenge for the field right now,” he says.A changing environmentThe speed of AI advancement presents one of the biggest challenges his lab faces. The field seems to completely change every three to five years, Andreas says, forcing him to stay nimble and ready to learn something new.That same dilemma carries over into the courses 6.461 and 6.861 (undergraduate and graduate Natural Language Processing), which Andreas co-teaches. He and his fellow instructors must redesign the course each year to keep up with the newest developments.It’s also challenging to teach the technical pieces of machine learning in an era where every assignment could be completed by a large language model rather than a human pupil.“I try to impress upon the students that having a really deep foundation in how all this technology works under the hood is the only way they are going to understand it, and will differentiate them in a world where everyone has access to a coding agent,” he says.With so much change, it is difficult to predict where the field is headed next, Andreas says. He foresees that his group’s work on interpretability will become even more important for making advanced systems like AI agents safe enough to deploy in high-stakes situations.This will be especially true as researchers design deep-learning models that can aid in scientific discovery. These models will be trained on troves of raw data from research labs that may not be well-understood by scientists yet.&nbsp;“Figuring out how to enable these models to verbalize all of this hidden knowledge they have about things people have never written about explicitly will be a huge challenge and opportunity for people who work in machine learning,” he says.In addition to tackling challenges in the lab, Andreas enjoys pushing himself as a hiker and backpacker. He has loved spending time in the outdoors since his childhood in California and goes on at least one or two backpacking trips each summer.He and a colleague in the Department of Mathematics are working their way across all the 4,000-foot peaks in the White Mountains of New Hampshire, making slow but steady progress.And now that he has earned tenure, Andreas is looking forward to getting back into an old hobby — singing in a chamber choir. He’s always enjoyed music and became enamored with chapel choirs and bell ringing during his time at Cambridge University.",
    "pubDate": "Tue, 17 Nov 2026 00:00:00 -0500",
    "category": "ai_tech",
    "provider": "press",
    "source": "MIT News AI"
  },
  {
    "title": "Q&A: Why building math muscles remains important in the AI era",
    "link": "https://news.mit.edu/2026/qa-why-building-math-muscles-remains-important-ai-era-1117",
    "description": "John Urschel PhD ’21, the Class of 1956 Career Development&nbsp;Assistant Professor in the MIT Department of Mathematics, is no stranger to building muscle: Before earning his PhD at MIT, Urschel strengthened his offensi...",
    "abstract": "John Urschel PhD ’21, the Class of 1956 Career Development&nbsp;Assistant Professor in the MIT Department of Mathematics, is no stranger to building muscle: Before earning his PhD at MIT, Urschel strengthened his offensive muscles as a lineman for the Baltimore Ravens. He remains committed to helping his students exercise, but now his focus is on critical thinking skills. In the classroom, Urschel shares with his students his lifelong love for solving puzzles, while honing their abilities to be strong qualitive thinkers — skills he argues will be essential in an artificial intelligence-enabled world.&nbsp;Urschel recently published two preprints on arXiv, one on the growth factor of random matrices, the other on worst-case behavior in&nbsp;Gaussian elimination, in which he used a combination of human insight and AI tools to solve problems that had stumped mathematicians for decades. That experience provided Urschel with new insights into the future of mathematics and higher education, and the enduring importance of the in-person, residential education offered on college campuses, where students can experience the importance of struggle, problem solving, and human connection. Urschel recently chatted with&nbsp;MIT News about education, AI, and mathematics; excerpts from the conversation follow.&nbsp;Q: What is it about studying math that you hope to share with your students?A: When I was very little, I loved solving puzzles, whether that’s Sudoku puzzles or Martin Gardner math puzzles or crossword puzzles. I think there’s something really enjoyable about being faced with some problem that you don’t quite understand, trying to get your bearings, trying to make your way through it, and finally gleaning some sort of understanding from it. That’s a process that I’ve enjoyed for as long as I can remember, and that’s the thing that I’ve really enjoyed most about math.When it comes to teaching, first, I want to help our students train themselves and hone their ability to solve problems and their ability to be strong quantitative thinkers.The second part, which is more specific to whichever course I’m teaching, is to help them assimilate the big ideas or tools or techniques or themes that help them become better problem solvers in that specific discipline. If they’re taking a course on a specific subject, the idea is for me to try to convey important fundamentals so that they can use that learned expertise to become better problem solvers out in the world.Q: You recently used AI to assist in solving two proofs. Can you talk a bit about the experience?A: These are the first two papers where I’ve ever touched the machine, and it does feel different. It’s not unlike having a collaborator, but it’s a collaborator who has access to unlimited resources, seemingly, and does certain things much, much faster than I ever could.&nbsp;In the same way that computers can do calculations much faster than any of us can, I think at this point it’s very clear that artificial intelligence systems can do certain types of mathematics much, much more efficiently than any of us can.&nbsp;Q: What was it like using AI to solve math problems? Was it just as rewarding?A: For me, personally, I would say that the feeling that I talked about of problem solving, of thinking your way through a problem, I find that that’s most joyful for me when I do that by myself, without AI.&nbsp;One thing that I think is really important is to have an independent sense of problem-solving ability, a sense of curiosity — this idea of building those mathematics muscles, which I think are important, even in the era of AI.Especially when you are talking with a machine, asking the machine for things, I think it’s very important to elevate the idea of understanding. If you’re talking to a machine, let’s say, and it gives you a proof of some mathematical fact, I think the true value in that proof comes from a human understanding and assimilating the way in which the machine combines certain mathematical ideas, and then internalizing that and communicating that knowledge to others.Understanding is the big thing that I stress to my students who use AI systems. And then for the students who do not use AI systems, I focus on building their problem-solving abilities, which is what we’ve done for centuries in mathematics.&nbsp;I think in the age of modern AI machines, as long as there is a role for humans to think and try to solve problems, which I believe there is, then building these skills remains important.Q: The recent report from MIT’s Ad Hoc Committee on AI Use in Teaching, Learning and Research Training stressed the importance of experiencing the necessary and productive struggle of learning, along with the collaborative aspect of learning. I’m curious what you think about the role of AI in math education going forward.&nbsp;A: On one hand, the development of AI technologies should be viewed as a giant win for education, a giant win for leveling playing fields when you have technology that’s easily accessible, that gives you access to vast amounts of knowledge.&nbsp;Neither of my parents are professors; I remember when I was a kid, I didn’t know what a mathematician was until I got to college. And the way I learned about advanced mathematical concepts in high school, but also when I got to college, was with a laptop, and with Google. I was able to Google some topic I want to learn about, and it was amazing that I could find papers written by some of the world’s leading experts, just freely available online at my fingertips to learn from. That was really important for me and so helpful for my education.But I think we’re at a point where modern technology is a bit of a double-edged sword. Because on one hand, with AI systems you can learn something faster than ever, and the resources I had when I was a kid would seem like small potatoes compared to the sorts of things you can do to help yourself learn nowadays.&nbsp;But the issue is that this also can take away your ability to think and learn for yourself. I think it’s hard if you’re a high school student or you’re a college student. You have a lot going on, you’re tired, and thanks to AI, you can just finish your homework with the push of a button. You can write your 10-page essay with the push of a button. Also, you can get the false impression that you more or less understand what’s going on when you really don’t. I think that’s one of the big dangers when you don’t try to learn things for yourself.&nbsp;People don’t like the word “struggle.” But when you don’t struggle with a certain material on your own, I think you can get the impression of learning without actually learning. Connecting with the material and really pushing yourself, that’s quite an important skill.&nbsp;Certainly, there’s work to do from the faculty and instructor side: to make sure that our recitations are maximally useful; to make sure that our office hours are serving students in the best way possible; to encourage the students and try to remind them that they have some responsibility for their education, and that the best way is to come and show up and interact with the material. But we should also recognize our responsibility to the students to deliver them the best learning experience possible and to give them an educational system that challenges them but also is a quality product they want to come and take part in.Q: Why would you still encourage students to pursue studies in mathematics given the advances AI technologies have made? Do you still see the future of mathematics as exciting?A: Yes, for a multitude of reasons. The act of learning how to think is going to be more important than ever. This idea of being an expert, of knowing all these things, which are easily available and at your fingertips, is perhaps a little less important when you have a machine that has all these resources. I think something that may become even more important is the ability to think for yourself. Because with the existence of these machines, I think a natural fear is that that skill set is going to lessen in the general population as generations move on and on, and so I think that ability will be at a premium. I think training in mathematics and quantitative sciences more generally is quite important for that.&nbsp;The second thing is community. I think learning, not by yourself, but with a group of peers, greatly improves the overall experience. It’s an integral part of the experience. I would say those two things are the reason why I think it’s still important to study math, to study quantitative sciences, and also why it’s still important to come and go to class.&nbsp;The world is changing fairly rapidly. I think we as an institution have a responsibility to prepare students for that. We’re having lots of conversations about this right now because the ability to think, reason, and solve problems are core skills that our students, I think, will need now more than ever. I also think we need to make sure that we’re preparing our students for the world that they’re about to enter into. The exact way that we teach our students, or prepare our students for the world, absolutely cannot look like what it was 10 years ago. Because this world simply looks quite different.&nbsp;",
    "pubDate": "Tue, 17 Nov 2026 00:00:00 -0500",
    "category": "ai_tech",
    "provider": "press",
    "source": "MIT News AI"
  },
  {
    "title": "US Supreme Court rebuffs White House effort to cut research grants",
    "link": "https://www.nature.com/articles/d41586-026-03765-x",
    "description": "Nature, Published online: 16 November 2026; doi:10.1038/d41586-026-03765-xThe high court has declined for now to intervene in a key case, meaning that lower court rulings that restored several hundred terminated grants w...",
    "abstract": "Nature, Published online: 16 November 2026; doi:10.1038/d41586-026-03765-xThe high court has declined for now to intervene in a key case, meaning that lower court rulings that restored several hundred terminated grants will stand.",
    "pubDate": "2026-11-17T01:59:22.673215",
    "category": "bio",
    "provider": "nature",
    "source": "Nature"
  },
  {
    "title": "Can AI actually help the climate? Nations want to harness the technology to cut emissions",
    "link": "https://www.nature.com/articles/d41586-026-03763-z",
    "description": "Nature, Published online: 16 November 2026; doi:10.1038/d41586-026-03763-zCountries pledge to use artificial-intelligence tools to accelerate the adoption of clean energy — but that potential is unproven.",
    "abstract": "Nature, Published online: 16 November 2026; doi:10.1038/d41586-026-03763-zCountries pledge to use artificial-intelligence tools to accelerate the adoption of clean energy — but that potential is unproven.",
    "pubDate": "2026-11-16T21:38:40.379395",
    "category": "bio",
    "provider": "nature",
    "source": "Nature"
  },
  {
    "title": "Secrets of the vampires: genomes reveal how these bats live off blood alone",
    "link": "https://www.nature.com/articles/d41586-026-03706-8",
    "description": "Nature, Published online: 16 November 2026; doi:10.1038/d41586-026-03706-8Expandable stomachs allow these flying mammals to gulp large amounts of blood, and fluid-handling genes help them to fly home after all that liqui...",
    "abstract": "Nature, Published online: 16 November 2026; doi:10.1038/d41586-026-03706-8Expandable stomachs allow these flying mammals to gulp large amounts of blood, and fluid-handling genes help them to fly home after all that liquid.",
    "pubDate": "2026-11-16T21:38:40.379361",
    "category": "bio",
    "provider": "nature",
    "source": "Nature"
  },
  {
    "title": "Antarctica as a guide for future astrobiology ethics",
    "link": "https://www.nature.com/articles/s41550-026-03019-w",
    "description": "Nature Astronomy, Published online: 16 November 2026; doi:10.1038/s41550-026-03019-wHow can we develop an ethical framework for space exploration and astrobiology, given that so many of their challenges are new or even u...",
    "abstract": "Nature Astronomy, Published online: 16 November 2026; doi:10.1038/s41550-026-03019-wHow can we develop an ethical framework for space exploration and astrobiology, given that so many of their challenges are new or even unknown? One way is by applying lessons from Antarctica, where an ethics-based system has guided human activity for decades.",
    "pubDate": "2026-11-16T18:42:16.227341",
    "category": "astro",
    "provider": "nature",
    "source": "Nature Astronomy"
  },
  {
    "title": "The staggering actuality of planetary protection",
    "link": "https://www.nature.com/articles/s41550-026-03035-w",
    "description": "Nature Astronomy, Published online: 16 November 2026; doi:10.1038/s41550-026-03035-wPlanetary protection must continually evolve together with expanding space exploration activities to mitigate the developing risks of co...",
    "abstract": "Nature Astronomy, Published online: 16 November 2026; doi:10.1038/s41550-026-03035-wPlanetary protection must continually evolve together with expanding space exploration activities to mitigate the developing risks of contamination. As we are approaching a new phase of human presence in the cosmos, its enduring principles face new scientific, ethical, and regulatory challenges.",
    "pubDate": "2026-11-16T18:42:16.227311",
    "category": "astro",
    "provider": "nature",
    "source": "Nature Astronomy"
  },
  {
    "title": "Planetary protection for the next era of Mars exploration",
    "link": "https://www.nature.com/articles/s41550-026-03018-x",
    "description": "Nature Astronomy, Published online: 16 November 2026; doi:10.1038/s41550-026-03018-xThe Committee for Space Research (COSPAR) Planetary Protection Policy has successfully enabled decades of Mars exploration while safegua...",
    "abstract": "Nature Astronomy, Published online: 16 November 2026; doi:10.1038/s41550-026-03018-xThe Committee for Space Research (COSPAR) Planetary Protection Policy has successfully enabled decades of Mars exploration while safeguarding astrobiological investigations. Here updates to the policy are proposed, to ensure that it remains effective for future mission architectures and exploration objectives.",
    "pubDate": "2026-11-16T18:42:16.227271",
    "category": "astro",
    "provider": "nature",
    "source": "Nature Astronomy"
  },
  {
    "title": "Chinese scientist sacked after child died in gene-editing trial",
    "link": "https://www.nature.com/articles/d41586-026-03752-2",
    "description": "Nature, Published online: 16 November 2026; doi:10.1038/d41586-026-03752-2Institutions and other researchers involved have also been reprimanded.",
    "abstract": "Nature, Published online: 16 November 2026; doi:10.1038/d41586-026-03752-2Institutions and other researchers involved have also been reprimanded.",
    "pubDate": "2026-11-16T17:50:28.720580",
    "category": "bio",
    "provider": "nature",
    "source": "Nature"
  },
  {
    "title": "Architecture of a portal complex embedded in the poxvirus core",
    "link": "https://www.nature.com/articles/s41586-026-11399-2",
    "description": "Nature, Published online: 16 November 2026; doi:10.1038/s41586-026-11399-2Architecture of a portal complex embedded in the poxvirus core",
    "abstract": "Nature, Published online: 16 November 2026; doi:10.1038/s41586-026-11399-2Architecture of a portal complex embedded in the poxvirus core",
    "pubDate": "2026-11-16T17:50:28.720551",
    "category": "bio",
    "provider": "nature",
    "source": "Nature"
  },
  {
    "title": "Scientists discover that the heart doesn't age the way we thought",
    "link": "https://www.sciencedaily.com/releases/2026/11/261115085550.htm",
    "description": "Scientists have discovered that the heart ages unevenly, with surprising hotspots of inflammation and scarring concentrated in the valves and major blood vessels rather than the heart muscle. The findings challenge long-...",
    "abstract": "Scientists have discovered that the heart ages unevenly, with surprising hotspots of inflammation and scarring concentrated in the valves and major blood vessels rather than the heart muscle. The findings challenge long-standing assumptions about cardiac aging and could help researchers develop new ways to protect the heart as we grow older.",
    "pubDate": "Mon, 16 Nov 2026 09:16:56 EST",
    "category": "longevity",
    "provider": "press",
    "source": "ScienceDaily Longevity"
  },
  {
    "title": "NASA is offering $1 million for bold ideas to help build a Moon base",
    "link": "https://www.sciencedaily.com/releases/2026/11/261115085542.htm",
    "description": "NASA is offering $1 million in its new Moon Base Challenge, inviting U.S. students to develop innovative solutions for building humanity’s first permanent lunar outpost. From power systems to astronaut safety, their idea...",
    "abstract": "NASA is offering $1 million in its new Moon Base Challenge, inviting U.S. students to develop innovative solutions for building humanity’s first permanent lunar outpost. From power systems to astronaut safety, their ideas could help make long-term life on the Moon possible and pave the way to Mars.",
    "pubDate": "Mon, 16 Nov 2026 09:02:10 EST",
    "category": "astro",
    "provider": "press",
    "source": "ScienceDaily Space"
  },
  {
    "title": "NASA smashed into an asteroid. Now Hera has revealed a strange new world",
    "link": "https://www.sciencedaily.com/releases/2026/11/261116023351.htm",
    "description": "A European spacecraft has revealed a mysterious, crater-covered side of the asteroid Didymos as it prepares to investigate the aftermath of NASA’s historic 2022 asteroid impact. The mission could uncover new clues about ...",
    "abstract": "A European spacecraft has revealed a mysterious, crater-covered side of the asteroid Didymos as it prepares to investigate the aftermath of NASA’s historic 2022 asteroid impact. The mission could uncover new clues about the collision and help turn asteroid deflection into a powerful defense against future threats to Earth.",
    "pubDate": "Mon, 16 Nov 2026 08:40:11 EST",
    "category": "astro",
    "provider": "press",
    "source": "ScienceDaily Space"
  },
  {
    "title": "Earth, a cosmic spectacle",
    "link": "https://www.nature.com/articles/s41550-026-03014-1",
    "description": "Nature Astronomy, Published online: 16 November 2026; doi:10.1038/s41550-026-03014-1Earth, a cosmic spectacle",
    "abstract": "Nature Astronomy, Published online: 16 November 2026; doi:10.1038/s41550-026-03014-1Earth, a cosmic spectacle",
    "pubDate": "2026-11-16T14:43:31.217256",
    "category": "astro",
    "provider": "nature",
    "source": "Nature Astronomy"
  },
  {
    "title": "As El Niño builds, studies of extreme marine heatwaves must start now",
    "link": "https://www.nature.com/articles/d41586-026-03715-7",
    "description": "Nature, Published online: 16 November 2026; doi:10.1038/d41586-026-03715-7Researchers must track warming oceans and use the knowledge gained to inform strategies for sustaining fisheries and communities that depend on th...",
    "abstract": "Nature, Published online: 16 November 2026; doi:10.1038/d41586-026-03715-7Researchers must track warming oceans and use the knowledge gained to inform strategies for sustaining fisheries and communities that depend on them.",
    "pubDate": "2026-11-16T14:43:30.089561",
    "category": "bio",
    "provider": "nature",
    "source": "Nature"
  },
  {
    "title": "The climate is in crisis — here’s four things we can do",
    "link": "https://www.nature.com/articles/d41586-026-03760-2",
    "description": "Nature, Published online: 16 November 2026; doi:10.1038/d41586-026-03760-2More needs to be done to combat climate change, but what? We discuss some big ideas to rein in emissions.",
    "abstract": "Nature, Published online: 16 November 2026; doi:10.1038/d41586-026-03760-2More needs to be done to combat climate change, but what? We discuss some big ideas to rein in emissions.",
    "pubDate": "2026-11-16T14:43:30.089537",
    "category": "bio",
    "provider": "nature",
    "source": "Nature"
  },
  {
    "title": "MIT scientists discover a surprising way to boost the brain’s nighttime cleaning system",
    "link": "https://www.sciencedaily.com/releases/2026/11/261115085533.htm",
    "description": "MIT scientists discovered that carefully timed bursts of gentle pink noise during sleep can strengthen the brain’s natural cleaning waves, which help flush away potentially harmful waste. The breakthrough could pave the ...",
    "abstract": "MIT scientists discovered that carefully timed bursts of gentle pink noise during sleep can strengthen the brain’s natural cleaning waves, which help flush away potentially harmful waste. The breakthrough could pave the way for new treatments aimed at improving sleep and memory while potentially reducing the buildup of proteins linked to Alzheimer’s disease.",
    "pubDate": "Sun, 15 Nov 2026 20:40:04 EST",
    "category": "longevity",
    "provider": "press",
    "source": "ScienceDaily Longevity"
  },
  {
    "title": "The secret to building Moon bases may be hiding in emergency blankets",
    "link": "https://www.sciencedaily.com/releases/2026/11/261115085549.htm",
    "description": "Scientists have turned the thin plastic used in emergency blankets into remarkably strong insulation that could help astronauts survive the Moon's extreme temperatures. Built from hundreds of stacked layers, the material...",
    "abstract": "Scientists have turned the thin plastic used in emergency blankets into remarkably strong insulation that could help astronauts survive the Moon's extreme temperatures. Built from hundreds of stacked layers, the material withstands crushing pressure without losing its thermal protection, potentially paving the way for tougher, longer-lasting lunar habitats.",
    "pubDate": "Sun, 15 Nov 2026 22:51:01 EST",
    "category": "astro",
    "provider": "press",
    "source": "ScienceDaily Space"
  },
  {
    "title": "Extending qubit lifetime beyond break-even and enhancing quantum sensing by autonomous quantum error correction",
    "link": "https://www.nature.com/articles/s41567-026-03493-z",
    "description": "Nature Physics, Published online: 16 November 2026; doi:10.1038/s41567-026-03493-zA measurement-free quantum error-correction protocol is shown to extend the lifetime of a bosonic logical qubit beyond the best physical q...",
    "abstract": "Nature Physics, Published online: 16 November 2026; doi:10.1038/s41567-026-03493-zA measurement-free quantum error-correction protocol is shown to extend the lifetime of a bosonic logical qubit beyond the best physical qubit in the same system. This also offers prospects for enhanced quantum sensing.",
    "pubDate": "2026-11-16T11:54:36.438166",
    "category": "physics",
    "provider": "nature",
    "source": "Nature Physics"
  },
  {
    "title": "Extension of coherence time beyond breakeven point using only drives and dissipation",
    "link": "https://www.nature.com/articles/s41567-026-03528-5",
    "description": "Nature Physics, Published online: 16 November 2026; doi:10.1038/s41567-026-03528-5An autonomous quantum error correction protocol based on engineered drives and dissipation extends the coherence time of a bosonic logical...",
    "abstract": "Nature Physics, Published online: 16 November 2026; doi:10.1038/s41567-026-03528-5An autonomous quantum error correction protocol based on engineered drives and dissipation extends the coherence time of a bosonic logical qubit beyond that of the best physical qubit in the same system.",
    "pubDate": "2026-11-16T11:54:36.438150",
    "category": "physics",
    "provider": "nature",
    "source": "Nature Physics"
  },
  {
    "title": "150 years proving fundamental science is worth the wait",
    "link": "https://www.nature.com/articles/s41567-026-03538-3",
    "description": "Nature Physics, Published online: 16 November 2026; doi:10.1038/s41567-026-03538-3Founded in 1876, the Indian Association for the Cultivation of Science created an early space for Indians to pursue science. Its achieveme...",
    "abstract": "Nature Physics, Published online: 16 November 2026; doi:10.1038/s41567-026-03538-3Founded in 1876, the Indian Association for the Cultivation of Science created an early space for Indians to pursue science. Its achievements offer valuable lessons for strengthening today’s research landscape in India.",
    "pubDate": "2026-11-16T11:54:36.438128",
    "category": "physics",
    "provider": "nature",
    "source": "Nature Physics"
  },
  {
    "title": "Is the sixth great extinction imminent? Scientists must draw on natural history for clues",
    "link": "https://www.nature.com/articles/d41586-026-03712-w",
    "description": "Nature, Published online: 16 November 2026; doi:10.1038/d41586-026-03712-wA lack of crosstalk between research disciplines is hampering scholars’ ability to fully examine how people have altered Earth’s biodiversity.",
    "abstract": "Nature, Published online: 16 November 2026; doi:10.1038/d41586-026-03712-wA lack of crosstalk between research disciplines is hampering scholars’ ability to fully examine how people have altered Earth’s biodiversity.",
    "pubDate": "2026-11-16T11:54:36.341585",
    "category": "bio",
    "provider": "nature",
    "source": "Nature"
  },
  {
    "title": "The psychology of imaginary friends — and why they are good for kids",
    "link": "https://www.nature.com/articles/d41586-026-03713-9",
    "description": "Nature, Published online: 16 November 2026; doi:10.1038/d41586-026-03713-9Children often conjure up invisible pals to keep them company. A psychologist delves into the reasons why.",
    "abstract": "Nature, Published online: 16 November 2026; doi:10.1038/d41586-026-03713-9Children often conjure up invisible pals to keep them company. A psychologist delves into the reasons why.",
    "pubDate": "2026-11-16T11:54:36.341558",
    "category": "bio",
    "provider": "nature",
    "source": "Nature"
  },
  {
    "title": "Principles and assumptions underlying domain detection in spatial transcriptomics",
    "link": "https://www.nature.com/articles/s41588-026-02812-7",
    "description": "Nature Genetics, Published online: 16 November 2026; doi:10.1038/s41588-026-02812-7This review evaluates 47 spatial-omics clustering methods categorized by core algorithm. To guide researchers, Panwar et al. provide a re...",
    "abstract": "Nature Genetics, Published online: 16 November 2026; doi:10.1038/s41588-026-02812-7This review evaluates 47 spatial-omics clustering methods categorized by core algorithm. To guide researchers, Panwar et al. provide a research question-driven decision tree that highlights analytical gaps and helps with optimal method selection.",
    "pubDate": "2026-11-16T10:30:15.489861",
    "category": "genetics",
    "provider": "nature",
    "source": "Nature Genetics"
  },
  {
    "title": "High-quality pig pan-genome resources illuminate centromere evolution and enhance genotype–phenotype mapping",
    "link": "https://www.nature.com/articles/s41588-026-02829-y",
    "description": "Nature Genetics, Published online: 16 November 2026; doi:10.1038/s41588-026-02829-yPig genomic resources comprising 3 telomere-to-telomere genomes and 16 chromosome-level assemblies, integrated with transcriptomic and me...",
    "abstract": "Nature Genetics, Published online: 16 November 2026; doi:10.1038/s41588-026-02829-yPig genomic resources comprising 3 telomere-to-telomere genomes and 16 chromosome-level assemblies, integrated with transcriptomic and metabolomic profiles, highlight centromere evolution and facilitate genotype–phenotype mapping.",
    "pubDate": "2026-11-16T10:30:15.489838",
    "category": "genetics",
    "provider": "nature",
    "source": "Nature Genetics"
  },
  {
    "title": "Astronomers discover a dead star spinning every 8 minutes and sending mysterious radio pulses",
    "link": "https://www.sciencedaily.com/releases/2026/11/261114202136.htm",
    "description": "Scientists have discovered a strange stellar pair more than 5,000 light-years away, where a dead star spinning every eight minutes produces mysterious radio pulses while orbiting a Sun-like star. The breakthrough also re...",
    "abstract": "Scientists have discovered a strange stellar pair more than 5,000 light-years away, where a dead star spinning every eight minutes produces mysterious radio pulses while orbiting a Sun-like star. The breakthrough also revealed massive magnetic storms on the companion star, offering fresh clues to one of astronomy's emerging mysteries.",
    "pubDate": "Sun, 15 Nov 2026 08:04:09 EST",
    "category": "astro",
    "provider": "press",
    "source": "ScienceDaily Space"
  },
  {
    "title": "Uranus and Neptune’s bizarre magnetic fields may finally be explained",
    "link": "https://www.sciencedaily.com/releases/2026/11/261114202204.htm",
    "description": "The strange, wildly tilted magnetic fields of Uranus and Neptune have puzzled scientists since NASA's Voyager 2 spacecraft explored the planets in the 1980s. New simulations suggest that extreme conditions deep inside th...",
    "abstract": "The strange, wildly tilted magnetic fields of Uranus and Neptune have puzzled scientists since NASA's Voyager 2 spacecraft explored the planets in the 1980s. New simulations suggest that extreme conditions deep inside these icy giants create unusual electrical properties that could explain their magnetic fields. Remarkably, the models indicate that their magnetic poles could shift by tens of degrees within just a few decades, far faster than Earth's.",
    "pubDate": "Sun, 15 Nov 2026 08:43:22 EST",
    "category": "astro",
    "provider": "press",
    "source": "ScienceDaily Space"
  },
  {
    "title": "Alzheimer’s may start shrinking two brain regions years before memory loss",
    "link": "https://www.sciencedaily.com/releases/2026/11/261114202130.htm",
    "description": "Johns Hopkins scientists have uncovered hidden warning signs of Alzheimer’s disease that may appear up to a decade before memory loss begins. Brain scans revealed that two regions involved in memory and emotion start shr...",
    "abstract": "Johns Hopkins scientists have uncovered hidden warning signs of Alzheimer’s disease that may appear up to a decade before memory loss begins. Brain scans revealed that two regions involved in memory and emotion start shrinking before the hippocampus, the area doctors typically examine for signs of Alzheimer’s. These early changes are linked to abnormal tau protein buildup and could provide a powerful new way to identify people at risk.",
    "pubDate": "Sat, 14 Nov 2026 23:31:56 EST",
    "category": "longevity",
    "provider": "press",
    "source": "ScienceDaily Longevity"
  },
  {
    "title": "Euclid discovers ancient cosmic beacons from the dawn of time, shining like a trillion suns",
    "link": "https://www.sciencedaily.com/releases/2026/11/261112230504.htm",
    "description": "ESA’s Euclid space telescope has discovered 31 ancient quasars, including two record-breaking objects that shone with the brightness of a trillion Suns when the Universe was just 670 million years old. Powered by superma...",
    "abstract": "ESA’s Euclid space telescope has discovered 31 ancient quasars, including two record-breaking objects that shone with the brightness of a trillion Suns when the Universe was just 670 million years old. Powered by supermassive black holes, these extraordinary cosmic beacons reveal a time when the first galaxies were still taking shape.",
    "pubDate": "Sat, 14 Nov 2026 20:52:47 EST",
    "category": "astro",
    "provider": "press",
    "source": "ScienceDaily Space"
  },
  {
    "title": "Stanford scientists discover hidden brain signals that predict Alzheimer’s years before symptoms",
    "link": "https://www.sciencedaily.com/releases/2026/11/261112230444.htm",
    "description": "Stanford researchers have discovered that hidden patterns of brain activity can predict Alzheimer’s risk years before memory problems appear, potentially offering an earlier warning than traditional biomarkers. The same ...",
    "abstract": "Stanford researchers have discovered that hidden patterns of brain activity can predict Alzheimer’s risk years before memory problems appear, potentially offering an earlier warning than traditional biomarkers. The same patterns also reveal which brains are unusually resistant to aging, raising hopes for future treatments that could help protect memory.",
    "pubDate": "Sat, 14 Nov 2026 07:25:05 EST",
    "category": "longevity",
    "provider": "press",
    "source": "ScienceDaily Longevity"
  },
  {
    "title": "A new fiber supplement could help millions suffering from irritable bowel syndrome",
    "link": "https://www.sciencedaily.com/releases/2026/11/261112230450.htm",
    "description": "Scientists have developed a promising new fiber supplement that improves gut health in people with irritable bowel syndrome (IBS) without worsening bloating, pain, or other digestive symptoms. The specially designed blen...",
    "abstract": "Scientists have developed a promising new fiber supplement that improves gut health in people with irritable bowel syndrome (IBS) without worsening bloating, pain, or other digestive symptoms. The specially designed blend also improved gut-related anxiety and produced surprisingly rapid changes in gut bacteria, potentially offering a new way to manage IBS.",
    "pubDate": "Sat, 14 Nov 2026 07:35:36 EST",
    "category": "longevity",
    "provider": "press",
    "source": "ScienceDaily Longevity"
  },
  {
    "title": "Scientists find a simple daily routine linked to less pain and depression",
    "link": "https://www.sciencedaily.com/releases/2026/11/261113231624.htm",
    "description": "A simple change to your daily routine could make a surprising difference in how you feel, both physically and mentally. University of Missouri researchers found that older adults who followed consistent daily schedules r...",
    "abstract": "A simple change to your daily routine could make a surprising difference in how you feel, both physically and mentally. University of Missouri researchers found that older adults who followed consistent daily schedules reported less physical pain and fewer symptoms of depression, even when they struggled with insomnia. Keeping regular times for sleeping, eating, and other activities may help regulate the body's internal clock, which influences mood, sleep, and overall health.",
    "pubDate": "Sat, 14 Nov 2026 07:48:01 EST",
    "category": "longevity",
    "provider": "press",
    "source": "ScienceDaily Longevity"
  },
  {
    "title": "A giant icy world hiding beyond Pluto could be our sixth dwarf planet",
    "link": "https://www.sciencedaily.com/releases/2026/11/261112230447.htm",
    "description": "Astronomers have uncovered a potentially enormous new dwarf planet beyond Pluto, hidden for years in one of the most crowded regions of the night sky. The discovery of 2026 ED138 could expand the solar system's official ...",
    "abstract": "Astronomers have uncovered a potentially enormous new dwarf planet beyond Pluto, hidden for years in one of the most crowded regions of the night sky. The discovery of 2026 ED138 could expand the solar system's official dwarf planet family and hints that more mysterious worlds may be lurking far beyond Neptune.",
    "pubDate": "Sat, 14 Nov 2026 06:58:42 EST",
    "category": "astro",
    "provider": "press",
    "source": "ScienceDaily Space"
  },
  {
    "title": "Yale scientists reveal what really slows aging and what doesn't",
    "link": "https://www.sciencedaily.com/releases/2026/11/261112230452.htm",
    "description": "Yale researchers have discovered that certain prescription drugs, healthy diets, and exercise can measurably slow biological aging, while popular anti-aging supplements appear largely ineffective. Their analysis of 51 st...",
    "abstract": "Yale researchers have discovered that certain prescription drugs, healthy diets, and exercise can measurably slow biological aging, while popular anti-aging supplements appear largely ineffective. Their analysis of 51 studies could transform how scientists evaluate anti-aging treatments, although whether these biological changes actually extend life remains uncertain.",
    "pubDate": "Fri, 13 Nov 2026 23:26:12 EST",
    "category": "longevity",
    "provider": "press",
    "source": "ScienceDaily Longevity"
  },
  {
    "title": "Number of international students arriving in US plunges — worrying scientists",
    "link": "https://www.nature.com/articles/d41586-026-03668-x",
    "description": "Nature, Published online: 13 November 2026; doi:10.1038/d41586-026-03668-xDeclines in students from China and India are driving the trend, which researchers say could slow the progress of US science.",
    "abstract": "Nature, Published online: 13 November 2026; doi:10.1038/d41586-026-03668-xDeclines in students from China and India are driving the trend, which researchers say could slow the progress of US science.",
    "pubDate": "2026-11-13T20:40:43.732670",
    "category": "bio",
    "provider": "nature",
    "source": "Nature"
  },
  {
    "title": "Just publish it",
    "link": "https://www.nature.com/articles/s41567-026-03524-9",
    "description": "Nature Physics, Published online: 13 November 2026; doi:10.1038/s41567-026-03524-9Just publish it",
    "abstract": "Nature Physics, Published online: 13 November 2026; doi:10.1038/s41567-026-03524-9Just publish it",
    "pubDate": "2026-11-13T17:38:40.698834",
    "category": "physics",
    "provider": "nature",
    "source": "Nature Physics"
  },
  {
    "title": "Helium peekaboo",
    "link": "https://www.nature.com/articles/s41550-026-03029-8",
    "description": "Nature Astronomy, Published online: 13 November 2026; doi:10.1038/s41550-026-03029-8Helium peekaboo",
    "abstract": "Nature Astronomy, Published online: 13 November 2026; doi:10.1038/s41550-026-03029-8Helium peekaboo",
    "pubDate": "2026-11-13T16:40:45.803803",
    "category": "astro",
    "provider": "nature",
    "source": "Nature Astronomy"
  },
  {
    "title": "Paradoxical advocacy",
    "link": "https://www.nature.com/articles/s41550-026-03031-0",
    "description": "Nature Astronomy, Published online: 13 November 2026; doi:10.1038/s41550-026-03031-0Paradoxical advocacy",
    "abstract": "Nature Astronomy, Published online: 13 November 2026; doi:10.1038/s41550-026-03031-0Paradoxical advocacy",
    "pubDate": "2026-11-13T16:40:45.803791",
    "category": "astro",
    "provider": "nature",
    "source": "Nature Astronomy"
  },
  {
    "title": "Curtain call for two strongly lensed supernovae",
    "link": "https://www.nature.com/articles/s41550-026-03033-y",
    "description": "Nature Astronomy, Published online: 13 November 2026; doi:10.1038/s41550-026-03033-yCurtain call for two strongly lensed supernovae",
    "abstract": "Nature Astronomy, Published online: 13 November 2026; doi:10.1038/s41550-026-03033-yCurtain call for two strongly lensed supernovae",
    "pubDate": "2026-11-13T16:40:45.803778",
    "category": "astro",
    "provider": "nature",
    "source": "Nature Astronomy"
  },
  {
    "title": "Looking for another pot of gold",
    "link": "https://www.nature.com/articles/s41550-026-03030-1",
    "description": "Nature Astronomy, Published online: 13 November 2026; doi:10.1038/s41550-026-03030-1Looking for another pot of gold",
    "abstract": "Nature Astronomy, Published online: 13 November 2026; doi:10.1038/s41550-026-03030-1Looking for another pot of gold",
    "pubDate": "2026-11-13T16:40:45.803753",
    "category": "astro",
    "provider": "nature",
    "source": "Nature Astronomy"
  },
  {
    "title": "This AI ‘mechanic’ can peer inside the black box of other neural networks",
    "link": "https://www.nature.com/articles/d41586-026-03679-8",
    "description": "Nature, Published online: 13 November 2026; doi:10.1038/d41586-026-03679-8Being able to target and debug systems could improve artificial-intelligence safety and utility.",
    "abstract": "Nature, Published online: 13 November 2026; doi:10.1038/d41586-026-03679-8Being able to target and debug systems could improve artificial-intelligence safety and utility.",
    "pubDate": "2026-11-13T15:35:30.527946",
    "category": "bio",
    "provider": "nature",
    "source": "Nature"
  },
  {
    "title": "AI-powered bionic eye breakthrough could help the blind see again",
    "link": "https://www.sciencedaily.com/releases/2026/11/261110042553.htm",
    "description": "Scientists have developed an AI-powered approach that makes experimental bionic vision technology more precise, helping predict the flashes and shapes of light perceived by a blind man with a brain implant. By learning h...",
    "abstract": "Scientists have developed an AI-powered approach that makes experimental bionic vision technology more precise, helping predict the flashes and shapes of light perceived by a blind man with a brain implant. By learning how an individual's brain responds to electrical stimulation, the technology could bring researchers closer to restoring some degree of sight to people with blindness.",
    "pubDate": "Thu, 12 Nov 2026 06:55:55 EST",
    "category": "longevity",
    "provider": "press",
    "source": "ScienceDaily Longevity"
  },
  {
    "title": "Scientists discover a hidden danger of viral infections that vaccines may prevent",
    "link": "https://www.sciencedaily.com/releases/2026/11/261112025531.htm",
    "description": "A new study reveals that viral infections may leave behind hidden damage to the immune system long after symptoms disappear. Researchers found that mice recovering from an acute infection experienced lasting changes to t...",
    "abstract": "A new study reveals that viral infections may leave behind hidden damage to the immune system long after symptoms disappear. Researchers found that mice recovering from an acute infection experienced lasting changes to their spleens and weakened immune responses, potentially leaving them more vulnerable to future threats. Surprisingly, prior vaccination completely prevented these harmful changes in the mouse model.",
    "pubDate": "Fri, 13 Nov 2026 07:55:11 EST",
    "category": "longevity",
    "provider": "press",
    "source": "ScienceDaily Longevity"
  },
  {
    "title": "Dark energy may have flipped from negative to positive 9.5 billion years ago",
    "link": "https://www.sciencedaily.com/releases/2026/11/261111005901.htm",
    "description": "A mysterious force driving the expansion of the Universe may have undergone a dramatic reversal billions of years ago. Scientists exploring an overlooked branch of an alternative gravity theory discovered that dark energ...",
    "abstract": "A mysterious force driving the expansion of the Universe may have undergone a dramatic reversal billions of years ago. Scientists exploring an overlooked branch of an alternative gravity theory discovered that dark energy could have switched from negative to positive roughly 9.5 billion years ago, potentially changing how we understand cosmic history.",
    "pubDate": "Fri, 13 Nov 2026 06:08:34 EST",
    "category": "astro",
    "provider": "press",
    "source": "ScienceDaily Space"
  },
  {
    "title": "The Sun unleashed a monster storm. Earth may have made it worse",
    "link": "https://www.sciencedaily.com/releases/2026/11/261111005905.htm",
    "description": "The massive solar storm that illuminated skies worldwide in May 2024 has uncovered an unexpected twist: Earth's own atmosphere may have helped make the storm so powerful. Satellite measurements revealed that roughly 85% ...",
    "abstract": "The massive solar storm that illuminated skies worldwide in May 2024 has uncovered an unexpected twist: Earth's own atmosphere may have helped make the storm so powerful. Satellite measurements revealed that roughly 85% of the charged particles fueling the disturbance originated from Earth's upper atmosphere rather than the solar wind. Scientists also detected an extraordinary 40% weakening of Earth's magnetic field high above the planet.",
    "pubDate": "Fri, 13 Nov 2026 04:49:36 EST",
    "category": "astro",
    "provider": "press",
    "source": "ScienceDaily Space"
  },
  {
    "title": "Is the climate totally cooked? What the data say",
    "link": "https://www.nature.com/articles/d41586-026-03716-6",
    "description": "Nature, Published online: 13 November 2026; doi:10.1038/d41586-026-03716-6In the first of our new podcast series, a Nature reporter looks for reasons for hope in the face of overwhelming climate anxiety.",
    "abstract": "Nature, Published online: 13 November 2026; doi:10.1038/d41586-026-03716-6In the first of our new podcast series, a Nature reporter looks for reasons for hope in the face of overwhelming climate anxiety.",
    "pubDate": "2026-11-13T14:00:21.950411",
    "category": "bio",
    "provider": "nature",
    "source": "Nature"
  },
  {
    "title": "The aging human brain exhibits reduced hemodynamic and cerebrospinal fluid flow waves during sleep",
    "link": "https://www.nature.com/articles/s43587-026-01270-4",
    "description": "Nature Aging, Published online: 13 November 2026; doi:10.1038/s43587-026-01270-4This work shows that cerebrospinal fluid flow during sleep is impaired in the aging human brain, before the onset of any neurological disord...",
    "abstract": "Nature Aging, Published online: 13 November 2026; doi:10.1038/s43587-026-01270-4This work shows that cerebrospinal fluid flow during sleep is impaired in the aging human brain, before the onset of any neurological disorder, and identifies parallel neural and cerebrovascular mechanisms contributing to this difference.",
    "pubDate": "2026-11-13T12:47:15.970130",
    "category": "longevity",
    "provider": "nature",
    "source": "Nature Aging"
  },
  {
    "title": "Aging disrupts sleep-driven brain fluid flow",
    "link": "https://www.nature.com/articles/s43587-026-01296-8",
    "description": "Nature Aging, Published online: 13 November 2026; doi:10.1038/s43587-026-01296-8We show that cerebrospinal fluid (CSF), the liquid that surrounds and protects the brain, has reduced flow during sleep in the aging human b...",
    "abstract": "Nature Aging, Published online: 13 November 2026; doi:10.1038/s43587-026-01296-8We show that cerebrospinal fluid (CSF), the liquid that surrounds and protects the brain, has reduced flow during sleep in the aging human brain. We identified two mechanisms that contribute to this decline: disrupted sleep and impaired blood vessel function. These findings suggest that age-related reductions in CSF flow can arise through multiple pathways.",
    "pubDate": "2026-11-13T12:47:15.970112",
    "category": "longevity",
    "provider": "nature",
    "source": "Nature Aging"
  },
  {
    "title": "A catalogue of insights from the fourth LIGO–Virgo–KAGRA observing run",
    "link": "https://www.nature.com/articles/s41550-026-03011-4",
    "description": "Nature Astronomy, Published online: 13 November 2026; doi:10.1038/s41550-026-03011-4Gravitational waves have now been detected in their hundreds, allowing access to an ever more diverse population of merging black hole b...",
    "abstract": "Nature Astronomy, Published online: 13 November 2026; doi:10.1038/s41550-026-03011-4Gravitational waves have now been detected in their hundreds, allowing access to an ever more diverse population of merging black hole binaries. This Perspective reviews the discoveries from the fourth observing run of the LIGO–Virgo–KAGRA detectors and their impact across astronomy.",
    "pubDate": "2026-11-13T12:47:15.833838",
    "category": "astro",
    "provider": "nature",
    "source": "Nature Astronomy"
  },
  {
    "title": "Chinese graduate students are now choosing to stay closer to home",
    "link": "https://www.nature.com/articles/d41586-026-03456-7",
    "description": "Nature, Published online: 13 November 2026; doi:10.1038/d41586-026-03456-7Malaysia, Hong Kong and Macau are the new hot destinations for students.",
    "abstract": "Nature, Published online: 13 November 2026; doi:10.1038/d41586-026-03456-7Malaysia, Hong Kong and Macau are the new hot destinations for students.",
    "pubDate": "2026-11-13T12:47:15.795254",
    "category": "bio",
    "provider": "nature",
    "source": "Nature"
  },
  {
    "title": "A unified framework for defining and analyzing spatial niches in spatial omics data analysis",
    "link": "https://www.nature.com/articles/s41588-026-02813-6",
    "description": "Nature Genetics, Published online: 13 November 2026; doi:10.1038/s41588-026-02813-6In this Perspective, Liu and Li clarify how ‘spatial niche’ is used in spatial omics, categorize neighborhoods, domains and biological ec...",
    "abstract": "Nature Genetics, Published online: 13 November 2026; doi:10.1038/s41588-026-02813-6In this Perspective, Liu and Li clarify how ‘spatial niche’ is used in spatial omics, categorize neighborhoods, domains and biological ecosystems as distinct definitions, and provide a decision framework for choosing definitions and analyses.",
    "pubDate": "2026-11-13T11:43:08.426123",
    "category": "genetics",
    "provider": "nature",
    "source": "Nature Genetics"
  },
  {
    "title": "Accept all changes",
    "link": "https://www.nature.com/articles/d41586-026-03516-y",
    "description": "Nature, Published online: 13 November 2026; doi:10.1038/d41586-026-03516-yIt’s the end — or is it?",
    "abstract": "Nature, Published online: 13 November 2026; doi:10.1038/d41586-026-03516-yIt’s the end — or is it?",
    "pubDate": "2026-11-13T11:43:07.234338",
    "category": "bio",
    "provider": "nature",
    "source": "Nature"
  },
  {
    "title": "Helping robots fit into the human workplace",
    "link": "https://news.mit.edu/2026/helping-robots-fit-into-human-workplace-1113",
    "description": "Despite fears about robots replacing humans at work, there are still plenty of things humans can do far better than machines. That’s fine with Robust AI, a startup building robots designed to complement what humans do be...",
    "abstract": "Despite fears about robots replacing humans at work, there are still plenty of things humans can do far better than machines. That’s fine with Robust AI, a startup building robots designed to complement what humans do best.The company’s mobile robot, named Carter, resembles a utility cart on wheels and is designed to fit seamlessly alongside humans in fast-changing warehouse and factory environments. Carter features a force-sensitive handlebar for easy guidance, an AI-powered vision system, and holonomic wheels for instant movement in any direction.As a result, humans can cut Carter off, push and pull it in any direction with one hand, and direct it with gestures or the onboard touch screen.The company’s robots are currently deployed in logistics warehouses and on factory floors, where they help humans while picking or stocking shelves and moving items across facilities autonomously.“In these environments, what really determines success is how the overall system performs,” explains Anthony Jules ’92, SM ’92, who co-founded the company with MIT Professor Emeritus Rodney Brooks. “The robot does some of the work, the people do some of the work, and the backend systems do some of the work. It’s that combination that determines how well your system performs. We believe it’s really important that people have an appropriate level of agency and input so that they’re always moving the system forward.”Collaborative robotsBrooks was a faculty member at MIT from 1984 until 2010 and served as the director of the Computer Science and Artificial Intelligence Laboratory (CSAIL) from 1997 until 2007. While at MIT, he co-founded iRobot, which invented the popular Roomba vacuum and went public in 2005. Later, he co-founded the company Rethink Robotics, which also designed collaborative robots.Jules met Brooks as a graduate student at CSAIL in the 1990s. The two never worked together, but their labs were on the same floor. The pair kept in touch after Jules graduated and co-founded the company Sapient, which went public before being acquired by Publicis in 2015.In 2019, Brooks bumped into Jules at a robotics conference. He told Jules he was thinking of starting a robotics software company, which he compared to a video game engine for training robots. Robust AI was founded later that year.The Covid-19 pandemic caused the founders to shift to creating robots that could autonomously disinfect surfaces, but when it was discovered that Covid-19 was not transmitted via surfaces, they had to pivot again.“That forced us to decide how to use this technology we had been building, which was really about helping robots understand the world more fully,” Jules recalls. “Long story short, I said to Rodney, ‘I have an idea. You’re going to love it and you’re going to hate it. You’re going to love it because it’s solving problems for customers that we’ve been hearing about, and you’re going to hate it because we have to build hardware.”The founders had been interviewing potential customers for years through Robust AI’s early pivots. They finally decided on logistics and manufacturing as the industries to target early on.“When people think about automation in factories, they think about pictures of the 5 percent that are fully automated with $50 to $200 million dollar systems,” says Jules, who now serves as Robust AI’s chief innovation officer. “They don’t think about the vast majority of factories that aren’t automated at all. These factories don’t even have a conveyor belt. They are not going to tear everything out and replace it with a $200 million system.”Robust AI’s robots can be phased into operations as needed and offer several workflows for customers. In one workflow, the robot can guide human workers to specific spaces to retrieve items. In another it can follow humans to important spots for loading. The primary workflows involve Carter robots moving things from one place to another, often in large warehouses or factories, where they say human workers can walk on average 30,000 steps a day.“These are huge spaces, so a person might load the robot with things and then need to bring them to another station, but that could be 400 feet away,” says, Brooks, Robust AI’s chief technology officer. “Now the person can just say ‘done’ and the robot brings it instead. How the robots are integrated into the workspace is entirely up to the customer.”Getting work doneLeila Takayama, Robust AI’s vice president of human robot interaction, recently discovered a peer-reviewed study of robots in hospitals, which were used to do things like gather dishes, move sheets, and transport other equipment. The researchers discovered that, in many hospitals, a large number of robots were turned off and against the walls. The nurses said they broke.“What really happened was the nurses were rushing with a patient on a gurney, and the robot sees them in the hallway and stops dead, and they couldn’t get the gurney around them,” Brooks says. “The robots were getting in the way of nurses’ primary tasks.”Robust AI’s approach to technology development is to understand workers’ primary tasks deeply and build features that accelerate those tasks, whether a human or a robot is doing them.“We let humans do what humans are good at in the physical world, which we’ve had millions of years of evolution to get good at, and have the digital system respond to that and provide us with all the things that it is good at,” Brooks explains.",
    "pubDate": "Fri, 13 Nov 2026 00:00:00 -0500",
    "category": "ai_tech",
    "provider": "press",
    "source": "MIT News AI"
  },
  {
    "title": "New AI “copilot” helps engineers design better structures",
    "link": "https://news.mit.edu/2026/new-ai-copilot-helps-engineers-design-better-structures-1113",
    "description": "The use of algorithms to design structures has led to new parts optimized for ultralight aircraft, high-bandwidth antennas, and F1 racing cars.But the best algorithmic design techniques still require lots of computation ...",
    "abstract": "The use of algorithms to design structures has led to new parts optimized for ultralight aircraft, high-bandwidth antennas, and F1 racing cars.But the best algorithmic design techniques still require lots of computation and time: Users only see the final design after it’s complete, after which they often must start the design process all over again to make changes. That process also makes it harder to trust that the final designs are structurally sound.MIT researchers are making algorithmic designs more collaborative with a system that acts like an AI copilot. As the algorithm is generating the structure, it presents regions to the human designer for feedback.In an open-access Communications Engineering paper describing the system, the researchers showed it led to more easily manufacturable structures with higher buckling loads while adding only 15 seconds to the total design time compared to all-algorithmic approaches.The researchers believe the approach, which uses a design technique known as topology optimization, could make algorithmic design more accessible and manufacturable for a broader class of design engineers.“Right now, the human doesn’t have any agency or control over the design process as it’s playing out,” explains lead author Dat Ha PhD ’26, a recent MIT civil and environmental engineering doctoral student who is now a structural designer at LeMessurier. “For these really complex designs, we wanted to also tap into our brain, which is the most complex machine there is, to solve these design problems in a way that’s more practical to industry.”Joining Ha on the paper are Ferdous Alam, a former MIT postdoc who is now an assistant professor at Georgia Tech; Markus Buehler, the MIT Jerry McAfee (1940) Professor of Engineering; Faez Ahmed, MIT associate professor of mechanical engineering; and senior author Josephine Carstensen, MIT associate professor of civil and environmental engineering.Bringing a human in the loopTopology optimization is one of the most advanced and promising algorithmic design techniques. It uses formal optimization techniques to iteratively fill in the space given for a design in a way that maximally achieves the stated goals. For most applications, the process requires a lot of computation and time. When it’s finally done, the designs can be impractical to build or have other issues the engineer didn’t consider. For instance, some designs might have eight or more beam connections at a single point, which would be difficult to make in the real world.“Engineers are always very skeptical of computer programs, especially if they give you very weird-looking or unexpected designs,” Ha says. “On paper, topology optimization is really powerful and can achieve great, high-performing designs, but its black box nature has made it less widely adopted in industry.”Topology optimization has gotten traction in the automotive and aerospace industries, but it’s been used less to design buildings or bridges, partly because design engineers need to know they can trust the output.“A big limiting factor has been that the design engineer has very little influence over how the design evolves and therefore can’t control undesirable features,” Carstensen explains. “The lack of control and lack of ownership also inhibits its use.”To address those problems, the researchers made topology optimization more collaborative in an approach that Carstensen compares to having a design copilot.Prior attempts at adding human judgment slowed things down dramatically. The researchers’ new system uses machine learning to quickly identify the most likely regions of an algorithmic design that a human would want to change. To train the machine-learning model, the researchers created a synthetic dataset of probable human feedback to thousands of designs that critiqued things like aesthetics, performance criteria, and manufacturability.“We thought if we could create a record of where humans have made changes to these programs, then perhaps there’s a pattern to those choices, which is not very different from other types of machine-learning approaches,” Ha says.Carstensen sees the system as bringing together the best of algorithmic and human design approaches.“The idea is to tap into the brains of the designers and get them to infuse their domain knowledge as the design evolves,” Carstensen says.In demonstrations, the researchers showed their human-in-the-loop approach improved manufacturability and linear buckling load by 39 percent while only modestly increasing the total design time.Right now, the approach only allows users to make structures within identified regions thicker or thinner, but they hope to add other options for modification in future versions.“The hope is that by addressing these hurdles, we open up topology optimization to a much wider audience, not only in industry but also to researchers and students in academia,” Carstensen says.From designs to structuresThe researchers see their approach complementing AI only-approaches to design.“We are arguing there’s room for both,” Carstensen says. “If you are in a discipline that has a lot of computational resources, you can use the other approach. But if you really need the human input, you can use this collaborative approach.”Adding human input also serves to increase trust.“In some settings, the humans need to make the final decisions before advancing the final design,” Carstensen says. “By involving humans, we can get higher-performing designs to the real world to create higher-performing structures. Because it’s not just about designing good artifacts; it’s about creating good artifacts that humans will actually accept and make.”The work was supported, in part, by the MathWorks Engineering Fellowship Fund, TATA Steel,&nbsp;and the MIT Generative AI Impact Consortium.",
    "pubDate": "Fri, 13 Nov 2026 00:00:00 -0500",
    "category": "ai_tech",
    "provider": "press",
    "source": "MIT News AI"
  },
  {
    "title": "Found: a protein that drives ageing without unleashing inflammation",
    "link": "https://www.nature.com/articles/d41586-026-03638-3",
    "description": "Nature, Published online: 12 November 2026; doi:10.1038/d41586-026-03638-3Aged mice engineered to lack granzyme K have improved heart and liver function and less kidney damage.",
    "abstract": "Nature, Published online: 12 November 2026; doi:10.1038/d41586-026-03638-3Aged mice engineered to lack granzyme K have improved heart and liver function and less kidney damage.",
    "pubDate": "2026-11-13T04:45:09.980296",
    "category": "bio",
    "provider": "nature",
    "source": "Nature"
  },
  {
    "title": "NASA’s Perseverance confirms a key ingredient for life hidden in ancient Mars rocks",
    "link": "https://www.sciencedaily.com/releases/2026/11/261111005908.htm",
    "description": "NASA's Perseverance rover has confirmed complex organic carbon just beneath the surface of ancient Martian rocks, raising intriguing questions about the Red Planet's potential to have supported life. The remarkable prese...",
    "abstract": "NASA's Perseverance rover has confirmed complex organic carbon just beneath the surface of ancient Martian rocks, raising intriguing questions about the Red Planet's potential to have supported life. The remarkable preservation of these compounds, along with similar discoveries thousands of miles away, suggests the building blocks of life may once have been widespread across Mars.",
    "pubDate": "Thu, 12 Nov 2026 06:37:06 EST",
    "category": "astro",
    "provider": "press",
    "source": "ScienceDaily Space"
  },
  {
    "title": "Three Lincoln Laboratory technologies receive 2026 R&D 100 Awards",
    "link": "https://news.mit.edu/2026/lincoln-laboratory-technologies-receive-rd-100-awards-1112",
    "description": "Three technologies developed by MIT Lincoln Laboratory are among recipients of 2026 R&amp;D 100 Awards. The awards recognize the 100 most significant innovations that have transitioned to use or been made available for l...",
    "abstract": "Three technologies developed by MIT Lincoln Laboratory are among recipients of 2026 R&amp;D 100 Awards. The awards recognize the 100 most significant innovations that have transitioned to use or been made available for license in the past year.R&amp;D World, an online publication, manages the awards program, which has run annually since 1963. The worldwide competition is judged by an independent panel of science and technology experts and industry professionals.The laboratory's winners overcome obstacles to improving the security and capability of systems. One technology is an operating system designed to protect embedded computers from cyberattacks. Another technology is a platform for integrating superconductor and semiconductor chips in a wafer-scale system for quantum or high-performance computing. The final winner is an algorithm that removes interference 5G base stations incur on co-channel radio frequency (RF) devices.&nbsp;\"These awarded technologies address critical problems in cybersecurity, quantum computing, and communications. We're proud of our dedicated staff who developed and transitioned these technologies for the nation's advantage,\" says Melissa Choi, Lincoln Laboratory director.&nbsp;Since 2010, Lincoln Laboratory has received 111 R&amp;D 100 Awards recognizing the transfer of its unclassified technologies to industry and government. Each year, many technology transitions also occur for classified projects. This&nbsp;transfer of technology&nbsp;is central to the laboratory's role as a Department of War (DoW) federally funded research and development center.Secure-by-design operating systemComputers embedded in deployed systems — such as satellites, drones, or radars — keep missions intact and people safe. The operating systems (OS) inside these embedded computers, however, are prime targets for cyberattacks. They are large, complex, and built on decades of legacy designs predating modern cyber threats. Increasingly, artificial intelligence is helping adversaries exploit OS vulnerabilities.&nbsp;To protect embedded systems, Lincoln Laboratory developed an inherently more secure OS called Magnetite. \"If Windows and Linux are the familiar workhorses of general-purpose computing, Magnetite is built for the different realities of embedded systems, for which real-time performance matters, resources are tight, and system failure has physical consequences,\" says Juliana Furgala, principal investigator in the&nbsp;Secure Resilient Systems and Technology Group.&nbsp;A few components assure Magnetite's security. It is built on top of seL4, a formally verified microkernel (i.e., software core). Formal verification means that mathematical proofs have guaranteed the microkernel's code behaves exactly as intended, eliminating a source of security flaws. On top of this foundation, Magnetite’s OS services — such networking, storage, and communication — are written in Rust. This programming language prevents common memory-corruption bugs that hackers often exploit. Finally, Magnetite configures its services as isolated processes under the principle of \"least privilege.\" This configuration prevents different parts of an embedded system from accessing unnecessary data. If a cyberattack compromises one service, that component can be locked down while critical functions of the system continue running.Free for government use and approved partners, Magnetite is now being integrated into space and flight platforms for the DoW. Looking ahead, the team sees potential to extend the platform to other embedded domains, such as control systems for critical infrastructure. Because Magnetite offers a common, reusable foundation for building specialized mission capabilities, the team is also collaborating with other technical groups across the laboratory to offer Magnetite as an alternative to costly, proprietary operating systems currently in use.In addition to earning an R&amp;D 100 Award, Magnetite was selected as MIT Lincoln Laboratory's Best Invention of 2025.Wafer-scale platform for quantum systemsModern computing systems are increasingly limited not by transistor performance, but by interconnection bottlenecks. Electrical pathways linking densely packed chips are taking up space, slowing data transfer, and generating heat. The problem is especially pronounced in quantum systems, which require bulky coaxial cables to bridge superconducting chips (which must be cryogenically cooled to achieve zero electrical resistance) with room-temperature control electronics.The Quantum Microsystems platform addresses this interconnection challenge, integrating hundreds of superconductor and semiconductor chips into a single, wafer-scale system. The platform combines several innovations. First, an AI decision-tree approach determines the optimal way to route connections between chips across a wafer. After the wafer is tested for defects, a digital lithography process \"draws\" custom wiring layers between chip locations and around defective circuit components to enable the highest yield possible from the wafer. Chips are then connected using microbump (tiny \"bumps\" of conductive material used to connect stacked chips) or bumpless techniques&nbsp;that place them extremely close together; a superconducting fabric extends these connections across the wafer to create a unified computing platform, carrying signals at near light speed. Coaxial cables are replaced with integrated, lithographically defined flexible interconnects, significantly reducing cryogenic wiring overhead and system complexity.&nbsp;The Quantum Microsystems platform is designed to be reworkable, so chiplets can be replaced or upgraded without rebuilding the entire system. The platform enables the design and fabrication of systems ranging from individual and stitched‑reticle architectures to mix‑and‑match multireticle configurations and fully integrated wafer‑scale platforms. The platform's AI engine continuously adapts to process variations and design changes to enable efficient, data-driven microsystem manufacturing.&nbsp;\"By shifting from chip-level scaling to AI-optimized system-level integration, the platform establishes a new paradigm for building ultra-efficient, large-scale computing infrastructure for applications in quantum computing, AI, and high-performance computing,\" says Rabindra Das, principal investigator in the&nbsp;Quantum-Enabled Computation Group. The technology is designed for transition to government and commercial foundries and may be available for licensing and collaborative development through Lincoln Laboratory’s&nbsp;technology transfer process.Algorithm to cancel 5G interference&nbsp;As 5G cellular networks have expanded, so has an unintended source of interference. In certain environments, powerful signals emitting from 5G base stations can encroach into frequency bands used by nearby non-5G RF antennas, burying signals for such systems as military radars, aircraft altimeters, satellite ground stations, or radio telescopes.&nbsp;To cancel this interference, Lincoln Laboratory researchers developed an algorithm that isolates and removes the 5G signal from the affected antenna's signal. Because 5G networks adhere to a published international standard, the canceler can decode the structure of a nearby base station's transmission — and estimate distortion caused by multipath scattering in the environment — well enough to reconstruct a copy of the interfering signal. That reconstructed copy is then subtracted from the incoming data, leaving a clean signal.Unlike traditional interference cancellation approaches like beamforming, the technique does not depend on spatial separation of interfering and desired signals. Moreover, because it removes interference on each individual antenna channel of the receiver, it preserves the antenna resources that may be needed to handle other types of interference, such as jamming.The team validated the algorithm using signals captured over the air from a Nokia 5G base station at Hill Air Force Base. The tests recovered a test radar signal buried by the cellular interference. The signal was restored to within two decibels of its original signal-to-noise ratio, translating to 89 percent preservation of the radar's interference-free detection range.&nbsp;\"While 5G waveforms exhibit complex structure, their generation is governed by global standards that allow our cancellation methodology to generalize across base station radio heads made by a diverse set of vendors,\" says Binoy Kurien, principal investigator in the&nbsp;Tactical Edge Communications Group.&nbsp;The DoW is now evaluating the technology for use on multiple platforms. Because the core structure of the 5G waveform is expected to carry into future cellular generations, this approach may also extend to interference from 6G networks as they emerge.",
    "pubDate": "Thu, 12 Nov 2026 16:15:00 -0500",
    "category": "ai_tech",
    "provider": "press",
    "source": "MIT News AI"
  },
  {
    "title": "Atmospheric O2 reveals a strengthening ocean carbon sink and a stagnant net land sink since 1990",
    "link": "https://www.science.org/doi/abs/10.1126/science.aed9544?af=R",
    "description": "Science, Volume 394, Issue 6825, Page 799-803, November 2026.",
    "abstract": "Science, Volume 394, Issue 6825, Page 799-803, November 2026.",
    "pubDate": "2026-11-12T20:37:27.931015",
    "category": "physics",
    "provider": "science",
    "source": "Science"
  },
  {
    "title": "AI-monitored bioadhesive for sutureless microvascular anastomosis",
    "link": "https://www.science.org/doi/abs/10.1126/science.aed8712?af=R",
    "description": "Science, Volume 394, Issue 6825, Page 779-785, November 2026.",
    "abstract": "Science, Volume 394, Issue 6825, Page 779-785, November 2026.",
    "pubDate": "2026-11-12T20:37:27.931002",
    "category": "physics",
    "provider": "science",
    "source": "Science"
  },
  {
    "title": "Giant elastoresistance in magic-angle twisted bilayer graphene",
    "link": "https://www.science.org/doi/abs/10.1126/science.adz0597?af=R",
    "description": "Science, Volume 394, Issue 6825, Page 768-772, November 2026.",
    "abstract": "Science, Volume 394, Issue 6825, Page 768-772, November 2026.",
    "pubDate": "2026-11-12T20:37:27.930991",
    "category": "physics",
    "provider": "science",
    "source": "Science"
  },
  {
    "title": "Differentiation of stem-like CD4+ T cells modulates early effector responses in colorectal cancer",
    "link": "https://www.science.org/doi/abs/10.1126/science.ady7788?af=R",
    "description": "Science, Volume 394, Issue 6825, November 2026.",
    "abstract": "Science, Volume 394, Issue 6825, November 2026.",
    "pubDate": "2026-11-12T20:37:27.930978",
    "category": "physics",
    "provider": "science",
    "source": "Science"
  },
  {
    "title": "Tales from the Viking dead",
    "link": "https://www.science.org/doi/abs/10.1126/science.ael6608?af=R",
    "description": "Science, Volume 394, Issue 6825, Page 726-726, November 2026.",
    "abstract": "Science, Volume 394, Issue 6825, Page 726-726, November 2026.",
    "pubDate": "2026-11-12T20:37:27.930965",
    "category": "physics",
    "provider": "science",
    "source": "Science"
  },
  {
    "title": "Mysticism meets empiricism",
    "link": "https://www.science.org/doi/abs/10.1126/science.aei8923?af=R",
    "description": "Science, Volume 394, Issue 6825, Page 727-727, November 2026.",
    "abstract": "Science, Volume 394, Issue 6825, Page 727-727, November 2026.",
    "pubDate": "2026-11-12T20:37:27.930943",
    "category": "physics",
    "provider": "science",
    "source": "Science"
  },
  {
    "title": "Record-breaking Ebola outbreak: phone data reconstruct first weeks of spread",
    "link": "https://www.nature.com/articles/d41586-026-03666-z",
    "description": "Nature, Published online: 12 November 2026; doi:10.1038/d41586-026-03666-zThe Bundibugyo virus strain was circulating for weeks before its detection in May, but was missed owing to surveillance failures, testing gaps and...",
    "abstract": "Nature, Published online: 12 November 2026; doi:10.1038/d41586-026-03666-zThe Bundibugyo virus strain was circulating for weeks before its detection in May, but was missed owing to surveillance failures, testing gaps and funding cuts, researchers say.",
    "pubDate": "2026-11-12T19:42:17.282630",
    "category": "bio",
    "provider": "nature",
    "source": "Nature"
  },
  {
    "title": "Who needs sex? Kelp reproduce asexually when no mate is nearby",
    "link": "https://www.nature.com/articles/d41586-026-03665-0",
    "description": "Nature, Published online: 12 November 2026; doi:10.1038/d41586-026-03665-0Insights into the reproductive modes of brown algae could help in the fight to protect them in warming climate.",
    "abstract": "Nature, Published online: 12 November 2026; doi:10.1038/d41586-026-03665-0Insights into the reproductive modes of brown algae could help in the fight to protect them in warming climate.",
    "pubDate": "2026-11-12T19:42:17.282600",
    "category": "bio",
    "provider": "nature",
    "source": "Nature"
  },
  {
    "title": "Animal models illuminate causal mechanisms of social determinants of aging to advance experimental social geroscience",
    "link": "https://www.nature.com/articles/s43587-026-01144-9",
    "description": "Nature Aging, Published online: 12 November 2026; doi:10.1038/s43587-026-01144-9Social gradients in aging are well known, but their biological basis remains unclear. Bartolomucci and colleagues discuss data from animal m...",
    "abstract": "Nature Aging, Published online: 12 November 2026; doi:10.1038/s43587-026-01144-9Social gradients in aging are well known, but their biological basis remains unclear. Bartolomucci and colleagues discuss data from animal models revealing causal links and molecular pathways of social adversity and introduce the principles of experimental social geroscience.",
    "pubDate": "2026-11-12T17:41:47.784449",
    "category": "longevity",
    "provider": "nature",
    "source": "Nature Aging"
  },
  {
    "title": "Environmental health resilience and exposure reduction for healthy aging and longevity",
    "link": "https://www.nature.com/articles/s43587-026-01231-x",
    "description": "Nature Aging, Published online: 12 November 2026; doi:10.1038/s43587-026-01231-xJi et al. define environmental health resilience factors such as green spaces, age-friendly design and climate-resilient infrastructure as m...",
    "abstract": "Nature Aging, Published online: 12 November 2026; doi:10.1038/s43587-026-01231-xJi et al. define environmental health resilience factors such as green spaces, age-friendly design and climate-resilient infrastructure as modifiers of exposure–response relationships, which help to explain divergent aging trajectories and offer a framework to advance healthspan equity.",
    "pubDate": "2026-11-12T17:41:47.784440",
    "category": "longevity",
    "provider": "nature",
    "source": "Nature Aging"
  },
  {
    "title": "To understand how social factors shape aging, we need to measure trajectories rather than states",
    "link": "https://www.nature.com/articles/s43587-026-01205-z",
    "description": "Nature Aging, Published online: 12 November 2026; doi:10.1038/s43587-026-01205-zTo understand how social disadvantage becomes biologically embedded, aging research must move beyond one-time assessments and instead track ...",
    "abstract": "Nature Aging, Published online: 12 November 2026; doi:10.1038/s43587-026-01205-zTo understand how social disadvantage becomes biologically embedded, aging research must move beyond one-time assessments and instead track continuous, harmonized trajectories of health across the life course. Measuring both peak attainment and rates of decline — and pairing these with dynamic social exposures — will reveal when and how inequities shape aging, and where intervention can have the greatest effect.",
    "pubDate": "2026-11-12T17:41:47.784430",
    "category": "longevity",
    "provider": "nature",
    "source": "Nature Aging"
  },
  {
    "title": "Scaling productive aging to mitigate cumulative disadvantage",
    "link": "https://www.nature.com/articles/s43587-026-01174-3",
    "description": "Nature Aging, Published online: 12 November 2026; doi:10.1038/s43587-026-01174-3Productive engagement among older adults — which spans employment, volunteering and family caregiving — functions as a multidimensional driv...",
    "abstract": "Nature Aging, Published online: 12 November 2026; doi:10.1038/s43587-026-01174-3Productive engagement among older adults — which spans employment, volunteering and family caregiving — functions as a multidimensional driver of healthspan, economic stability and social cohesion across individual and societal levels. Here we advocate for a paradigmatic shift from observational research towards intersectional, experimental interventions designed to mitigate cumulative, life-course disadvantages.",
    "pubDate": "2026-11-12T17:41:47.784418",
    "category": "longevity",
    "provider": "nature",
    "source": "Nature Aging"
  },
  {
    "title": "When social determinants of health intersect with crisis, one-size-fits-all humanitarian responses fall short for older people",
    "link": "https://www.nature.com/articles/s43587-026-01266-0",
    "description": "Nature Aging, Published online: 12 November 2026; doi:10.1038/s43587-026-01266-0When social determinants of health intersect with crisis, one-size-fits-all humanitarian responses fall short for older people",
    "abstract": "Nature Aging, Published online: 12 November 2026; doi:10.1038/s43587-026-01266-0When social determinants of health intersect with crisis, one-size-fits-all humanitarian responses fall short for older people",
    "pubDate": "2026-11-12T17:41:47.784405",
    "category": "longevity",
    "provider": "nature",
    "source": "Nature Aging"
  },
  {
    "title": "Social factors shape health as we age",
    "link": "https://www.nature.com/articles/s43587-026-01291-z",
    "description": "Nature Aging, Published online: 12 November 2026; doi:10.1038/s43587-026-01291-zOur knowledge that social factors can influence health is abundant and has shaped research and policy across medicine, public health and soc...",
    "abstract": "Nature Aging, Published online: 12 November 2026; doi:10.1038/s43587-026-01291-zOur knowledge that social factors can influence health is abundant and has shaped research and policy across medicine, public health and society for decades. In this special issue, Nature Aging features a collection of reviews and opinion articles that explore how social factors influence healthy aging across the life course and become biologically embedded.",
    "pubDate": "2026-11-12T17:41:47.784391",
    "category": "longevity",
    "provider": "nature",
    "source": "Nature Aging"
  },
  {
    "title": "Retention of primordial atmospheres through giant impacts",
    "link": "https://www.nature.com/articles/s41550-026-03006-1",
    "description": "Nature Astronomy, Published online: 26 October 2026; doi:10.1038/s41550-026-03006-1Giant impacts help rocky planets retain hydrogen-rich atmospheres because accreted mass increases atmospheric gravitational binding more ...",
    "abstract": "Nature Astronomy, Published online: 26 October 2026; doi:10.1038/s41550-026-03006-1Giant impacts help rocky planets retain hydrogen-rich atmospheres because accreted mass increases atmospheric gravitational binding more than collisional heating drives atmospheric loss. This may explain the bimodal radius distribution of exoplanets.",
    "pubDate": "2026-11-12T17:41:46.497512",
    "category": "astro",
    "provider": "nature",
    "source": "Nature Astronomy"
  },
  {
    "title": "This little brown mushroom is laced with a hallucinogen — and lethal toxins",
    "link": "https://www.nature.com/articles/d41586-026-03639-2",
    "description": "Nature, Published online: 12 November 2026; doi:10.1038/d41586-026-03639-2A Florida fungus might combine the psychedelic compound psilocybin with deadly chemicals to defend itself against hungry animals.",
    "abstract": "Nature, Published online: 12 November 2026; doi:10.1038/d41586-026-03639-2A Florida fungus might combine the psychedelic compound psilocybin with deadly chemicals to defend itself against hungry animals.",
    "pubDate": "2026-11-12T17:41:46.449388",
    "category": "bio",
    "provider": "nature",
    "source": "Nature"
  },
  {
    "title": "Massive atlas of brain region linked to a host of diseases is the most detailed yet",
    "link": "https://www.nature.com/articles/d41586-026-03565-3",
    "description": "Nature, Published online: 12 November 2026; doi:10.1038/d41586-026-03565-3A global team profiled nearly 26 million brain cells from the basal ganglia to build a cross-species reference database that will help to understa...",
    "abstract": "Nature, Published online: 12 November 2026; doi:10.1038/d41586-026-03565-3A global team profiled nearly 26 million brain cells from the basal ganglia to build a cross-species reference database that will help to understand conditions from Parkinson’s disease to addiction.",
    "pubDate": "2026-11-12T16:48:38.095014",
    "category": "bio",
    "provider": "nature",
    "source": "Nature"
  },
  {
    "title": "Author Correction: SLAMF6 as a drug-targetable suppressor of T cell immunity against cancer",
    "link": "https://www.nature.com/articles/s41586-026-11409-3",
    "description": "Nature, Published online: 12 November 2026; doi:10.1038/s41586-026-11409-3Author Correction: SLAMF6 as a drug-targetable suppressor of T cell immunity against cancer",
    "abstract": "Nature, Published online: 12 November 2026; doi:10.1038/s41586-026-11409-3Author Correction: SLAMF6 as a drug-targetable suppressor of T cell immunity against cancer",
    "pubDate": "2026-11-12T14:04:23.689941",
    "category": "bio",
    "provider": "nature",
    "source": "Nature"
  },
  {
    "title": "RSV vaccines slash infections: data show jabs’ staggering success against dangerous virus",
    "link": "https://www.nature.com/articles/d41586-026-03573-3",
    "description": "Nature, Published online: 12 November 2026; doi:10.1038/d41586-026-03573-3Vaccines and monoclonal antibody injections are cutting hospitalizations for the respiratory virus.",
    "abstract": "Nature, Published online: 12 November 2026; doi:10.1038/d41586-026-03573-3Vaccines and monoclonal antibody injections are cutting hospitalizations for the respiratory virus.",
    "pubDate": "2026-11-12T12:49:10.005861",
    "category": "bio",
    "provider": "nature",
    "source": "Nature"
  },
  {
    "title": "Optimal learning of quantum channels in diamond distance",
    "link": "https://www.nature.com/articles/s41567-026-03499-7",
    "description": "Nature Physics, Published online: 12 November 2026; doi:10.1038/s41567-026-03499-7Quantum channels can be used to describe the evolution of quantum states, including both unitary evolution and measurement. Now the optima...",
    "abstract": "Nature Physics, Published online: 12 November 2026; doi:10.1038/s41567-026-03499-7Quantum channels can be used to describe the evolution of quantum states, including both unitary evolution and measurement. Now the optimal number of uses needed to learn an unknown channel to any fixed accuracy has been found.",
    "pubDate": "2026-11-12T11:45:11.660323",
    "category": "physics",
    "provider": "nature",
    "source": "Nature Physics"
  },
  {
    "title": "A long-period transient with a Sun-like companion",
    "link": "https://www.nature.com/articles/s41550-026-03016-z",
    "description": "Nature Astronomy, Published online: 12 November 2026; doi:10.1038/s41550-026-03016-zA new type of long-period radio transient has been discovered, consisting of a white dwarf and a Sun-like star. This system raises quest...",
    "abstract": "Nature Astronomy, Published online: 12 November 2026; doi:10.1038/s41550-026-03016-zA new type of long-period radio transient has been discovered, consisting of a white dwarf and a Sun-like star. This system raises questions about the role of binary interactions and magnetic fields in generating the radio emission.",
    "pubDate": "2026-11-12T11:45:10.616659",
    "category": "astro",
    "provider": "nature",
    "source": "Nature Astronomy"
  },
  {
    "title": "Earth's fiery birth may have created hundreds of oceans' worth of water",
    "link": "https://www.sciencedaily.com/releases/2026/11/261110042549.htm",
    "description": "Earth's water may have been born in the planet's fiery atmosphere rather than delivered by icy comets or asteroids. Scientists discovered that rocky pebbles reacting with hydrogen under extreme heat can produce water in ...",
    "abstract": "Earth's water may have been born in the planet's fiery atmosphere rather than delivered by icy comets or asteroids. Scientists discovered that rocky pebbles reacting with hydrogen under extreme heat can produce water in minutes, potentially generating hundreds of oceans' worth during Earth's formation. The findings suggest that water may be a natural part of how rocky planets form, rather than something that must arrive from space.",
    "pubDate": "Thu, 12 Nov 2026 03:38:42 EST",
    "category": "astro",
    "provider": "press",
    "source": "ScienceDaily Space"
  },
  {
    "title": "New research could lead to faster, trustworthy AI models for climate prediction",
    "link": "https://news.mit.edu/2026/new-research-could-lead-faster-trustworthy-ai-models-climate-prediction-1112",
    "description": "Accurate, up-to-date climate projections are essential for planning decisions that enhance the resilience of power grids, protect public health, maximize agricultural yields, and more.Now, MIT researchers have developed ...",
    "abstract": "Accurate, up-to-date climate projections are essential for planning decisions that enhance the resilience of power grids, protect public health, maximize agricultural yields, and more.Now, MIT researchers have developed a technique that streamlines the production of fast, trustworthy, and adaptable artificial intelligence models for climate prediction.These specialized AI models, known as climate emulators, can rapidly simulate the effects of human activities onto a future climate, predicting impacts on temperatures or sea level, for example.&nbsp;Because emulators run in a matter of seconds, scientists use them to efficiently test thousands of varied climate scenarios. This provides more reliable estimates and can identify unexpected outcomes of regional interventions.The MIT researchers developed a training technique that boosts the performance and adaptability of a climate emulator while using only a fraction of the data typically required. This significantly cuts production time for these practical scientific tools.They show that an emulator trained with a much smaller amount of carefully selected synthetic data accurately predicts outcomes of scenarios it did not see during training, while traditional emulators failed to adapt to new situations.“Climate emulators are especially well-suited for modeling policy-relevant scenarios. By using our method to generate optimized training data for an emulator, we can speed up the production of much more reliable emulators, so we can better trust their outputs for making policy decisions,” says Christoher Womack PhD ’26, who is now a postdoc at ETH Zurich and lead author of a paper on this technique.He is joined on the paper by Shahine Bouabid, a postdoc in the MIT Department of Earth, Atmospheric and Planetary Sciences (EAPS); Andrei Sokolov, a research scientist in MIT’s Center for Sustainability Science and Strategy (CS3); Popat Salunke, a postdoc in CS3; Glenn Flierl, a professor of oceanography in EAPS; Sebastian D. Eastham, an associate professor at Imperial College London; and senior author Noelle E. Selin,&nbsp;a professor in the MIT Institute for Data, Systems, and Society (IDSS) and EAPS, and director of CS3. The research appears this week in the Proceedings of the National Academy of Sciences.&nbsp;Speedier surrogatesClimate scientists typically use earth system models (ESMs) to make long-term projections about how global temperature or precipitation could change in response to varying greenhouse gas emissions.These enormous, physics-based models capture the major components and interactions of the earth’s climate in extreme detail. While powerful, ESMs can take months to run on a cluster of supercomputers — and that’s only to project one possible future climate scenario.&nbsp;Selin and her collaborators design climate emulators, which are fast AI surrogate models that mimic the behavior of full-scale ESMs. Emulators help scientists test many scenarios, make more accurate forecasts, and explore specific pollutants and regional effects.“Climate emulators can run in just a few seconds, so it really expands what we can do in terms of exploring these future climate scenarios,” Womack says.When scientists design a climate emulator, they often train the AI model using a set of six to eight future scenarios based on realistic future trajectories of emissions. They must run each scenario through a full-scale ESM, making these datasets costly and time-consuming to generate.&nbsp;The MIT researchers recently found that using realistic future scenarios as training data can lead to underperforming emulators that fail to predict unfamiliar or novel scenarios.&nbsp;In this work, they developed an algorithm that generates a synthetic dataset of optimized climate scenarios tailored to boost one emulator’s predictive performance.“Our algorithm might generate some weird scenarios which look nothing like a realistic future, but we don’t care so much if the training scenarios are realistic. We are just trying to make the best possible dataset to train an emulator,” Womack says.Importantly, rather than needing to run a full ESM six or eight times to generate training data, a user would only need to run that model once.Tuning the training data&nbsp;The researchers begin by generating an arbitrary climate scenario using a fast and simple climate model. They test how well their emulator can reproduce the results of that ESM, which gives them a measure of error.Because of the programming technique they used to build the training pipeline, they can iteratively update the training data to increase the emulator’s predictive skill. For instance, the algorithm could increase CO2 emissions dramatically in the year 2050 or rapidly decrease methane emissions in 2037.Then the optimization updates the training data until the emulator’s error level reaches a certain threshold.In the end, rather than resembling realistic scenarios in which emissions follow smooth trajectories, the synthetic data contain rapid variations.“By introducing these high-frequency wiggles and oscillations, our data enable the emulator to extract a lot more information about the overall system,” Womack explains.Their training algorithm outputs these emissions scenarios, which they can use to train an emulator that is more accurate and adaptable.“In the future, we are definitely going to see climates and scenarios we haven’t seen before. If we can simulate these different scenarios more robustly, we can provide more reliable information to the stakeholders who need it,” Selin says.For instance, an emulator trained with their technique can capture the effects of local pollutant control policies that reduce one pollutant while other emissions continue rising. The traditional emulators they evaluated failed this test.&nbsp;&nbsp;In the long run, Womack hopes this work improves the usefulness of fast and adaptable climate emulators for policy formulation.&nbsp;“This is such an important piece of the pipeline when it comes to creating useful tools that speak to stakeholder needs. Because the process of training an emulator can takes months or even years, the emulators we have are usually out-of-date. By cutting down that production time, I think this technique will be a game-changer in terms of getting updated tools into the hands of researchers and practitioners,” Selin adds.In the future, the researchers want to test their technique using an emissions scenario generated by a full ESM. They also want to apply it to other types of climate models and explore its effectiveness in broader machine learning and computer vision applications.This research was part of the Bringing Computation to the Climate Challenge (BC3) project and supported by Schmidt Sciences through the MIT Grand Challenges.",
    "pubDate": "Thu, 12 Nov 2026 00:00:00 -0500",
    "category": "ai_tech",
    "provider": "press",
    "source": "MIT News AI"
  },
  {
    "title": "NASA’s Parker Solar Probe discovers a hidden pattern in the Sun’s chaotic magnetic fields",
    "link": "https://www.sciencedaily.com/releases/2026/11/261109205411.htm",
    "description": "NASA’s Parker Solar Probe has revealed a surprising secret hidden within the chaos of space: turbulent magnetic fields reverse their direction of rotation when examined at extremely small scales. The discovery exposes an...",
    "abstract": "NASA’s Parker Solar Probe has revealed a surprising secret hidden within the chaos of space: turbulent magnetic fields reverse their direction of rotation when examined at extremely small scales. The discovery exposes an unexpected pattern in solar wind turbulence that could help scientists better understand solar activity and predict geomagnetic storms.",
    "pubDate": "Wed, 11 Nov 2026 20:45:09 EST",
    "category": "astro",
    "provider": "press",
    "source": "ScienceDaily Space"
  },
  {
    "title": "A massive new simulation reveals how the universe emerged from darkness",
    "link": "https://www.sciencedaily.com/releases/2026/11/261110042534.htm",
    "description": "A groundbreaking new supercomputer simulation is revealing how the universe escaped its cosmic dark age and transformed into a cosmos filled with stars and galaxies. Called Lumina, it recreates 2 billion years of early c...",
    "abstract": "A groundbreaking new supercomputer simulation is revealing how the universe escaped its cosmic dark age and transformed into a cosmos filled with stars and galaxies. Called Lumina, it recreates 2 billion years of early cosmic history across a region 1.6 billion light-years wide, capturing extraordinary details that previous simulations could not.",
    "pubDate": "Wed, 11 Nov 2026 23:07:24 EST",
    "category": "astro",
    "provider": "press",
    "source": "ScienceDaily Space"
  },
  {
    "title": "Rattlesnakes have personalities too — to venomous effect",
    "link": "https://www.nature.com/articles/d41586-026-03536-8",
    "description": "Nature, Published online: 11 November 2026; doi:10.1038/d41586-026-03536-8A snake’s defensiveness might affect how much venom it produces in a laboratory test.",
    "abstract": "Nature, Published online: 11 November 2026; doi:10.1038/d41586-026-03536-8A snake’s defensiveness might affect how much venom it produces in a laboratory test.",
    "pubDate": "2026-11-11T21:19:31.561582",
    "category": "bio",
    "provider": "nature",
    "source": "Nature"
  },
  {
    "title": "Too dry for cacti: extreme droughts could push iconic species to extinction",
    "link": "https://www.nature.com/articles/d41586-026-03671-2",
    "description": "Nature, Published online: 11 November 2026; doi:10.1038/d41586-026-03671-2Analysis reveals these plants face severe habitat loss across the Americas — plus, researchers test a new way to diagnose obesity.",
    "abstract": "Nature, Published online: 11 November 2026; doi:10.1038/d41586-026-03671-2Analysis reveals these plants face severe habitat loss across the Americas — plus, researchers test a new way to diagnose obesity.",
    "pubDate": "2026-11-11T17:44:48.631613",
    "category": "bio",
    "provider": "nature",
    "source": "Nature"
  },
  {
    "title": "Salty grains in Saturn’s outermost ring formed from the slow freeze of plumes from the moon Enceladus",
    "link": "https://www.nature.com/articles/d41586-026-03489-y",
    "description": "Nature, Published online: 11 November 2026; doi:10.1038/d41586-026-03489-yOne of Saturn’s rings consists of a diverse population of icy and rocky grains, each with a distinct composition. How this came about might now ha...",
    "abstract": "Nature, Published online: 11 November 2026; doi:10.1038/d41586-026-03489-yOne of Saturn’s rings consists of a diverse population of icy and rocky grains, each with a distinct composition. How this came about might now have an explanation.",
    "pubDate": "2026-11-11T16:41:18.706914",
    "category": "bio",
    "provider": "nature",
    "source": "Nature"
  }
];
