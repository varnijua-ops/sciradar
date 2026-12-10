window.NOTICIAS_AUTO = [
  {
    "title": "An AI sensor can tell from thin air when someone is taking an antidepressant",
    "link": "https://news.mit.edu/2026/ai-sensor-can-tell-when-someone-takes-an-antidepressant-1209",
    "description": "Taking a pill each day sounds simple. For someone living with depression, it can be anything but. The illness can drain motivation, disrupt memory, and make everyday routines difficult — including the routine intended to...",
    "abstract": "Taking a pill each day sounds simple. For someone living with depression, it can be anything but. The illness can drain motivation, disrupt memory, and make everyday routines difficult — including the routine intended to help them recover.Roughly half of people with major depression are no longer taking their medication as prescribed within six months of starting. Some struggle with side effects; others feel better and question whether treatment is still necessary. Stopping prematurely can increase the risk of relapse, and a severe return of depression can bring debilitating symptoms and even suicidal thoughts. Yet recognizing a lapse often depends on patients remembering and reporting the very routine they are struggling to maintain.Now researchers at MIT’s Computer Science and Artificial Intelligence Laboratory (CSAIL) have developed an AI model that could help close that gap. In an open-access paper published Dec. 1 in Nature Biomedical Engineering, they report that their system can detect signs of antidepressant use from breathing during sleep, which could help clinicians recognize changes in treatment without adding another task to a patient’s day. Breathing is recorded by a contactless sensor that sits in the bedroom, using wireless signals to monitor breathing during sleep. The patient doesn't have to log anything, open an app, or remember to do anything at all.Breathing through the brainThe new approach builds on a well-known observation: Antidepressants change how people sleep, including their patterns of brain activity and when they enter rapid eye movement (REM), the dream-heavy stage of sleep. Those changes are usually measured with EEG, which records brain activity through electrodes on the scalp — impractical to wear at home night after night. So the team trained its model to do something more ambitious: reconstruct patterns of brain activity from breathing alone.&nbsp;During training, the model was given breathing and EEG recordings collected at the same time, and it learned to predict brain activity from breathing. The researchers then trained a second component to use what the model had learned to detect antidepressant use. Once trained, the model needs nothing but breathing, which the contactless sensor captures by tracking the subtle rise and fall of a person's chest using radio waves.&nbsp;The researchers then put the model to the test, examining whether breathing alone could reveal changes in antidepressant use. In the team's in-home dataset, where some participants were monitored nightly for a year or more, the model tracked real changes in treatment over time.&nbsp;“We ran the model on every single night and could see a very clear trend,” says Ali Mirzazadeh, MIT PhD student in electrical engineering and computer science, CSAIL affiliate, and lead author on the project. “Someone starting an antidepressant went from low to high model score. Someone stopping showed a gradual taper. Someone who wasn't taking their medication consistently rose and fell. For one participant with detailed dosing records, about four consecutive nights of data were enough to reliably detect a change in dose.”&nbsp;The team tested the model on 62,606 nights of sleep from 20,552 people across six datasets, including about 1,800 people taking antidepressants. Shown two nights of sleep, one with antidepressant use and one without, the model correctly tells them apart about 84 percent of the time. On a separate dataset it never saw during training, that figure rose to 87 percent.Performance was strongest for the most widely prescribed antidepressants. For selective serotonin reuptake inhibitors (SSRIs) such as sertraline and fluoxetine, it was around 90 percent, and for serotonin and norepinephrine reuptake inhibitors (SNRIs) such as venlafaxine, around 95 percent. It was lower for older tricyclic antidepressants, and lowest for atypical drugs like bupropion. Those drugs work through different mechanisms and were less common in the data.The team also ran a series of checks to make sure the model was detecting antidepressants specifically, not something that tends to travel with them. It wasn't fooled by other psychiatric medications such as benzodiazepines, antipsychotics, or anticonvulsants, or by sleep apnea, body weight, or depression itself. The signal also grew stronger as doses increased, suggesting the model is picking up the drug's actual effect on the body rather than simply flagging that a prescription exists.Following treatment at homeToday, adherence monitoring mostly comes down to asking patients. The alternatives each have drawbacks. Pill counts and pharmacy refill records show that medication was picked up, not that it was taken. Smart pill bottles only record that a lid was opened. Blood tests and brain imaging can confirm a drug is present, but they’re costly, and mean lots of clinic visits.&nbsp;“Right now, you ask the patient, or in the best case you use a pillbox that counts how many times it's been opened,” says Mirzazadeh. “Those are all proxies, and they each have their own set of problems.”So what can we do with this information, exactly? The researchers see two near-term uses. In clinical care, a psychiatrist could get an early signal that a patient might have stopped their medication, prompting potential intervention before a relapse. In clinical trials, where patients who quietly stop taking a drug can make it look less effective than it is, the tool could provide an objective check on who is actually taking it.Mirzazadeh also points to a longer-term possibility. Finding the right antidepressant often involves months of trial and error, because it takes weeks to tell whether a drug is working. A future version that could help gauge how strongly a medication is affecting someone might shorten that process. That would require further study.The researchers note that this study was retrospective, drawing on existing sleep data, and that medication use in those datasets was largely self-reported.&nbsp;“To claim a causal relationship, it needs a prospective study,” Mirzazadeh says.&nbsp;The team also stresses that because the system infers sensitive health information, it should be used only with patients' explicit informed consent, as a supporting signal for a conversation with their doctor or pharmacist, and with safeguards against misuse.“Sleep offers a window into how our bodies respond to disease and treatment. Our goal is to turn that information into useful health measurements that can be collected at home, without adding another task to a patient’s day,” says Dina Katabi, the Thuan (1990) and Nicole Pham Professor in the MIT Department of Electrical Engineering and Computer Science, CSAIL principal investigator, and senior author on the paper.“Unfortunately, while there have been many efforts to improve antidepressant adherence, they have tended to require more expensive or intrusive strategies,” says Roy Perlis, associate chief for research in the Department of Psychiatry and director of the Center for Quantitative Health at Massachusetts General Hospital (MGH), who wasn’t involved in the research. “This study cleverly uses consumer fitness technology to estimate whether people are taking antidepressants. While not ready for real-world application, it shows the potential promise of standard machine learning methods applied to passive sensors to improve health.”“In psychiatry, we often lack objective information about our patients' medication usage and experience. Measuring blood levels of psychotropic medications is invasive, costly, and not always available,” adds Dost Öngür, a physician at Mass General Brigham, who also wasn't involved in the paper. “The new publication by Mirzazadeh and colleagues addresses this challenge using noninvasive and easily implemented technology which provides a powerful biomarker of medication effects. It opens up opportunities for future research on tracking medication adherence and effects and ultimately for routine use in clinical psychiatry.”Mirzazadeh and Katabi wrote the paper with two MIT CSAIL colleagues: PhD students Kaiwen Zha SM ’22 and Chao Li SM ’24. Their co-authors are Simon Cadavid, an engineer at The Aerospace Corp. and former CSAIL visiting researcher; Sultan Alzahrani and Manar Alawajy, scientists at King Abdulaziz City Science and Technology (KACST) in Saudi Arabia; Joshua Korzenik, a physician at Mass General Brigham; Kreshnik Hoti, a physician at the University of Prishtina in Kosovo; Charles Reynolds, a physician at the University of Pittsburgh; and David Mischoulon, John Winkelman, and Maurizio Fava, who are MGH clinicians and Harvard Medical School professors.The work was supported by Panasonic, KACST, and Wistron.",
    "pubDate": "Wed, 09 Dec 2026 11:25:00 -0500",
    "category": "ai_tech",
    "provider": "press",
    "source": "MIT News AI"
  },
  {
    "title": "Tackling society’s biggest challenges with interdisciplinary expertise",
    "link": "https://news.mit.edu/2026/tackling-biggest-challenges-with-interdisciplinary-expertise-1209",
    "description": "Since admitting its first cohort of students in 2016, MIT's&nbsp;PhD Program in Social and Engineering Systems (SES), launched by the&nbsp;Institute for Data, Systems, and Society (IDSS), has developed a community of stu...",
    "abstract": "Since admitting its first cohort of students in 2016, MIT's&nbsp;PhD Program in Social and Engineering Systems (SES), launched by the&nbsp;Institute for Data, Systems, and Society (IDSS), has developed a community of students and alumni dedicated to tackling society’s biggest challenges with interdisciplinary expertise. The program currently comprises 52 students and 38 alumni.“The biggest problems don’t fall squarely under only engineering, or under only the social sciences. To really address these problems, you need to apply statistics and data science, along with other disciplines,” said Fotini Christia, IDSS director and Ford International Professor of Social Sciences in the MIT Department of Political Science. “In the past 10 years, we’ve seen the world start to catch up with SES’s vision, and I think there’s no moment better than this one to signal that this is exactly the way to approach important questions.”In October, SES celebrated its 10th anniversary with a daylong symposium featuring insights from program leaders, panel discussions of students and alumni, and a keynote presentation from Paolo Bertolotti PhD ’22, CEO and co-founder of ModernFi.Building a culture and a communityFrom the beginning, the mission of IDSS (which began in 2015) has focused on addressing complex societal problems using techniques from data analytics, information and decision systems, and social sciences. A key component of this effort is working across traditionally siloed disciplines and developing researchers who have equal levels of expertise in the areas of data science and statistics, as well as the social sciences — integrated with a depth of knowledge in their specific research domains.&nbsp;“In conceiving the academic programs for IDSS, we were very deliberate about nurturing ‘trilingual’ students,” said&nbsp;Munther Dahleh, founding director of IDSS and the William A. Coolidge Professor, Electrical Engineering and Computer Science at MIT. “In addition to being experts in statistics and information sciences, they would need a deep understanding of social and institutional behavior, alongside expertise in their chosen research domains. It was clear that the nervous system of this mission was going to be the students. Building the doctoral program was not just about bringing people together, but also about developing a culture, a language, and a way of thinking about problems.”The IDSS community, including SES students, became engaged in a number of critical problems that emerged over the 10 years since the program’s launch. In 2020, IDSS researchers developed&nbsp;an online modeling tool that helped organizations quickly perform a detailed cost analysis to inform their Covid-19 testing plans.A key aspect of funding this community of students is the&nbsp;Michael Hammer Fellowship Fund, established in 2017 by Phyllis Thurm Hammer and the Hammer family, in memory of Michael M. Hammer ’68, SM ’70, PhD ’73. There are now 47 Hammer Fellows, including 39 doctoral students and alumni and eight postdocs. Nearly half of SES students are Hammer Fellows.“Without the flexibility that this fellowship provided,” said Erin Walk PhD&nbsp;’24, “I would not have been able to pursue the interdisciplinary work which became the focus of my PhD ... I work in the intersection of political science and computation, focusing on understanding U.S. political polarization through analysis of social media and other large data sources. Given the different funding models across MIT departments, interdisciplinary research can present logistical challenges in funding, and fellowships such as the Hammer Fellowship are critical in bridging that gap and enabling students to collaborate across departments.”SES research in actionResearch by SES students spans a wide variety of fields and applications, including climate, health, automation and robotics, technology policy, transportation, social networks and communications, and more. Nearly half of current SES alumni work in industry, and approximately a quarter of alumni are in tenure-track faculty roles. Throughout the SES10 symposium, panels discussed research across several different domains — providing perspectives from both industry and academia.The “Emerging Research” panel, moderated by&nbsp;Gioele Zardini, assistant professor in the MIT Department of Civil and Environmental Engineering, included&nbsp;Abdullah Almaatouq,&nbsp;Navid Azizan, and&nbsp;Cathy Wu (all MIT faculty), and&nbsp;Manxi Wu of the University of California at Berkeley. Panelists discussed research across domains — including the overarching challenge of trying to optimize real systems in a scalable, feasible way, as well as how their own research has evolved.\"I watched my colleagues spend years formulating problems and designing custom algorithms to solve them. It took a long time to get to the insight. Often, they had to simplify the problem until it was no longer quite the one they wanted to solve,” said Cathy Wu. “After developing an algorithm, they would add back some of those complications. The whole process could take years or decades, and it did not seem scalable. I call this ‘the long tail of optimization’ in transportation. I see it in energy systems, too, and in other systems that people model mathematically. That inspired me to look for a more streamlined, automatic approach, and coincided with renewed interest in reinforcement learning.\"Alexandre Jacquillat, associate professor in the MIT Sloan School of Management, moderated a panel on “Data-driven Decision Making,” including&nbsp;Hussein Mozannar of Microsoft AI,&nbsp;Elijah Pivo of MIT Sloan,&nbsp;Yunzong Xu of the University of Illinois at Urbana-Champaign, and&nbsp;Peter Zhang of Carnegie Mellon University and Heinz College.Pivo had previously worked at a robotics company and now works to create a faster simulation algorithm to help decision-making for organ transplantation policies.“The keys are choosing which metrics are important, and making those metrics as intuitive as possible,” said Pivo.All emphasized the value of their experiences at SES in helping them to better understand the role of humans in a system, and to integrate this understanding with technical expertise to better identify and tackle real problems.“It’s critical to know how to formulate a problem, to represent it in a rigorous format,” said&nbsp;Zhang. “It’s also important, from the beginning, to have problem-driven thinking, seeking out the most important real-world problems.”Going forward in the age of AIThe 10 years since the beginning of the SES program have been filled with advances in AI that have irrevocably changed the landscape of how systems are researched and deployed.&nbsp;Manish Raghavan, assistant professor at MIT Sloan, moderated a panel focusing on AI, including&nbsp;Jessy Xinyi Han of the Broad Institute of MIT and Harvard,&nbsp;Manon Revel of Google DeepMind,&nbsp;Michelle Vaccaro&nbsp;of Harvard Business School, and&nbsp;Cate Heine of AI Security Institute. Panelists provided perspectives on the inherent opportunities, balancing the increased productivity offered by AI (such as lessening the need to write and debug code) with important considerations.“Humans have a key role in asking the right questions, and defining a clear goal,” said Han. “There is a convenience that can be offered by AI, but also a consciousness that humans bring, in that we are responsible for the choices. Humans need to understand what AI can and cannot do, interpret the data, and make sure the technology is not causing harm.”SES graduate and co-founder of ModernFi Paolo Bertolotti presented a keynote about entrepreneurship and AI. His strong background in economics, combined with looking through the lens of complex societal problems, ultimately led him to form ModernFi, a financial technology company offering deposit networks owned by banking institutions of all sizes. Small and mid-sized banks — relied upon by many individuals and small businesses nationwide — can greatly benefit from new tools to manage and grow their funding.He discussed the need for strong foundations in both technology and social science, as advances and discoveries in technology will only increase, and societal challenges require more than just technological understanding.“We all choose a path, whether it is industry, academia, or entrepreneurship,” said Bertolotti. “Whatever path you choose, all of us within SES are looking to drive impact and make a positive contribution.”",
    "pubDate": "Wed, 09 Dec 2026 17:15:00 -0500",
    "category": "ai_tech",
    "provider": "press",
    "source": "MIT News AI"
  },
  {
    "title": "These are the top wild creatures living in people’s homes",
    "link": "https://www.nature.com/articles/d41586-026-03996-y",
    "description": "Nature, Published online: 09 December 2026; doi:10.1038/d41586-026-03996-yVolunteer scientists in Canada and the United States recorded thousands of species, including insects, arachnids and even an alligator.",
    "abstract": "Nature, Published online: 09 December 2026; doi:10.1038/d41586-026-03996-yVolunteer scientists in Canada and the United States recorded thousands of species, including insects, arachnids and even an alligator.",
    "pubDate": "2026-12-10T04:51:34.103037",
    "category": "bio",
    "provider": "nature",
    "source": "Nature"
  },
  {
    "title": "Ancient DNA traces the origins of European dog breeds",
    "link": "https://www.nature.com/articles/d41586-026-03619-6",
    "description": "Nature, Published online: 09 December 2026; doi:10.1038/d41586-026-03619-6An ancient-DNA study of dog remains in Europe from the past 4,000 years begins to identify the dog populations that were genetic precursors of mod...",
    "abstract": "Nature, Published online: 09 December 2026; doi:10.1038/d41586-026-03619-6An ancient-DNA study of dog remains in Europe from the past 4,000 years begins to identify the dog populations that were genetic precursors of modern breeds.",
    "pubDate": "2026-12-10T04:51:34.103026",
    "category": "bio",
    "provider": "nature",
    "source": "Nature"
  },
  {
    "title": "Humanoid robots have achieved a surgical first — what comes next?",
    "link": "https://www.nature.com/articles/d41586-026-03786-6",
    "description": "Nature, Published online: 09 December 2026; doi:10.1038/d41586-026-03786-6With the technology for remote-controlled surgery developing quickly, Lucas Liang considers its future uses.",
    "abstract": "Nature, Published online: 09 December 2026; doi:10.1038/d41586-026-03786-6With the technology for remote-controlled surgery developing quickly, Lucas Liang considers its future uses.",
    "pubDate": "2026-12-10T04:51:34.103015",
    "category": "bio",
    "provider": "nature",
    "source": "Nature"
  },
  {
    "title": "Cut marks and a smashed skull reveal evidence of ancient elephant butchery",
    "link": "https://www.nature.com/articles/d41586-026-04029-4",
    "description": "Nature, Published online: 09 December 2026; doi:10.1038/d41586-026-04029-4Discovery of 2.6-million-year-old elephant remains provides new insights into the behaviour of our early relatives — plus, mapping the Milky Way’s...",
    "abstract": "Nature, Published online: 09 December 2026; doi:10.1038/d41586-026-04029-4Discovery of 2.6-million-year-old elephant remains provides new insights into the behaviour of our early relatives — plus, mapping the Milky Way’s massive ‘superbubbles’.",
    "pubDate": "2026-12-10T04:51:34.102969",
    "category": "bio",
    "provider": "nature",
    "source": "Nature"
  },
  {
    "title": "Designing deep-learning models that require less memory and power when deployed",
    "link": "https://news.mit.edu/2026/designing-deep-learning-models-require-less-memory-power-when-deployed-1209",
    "description": "When creating deep-learning models, engineers are often forced to use certain model designs because they are easier to train — even if the model, once deployed, is less efficient or less interpretable (meaning its reason...",
    "abstract": "When creating deep-learning models, engineers are often forced to use certain model designs because they are easier to train — even if the model, once deployed, is less efficient or less interpretable (meaning its reasoning is difficult for a human to discern).A new AI training method can eliminate this constraint. Developed by researchers at MIT and other organizations, it enables engineers to transfer one deep-learning model architecture over to another that’s better-suited or more efficient for deployment, while preserving the performance of the original model.For instance, ingestible health monitors don’t typically have enough computational power or battery capacity to deploy deep-learning models locally for analyzing incoming patient data. This forces devices to transmit sensitive health information to a cloud server, raising privacy concerns and causing latency that slows the flow of data that may indicate early symptoms.&nbsp;The new training method could allow engineers to match the analytical performance of a massive deep-learning model with a smaller, faster, more efficient model that can be directly deployed on the medical device.&nbsp;The technique uses the original deep-learning architecture as a guide. For instance, it might replace the complex inner workings of a transformer model, like those that power Claude and Gemini, with a simpler neural network architecture. This method can also convert the guide architecture into a model that is optimized for a certain piece of hardware, like an industrial sensor or wearable device, or one that is more interpretable for a high-stakes application where it is important for users to understand how the model made its decisions.Interestingly, the researchers found this guide architecture doesn’t even need to be trained for the new model’s task to impart performance benefits.Using this technique, engineers could reduce the amount of time, money, and electricity required for AI training while developing models that are more suitable for their intended tasks.“We wanted to reduce the tradeoffs that people must make between their desires for efficiency and transparency, and the ultimate goal of performance. There are AI network designs we abandoned in the past that have some features we want with regards to efficiency and transparency,” says Vighnesh Subramaniam, an electrical engineering and computer science (EECS) graduate student at MIT and lead author of a paper describing this technique. “Rather than trying to keep building new hardware, why not dust off these network designs from the past?”Subramaniam is joined on the paper by Colin Conwell, a former postdoc at Johns Hopkins University who is now a research scientist at the AI research lab After Thought; Boris Katz, a principal research scientist in the Computer Science and Artificial Intelligence Laboratory (CSAIL) at MIT; Andrei Barbu, a former CSAIL research scientist who is now a principal research scientist at Amazon; and senior author Brian Cheung, an assistant professor at the University of California at San Francisco. The research will be presented at the Conference on Neural Information Processing Systems.Transforming transformersNeural networks are AI models built from interconnected layers of nodes, or neurons, that process input data. A transformer is a neural network architecture that forms the backbone of popular deep-learning systems, from personal AI assistants to language translation tools.&nbsp;While transformers excel at performing complex tasks, this network architecture requires massive amounts of memory and power to train and deploy.Prior AI architectures used less-complex computations, making them more efficient to deploy. But they were more difficult to train than transformers and couldn’t match their performance, Subramaniam explains.But recent research (led, in part, by MIT Associate Professor Phillip Isola and his collaborators) shows that radically different AI architectures seem to learn similar internal representations, which is how they convert and process input data.&nbsp;Inspired by this idea, the researchers sought to develop a method that would incrementally transfer a guide network’s internal components to a smaller target network that could be deployed more efficiently.The researchers named their method Network of Theseus (NoT) after the “Ship of Theseus,” a philosophical thought experiment that asks: If the rotting planks in the Greek hero Theseus’ old ship are incrementally replaced one at a time, is it still the same ship?“Neural networks are very similar to boats in the sense that you have components, or parts, and you can replace them one at a time. But to do that replacement, we had to figure out the best way to make sure the target network doesn’t deviate from the transformer’s internal computations,” Subramaniam says.Using NoT, an engineer starts with a guide network, which may be a powerful transformer architecture that is easy to train. Then they transfer the guide’s inner workings to a target network by replacing its layers one at a time.To ensure the transfer maintains performance, the researchers use metrics that determine the similarity between representations in each pair of layers. They train the target to learn these representations by maximizing the similarity metric.In the end, NoT yields a new AI network that has inherited the guide network’s internal workings for processing data. The engineer can then fine tune the target network with data for their use case.“With Theseus, the target network is much more flexible than it was before. We can improve things dramatically, both in terms of fine tuning downstream on your data, and also with your ability to deploy efficiently on those data,” Subramaniam says.A task-agnostic approachInterestingly, the researchers found the guide network doesn’t need to be trained for the task the target network is intended to perform. Engineers can randomly generate a guide network, convert it to a new architecture, and see nearly the same performance.“We are still trying to get to the bottom of why this is true. But what is exciting about that finding is that you don’t need to know anything about the task your target model is going to do to reap the benefits,” Subramaniam says.This eliminates the need for engineers to spend a great deal of time and money training a transformer so they can apply the NoT method to a target architecture.When tested, NoT boosted performance of target networks by about 22 percent compared to randomly replacing the layers. With NoT, smaller networks matched the performance of transformers and complex image processing architectures called convolutional neural networks.“Computational efficiency is one benefit of our method, but we are also demonstrating that we can fundamentally change the types of computations a neural network performs. This is particularly exciting because it allows us to revisit architectures that the research community may have abandoned because they were difficult to train, rather than because they were inherently incapable,” Subramaniam says.In the future, the researchers plan to expand NoT training to more architectures and enhance the replacement process to improve the performance of the target model. They also want to run experiments with NoT on real edge devices.This research was funded, in part, by the U.S. Defense Advanced Research Projects Agency (DARPA), the National Science Foundation (NSF), the MIT-IBM Computing Research Lab, the U.S. Air Force Artificial Intelligence Accelerators, and the U.S. Air Force Office of Scientific Research.",
    "pubDate": "Wed, 09 Dec 2026 00:00:00 -0500",
    "category": "ai_tech",
    "provider": "press",
    "source": "MIT News AI"
  },
  {
    "title": "A better way to identify unknown molecules",
    "link": "https://news.mit.edu/2026/better-way-to-identify-unknown-molecules-1209",
    "description": "A new deep-learning model enables scientists to identify unknown chemical compounds, novel clinical biomarkers, or environmental pollutants with greater accuracy than current methods.Developed by researchers at MIT and e...",
    "abstract": "A new deep-learning model enables scientists to identify unknown chemical compounds, novel clinical biomarkers, or environmental pollutants with greater accuracy than current methods.Developed by researchers at MIT and elsewhere, the model simulates the way a molecule might break apart, to help scientists reverse-engineer a mystery molecule’s structure.It simulates part of the process of tandem mass spectrometry, an experimental technique that smashes an unknown molecule into smaller pieces and measures the fragments. Scientists compare these fragments to reference data to identify molecules.&nbsp;But most fragmentation patterns don’t have close matches in reference libraries, so researchers use computational prediction to narrow down the possibilities.&nbsp;This new AI model has built-in knowledge of physical and chemical processes. When given a molecule’s structure, it can more accurately predict how a molecule would fragment than other models, measure its pieces, and rank the most likely candidate molecules.When tested, it identified unknown molecules in its top 10 predictions&nbsp;with up to 92 percent accuracy and outperformed existing methods. The researchers demonstrated the model’s capabilities in several case studies, including identifying biomarkers for depression and pinpointing a novel product&nbsp;that forms when a pesticide breaks down in water.In the future, this model could be integrated into end-to-end computational systems that can accelerate the discovery of unknown molecules for applications like environmental monitoring or drug development. Researchers would use a mass spectrometer to determine the structure of a molecule within a sample, and then the model would identify it.“We still don’t know what most small molecules are that form the majority of components inside the human body. The advances we’ve taken here are part of a bigger path to improve measurement science so we can map as many of these unknown small molecules as possible,” says Connor Coley, the Warren K. Lewis Associate Professor with shared appointments in the departments of Chemical Engineering and Electrical Engineering and Computer Science and the MIT Schwarzman College of Computing, and senior author of a paper on the new model.He is joined on the paper by lead author Runzhong Wang, an MIT postdoc;&nbsp;Desirée Plata, the School of Engineering Distinguished Climate and Energy Professor and associate dean of engineering; Clary Clish, senior&nbsp;director of the Metabolomics Platform at the Broad Institute of MIT and Harvard; and others at MIT, Northeastern University, ETH Zurich, and the University of California at Riverside. The research appears today in Nature Methods.Piecing fragments togetherIn analytical chemistry, scientists seek to understand the chemical makeup of a sample. For instance, they might want to identify disease biomarkers in a patient’s blood or measure trace pollutants in groundwater.&nbsp;Tandem mass spectrometry is an analytical technique that smashes the molecules in the complex sample into smaller pieces and measures the mass and abundance of the fragments. This gives scientists clues as to what molecules might be present.&nbsp;They try to reconstruct the chemical structure from those fragments to identify unknown molecules.But it’s not a straightforward process. It’s as if someone made a ceramic figure, smashed it with a hammer, threw away some of the pieces, and asked you to look at what’s left and guess what the figure was.&nbsp;“We have this imperfect observability of the fragments. We don’t see everything, so we have to reconstruct everything in the sample as best we can,” Coley says.&nbsp;Researchers can try to compare those fragments to data in reference libraries, but this is difficult due to instrumental variability, messy data, and the fact that most molecules are missing from libraries.&nbsp; &nbsp;Scientists use machine learning to help. They develop simulation models that learn to predict the fragmentation pattern from a molecular structure, mimicking what happens in a tandem mass spectrometer.&nbsp;In this way, they can generate fragmentation patterns for candidate molecules that may not exist in reference libraries. They match these simulations with experimental data to narrow down the set of potential molecules.The researchers previously built a model for this task called ICEBERG, which stands for Inferring Collision-induced-dissociation by Estimating Breakage Events and Reconstructing their Graphs.&nbsp;In this paper, they took that work a step further by developing a new deep-learning model called ICEBERG 2.0 that can simulate these fragmentation patterns much more accurately for molecular structures it didn’t see during training.“Our deep-learning architecture reflects some of the key physical characteristics of how these molecular fragmentation patterns happen in the real world, which helps improve its accuracy and generalizability in this data-scarce regime,” Wang says.A revamped approachThe researchers made several technical improvements that boosted the performance of ICEBERG 2.0.For one, they enabled the model to capture a type of experimental metadata called collision energy. This measures how hard molecules are being smashed, which can vastly change what the fragmentation pattern looks like.They also forced ICEBERG 2.0 to pay more attention to smaller fragments which may have been overlooked in the prior iterations. In addition, they changed the training method, so the model is better able to pick out the right molecule from those with similar structures.Taken together, these technical improvements increased ICEBERG 2.0’s accuracy at predicting the true chemical structure on its first attempt by 15 percent, while surpassing a state-of-the-art commercial method.&nbsp;The researchers demonstrated ICEBERG 2.0’s improved capabilities in several case studies in which a molecule’s&nbsp;spectrum (data recorded from its fragmentation pattern) was known but its&nbsp;structure was not. For example, they used the model to successfully identify biomarkers that could point to depression and tuberculous meningitis in patients.&nbsp;They also used ICEBERG 2.0 to discern an unknown chemical that was accumulating while a pesticide was degrading in water,&nbsp;to differentiate reaction products that were made in multiplexed chemical reactions,&nbsp;and to categorize some biological building blocks that give the plant Ashwagandha medicinal properties.In a related paper that&nbsp;was presented at the&nbsp;2026&nbsp;Conference on Neural&nbsp;Information&nbsp;Processing Systems, they&nbsp;extended these principles and incorporated architectural advancements in computer vision,&nbsp;creating a new architecture&nbsp;called GLACIER&nbsp;that achieves greater accuracy and an eightfold increase in speed.&nbsp;“These improvements in our ability to make use of analytical data span diverse applications and open many possibilities,” Coley says.Moving forward, the researchers want to continue making improvements to the architecture, incorporate a confidence estimator to help scientists prioritize results, and apply their models to more complex scenarios.“Identifying unknown molecules and transformation products is a big bottleneck in our field of environmental chemistry. ICEBERG has been a powerful and open access tool for solving this bottleneck, and we used it to find some interesting and unexpected chemicals. ICEBERG and some other computational tools have been a great help for our work,” says Zhenyu Tian, an assistant professor in the Department of Chemistry and Chemical Biology at Northeastern University, who was not involved with this research.This work was funded, in part, by DSO National Laboratories in Singapore, the Machine Learning for Pharmaceutical Discovery and Synthesis consortium, the U.S. National Institutes of Health, an MIT Accenture Fellowship, the Zeno Karl Schindler Foundation, the ETH Foundation, and the Swiss European Mobility Program.",
    "pubDate": "Wed, 09 Dec 2026 05:00:00 -0500",
    "category": "ai_tech",
    "provider": "press",
    "source": "MIT News AI"
  },
  {
    "title": "MIT to site a Google quantum computer at its new Quantum Systems Laboratory",
    "link": "https://news.mit.edu/2026/mit-site-google-quantum-computer-new-quantum-systems-laboratory-1209",
    "description": "While quantum computing holds the potential to advance a variety of fields — from life sciences and medicine to materials development and energy technologies — on-premises access to quantum hardware is essential for prob...",
    "abstract": "While quantum computing holds the potential to advance a variety of fields — from life sciences and medicine to materials development and energy technologies — on-premises access to quantum hardware is essential for probing its scientific and practical applications.&nbsp;In a leap toward reaching the next frontier of computing, MIT and Google Quantum AI have announced that MIT’s&nbsp;Quantum Systems Laboratory will be the first on-premises site for a state-of-the-art Google quantum computing system, enabling researchers from MIT and other eligible institutions to access quantum research capabilities as they pursue solutions to some of the world’s most pressing challenges.&nbsp;It is the first time MIT has engaged an outside provider to site a quantum computer on-premises.The quantum computer is expected to be available for use in 2028, when MIT’s new Quantum Systems Laboratory (QSL) opens. Once setup is complete it will provide researchers dedicated, on-premises access to what would be the latest available quantum computing hardware.&nbsp;The arrival of this quantum computer to MIT will be the first time the company installs one of its quantum machines in a university research lab, illustrating how quantum computing is becoming a feasible, physical resource for cutting-edge scientific exploration.“Deployment of this quantum computer on the MIT campus will enable leading-edge work and is an exceptional opportunity for MIT researchers,” says&nbsp;Ian Waitz, the vice president for research and the Jerome C. Hunsaker Professor of Aeronautics and Astronautics at MIT. “We hope this facility, and the&nbsp;MIT Quantum Initiative&nbsp;more broadly, enables MIT to connect with many different, leading university, government, and industry collaborators to help elevate the entire quantum ecosystem. We are excited to be working with Google Quantum AI to pursue the unique research that this new resource will enable.”The QSL was announced in May 2026 and is currently under development in the heart of the MIT campus. As a shared-use facility, the QSL is intended to provide researchers, startups, and other collaborators beyond MIT with opportunities to access specialized quantum infrastructure. Similar to the shared-use model employed by&nbsp;MIT.nano, the facility is being developed to generate broad scientific, workforce, and economic benefits for the public.&nbsp;&nbsp;&nbsp;“At MIT, much of our research focuses on understanding how things work, and quantum computers will enable a completely new direction of curiosity-driven research,” says&nbsp;Isaac Chuang, the Julius A. Stratton Professor in Electrical Engineering and Physics at MIT. Having pioneered experimental quantum computation and error correction from their earliest days, Chuang is helping lead the establishment of the Quantum Systems Laboratory where this system will reside.“With access to the most capable large-scale computing systems, we can model new chemical systems. We can explore quantum computation enhanced sensing. Our scientific horizons will expand vastly,” he says.In a notable historical twist, the first major quantum computing infrastructure on MIT’s campus will be situated where MIT researchers laid the groundwork for much of today’s modern computing systems in the 1960s. In Building 39, MIT researchers involved with Project MAC and Multics developed early “time-sharing” computer systems, which enabled multiple people to simultaneously employ a single machine and increased overall processing utilization — key developments in advancing the usefulness and accessibility of modern computers and furthering the idea that computers were utilities that could be accessed at any time, similar to electricity or water.&nbsp;With the Google quantum computer, MIT scientists hope to achieve a similar milestone with quantum technologies, increasing their usefulness, accessibility, and practicality. The specialized facilities at the QSL, including the Google quantum computer, will allow Massachusetts scientists to undertake impactful work applying quantum research across domains, including life sciences, advanced materials, and clean energy.&nbsp;“We’re thrilled to work with MIT as the first organization to have a Google Quantum AI on-premises system,” says Hartmut Neven, vice president of engineering and founder of Google Quantum AI. “By bringing full-stack quantum technology directly to MIT’s campus, we’re providing researchers a new scientific instrument to begin to tackle previously intractable challenges, from materials science to energy technologies to probing the fundamentals of quantum systems.”With the QSL set to open in 2028, Google will provide the latest&nbsp;iteration&nbsp;of its quantum artificial intelligence technology, explains Neven, noting the performance of their processor in 2026 and into 2027 is greatly exceeding the system they announced in 2024. He expects Google Quantum AI to continue to advance, building on breakthroughs like their 2024 demonstration in quantum error correction. With that&nbsp;paper, Google Quantum AI researchers and their collaborators became the first to demonstrate exponential suppression of errors&nbsp;while scaling up the number of&nbsp;physical qubits, crossing the threshold necessary for long-lived, error-corrected logical computation.Charina Chou, chief operating officer at Google Quantum AI, adds, “Our installation at MIT marks a new stage in the transition to commercialization. By bringing our quantum computing technology directly on-premises to the Quantum Systems Laboratory, we’re providing researchers with dedicated physical compute to accelerate breakthroughs across fields including materials science, chemistry, energy, and fundamental physics.”The presence of a physical quantum computer will also provide MIT students with an opportunity to learn and experiment with quantum technologies, providing them with access to advanced quantum computing and error-correction capabilities, while cultivating the next generation of leaders in quantum computing.“At MIT, we would like to make quantum computers useful sooner. We believe that the Quantum Systems Laboratory will be a unique avenue to making that happen, because we want to interface quantum computers to scientific research, and we want to interface quantum computers to researchers right where the work is being done,” says Chuang.&nbsp;“These systems are not like computers that can run on your desktop,” adds Waitz, further explaining why it is important for the computer and researchers to be in the same place. “They’re highly sophisticated, complex microelectronic devices that you’re trying to keep in a certain state for microseconds so you can do something useful with them. Google researchers will work directly with our researchers to enable capabilities that are not widely available. It represents a marvelous opportunity.”",
    "pubDate": "Wed, 09 Dec 2026 06:30:00 -0500",
    "category": "ai_tech",
    "provider": "press",
    "source": "MIT News AI"
  },
  {
    "title": "Breakthrough drug reverses signs of skin aging and dramatically speeds healing",
    "link": "https://www.sciencedaily.com/releases/2026/12/261209014531.htm",
    "description": "Researchers have discovered a promising way to restore the healing power of aging skin by clearing away old, damaged cells that accumulate over time. When applied directly to the skin of older mice, a drug called ABT-263...",
    "abstract": "Researchers have discovered a promising way to restore the healing power of aging skin by clearing away old, damaged cells that accumulate over time. When applied directly to the skin of older mice, a drug called ABT-263 significantly accelerated wound healing by removing these dysfunctional cells and activating the skin’s natural repair mechanisms. By day 24, 80% of treated mice had fully healed wounds, compared with just 56% of untreated mice.",
    "pubDate": "Wed, 09 Dec 2026 04:46:59 EST",
    "category": "longevity",
    "provider": "press",
    "source": "ScienceDaily Longevity"
  },
  {
    "title": "Astronomers may have finally solved a 50-year-old mystery of the Sun",
    "link": "https://www.sciencedaily.com/releases/2026/12/261207182448.htm",
    "description": "Scientists have discovered that hidden sound waves may help explain why the Sun’s outer atmosphere becomes mysteriously hotter farther from its surface. These waves appear to work alongside magnetic waves like a two-stag...",
    "abstract": "Scientists have discovered that hidden sound waves may help explain why the Sun’s outer atmosphere becomes mysteriously hotter farther from its surface. These waves appear to work alongside magnetic waves like a two-stage rocket, heating and launching the solar wind into space at extraordinary speeds.",
    "pubDate": "Tue, 08 Dec 2026 22:53:33 EST",
    "category": "astro",
    "provider": "press",
    "source": "ScienceDaily Space"
  },
  {
    "title": "James Webb reveals the surprisingly rocky past of giant gas planets",
    "link": "https://www.sciencedaily.com/releases/2026/12/261207182456.htm",
    "description": "James Webb observations reveal that seven giant exoplanets likely acquired most of their heavier elements by devouring asteroid-like objects. Their atmospheres preserve chemical clues to their formation and dramatic jour...",
    "abstract": "James Webb observations reveal that seven giant exoplanets likely acquired most of their heavier elements by devouring asteroid-like objects. Their atmospheres preserve chemical clues to their formation and dramatic journeys across distant planetary systems billions of years ago.",
    "pubDate": "Wed, 09 Dec 2026 06:01:58 EST",
    "category": "astro",
    "provider": "press",
    "source": "ScienceDaily Space"
  },
  {
    "title": "Decline of chaperone-mediated autophagy with aging contributes to the pathogenesis of osteoarthritis",
    "link": "https://www.nature.com/articles/s43587-026-01279-9",
    "description": "Nature Aging, Published online: 09 December 2026; doi:10.1038/s43587-026-01279-9Declining chaperone-mediated autophagy (CMA), a cellular recycling process, contributes to cartilage aging and osteoarthritis (OA) pathogene...",
    "abstract": "Nature Aging, Published online: 09 December 2026; doi:10.1038/s43587-026-01279-9Declining chaperone-mediated autophagy (CMA), a cellular recycling process, contributes to cartilage aging and osteoarthritis (OA) pathogenesis. Genetic or pharmacological reactivation of CMA preserves cartilage in old mice and mouse models of OA, supporting its therapeutic potential.",
    "pubDate": "2026-12-09T13:56:31.073216",
    "category": "longevity",
    "provider": "nature",
    "source": "Nature Aging"
  },
  {
    "title": "Limb cell-fate commissioning is guided by widespread coordinated genome detachment from the nuclear lamina",
    "link": "https://www.nature.com/articles/s41588-026-02818-1",
    "description": "Nature Genetics, Published online: 09 December 2026; doi:10.1038/s41588-026-02818-1Repositioning of hundreds of genes away from the nuclear lamina in tissue progenitors primes their future cell-type-specific activation. ...",
    "abstract": "Nature Genetics, Published online: 09 December 2026; doi:10.1038/s41588-026-02818-1Repositioning of hundreds of genes away from the nuclear lamina in tissue progenitors primes their future cell-type-specific activation. This sheds light on how nuclear genome reorganization helps coordinate cell-fate decisions in development.",
    "pubDate": "2026-12-09T13:56:31.039017",
    "category": "genetics",
    "provider": "nature",
    "source": "Nature Genetics"
  },
  {
    "title": "MeCP2-dependent genome–lamina reorganization precedes long gene activation during mouse corticogenesis",
    "link": "https://www.nature.com/articles/s41588-026-02817-2",
    "description": "Nature Genetics, Published online: 09 December 2026; doi:10.1038/s41588-026-02817-2The authors profile genome–lamina contacts and transcriptomes in single cells of the mouse embryonic cortex. Detachment of long neuronal ...",
    "abstract": "Nature Genetics, Published online: 09 December 2026; doi:10.1038/s41588-026-02817-2The authors profile genome–lamina contacts and transcriptomes in single cells of the mouse embryonic cortex. Detachment of long neuronal genes from the lamina is regulated by MeCP2 and tends to precede transcriptional activation.",
    "pubDate": "2026-12-09T13:56:31.038988",
    "category": "genetics",
    "provider": "nature",
    "source": "Nature Genetics"
  },
  {
    "title": "Experimental demonstration of electron–photon entanglement",
    "link": "https://www.nature.com/articles/s41567-026-03506-x",
    "description": "Nature Physics, Published online: 09 December 2026; doi:10.1038/s41567-026-03506-xEntanglement has been observed in various photonic systems but has yet to be realized in free-electron optics. Now, electron–photon entang...",
    "abstract": "Nature Physics, Published online: 09 December 2026; doi:10.1038/s41567-026-03506-xEntanglement has been observed in various photonic systems but has yet to be realized in free-electron optics. Now, electron–photon entanglement is realized using an entanglement witness in a transmission electron microscope.",
    "pubDate": "2026-12-09T13:56:30.171859",
    "category": "physics",
    "provider": "nature",
    "source": "Nature Physics"
  },
  {
    "title": "Observation of quantum entanglement between free electrons and photons",
    "link": "https://www.nature.com/articles/s41567-026-03508-9",
    "description": "Nature Physics, Published online: 09 December 2026; doi:10.1038/s41567-026-03508-9Unlike other combinations of particles and excitations, electrons and photons have never been observed in an entangled state. Now, quantum...",
    "abstract": "Nature Physics, Published online: 09 December 2026; doi:10.1038/s41567-026-03508-9Unlike other combinations of particles and excitations, electrons and photons have never been observed in an entangled state. Now, quantum entanglement between a free electron and the photon it generates is shown using an electron microscope.",
    "pubDate": "2026-12-09T13:56:30.171828",
    "category": "physics",
    "provider": "nature",
    "source": "Nature Physics"
  },
  {
    "title": "Detection of the aromatic molecule benzonitrile towards an accreting prestellar core",
    "link": "https://www.nature.com/articles/s41550-026-03023-0",
    "description": "Nature Astronomy, Published online: 09 December 2026; doi:10.1038/s41550-026-03023-0How planetary systems acquire their inventories of aromatic molecules remains debated. The detection of benzonitrile in the prestellar c...",
    "abstract": "Nature Astronomy, Published online: 09 December 2026; doi:10.1038/s41550-026-03023-0How planetary systems acquire their inventories of aromatic molecules remains debated. The detection of benzonitrile in the prestellar core L1544 suggests that aromatics may be seeded into forming planetary systems directly from collapsing clouds.",
    "pubDate": "2026-12-09T13:56:30.137347",
    "category": "astro",
    "provider": "nature",
    "source": "Nature Astronomy"
  },
  {
    "title": "AI’s water use is colossal — scientists are now revealing just how big",
    "link": "https://www.nature.com/articles/d41586-026-04017-8",
    "description": "Nature, Published online: 09 December 2026; doi:10.1038/d41586-026-04017-8AI data centres already devour vast quantities of water. Precisely how much is an open question, but consumption is only going to increase.",
    "abstract": "Nature, Published online: 09 December 2026; doi:10.1038/d41586-026-04017-8AI data centres already devour vast quantities of water. Precisely how much is an open question, but consumption is only going to increase.",
    "pubDate": "2026-12-09T13:56:30.095552",
    "category": "bio",
    "provider": "nature",
    "source": "Nature"
  },
  {
    "title": "The Patch Man",
    "link": "https://www.nature.com/articles/d41586-026-03528-8",
    "description": "Nature, Published online: 09 December 2026; doi:10.1038/d41586-026-03528-8No escape?",
    "abstract": "Nature, Published online: 09 December 2026; doi:10.1038/d41586-026-03528-8No escape?",
    "pubDate": "2026-12-09T13:56:30.095535",
    "category": "bio",
    "provider": "nature",
    "source": "Nature"
  },
  {
    "title": "China is the global leader in clinical trials — and it’s changing what drugs get made",
    "link": "https://www.nature.com/articles/d41586-026-03918-y",
    "description": "Nature, Published online: 09 December 2026; doi:10.1038/d41586-026-03918-yAlthough most new medicines developed last year came from North America, China is catching up.",
    "abstract": "Nature, Published online: 09 December 2026; doi:10.1038/d41586-026-03918-yAlthough most new medicines developed last year came from North America, China is catching up.",
    "pubDate": "2026-12-09T13:56:30.095520",
    "category": "bio",
    "provider": "nature",
    "source": "Nature"
  },
  {
    "title": "Breakthrough ‘metalens’ tech could transform medicine — and your phone",
    "link": "https://www.nature.com/articles/d41586-026-03962-8",
    "description": "Nature, Published online: 09 December 2026; doi:10.1038/d41586-026-03962-8Ultra-thin lenses made of metamaterials promise smaller, sharper optics for uses from robot vision to medical imaging.",
    "abstract": "Nature, Published online: 09 December 2026; doi:10.1038/d41586-026-03962-8Ultra-thin lenses made of metamaterials promise smaller, sharper optics for uses from robot vision to medical imaging.",
    "pubDate": "2026-12-09T13:56:30.095492",
    "category": "bio",
    "provider": "nature",
    "source": "Nature"
  },
  {
    "title": "MIT hosts first annual gathering of Leinweber Physics Postdoctoral Fellows to discuss the future of physics",
    "link": "https://news.mit.edu/2026/mit-hosts-first-annual-gathering-leinweber-physics-postdoctoral-fellows-1208",
    "description": "Postdocs from nine Leinweber institutes around the country gathered at MIT Oct. 21-23, for the first annual meeting of the current cohort of Leinweber physics postdoctoral fellows. Over the three days, the 20 Leinweber F...",
    "abstract": "Postdocs from nine Leinweber institutes around the country gathered at MIT Oct. 21-23, for the first annual meeting of the current cohort of Leinweber physics postdoctoral fellows. Over the three days, the 20 Leinweber Fellows shared ideas, explored one another’s research, and began building connections that could grow into future collaborations.&nbsp;The meeting featured talks with topics ranging from Earth shaping dark matter to quantum gravity in black holes to string theory, and more. Being a Leinweber Physics Fellow means sharing in a tightly connected web of researchers in the field, and this meeting aimed to jump-start these sprouting connections and bring together early-career theoretical physicists from across a nationwide network.At the frontier of scienceLast year, MIT received a $20 million gift from the Leinweber Foundation, with an additional $5 million commitment from the School of Science, to support theoretical physics research and establish the Center for Theoretical Physics – A Leinweber Institute (CTP-LI) within the Laboratory for Nuclear Science.&nbsp;Theoretical physics is “the tip of the spear,” said Larry Leinweber, founder of the Leinweber Foundation, who opened the three-day conference. “It establishes the underlying principles that all the other major sciences rely on.”Progress in theoretical physics can take decades before results begin to materialize. Leinweber's goal was to create a long-term impact with the fellowships, hoping to help propel science into the future through promising young minds.“It feels like a very significant beginning,” said Leinweber. “For the first time, we're bringing 20 or more postdocs together — most of which have never met each other — and it's sort of a beginning of collaboration that will probably go on for decades as their careers develop.”Currently, CTP-LI is home to two Leinweber fellows, but Professor Tracy Slatyer, director of MIT’s Center for Theoretical Physics, said that number will grow along with the network. Postdocs have more time and energy than many faculty members, Slatyer said, providing them with distinct opportunities to build new collaborations.Postdocs “can be a really good, connective glue between institutions,” Slatyer said. “Events like this postdoc meeting are important for that reason. Our hope is that this [meeting] will serve to help build the cohort.”\"The Leinweber Fellows are defining the future of theoretical physics,\" said Jesse Thaler, William and Emma Rogers Professor of Physics in the CTP-LI and director of MIT's Laboratory for Nuclear Science. \"That future depends on connections between subfields and between institutions, so it was thrilling to hear conversations at this event that will likely grow into lasting collaborations.\"&nbsp;The free-range chickens of theoretical physicsA foundational goal of this program is to let postdocs take their research in their own direction, bringing fresh ideas to the table as part of the next generation of theoretical physicists. During his opening remarks, Leinweber embraced this idea, calling the fellows “free-range chickens” and eliciting a good-natured laugh from the room.The idea is to provide fellows with complete freedom to pursue a research interest, Leinweber said. With the foundation providing funding and setting the groundwork for success, Leinweber hopes the fellows will take advantage of travel, workshops, and the over 150 faculty members within the network.&nbsp;The network was already working as intended, said Dawid Brzeminski, a Leinweber fellow from the University of Michigan. Brzeminski gave a talk outlining how Earth shapes dark matter.&nbsp;“I found someone to talk with, exchange ideas, come up with some interesting projects,” Brzeminski said. “It’s been a few hours — I think it's already been a success.”&nbsp;\"The unstructured interactions in the breaks at events like this are immensely valuable to our community, and my discussions with fellows quite far from my expertise sparked multiple interesting questions for me to pursue,” said Professor Will Detmold, who works in the CTP-LI on nuclear theory.By the end of the first day, the meeting had already sparked a collaboration between Maciej Kolanowski, a Leinweber Fellow from MIT, and other postdocs. Before giving his talk about black holes beyond general relativity, Kolanowski said he looks forward to deepening connections and visiting “other nodes in the network.”Theoretical physics for the futureAs science moves forward into an uncertain future, the next generation of researchers face a new shift — one without precedent to learn from. Never before have theoretical physicists had to wonder how artificial intelligence will change their research.&nbsp;James Wells, a theoretical physicist and professor of physics at the University of Michigan's Leinweber Center for Theoretical Physics and senior research adviser at the Leinweber Foundation, put this idea forward by comparing the rise of AI to the first personal computers.The first known example of an analog computing device was developed in ancient Greece. The Antikythera mechanism was used to track astronomical positions. At the time, not everyone understood what was going on inside the computer, Wells said, but it was a useful tool nonetheless.Wells compared this paradigm shift to modern-day use of AI, saying he expects young postdocs to play a leading role in figuring out how AI will affect research.“Those who succeed and those who thrive through the AI era are going to be the junior people … who know how to use the tool, and at the same time, develop understanding,” Wells said. “​​You will set the tone of what it means to be an outstanding theoretical physics researcher in our field and for the future.”Building a foundation that lasts&nbsp;The talks covered a wide range of topics, but all seemed to look optimistically to the future. Throughout history, theoretical physics has helped explain how the world works, and Leinweber says this will continue to be the case.In a rapidly changing world, the future of science seems uncertain to many. Slatyer said that the postdoc fellows are in a good position to both acknowledge and handle those changes.For Leinweber, the gathering marks the start of a network he hopes will endure well beyond the meeting. “It's the beginning of something that will hopefully go on very meaningfully over a long period of time,” he said.",
    "pubDate": "Tue, 08 Dec 2026 16:50:00 -0500",
    "category": "ai_tech",
    "provider": "press",
    "source": "MIT News AI"
  },
  {
    "title": "Data centers can produce pollution that is detectable from space, MIT study finds",
    "link": "https://news.mit.edu/2026/data-centers-can-produce-pollution-detectable-from-space-1208",
    "description": "Some artificial intelligence data centers consume as much energy as a small city. The facilities can house tens of thousands of computers that run around the clock, requiring enormous amounts of electricity to power and ...",
    "abstract": "Some artificial intelligence data centers consume as much energy as a small city. The facilities can house tens of thousands of computers that run around the clock, requiring enormous amounts of electricity to power and cool. Many data centers are powered by natural gas turbines, which can be potent sources of air pollution if they lack emissions controls.&nbsp;Now MIT aerospace engineers have found that one of the largest AI data centers in the United States is producing air pollution that is detectable from space. They say it is the first time scientists have used satellite observations to quantify a data center’s emissions.&nbsp;In a study appearing today in the Proceedings of the National Academy of Sciences, the researchers report using satellite data to estimate nitrogen oxide (NOx) emissions in and around the site of the SpaceX Colossus 2 data center.&nbsp;Colossus 2 is located in Memphis, Tennessee, and is currently one of the largest, most energy-intensive data centers in the United States. The “hyperscale” facility began operating in January 2026 and has mainly been powered by temporary trailer-mounted gas turbines; Colossus 2 is expected to eventually install a permanent turbine fleet with emissions-control technology.The team analyzed satellite data from August 2025 through August 2026, before and after the data center came online. They detected a strong increase in average concentrations of NOx emissions in the region after Colossus 2 began operating. Emissions continued to increase, with an average emissions rate of 870 kilograms per hour.&nbsp;“Hopefully what we will see over time is that the emissions go down as the fleet is updated,” says study author Daniel Varon, assistant professor of aeronautics and astronautics at MIT. “We’ve shown that satellites are a tool for monitoring air pollution from hyperscale AI data centers.”&nbsp;The study’s co-authors are Kevin Gauld, an MIT AeroAstro graduate student, and Nicholas Balasus and Daniel Cusworth of Carbon Mapper, a California-based nonprofit that uses satellite technology to study point-source emissions.Emerging emissionsVaron’s group uses satellite data to quantify air pollution and greenhouse gas emissions from human activities such as agriculture, waste management, and fossil fuel production. The researchers were wrapping up a project on power plants when they realized a new emissions source was emerging, in the form of AI data centers.“To power data centers, there are projections of as much as 150 gigawatts of behind-the-meter gas turbine capacity that will be built out in the U.S. over the next few years,” Varon notes. “So they could become a bigger source of air pollution. And our question was: Can satellites detect emissions from these data centers?”&nbsp;The team looked to NASA’s TEMPO (Tropospheric Emissions: Monitoring Pollution) satellite, which launched in April 2023. The satellite monitors air quality over North America by taking hourly measurements of ozone, nitrogen oxide, formaldehyde, and other aerosols in the atmosphere. The researchers focused on nitrogen oxides (NOx), which are commonly emitted by gas turbines. These compounds are a key contributor to smog, ozone, and acid rain, and can cause serious respiratory and cardiovascular effects.&nbsp;To test whether the satellite could pick up NOx emissions from a data center, the researchers honed in on Colossus 2, the largest data center, in terms of power capacity, in the U.S. to date.&nbsp;“The power generation of Colossus is very high,” Varon says. “This is a gigawatt-scale facility. A big coal-fired power plant is also gigawatt scale.”Data’s pollutionThe team compiled TEMPO’s hourly measurements of NOx taken every hour between August 2025 and August 2026 in the region around Colossus 2. The satellite’s observations are relatively coarse, with a resolution of about 4 square kilometers. To increase their sensitivity and zero in on the emissions directly from the data center, the researchers aggregated the hourly measurements into two-week averages, adjusting for wind direction at any given hour.&nbsp;“Even though we have these noisy and coarse single-pass estimates of NOx, by averaging over two weeks, we can improve our sensitivity to plumes,” explains Gauld, the study’s lead author.The team validated their estimates by doing a similar analysis for seven independent U.S. power plants. Power plants in the U.S. are required to report in-stack monitoring — measurements of emissions that are taken directly from a power plant’s smokestacks. The researchers analyzed TEMPO measurements of NOx concentrations to estimate the emissions around each of the seven power plants. They compared these estimates to each plant’s reported in-stack measurements.&nbsp;They calibrated the satellite estimates to match the actual, in-stack measurements, and then made the same calibration for the satellite’s estimates of Colossus 2’s emissions.&nbsp;“The calibration process makes our estimations correct for U.S. power plants, so we can increase our certainty on Colossus’ emissions as well,” Gauld says.The team’s analysis revealed a clear trend: Up until late 2025, TEMPO observed no detectable emissions from the region surrounding Colossus 2 at the time it was being built. The satellite detected the first plume of NOx in late 2025 from a generating station about 1 mile south of the data center. Colossus 2 officially began operating in January 2026, at which point the satellite began recording a steady increase in emissions, through August 2026.&nbsp;The team observed the highest emissions rate in August 2026, at 1,250 kilograms of NOx emitted per hour. Over the entire study period, the average emissions rate from Colossus 2 was about 870 kilograms per hour. This rate is 19 times higher than what the data center is expected to emit if it is powered by turbines with standard emissions-control technology, according to the researchers.“Turbines that are not equipped with this technology will emit a lot of NOx, which is what we’re seeing,” Varon says.&nbsp;The data center is in the process of installing emissions controls, and the researchers note that as of July 2026, the facility has installed 14 of 69 turbines with selective catalytic reduction (SCR) technology — the standard that is also used in power plants and can remove more than 90 percent of nitrogen oxides from smokestacks and exhaust pipes.&nbsp;The team plans to continue monitoring Colossus 2 and other large-scale data centers using TEMPO and other satellites.&nbsp;“We’ve shown a way to monitor these sites that don’t have in-stack monitoring and don’t have ground validation tools,” Gauld says. As demand for AI drives the expansion of data centers across the U.S., he adds, “We can use satellites to understand how these new sources of air pollution evolve over time.”&nbsp;",
    "pubDate": "Wed, 09 Dec 2026 14:20:00 -0500",
    "category": "ai_tech",
    "provider": "press",
    "source": "MIT News AI"
  },
  {
    "title": "Regional perspectives on healthy aging across heterogeneous Asia with Taiwan as a case study",
    "link": "https://www.nature.com/articles/s43587-026-01286-w",
    "description": "Nature Aging, Published online: 08 December 2026; doi:10.1038/s43587-026-01286-wChen and colleagues examine how diverse Asian countries are responding to rapid population aging. They outline priorities for integrated car...",
    "abstract": "Nature Aging, Published online: 08 December 2026; doi:10.1038/s43587-026-01286-wChen and colleagues examine how diverse Asian countries are responding to rapid population aging. They outline priorities for integrated care, the geriatric workforce, financing and digital innovation, drawing on Taiwan as an illustrative case.",
    "pubDate": "2026-12-09T01:31:41.796917",
    "category": "longevity",
    "provider": "nature",
    "source": "Nature Aging"
  },
  {
    "title": "Identifying proteins linked to longitudinal memory resilience in Alzheimer’s disease",
    "link": "https://www.nature.com/articles/s43587-026-01278-w",
    "description": "Nature Aging, Published online: 08 December 2026; doi:10.1038/s43587-026-01278-wMemory outcomes vary among people with Alzheimer’s disease pathology. Some people experience progressive memory decline whereas others prese...",
    "abstract": "Nature Aging, Published online: 08 December 2026; doi:10.1038/s43587-026-01278-wMemory outcomes vary among people with Alzheimer’s disease pathology. Some people experience progressive memory decline whereas others preserve memory for years, demonstrating memory resilience. By integrating longitudinal memory trajectories with proteomics of cerebrospinal fluid and plasma across 5 cohorts, we identified 15 proteins that are associated with memory resilience, and thereby provide new insights into its molecular basis.",
    "pubDate": "2026-12-09T01:31:41.796903",
    "category": "longevity",
    "provider": "nature",
    "source": "Nature Aging"
  },
  {
    "title": "Proteomic signatures offer scalable assessment of insulin resistance and cardiometabolic risk",
    "link": "https://www.nature.com/articles/s43587-026-01305-w",
    "description": "Nature Aging, Published online: 08 December 2026; doi:10.1038/s43587-026-01305-wProteomic signatures offer scalable assessment of insulin resistance and cardiometabolic risk",
    "abstract": "Nature Aging, Published online: 08 December 2026; doi:10.1038/s43587-026-01305-wProteomic signatures offer scalable assessment of insulin resistance and cardiometabolic risk",
    "pubDate": "2026-12-09T01:31:41.796884",
    "category": "longevity",
    "provider": "nature",
    "source": "Nature Aging"
  },
  {
    "title": "Virtual souvenirs for psychosocial wellbeing",
    "link": "https://www.nature.com/articles/s43587-026-01307-8",
    "description": "Nature Aging, Published online: 08 December 2026; doi:10.1038/s43587-026-01307-8Virtual souvenirs for psychosocial wellbeing",
    "abstract": "Nature Aging, Published online: 08 December 2026; doi:10.1038/s43587-026-01307-8Virtual souvenirs for psychosocial wellbeing",
    "pubDate": "2026-12-09T01:31:41.796865",
    "category": "longevity",
    "provider": "nature",
    "source": "Nature Aging"
  },
  {
    "title": "Luck’s compounding effect",
    "link": "https://www.nature.com/articles/s41567-026-03555-2",
    "description": "Nature Physics, Published online: 08 December 2026; doi:10.1038/s41567-026-03555-2Luck’s compounding effect",
    "abstract": "Nature Physics, Published online: 08 December 2026; doi:10.1038/s41567-026-03555-2Luck’s compounding effect",
    "pubDate": "2026-12-09T01:31:41.702693",
    "category": "physics",
    "provider": "nature",
    "source": "Nature Physics"
  },
  {
    "title": "One-step azetidine synthesis by C(sp3)–H amination of free amines",
    "link": "https://www.nature.com/articles/s41586-026-11516-1",
    "description": "Nature, Published online: 08 December 2026; doi:10.1038/s41586-026-11516-1One-step azetidine synthesis by C(sp3)–H amination of free amines",
    "abstract": "Nature, Published online: 08 December 2026; doi:10.1038/s41586-026-11516-1One-step azetidine synthesis by C(sp3)–H amination of free amines",
    "pubDate": "2026-12-09T01:31:41.607559",
    "category": "bio",
    "provider": "nature",
    "source": "Nature"
  },
  {
    "title": "Seafood farms breed a boom in rivers’ drug-resistant microbes",
    "link": "https://www.nature.com/articles/d41586-026-03923-1",
    "description": "Nature, Published online: 08 December 2026; doi:10.1038/d41586-026-03923-1Genes that can cause resistance to the class of antibiotics that includes penicillin were found in almost 80% of samples taken from global water b...",
    "abstract": "Nature, Published online: 08 December 2026; doi:10.1038/d41586-026-03923-1Genes that can cause resistance to the class of antibiotics that includes penicillin were found in almost 80% of samples taken from global water bodies.",
    "pubDate": "2026-12-09T01:31:41.607541",
    "category": "bio",
    "provider": "nature",
    "source": "Nature"
  },
  {
    "title": "Scientists discover the body’s hidden “off switch” for inflammation",
    "link": "https://www.sciencedaily.com/releases/2026/12/261202040707.htm",
    "description": "Scientists at University College London have uncovered a natural mechanism that helps the body switch off inflammation, potentially opening the door to safer treatments for arthritis, heart disease, and other chronic con...",
    "abstract": "Scientists at University College London have uncovered a natural mechanism that helps the body switch off inflammation, potentially opening the door to safer treatments for arthritis, heart disease, and other chronic conditions. The researchers discovered that tiny fat-derived molecules called epoxy-oxylipins act as natural brakes on the immune system, preventing the excessive buildup of immune cells that can drive chronic inflammation and tissue damage.",
    "pubDate": "Tue, 08 Dec 2026 06:16:57 EST",
    "category": "longevity",
    "provider": "press",
    "source": "ScienceDaily Longevity"
  },
  {
    "title": "People with dementia who carry extra weight may live longer",
    "link": "https://www.sciencedaily.com/releases/2026/12/261202080925.htm",
    "description": "People who are overweight or obese when diagnosed with dementia may live longer than those of normal weight, with researchers finding up to a 27% lower risk of death. Extra energy reserves and muscle mass could help expl...",
    "abstract": "People who are overweight or obese when diagnosed with dementia may live longer than those of normal weight, with researchers finding up to a 27% lower risk of death. Extra energy reserves and muscle mass could help explain this surprising survival advantage.",
    "pubDate": "Tue, 08 Dec 2026 05:33:33 EST",
    "category": "longevity",
    "provider": "press",
    "source": "ScienceDaily Longevity"
  },
  {
    "title": "The Sun contains 55% more silver than we thought, solving a cosmic mystery",
    "link": "https://www.sciencedaily.com/releases/2026/12/261202080905.htm",
    "description": "The Sun is surprisingly rich in silver, containing 55% more than scientists previously estimated. The discovery solves a decades-old cosmic puzzle and could help reveal how precious elements are created and distributed t...",
    "abstract": "The Sun is surprisingly rich in silver, containing 55% more than scientists previously estimated. The discovery solves a decades-old cosmic puzzle and could help reveal how precious elements are created and distributed throughout our galaxy.",
    "pubDate": "Tue, 08 Dec 2026 07:19:50 EST",
    "category": "astro",
    "provider": "press",
    "source": "ScienceDaily Space"
  },
  {
    "title": "Tiny grains of sand could reveal what Mars was like billions of years ago",
    "link": "https://www.sciencedaily.com/releases/2026/12/261202080918.htm",
    "description": "Stanford researchers have discovered that sand dunes act as natural wind speedometers, with grain size revealing how fast the winds that formed them were blowing. The finding could unlock billions of years of hidden clim...",
    "abstract": "Stanford researchers have discovered that sand dunes act as natural wind speedometers, with grain size revealing how fast the winds that formed them were blowing. The finding could unlock billions of years of hidden climate history on Earth, Mars, and potentially other worlds across the solar system.",
    "pubDate": "Tue, 08 Dec 2026 07:49:00 EST",
    "category": "astro",
    "provider": "press",
    "source": "ScienceDaily Space"
  },
  {
    "title": "MIT physicists push a surprisingly large object to the brink of the quantum world",
    "link": "https://www.sciencedaily.com/releases/2026/12/261207182454.htm",
    "description": "MIT physicists have brought a surprisingly large object to the brink of the quantum world simply by measuring its movements. Using laser light and sophisticated data filtering, the researchers stripped away much of the o...",
    "abstract": "MIT physicists have brought a surprisingly large object to the brink of the quantum world simply by measuring its movements. Using laser light and sophisticated data filtering, the researchers stripped away much of the ordinary vibrational noise in a mechanical beam about as long as the width of a human hair. The achievement pushes the boundaries of quantum physics and could help scientists finally determine whether gravity obeys quantum rules.",
    "pubDate": "Mon, 07 Dec 2026 19:42:14 EST",
    "category": "astro",
    "provider": "press",
    "source": "ScienceDaily Space"
  },
  {
    "title": "Saturn’s icy moon may be making alien life easier to find",
    "link": "https://www.sciencedaily.com/releases/2026/12/261207182459.htm",
    "description": "Saturn’s moon Enceladus may have a natural mechanism that makes searching for alien life significantly easier. Researchers discovered that droplets from its hidden ocean undergo a freezing and fragmentation process that ...",
    "abstract": "Saturn’s moon Enceladus may have a natural mechanism that makes searching for alien life significantly easier. Researchers discovered that droplets from its hidden ocean undergo a freezing and fragmentation process that separates and concentrates chemical compounds into individual ice grains. If life exists beneath the moon’s icy crust, its molecular signatures could be concentrated in a small fraction of these particles.",
    "pubDate": "Tue, 08 Dec 2026 08:42:23 EST",
    "category": "astro",
    "provider": "press",
    "source": "ScienceDaily Space"
  },
  {
    "title": "Plasma cell identity escape is associated with resistance to anti-BCMA T cell-redirecting therapy in multiple myeloma",
    "link": "https://www.nature.com/articles/s41588-026-02869-4",
    "description": "Nature Genetics, Published online: 08 December 2026; doi:10.1038/s41588-026-02869-4This study found that some multiple myeloma cells evade BCMA-targeted CAR-T and T cell engager therapies by losing their plasma cell iden...",
    "abstract": "Nature Genetics, Published online: 08 December 2026; doi:10.1038/s41588-026-02869-4This study found that some multiple myeloma cells evade BCMA-targeted CAR-T and T cell engager therapies by losing their plasma cell identity, a defined state that helps explain and predict treatment resistance.",
    "pubDate": "2026-12-08T15:01:35.070582",
    "category": "genetics",
    "provider": "nature",
    "source": "Nature Genetics"
  },
  {
    "title": "Dual flat-band surface states in thick rhombohedral graphene",
    "link": "https://www.nature.com/articles/s41567-026-03457-3",
    "description": "Nature Physics, Published online: 08 December 2026; doi:10.1038/s41567-026-03457-3Superconductivity in rhombohedral graphene is predicted to emerge from the low-energy electronic states localized on the two surfaces, but...",
    "abstract": "Nature Physics, Published online: 08 December 2026; doi:10.1038/s41567-026-03457-3Superconductivity in rhombohedral graphene is predicted to emerge from the low-energy electronic states localized on the two surfaces, but these states have not been directly observed. Now this is demonstrated in a thick rhombohedral graphene flake.",
    "pubDate": "2026-12-08T15:01:35.010351",
    "category": "physics",
    "provider": "nature",
    "source": "Nature Physics"
  },
  {
    "title": "Hybridization-brightened interlayer 2p exciton state in bilayer MoS2",
    "link": "https://www.nature.com/articles/s41567-026-03536-5",
    "description": "Nature Physics, Published online: 08 December 2026; doi:10.1038/s41567-026-03536-5Interlayer excitons have been widely studied in transition metal dichalcogenide heterostructures, but their excited states, such as the 2p...",
    "abstract": "Nature Physics, Published online: 08 December 2026; doi:10.1038/s41567-026-03536-5Interlayer excitons have been widely studied in transition metal dichalcogenide heterostructures, but their excited states, such as the 2p state, have not been demonstrated. Now the 2p state is observed in bilayer MoS2.",
    "pubDate": "2026-12-08T15:01:35.010333",
    "category": "physics",
    "provider": "nature",
    "source": "Nature Physics"
  },
  {
    "title": "Surface affairs in rhombohedral graphene",
    "link": "https://www.nature.com/articles/s41567-026-03545-4",
    "description": "Nature Physics, Published online: 08 December 2026; doi:10.1038/s41567-026-03545-4Electronic states on the top and bottom surfaces of thick rhombohedral graphene have now been probed experimentally. These states host mag...",
    "abstract": "Nature Physics, Published online: 08 December 2026; doi:10.1038/s41567-026-03545-4Electronic states on the top and bottom surfaces of thick rhombohedral graphene have now been probed experimentally. These states host magnetism and superconductivity, with evidence that both surfaces can become superconducting simultaneously.",
    "pubDate": "2026-12-08T15:01:35.010293",
    "category": "physics",
    "provider": "nature",
    "source": "Nature Physics"
  },
  {
    "title": "How to advance universal health coverage in the poorest countries",
    "link": "https://www.nature.com/articles/d41586-026-03965-5",
    "description": "Nature, Published online: 08 December 2026; doi:10.1038/d41586-026-03965-5Aid donors should redirect global health funding from fragmented single-disease programmes towards boosting primary care in low-income countries.",
    "abstract": "Nature, Published online: 08 December 2026; doi:10.1038/d41586-026-03965-5Aid donors should redirect global health funding from fragmented single-disease programmes towards boosting primary care in low-income countries.",
    "pubDate": "2026-12-08T15:01:34.904756",
    "category": "bio",
    "provider": "nature",
    "source": "Nature"
  },
  {
    "title": "AI should free workers, not overburden them",
    "link": "https://www.nature.com/articles/d41586-026-04005-y",
    "description": "Nature, Published online: 08 December 2026; doi:10.1038/d41586-026-04005-yAI should free workers, not overburden them",
    "abstract": "Nature, Published online: 08 December 2026; doi:10.1038/d41586-026-04005-yAI should free workers, not overburden them",
    "pubDate": "2026-12-08T15:01:34.904741",
    "category": "bio",
    "provider": "nature",
    "source": "Nature"
  },
  {
    "title": "Clinical guidelines should flag pivotal trials",
    "link": "https://www.nature.com/articles/d41586-026-04007-w",
    "description": "Nature, Published online: 08 December 2026; doi:10.1038/d41586-026-04007-wClinical guidelines should flag pivotal trials",
    "abstract": "Nature, Published online: 08 December 2026; doi:10.1038/d41586-026-04007-wClinical guidelines should flag pivotal trials",
    "pubDate": "2026-12-08T15:01:34.904727",
    "category": "bio",
    "provider": "nature",
    "source": "Nature"
  },
  {
    "title": "We should plan for the possibility of AI suffering",
    "link": "https://www.nature.com/articles/d41586-026-04006-x",
    "description": "Nature, Published online: 08 December 2026; doi:10.1038/d41586-026-04006-xWe should plan for the possibility of AI suffering",
    "abstract": "Nature, Published online: 08 December 2026; doi:10.1038/d41586-026-04006-xWe should plan for the possibility of AI suffering",
    "pubDate": "2026-12-08T15:01:34.904713",
    "category": "bio",
    "provider": "nature",
    "source": "Nature"
  },
  {
    "title": "Research careers should extend beyond university walls",
    "link": "https://www.nature.com/articles/d41586-026-04008-9",
    "description": "Nature, Published online: 08 December 2026; doi:10.1038/d41586-026-04008-9Research careers should extend beyond university walls",
    "abstract": "Nature, Published online: 08 December 2026; doi:10.1038/d41586-026-04008-9Research careers should extend beyond university walls",
    "pubDate": "2026-12-08T15:01:34.904697",
    "category": "bio",
    "provider": "nature",
    "source": "Nature"
  },
  {
    "title": "Festive wishes from Nature",
    "link": "https://www.nature.com/articles/d41586-026-03727-3",
    "description": "Nature, Published online: 08 December 2026; doi:10.1038/d41586-026-03727-3A special seasonal message for News & Views readers, and biting insects turn their nose up at one Nature reader.",
    "abstract": "Nature, Published online: 08 December 2026; doi:10.1038/d41586-026-03727-3A special seasonal message for News & Views readers, and biting insects turn their nose up at one Nature reader.",
    "pubDate": "2026-12-08T15:01:34.904672",
    "category": "bio",
    "provider": "nature",
    "source": "Nature"
  },
  {
    "title": "What does it mean to be a scientist in a world with AI?",
    "link": "https://news.mit.edu/2026/demis-hassabis-what-does-it-mean-be-scientist-world-ai-1207",
    "description": "In a future where increasingly sophisticated artificial intelligence systems can rapidly solve even the most formidable scientific puzzles, what will be the role of human researchers and research universities?That questi...",
    "abstract": "In a future where increasingly sophisticated artificial intelligence systems can rapidly solve even the most formidable scientific puzzles, what will be the role of human researchers and research universities?That question was a central theme during a conversation between MIT President Sally Kornbluth and Nobel laureate Demis Hassabis, co-founder and chair of Google DeepMind, founder and CEO of Isomorphic Labs, and chief scientist of Alphabet. The event, held before a packed crowd at MIT’s Kresge Auditorium on Dec. 3, was hosted by the McGovern Institute for Brain Research.During their conversation, Kornbluth posed a series of questions submitted by audience members to Hassabis, a former postdoc at the McGovern Institute and co-recipient of the 2024 Nobel Prize in Chemistry for his pioneering work on AlphaFold, an AI system for protein structure prediction.“I was really struck by the sharp contrast in the nature of these questions,” Kornbluth said at the start of the event. “There were many enthusiastic, detailed technical questions about the revolutionary progress we have seen in AI … but there were also many questions full of angst, doubt, and worry.”&nbsp;Hassabis echoed some of those concerns. He said his biggest worries surrounding AI come from the speed at which the technology is being developed, particularly the rapid deployment of chatbots and productivity tools that have vaulted AI from research labs into the commercial realm.“AI became a commercial technology a bit quicker than we anticipated, with both the positives and negatives of that,” he said.That has led to a race between companies, research groups, and countries which creates an environment that is not conducive to collaboration or careful, considered, thoughtful scientific thinking.This race to deploy new AI technologies amplifies the dual dangers of AI misuse and misalignment, he said.Safeguards must be put into place so AI can’t be harnessed for the wrong reasons by bad actors. At the same time, scientists and engineers must design these intelligent systems so they stay on track with their given objectives.“The promise of these systems is that they are able to learn things for themselves, but that is also the danger of them,” he said. “I am a huge believer in the power of human ingenuity. If we give ourselves enough time and space, we can build the technology in a responsible way.”Universities like MIT should play a key role in ensuring AI is developed responsibly, he added. Through collaboration with industry, universities can help study and implement stronger mechanisms for AI safety and transparency.Scientists should also work toward developing new benchmarks to verify and evaluate these systems and probe them to understand what is going on under the hood, he added.“So much more needs to go into understanding what these systems can do and how one can put guardrails on these systems,” he said.Hassabis sees the explosive growth of AI technology as a catalyst, kicking off a new renaissance in the study of philosophy, economics, and the humanities. These domains present another area where universities have the expertise to lead the way.&nbsp;“Thinking about how we should deploy AI for the benefit of everyone — these are more philosophical and economics issues. I think we need some brilliant work done in this area to help guide humanity into what I think will be a new human era,” he said.&nbsp;For scientists, and students choosing a technical field to pursue, Hassabis recommended focusing on applied sciences, like game theory in mathematics. Even the best AI systems will rely on human expertise and input when it comes to validating experimental results in the lab or developing hypotheses to explore, he said.&nbsp;“It is often much harder to come up with a truly novel hypothesis than actually solve it,” he said.The wide availability of AI-based tools for productivity and creativity also presents new opportunities for entrepreneurship for today’s students.&nbsp;Harnessing the power of AI can give entrepreneurs the tools to turn their ideas into real products, even if they don’t know a bit of programming, Hassabis said.“The only thing we can be sure of right now is that everything is going to change. But when the whole game board changes, usually that means there are incredible opportunities,” he said.Hassabis also believes the growing emphasis on AI will foster more human-to-human interaction. He cited the increasing popularity of live sports, musical performances, and public events as proof that, even in an age of anthropomorphized AI tools, people still crave connection with their fellow humans.Universities can also play a pivotal role by providing a place for diverse communities of people to gather, connect, and exchange ideas, he said.Ultimately, Hassabis remains optimistic about AI’s potential to have a massive impact on science, medicine, and society — if we can steer it in the right direction.“We are on the cusp of a new golden age of scientific discovery and wonder,” he said. “Maybe the next generation will get to be incredible explorers again. I think there are going to be amazing new futures, and I trust in the power of human ingenuity and creativity to adapt.”",
    "pubDate": "Mon, 07 Dec 2026 09:00:00 -0500",
    "category": "ai_tech",
    "provider": "press",
    "source": "MIT News AI"
  },
  {
    "title": "Author Correction: Modulating IL-11-dependent matrix stiffness to delay ovarian aging",
    "link": "https://www.nature.com/articles/s43587-026-01309-6",
    "description": "Nature Aging, Published online: 07 December 2026; doi:10.1038/s43587-026-01309-6Author Correction: Modulating IL-11-dependent matrix stiffness to delay ovarian aging",
    "abstract": "Nature Aging, Published online: 07 December 2026; doi:10.1038/s43587-026-01309-6Author Correction: Modulating IL-11-dependent matrix stiffness to delay ovarian aging",
    "pubDate": "2026-12-08T03:53:36.356721",
    "category": "longevity",
    "provider": "nature",
    "source": "Nature Aging"
  },
  {
    "title": "Inducing CAG contractions using a slipped-DNA binding small molecule is disease modifying in a mouse model of Huntington’s disease",
    "link": "https://www.nature.com/articles/s41588-026-02870-x",
    "description": "Nature Genetics, Published online: 07 December 2026; doi:10.1038/s41588-026-02870-xAcute delivery of naphthyridine-azaquinolone, a slipped-CAG DNA ligand, induces brain-wide CAG contractions correlated with improved moto...",
    "abstract": "Nature Genetics, Published online: 07 December 2026; doi:10.1038/s41588-026-02870-xAcute delivery of naphthyridine-azaquinolone, a slipped-CAG DNA ligand, induces brain-wide CAG contractions correlated with improved motor function and cognition and reduced neurodegeneration in a mouse model of Huntington’s disease.",
    "pubDate": "2026-12-08T03:53:36.310153",
    "category": "genetics",
    "provider": "nature",
    "source": "Nature Genetics"
  },
  {
    "title": "MYC mutagenesis reveals broad noncoding dependencies",
    "link": "https://www.nature.com/articles/s41588-026-02887-2",
    "description": "Nature Genetics, Published online: 07 December 2026; doi:10.1038/s41588-026-02887-2MYC mutagenesis reveals broad noncoding dependencies",
    "abstract": "Nature Genetics, Published online: 07 December 2026; doi:10.1038/s41588-026-02887-2MYC mutagenesis reveals broad noncoding dependencies",
    "pubDate": "2026-12-08T03:53:36.310132",
    "category": "genetics",
    "provider": "nature",
    "source": "Nature Genetics"
  },
  {
    "title": "A potential mechanism for sex bias in autism spectrum disorder",
    "link": "https://www.nature.com/articles/s41588-026-02886-3",
    "description": "Nature Genetics, Published online: 07 December 2026; doi:10.1038/s41588-026-02886-3A potential mechanism for sex bias in autism spectrum disorder",
    "abstract": "Nature Genetics, Published online: 07 December 2026; doi:10.1038/s41588-026-02886-3A potential mechanism for sex bias in autism spectrum disorder",
    "pubDate": "2026-12-08T03:53:36.310125",
    "category": "genetics",
    "provider": "nature",
    "source": "Nature Genetics"
  },
  {
    "title": "RNA profiling as a readout of embryonic state",
    "link": "https://www.nature.com/articles/s41588-026-02888-1",
    "description": "Nature Genetics, Published online: 07 December 2026; doi:10.1038/s41588-026-02888-1RNA profiling as a readout of embryonic state",
    "abstract": "Nature Genetics, Published online: 07 December 2026; doi:10.1038/s41588-026-02888-1RNA profiling as a readout of embryonic state",
    "pubDate": "2026-12-08T03:53:36.310117",
    "category": "genetics",
    "provider": "nature",
    "source": "Nature Genetics"
  },
  {
    "title": "Identifying structural variants across sequencing platforms",
    "link": "https://www.nature.com/articles/s41588-026-02885-4",
    "description": "Nature Genetics, Published online: 07 December 2026; doi:10.1038/s41588-026-02885-4Identifying structural variants across sequencing platforms",
    "abstract": "Nature Genetics, Published online: 07 December 2026; doi:10.1038/s41588-026-02885-4Identifying structural variants across sequencing platforms",
    "pubDate": "2026-12-08T03:53:36.310105",
    "category": "genetics",
    "provider": "nature",
    "source": "Nature Genetics"
  },
  {
    "title": "No recent long-lived habitable states on Venus due to spin–climate interaction",
    "link": "https://www.nature.com/articles/s41550-026-03020-3",
    "description": "Nature Astronomy, Published online: 07 December 2026; doi:10.1038/s41550-026-03020-3Coupled spin–climate simulations suggest that Venus could not have remained habitable for long because its atmosphere would accelerate t...",
    "abstract": "Nature Astronomy, Published online: 07 December 2026; doi:10.1038/s41550-026-03020-3Coupled spin–climate simulations suggest that Venus could not have remained habitable for long because its atmosphere would accelerate the planet’s rotation and weaken the protective cloud cover needed to maintain a habitable climate.",
    "pubDate": "2026-12-08T03:53:36.217995",
    "category": "astro",
    "provider": "nature",
    "source": "Nature Astronomy"
  },
  {
    "title": "Cracked — researchers solve the paradox of egg shells",
    "link": "https://www.nature.com/articles/d41586-026-03990-4",
    "description": "Nature, Published online: 07 December 2026; doi:10.1038/d41586-026-03990-4Strong but breakable bird eggs give up their secrets.",
    "abstract": "Nature, Published online: 07 December 2026; doi:10.1038/d41586-026-03990-4Strong but breakable bird eggs give up their secrets.",
    "pubDate": "2026-12-08T03:53:36.178259",
    "category": "bio",
    "provider": "nature",
    "source": "Nature"
  },
  {
    "title": "Photochemical deconstruction of alkenes into alkylating reagents",
    "link": "https://www.nature.com/articles/s41586-026-11502-7",
    "description": "Nature, Published online: 07 December 2026; doi:10.1038/s41586-026-11502-7Photochemical deconstruction of alkenes into alkylating reagents",
    "abstract": "Nature, Published online: 07 December 2026; doi:10.1038/s41586-026-11502-7Photochemical deconstruction of alkenes into alkylating reagents",
    "pubDate": "2026-12-08T03:53:36.178251",
    "category": "bio",
    "provider": "nature",
    "source": "Nature"
  },
  {
    "title": "Amoebas as big as cauliflowers and bright night skies: Books in brief",
    "link": "https://www.nature.com/articles/d41586-026-04002-1",
    "description": "Nature, Published online: 07 December 2026; doi:10.1038/d41586-026-04002-1Andrew Robinson reviews five of the best science picks.",
    "abstract": "Nature, Published online: 07 December 2026; doi:10.1038/d41586-026-04002-1Andrew Robinson reviews five of the best science picks.",
    "pubDate": "2026-12-08T03:53:36.178244",
    "category": "bio",
    "provider": "nature",
    "source": "Nature"
  },
  {
    "title": "Nature’s 10: Ten people who helped to shape science in 2026",
    "link": "https://www.nature.com/articles/d41586-026-03739-z",
    "description": "Nature, Published online: 07 December 2026; doi:10.1038/d41586-026-03739-zA mathematician taking on AI giants, a glacier scientist trying to save lives, and an oncologist scoring a victory against one of the deadliest fo...",
    "abstract": "Nature, Published online: 07 December 2026; doi:10.1038/d41586-026-03739-zA mathematician taking on AI giants, a glacier scientist trying to save lives, and an oncologist scoring a victory against one of the deadliest forms of cancer; these are a few of the people who made a mark on science in 2026.",
    "pubDate": "2026-12-08T03:53:36.178236",
    "category": "bio",
    "provider": "nature",
    "source": "Nature"
  },
  {
    "title": "Astronomers are running out of time to study a bizarre giant planet",
    "link": "https://www.sciencedaily.com/releases/2026/11/261130075021.htm",
    "description": "Astronomers have discovered an extreme planet that circles a scorching-hot star every two days in a bizarre orbit that hints at a violent cosmic past. The rare discovery could reveal how giant planets migrate and evolve,...",
    "abstract": "Astronomers have discovered an extreme planet that circles a scorching-hot star every two days in a bizarre orbit that hints at a violent cosmic past. The rare discovery could reveal how giant planets migrate and evolve, but scientists only have until around 2033 to observe its transits.",
    "pubDate": "Sun, 06 Dec 2026 16:13:51 EST",
    "category": "astro",
    "provider": "press",
    "source": "ScienceDaily Space"
  },
  {
    "title": "Uranus and Neptune look like twins, but their origins may be worlds apart",
    "link": "https://www.sciencedaily.com/releases/2026/12/261201200725.htm",
    "description": "Uranus and Neptune may look like planetary twins, but their hidden chemistry suggests they have remarkably different origins. Using atmospheric observations and sophisticated computer models, an international team of res...",
    "abstract": "Uranus and Neptune may look like planetary twins, but their hidden chemistry suggests they have remarkably different origins. Using atmospheric observations and sophisticated computer models, an international team of researchers discovered that Neptune’s deep atmosphere appears significantly richer in oxygen than Uranus’s. This surprising chemical difference suggests the two ice giants may not have formed from the same reservoir of cosmic materials as previously believed.",
    "pubDate": "Mon, 07 Dec 2026 04:28:44 EST",
    "category": "astro",
    "provider": "press",
    "source": "ScienceDaily Space"
  },
  {
    "title": "Cerebrospinal fluid and plasma proteomics identify molecular signatures of memory resilience trajectory in Alzheimer’s disease",
    "link": "https://www.nature.com/articles/s43587-026-01267-z",
    "description": "Nature Aging, Published online: 07 December 2026; doi:10.1038/s43587-026-01267-zWang et al. combined longitudinal memory trajectories with cerebrospinal fluid and blood proteomics across five cohorts and three platforms,...",
    "abstract": "Nature Aging, Published online: 07 December 2026; doi:10.1038/s43587-026-01267-zWang et al. combined longitudinal memory trajectories with cerebrospinal fluid and blood proteomics across five cohorts and three platforms, identifying 15 proteins associated with memory resilience in Alzheimer’s disease.",
    "pubDate": "2026-12-07T14:27:24.190437",
    "category": "longevity",
    "provider": "nature",
    "source": "Nature Aging"
  },
  {
    "title": "Generational gains in cognitive capacity and dementia incidence",
    "link": "https://www.nature.com/articles/s43587-026-01306-9",
    "description": "Nature Aging, Published online: 07 December 2026; doi:10.1038/s43587-026-01306-9Generational gains in cognitive capacity and dementia incidence",
    "abstract": "Nature Aging, Published online: 07 December 2026; doi:10.1038/s43587-026-01306-9Generational gains in cognitive capacity and dementia incidence",
    "pubDate": "2026-12-07T14:27:24.190413",
    "category": "longevity",
    "provider": "nature",
    "source": "Nature Aging"
  },
  {
    "title": "Rare variant analyses identify coronary artery disease susceptibility genes and suggest HEATR5A and IFIH1 as therapeutic targets",
    "link": "https://www.nature.com/articles/s41588-026-02840-3",
    "description": "Nature Genetics, Published online: 07 December 2026; doi:10.1038/s41588-026-02840-3Rare variant analyses revealed new associations with coronary artery disease, including three susceptibility genes identified through an ...",
    "abstract": "Nature Genetics, Published online: 07 December 2026; doi:10.1038/s41588-026-02840-3Rare variant analyses revealed new associations with coronary artery disease, including three susceptibility genes identified through an excess burden of predicted loss-of-function variants and six genes containing rare missense variants individually associated with disease risk.",
    "pubDate": "2026-12-07T14:27:24.126779",
    "category": "genetics",
    "provider": "nature",
    "source": "Nature Genetics"
  },
  {
    "title": "Conditional squeezing of a mechanical oscillator approaching the quantum regime",
    "link": "https://www.nature.com/articles/s41567-026-03537-4",
    "description": "Nature Physics, Published online: 07 December 2026; doi:10.1038/s41567-026-03537-4Squeezed states have reduced noise in one degree of freedom, making them an attractive resource for precision measurements. Now, a mechani...",
    "abstract": "Nature Physics, Published online: 07 December 2026; doi:10.1038/s41567-026-03537-4Squeezed states have reduced noise in one degree of freedom, making them an attractive resource for precision measurements. Now, a mechanical oscillator has been put into a squeezed state with uncertainty approaching the zero-point fluctuation level.",
    "pubDate": "2026-12-07T14:27:24.059172",
    "category": "physics",
    "provider": "nature",
    "source": "Nature Physics"
  },
  {
    "title": "Music to Einstein’s ears, snow leopards at twilight and detestable odours: 2026’s best Books in brief",
    "link": "https://www.nature.com/articles/d41586-026-03964-6",
    "description": "Nature, Published online: 07 December 2026; doi:10.1038/d41586-026-03964-6Reviewer extraordinaire Andrew Robinson highlights ten great reads from this year’s Books in brief column.",
    "abstract": "Nature, Published online: 07 December 2026; doi:10.1038/d41586-026-03964-6Reviewer extraordinaire Andrew Robinson highlights ten great reads from this year’s Books in brief column.",
    "pubDate": "2026-12-07T14:27:23.948966",
    "category": "bio",
    "provider": "nature",
    "source": "Nature"
  },
  {
    "title": "Cancer vaccines: how to achieve access for all",
    "link": "https://www.nature.com/articles/d41586-026-03966-4",
    "description": "Nature, Published online: 07 December 2026; doi:10.1038/d41586-026-03966-4Astonishing results for a personalized melanoma vaccine could signal a new era for cancer medicine. But cancer vaccines must be developed, made an...",
    "abstract": "Nature, Published online: 07 December 2026; doi:10.1038/d41586-026-03966-4Astonishing results for a personalized melanoma vaccine could signal a new era for cancer medicine. But cancer vaccines must be developed, made and tested in a different way if they are to reach all those who stand to benefit.",
    "pubDate": "2026-12-07T14:27:23.948953",
    "category": "bio",
    "provider": "nature",
    "source": "Nature"
  },
  {
    "title": "How secret work by female programmers laid the foundations for computing",
    "link": "https://www.nature.com/articles/d41586-026-03963-7",
    "description": "Nature, Published online: 07 December 2026; doi:10.1038/d41586-026-03963-7Stories of women at the US National Security Agency raise questions about who controls technology today.",
    "abstract": "Nature, Published online: 07 December 2026; doi:10.1038/d41586-026-03963-7Stories of women at the US National Security Agency raise questions about who controls technology today.",
    "pubDate": "2026-12-07T14:27:23.948941",
    "category": "bio",
    "provider": "nature",
    "source": "Nature"
  },
  {
    "title": "Will vibe-coded software help your research?",
    "link": "https://www.nature.com/articles/d41586-026-03814-5",
    "description": "Nature, Published online: 07 December 2026; doi:10.1038/d41586-026-03814-5Scientists are using large language models to create open-source software programs, including free versions of existing commercial tools.",
    "abstract": "Nature, Published online: 07 December 2026; doi:10.1038/d41586-026-03814-5Scientists are using large language models to create open-source software programs, including free versions of existing commercial tools.",
    "pubDate": "2026-12-07T14:27:23.948930",
    "category": "bio",
    "provider": "nature",
    "source": "Nature"
  },
  {
    "title": "Author Correction: Structure and mechanism of the human bile acid transporter OSTα–OSTβ",
    "link": "https://www.nature.com/articles/s41586-026-11515-2",
    "description": "Nature, Published online: 07 December 2026; doi:10.1038/s41586-026-11515-2Author Correction: Structure and mechanism of the human bile acid transporter OSTα–OSTβ",
    "abstract": "Nature, Published online: 07 December 2026; doi:10.1038/s41586-026-11515-2Author Correction: Structure and mechanism of the human bile acid transporter OSTα–OSTβ",
    "pubDate": "2026-12-07T14:27:23.948918",
    "category": "bio",
    "provider": "nature",
    "source": "Nature"
  },
  {
    "title": "Versatile antibody defangs two types of snake-venom toxins",
    "link": "https://www.nature.com/articles/d41586-026-03901-7",
    "description": "Nature, Published online: 07 December 2026; doi:10.1038/d41586-026-03901-7Immune molecule protects mice against lethal compounds made by some species of cobra and mamba.",
    "abstract": "Nature, Published online: 07 December 2026; doi:10.1038/d41586-026-03901-7Immune molecule protects mice against lethal compounds made by some species of cobra and mamba.",
    "pubDate": "2026-12-07T14:27:23.948881",
    "category": "bio",
    "provider": "nature",
    "source": "Nature"
  },
  {
    "title": "Scientists discover a hidden world of microbial activity on your skin",
    "link": "https://www.sciencedaily.com/releases/2026/12/261201005914.htm",
    "description": "Scientists have developed a powerful new technique that reveals the hidden activities of skin microbes, uncovering surprising patterns of microbial behavior and previously uncharacterized antimicrobial compounds. The bre...",
    "abstract": "Scientists have developed a powerful new technique that reveals the hidden activities of skin microbes, uncovering surprising patterns of microbial behavior and previously uncharacterized antimicrobial compounds. The breakthrough could reshape our understanding of skin health and lead to more targeted treatments for acne, eczema, and psoriasis.",
    "pubDate": "Sat, 05 Dec 2026 18:42:20 EST",
    "category": "longevity",
    "provider": "press",
    "source": "ScienceDaily Longevity"
  },
  {
    "title": "A hidden and potentially curable cause of high blood pressure may affect millions",
    "link": "https://www.sciencedaily.com/releases/2026/12/261203012630.htm",
    "description": "Scientists have uncovered hidden nighttime hormone surges that could explain why a common and potentially curable cause of high blood pressure often goes undiagnosed. An innovative wearable device could help doctors dete...",
    "abstract": "Scientists have uncovered hidden nighttime hormone surges that could explain why a common and potentially curable cause of high blood pressure often goes undiagnosed. An innovative wearable device could help doctors detect these abnormalities earlier, potentially preventing heart attacks, strokes, and other serious health problems.",
    "pubDate": "Sat, 05 Dec 2026 18:50:41 EST",
    "category": "longevity",
    "provider": "press",
    "source": "ScienceDaily Longevity"
  },
  {
    "title": "The same physics that holds matter together could be driving the universe apart",
    "link": "https://www.sciencedaily.com/releases/2026/12/261201005902.htm",
    "description": "One of the greatest mysteries in modern physics may have an unexpectedly familiar explanation. Researchers at the University of British Columbia and the University of Sheffield propose that dark energy, the mysterious fo...",
    "abstract": "One of the greatest mysteries in modern physics may have an unexpectedly familiar explanation. Researchers at the University of British Columbia and the University of Sheffield propose that dark energy, the mysterious force driving the accelerating expansion of the universe, could arise from the same fundamental physics that holds atomic nuclei together.",
    "pubDate": "Sun, 06 Dec 2026 02:34:35 EST",
    "category": "astro",
    "provider": "press",
    "source": "ScienceDaily Space"
  },
  {
    "title": "OpenAI claims another maths breakthrough as Poincaré conjecture falls to AI",
    "link": "https://www.nature.com/articles/d41586-026-03994-0",
    "description": "Nature, Published online: 05 December 2026; doi:10.1038/d41586-026-03994-0OpenAI says an AI model has overturned a longstanding conjecture in topology, closing a century-old saga if the results are verified.",
    "abstract": "Nature, Published online: 05 December 2026; doi:10.1038/d41586-026-03994-0OpenAI says an AI model has overturned a longstanding conjecture in topology, closing a century-old saga if the results are verified.",
    "pubDate": "2026-12-05T17:36:50.972891",
    "category": "bio",
    "provider": "nature",
    "source": "Nature"
  },
  {
    "title": "Popular joint pain supplement glucosamine linked to faster Alzheimer’s progression",
    "link": "https://www.sciencedaily.com/releases/2026/12/261203012316.htm",
    "description": "Researchers have uncovered a troubling link between glucosamine, a popular joint health supplement, and a 25% higher likelihood of progressing from mild cognitive impairment to dementia. The findings point to a hidden me...",
    "abstract": "Researchers have uncovered a troubling link between glucosamine, a popular joint health supplement, and a 25% higher likelihood of progressing from mild cognitive impairment to dementia. The findings point to a hidden metabolic dysfunction that may contribute to Alzheimer’s progression and could offer a new target for treatment.",
    "pubDate": "Fri, 04 Dec 2026 13:28:02 EST",
    "category": "longevity",
    "provider": "press",
    "source": "ScienceDaily Longevity"
  },
  {
    "title": "‘Exciting times’: stem-cell treatments for heart failure show promise",
    "link": "https://www.nature.com/articles/d41586-026-03930-2",
    "description": "Nature, Published online: 04 December 2026; doi:10.1038/d41586-026-03930-2Race to develop engineered tissue for damaged hearts heats up.",
    "abstract": "Nature, Published online: 04 December 2026; doi:10.1038/d41586-026-03930-2Race to develop engineered tissue for damaged hearts heats up.",
    "pubDate": "2026-12-05T00:23:10.228699",
    "category": "bio",
    "provider": "nature",
    "source": "Nature"
  },
  {
    "title": "What’s going on with AI and Internet encryption?",
    "link": "https://www.nature.com/articles/d41586-026-03989-x",
    "description": "Nature, Published online: 04 December 2026; doi:10.1038/d41586-026-03989-xWe round-up a week that has seen rumours, a quantum code-breaking algorithm, and calls urging the migration to post-quantum cryptography.",
    "abstract": "Nature, Published online: 04 December 2026; doi:10.1038/d41586-026-03989-xWe round-up a week that has seen rumours, a quantum code-breaking algorithm, and calls urging the migration to post-quantum cryptography.",
    "pubDate": "2026-12-05T00:23:10.228665",
    "category": "bio",
    "provider": "nature",
    "source": "Nature"
  },
  {
    "title": "Physical exercise promotes memory improvements via extracellular vesicles containing FNDC5/irisin in Alzheimer’s disease models",
    "link": "https://www.nature.com/articles/s43587-026-01261-5",
    "description": "Nature Aging, Published online: 04 December 2026; doi:10.1038/s43587-026-01261-5Rody et al. show that exercise-stimulated extracellular vesicles carry FNDC5/irisin and rescue memory deficits in mouse models of Alzheimer’...",
    "abstract": "Nature Aging, Published online: 04 December 2026; doi:10.1038/s43587-026-01261-5Rody et al. show that exercise-stimulated extracellular vesicles carry FNDC5/irisin and rescue memory deficits in mouse models of Alzheimer’s disease. This neuroprotective effect is lost following FNDC5/irisin depletion.",
    "pubDate": "2026-12-04T17:33:44.264016",
    "category": "longevity",
    "provider": "nature",
    "source": "Nature Aging"
  },
  {
    "title": "Removing genetic effects on plasma proteins enhances their utility as predictive disease biomarkers",
    "link": "https://www.nature.com/articles/s41588-026-02822-5",
    "description": "Nature Genetics, Published online: 04 December 2026; doi:10.1038/s41588-026-02822-5Analyses spanning a large set of proteins and diseases in the UK Biobank show that adjusting protein levels using protein polygenic score...",
    "abstract": "Nature Genetics, Published online: 04 December 2026; doi:10.1038/s41588-026-02822-5Analyses spanning a large set of proteins and diseases in the UK Biobank show that adjusting protein levels using protein polygenic scores improves their utility as predictive disease biomarkers.",
    "pubDate": "2026-12-04T17:33:43.056522",
    "category": "genetics",
    "provider": "nature",
    "source": "Nature Genetics"
  },
  {
    "title": "Local spectroscopy of loop current order in a kagome metal",
    "link": "https://www.nature.com/articles/s41567-026-03498-8",
    "description": "Nature Physics, Published online: 04 December 2026; doi:10.1038/s41567-026-03498-8Whether a loop current order underlies the time-reversal-symmetry-breaking state observed in kagome metals remains an open question. Now, ...",
    "abstract": "Nature Physics, Published online: 04 December 2026; doi:10.1038/s41567-026-03498-8Whether a loop current order underlies the time-reversal-symmetry-breaking state observed in kagome metals remains an open question. Now, atomic-scale magnetic probes reveal spectroscopic signatures consistent with loop current order in CsV3Sb5.",
    "pubDate": "2026-12-04T17:33:42.977717",
    "category": "physics",
    "provider": "nature",
    "source": "Nature Physics"
  },
  {
    "title": "A millisecond pulsar in an extremely eccentric double neutron star system",
    "link": "https://www.nature.com/articles/s41567-026-03535-6",
    "description": "Nature Physics, Published online: 04 December 2026; doi:10.1038/s41567-026-03535-6The pulsar PSR J0653+0443 features an extreme orbital eccentricity, which might be relevant for our understanding of binary stellar evolut...",
    "abstract": "Nature Physics, Published online: 04 December 2026; doi:10.1038/s41567-026-03535-6The pulsar PSR J0653+0443 features an extreme orbital eccentricity, which might be relevant for our understanding of binary stellar evolution.",
    "pubDate": "2026-12-04T17:33:42.977706",
    "category": "physics",
    "provider": "nature",
    "source": "Nature Physics"
  },
  {
    "title": "A singular system",
    "link": "https://www.nature.com/articles/s41567-026-03549-0",
    "description": "Nature Physics, Published online: 04 December 2026; doi:10.1038/s41567-026-03549-0A system with two neutron stars has a barely bound orbit, which is promising for tests of general relativity. During the very close passag...",
    "abstract": "Nature Physics, Published online: 04 December 2026; doi:10.1038/s41567-026-03549-0A system with two neutron stars has a barely bound orbit, which is promising for tests of general relativity. During the very close passage through the periastron, gravitational waves are emitted that may be seen by future experiments.",
    "pubDate": "2026-12-04T17:33:42.977694",
    "category": "physics",
    "provider": "nature",
    "source": "Nature Physics"
  },
  {
    "title": "Quantum skyrmion topology outlives entanglement",
    "link": "https://www.nature.com/articles/s41567-026-03546-3",
    "description": "Nature Physics, Published online: 04 December 2026; doi:10.1038/s41567-026-03546-3Integrated nanophotonics can be used to implement quantum information technologies. An integrated platform with on-chip preparation of qua...",
    "abstract": "Nature Physics, Published online: 04 December 2026; doi:10.1038/s41567-026-03546-3Integrated nanophotonics can be used to implement quantum information technologies. An integrated platform with on-chip preparation of quantum skyrmions enables preservation of skyrmion properties in the presence of noise, outliving entanglement.",
    "pubDate": "2026-12-04T17:33:42.977672",
    "category": "physics",
    "provider": "nature",
    "source": "Nature Physics"
  },
  {
    "title": "Extreme eccentricity in double neutron stars without exotic physics",
    "link": "https://www.nature.com/articles/s41550-026-02978-4",
    "description": "Nature Astronomy, Published online: 04 December 2026; doi:10.1038/s41550-026-02978-4A double neutron star with an extremely elongated orbit can be explained by standard supernova physics rather than exotic formation scen...",
    "abstract": "Nature Astronomy, Published online: 04 December 2026; doi:10.1038/s41550-026-02978-4A double neutron star with an extremely elongated orbit can be explained by standard supernova physics rather than exotic formation scenarios. Future measurements of its motion will reveal the kick imparted by the supernova.",
    "pubDate": "2026-12-04T17:33:42.915320",
    "category": "astro",
    "provider": "nature",
    "source": "Nature Astronomy"
  },
  {
    "title": "Catching the reflected light of distant Jupiters",
    "link": "https://www.nature.com/articles/s41550-026-03043-w",
    "description": "Nature Astronomy, Published online: 04 December 2026; doi:10.1038/s41550-026-03043-wThe Nancy Grace Roman space telescope is currently being commissioned to directly observe Jupiter-like worlds in other solar systems. It...",
    "abstract": "Nature Astronomy, Published online: 04 December 2026; doi:10.1038/s41550-026-03043-wThe Nancy Grace Roman space telescope is currently being commissioned to directly observe Jupiter-like worlds in other solar systems. Its Coronagraph Instrument is a trial run for those that may eventually image alien Earths.",
    "pubDate": "2026-12-04T17:33:42.915300",
    "category": "astro",
    "provider": "nature",
    "source": "Nature Astronomy"
  },
  {
    "title": "The suns of Jupiter",
    "link": "https://www.nature.com/articles/d41586-026-03526-w",
    "description": "Nature, Published online: 04 December 2026; doi:10.1038/d41586-026-03526-wGas pressure.",
    "abstract": "Nature, Published online: 04 December 2026; doi:10.1038/d41586-026-03526-wGas pressure.",
    "pubDate": "2026-12-04T17:33:42.831496",
    "category": "bio",
    "provider": "nature",
    "source": "Nature"
  },
  {
    "title": "‘Academic locusts’ are swarming conference lunch tables. But are they listening to the lectures?",
    "link": "https://www.nature.com/articles/d41586-026-03759-9",
    "description": "Nature, Published online: 04 December 2026; doi:10.1038/d41586-026-03759-9Sweet and savoury treats can help graduate students to feel at ease in what can be an intimidating environment, according to a Chinese social-medi...",
    "abstract": "Nature, Published online: 04 December 2026; doi:10.1038/d41586-026-03759-9Sweet and savoury treats can help graduate students to feel at ease in what can be an intimidating environment, according to a Chinese social-media trend.",
    "pubDate": "2026-12-04T17:33:42.831486",
    "category": "bio",
    "provider": "nature",
    "source": "Nature"
  },
  {
    "title": "What the world’s biggest AI research conference reveals about the future of the field",
    "link": "https://www.nature.com/articles/d41586-026-02726-8",
    "description": "Nature, Published online: 04 December 2026; doi:10.1038/d41586-026-02726-8As NeurIPS grows, giants such as OpenAI and Anthropic are changing the way cutting-edge work is shared.",
    "abstract": "Nature, Published online: 04 December 2026; doi:10.1038/d41586-026-02726-8As NeurIPS grows, giants such as OpenAI and Anthropic are changing the way cutting-edge work is shared.",
    "pubDate": "2026-12-04T17:33:42.831473",
    "category": "bio",
    "provider": "nature",
    "source": "Nature"
  },
  {
    "title": "Why AI alone can’t end language inequality in science",
    "link": "https://www.nature.com/articles/d41586-026-03959-3",
    "description": "Nature, Published online: 04 December 2026; doi:10.1038/d41586-026-03959-3Language support should be treated as shared scientific infrastructure, not a privilege available only to those who can afford it.",
    "abstract": "Nature, Published online: 04 December 2026; doi:10.1038/d41586-026-03959-3Language support should be treated as shared scientific infrastructure, not a privilege available only to those who can afford it.",
    "pubDate": "2026-12-04T17:33:42.831460",
    "category": "bio",
    "provider": "nature",
    "source": "Nature"
  },
  {
    "title": "Author Correction: Delayed electron–hole recombination in a pseudo-direct semiconductor",
    "link": "https://www.nature.com/articles/s41586-026-11503-6",
    "description": "Nature, Published online: 04 December 2026; doi:10.1038/s41586-026-11503-6Author Correction: Delayed electron–hole recombination in a pseudo-direct semiconductor",
    "abstract": "Nature, Published online: 04 December 2026; doi:10.1038/s41586-026-11503-6Author Correction: Delayed electron–hole recombination in a pseudo-direct semiconductor",
    "pubDate": "2026-12-04T17:33:42.831419",
    "category": "bio",
    "provider": "nature",
    "source": "Nature"
  },
  {
    "title": "Seeing the future with enterprise AI",
    "link": "https://news.mit.edu/2026/seeing-future-with-enterprise-ai-kalyan-veeramachaneni-1203",
    "description": "Over the past few years, machine learning and artificial intelligence have transformed how people write, code, and manage everyday tasks. But Kalyan Veeramachaneni, a principal research scientist at the MIT Laboratory fo...",
    "abstract": "Over the past few years, machine learning and artificial intelligence have transformed how people write, code, and manage everyday tasks. But Kalyan Veeramachaneni, a principal research scientist at the MIT Laboratory for Information and Decision Systems (LIDS), believes another area is ripe for disruption: enterprise data.&nbsp;For more than a decade, Veeramachaneni and his Data to AI lab have used these powerful technologies to help enterprises solve problems, increase efficiency, and even peek into the future. The lab works closely with collaborators in industries as varied as food science, banking, and mining, building AI systems that allow companies to maximize the power of their data and to plan for issues like credit fraud and component failure.&nbsp;As news cycles roil, and the hype around particular applications ebbs and flows, Veeramachaneni has stayed focused. \"I always look for research problems in industry,\" he says. For him, the real-life conundrums that come up there are a way into more abstract problems, and thus broader solutions. \"Fundamental ideas have come out of that,\" including automated feature engineering and synthetic data, he says.&nbsp;Working in AI for so long has given Veeramachaneni a thousand-foot view of how the field has evolved and progressed. But collaborating with industry has also grounded him. Grinding day in and day out on real problems, \"you understand the struggles of using AI,\" he says — and can improve those, too.Sniffing out solutionsKalyan's first important encounter with industry came in 2010, when he began working with a global flavor and fragrance company that develops scents and flavors for major brands across the world. Flavor and fragrance companies rely heavily on consumer testing to determine how potential customers react to tastes and smells.For this project, the company gave testers a number of different yogurts and asked them to group similarly flavored ones together. But due to the limits of sensory perception, as well as the \"smell fatigue\" that sets in after experiencing multiple scents in a row, no individual tester could even come close to grouping all the flavors. \"The challenge was: They have 100 [yogurts] to sort, but each person can only do nine or 10,\" Veeramachaneni says.&nbsp;To solve this problem, the company would give overlapping subsets of flavors to different testers, then stitch together their responses. But if there was uncertainty or disagreement, they would have to bring the testers back, sometimes again and again.&nbsp;This industry challenge led Veeramachaneni to formulate a problem that had not previously been defined in machine learning: how to choose which overlapping subsets of products to show people, using their previous responses to reach a stable consensus with fewer assessments. They called it “Active Collaborative Categorization,” and developed algorithms that learn from each round of human groupings to decide which products to present next. Food and beverage companies still use this process today.Predicting the future with featuresAfter working with the flavor and fragrance company, Veeramachaneni and his colleagues turned their focus to another powerful application for machine learning in industry: predictive AI. Predictive AI models use data from the past to forecast future events. With them, enterprises can marshal the large amount of data they've gathered over the years to spot anomalies and make predictions.&nbsp;Key to this process is a step called feature engineering. Features are patterns in data — correlations between existing inputs and outputs that the model can learn from.&nbsp;As Veeramachaneni worked on different predictive AI problems — developing models that could predict everything from a driver's post-gym music preferences to acute hypotensive events in an intensive care unit — he realized that across these domains, \"feature engineering was the bottleneck\" slowing down progress, he says. He also realized that addressing this bottleneck usually involved the same steps and the same types of data processing. This led him and his colleagues to develop Deep Feature Synthesis, an automated feature creation algorithm. By methodically stacking and recombining smaller functions called primitives, the algorithm comes up with an exhaustive list of possible features, even when data are limited.&nbsp;In 2015, Veeramachaneni heard from the Spanish bank BBVA. The security and engineering team there wanted to improve their in-house fraud detection model that would detect and block suspicious transactions. But when they tried adapting existing machine-learning models, they would get too many false positives: the same net that caught real fraud was also snagging legitimate customers who happened to be making one-off large purchases or shopping far from home. \"They came to us and said, 'Could you improve this?'\" he recalls.&nbsp;For Veeramachaneni, this was a chance to see whether a technique pioneered for one area of industry could be extended to another. He and his colleagues used deep feature synthesis to build a new fraud detection model for BBVA. Because the model pulled much more information out of each transaction — whether the customer was physically in the store, for instance, or whether a transaction was unusual for a Friday morning — it reduced false positives by 54 percent while continuing to detect actual fraud, saving BBVA hundreds of thousands of dollars and their customers countless headaches.&nbsp;This is a textbook example of his method, Veeramachaneni says: \"First I figured out a research problem by solving an enterprise problem. Then we automated it. Then BBVA came, and [the automated method] actually solved their problem.\"&nbsp;Since then, companies in a wide variety of industries have implemented automated feature engineering, with similar results.More recently, Veeramachaneni has been working with the Brazilian iron ore mining company Vale. Their solution, which is under development, will predict when different components of their large, complex hauling trucks might experience unplanned downtime. In the past, this process would focus on big, expensive components, like an engine. But now, it can even predict downtime for smaller components, such as individual tires.&nbsp;Solving data bottlenecksThe challenges that come with AI deployment have changed since 2010, Veeramachaneni says. When he first started out, getting a company set up with an effective AI program required \"software products, education, road maps, and data\" — products to turn data into useful analysis or predictions, education to teach employees how to use those products, roadmaps to set the company on a sustainable path, and data at the heart of it all.&nbsp;With the current AI renaissance, \"access to software products is not a problem anymore,\" he says. Neither is education, because everyone now has access to resources that can teach them about AI concepts or even help them create their own software.&nbsp;But not everything has improved at the same rate as products and education. Now that those problems have been solved, \"data is the bottleneck\" to AI progress, says Veeramachaneni. The same data limitations that plagued the yogurt testers in 2010 still exist today. \"AI is hungry for high-quality data with human knowledge embedded in it,\" he says. \"It was true then, and it's a hundred times as true now.\"&nbsp;The ubiquity of data bottlenecks has led Veeramachaneni to spend more and more time exploring synthetic data — data that maintain the statistical integrity of enterprise data, but are not based on any individual real events. Companies can create synthetic data to fit any number of scenarios, and then use them to train, test, and validate software, including AI models. \"This data preserves the intent, patterns, and clues humans left behind,\" Veeramachaneni says, \"but can be generated at scale to help AI reason better.\" At his startup, DataCebo, Veeramachaneni and his team provide enterprises with a platform that allows them to generate realistic synthetic data quickly.&nbsp;Synthetic data can create huge opportunities for businesses by fixing the data bottleneck. But their use opens up a suite of new questions, including around bias and efficacy.&nbsp;If the past 15 years have taught Veeramachaneni anything, though, it's that problems like this are opportunities for breakthroughs. \"This is going to get solved, right?\" he says, enthusiasm evident in his voice. \"This is going to be interesting to work on.\"",
    "pubDate": "Thu, 03 Dec 2026 16:35:00 -0500",
    "category": "ai_tech",
    "provider": "press",
    "source": "MIT News AI"
  },
  {
    "title": "Could AI be used to predict pregnancy complications?",
    "link": "https://news.mit.edu/2026/could-ai-be-used-predict-pregnancy-complications-1203",
    "description": "The United States has the highest maternal mortality rate across high-income nations. That number is especially pronounced in marginalized groups across the U.S.&nbsp;Now, as artificial intelligence tools are being rolle...",
    "abstract": "The United States has the highest maternal mortality rate across high-income nations. That number is especially pronounced in marginalized groups across the U.S.&nbsp;Now, as artificial intelligence tools are being rolled out in hospitals across the nation for purposes like note-taking and suggesting treatments, researchers are wondering whether there might be ways to build models that can analyze and detect risk.A team of researchers from MIT’s&nbsp;Abdul Latif Jameel Clinic for Machine Learning in Health (MIT Jameel Clinic) and Kaiser Permanente Northern California recently explored whether AI could be used to more accurately detect risk to mothers during pregnancy.“There is a pretty consistent desire for the American, and global, public to support healthy pregnancy outcomes,” says Marzyeh Ghassemi, an electrical engineering and computer science associate professor, who was the team’s co-principal investigator with affiliations at the MIT Jameel Clinic and the Laboratory of Information and Decision Systems (LIDS).In an open-access paper published in&nbsp;Nature Communications Health, co-senior author Ghassemi, along with co-senior author Yeyi Zhu, a research scientist at Kaiser Permanente Northern California and professor at the Kaiser Permanente Bernard J. Tyson School of Medicine, shared their initial findings.The MIT team, led by Ghassemi, designed an AI model trained on a dataset provided by Kaiser Permanente Northern California that contained data from more than 400,000 pregnancies over 10 years. The work looked at seven different risk categories for pregnancy and adverse birth outcomes: preeclampsia, gestational hypertension, gestational diabetes, preterm birth, stillbirth, placental abruption, and small for gestational age.First, the team conducted a review of over 800 papers that had been published on machine learning (ML) for pregnancy complications. They found that prior work often required specialized data or had strict inclusion criteria that limited the generalizability of models — in other words, the models performed poorly when tested on patient data that looked different than the patient data that the model was trained on. Further, many studies did not forecast future complications, but instead were focused on the identification or outcome from an already existing disease.&nbsp;To create more generalized models, the researchers used de-identified patient datasets from Kaiser Permanente Northern California and then validated their findings by testing against another smaller dataset from “All of Us,” an open-access biomedical research project developed by the National Institutes of Health.Data for each patient included age, sex, race and ethnicity, education, and social vulnerability, as well as laboratory values and vital signs that are routinely collected during pregnancy. These data were used to build ML models that predicted the onset of future pregnancy complications and birth outcomes using past data.&nbsp;&nbsp;One thing the researchers hoped to uncover is whether there are critical measurements that hospitals could be taking that would make these predictions more accurate.“A big goal to study was to figure out what could change literally today if we deployed one of these systems, versus what would we need more information for,” says Cassandra Parent, a PhD candidate in Ghassemi’s lab and the first author on the paper. “We found that [gestational] diabetes, preeclampsia, gestational hypertension … these could have clinical impact while still being economically viable options, whereas [predicting birth] outcomes might not.”Parent says that future iterations of this research may include more information from doctor’s visits to the model, such as clinical notes or ultrasound images, to see whether the predication ability changes.The authors also found that consistent blood pressure monitoring can significantly increase prediction capacity. Ghassemi explained that as someone moves later into their pregnancy, blood pressure measurements become very important for determining things like preeclampsia or preterm birth. One relatively affordable way to improve a targeted model’s prediction abilities could be to deploy at-home blood pressure monitoring cuffs to people who are flagged at a higher risk for complications.While this early model isn’t yet ready to be rolled out in doctors’ offices, the work raises questions about what information doctors could collect to improve early prediction of maternal mortality, and the team hopes their research will lead to minor tweaks in clinical practice that could be lifesaving.“Our findings suggest that routinely collected health data can help identify individuals at increased risk for certain pregnancy complications early in pregnancy, but predicting risk is only the first step,” says Zhu. “We still need to determine whether these models provide meaningful information beyond existing clinical assessments, how they could fit into routine prenatal care, and, most importantly, whether using them would actually improve maternal and infant health outcomes.”Ghassemi hopes the next round of their research can include a clinical trial inside a hospital system to ensure their estimates work well in practice. She also thinks their initial work can serve as a framework for how other researchers can think about the efficacy of medical predictions. Her team found that some of the data they looked at would under-predict pregnancy complications for subsets of the population, like gestational hypertension in Black women. She stresses that in creating these models, it’s important to examine their robustness across different age groups and different demographic factors.“We would like to see a shift in machine learning research in health where papers&nbsp;don’t just target predicting an outcome. Instead, we should target predictions that matter because they can be tied to health condition prevention, management, and recovery,” says Ghassemi.",
    "pubDate": "Thu, 03 Dec 2026 17:00:00 -0500",
    "category": "ai_tech",
    "provider": "press",
    "source": "MIT News AI"
  },
  {
    "title": "Scientists discover an overlooked protein that may play a key role in Alzheimer’s",
    "link": "https://www.sciencedaily.com/releases/2026/11/261128193135.htm",
    "description": "Scientists have uncovered a potentially important new player in Alzheimer’s disease, a protein called meprin-β that may be linked to the buildup of harmful beta-amyloid in the brain. Researchers found elevated levels of ...",
    "abstract": "Scientists have uncovered a potentially important new player in Alzheimer’s disease, a protein called meprin-β that may be linked to the buildup of harmful beta-amyloid in the brain. Researchers found elevated levels of the protein’s active form in the brains and cerebrospinal fluid of people with Alzheimer’s, with brain levels rising during the more advanced stages of the disease.",
    "pubDate": "Fri, 04 Dec 2026 02:07:52 EST",
    "category": "longevity",
    "provider": "press",
    "source": "ScienceDaily Longevity"
  },
  {
    "title": "Scientists discover a hidden bone-building switch that could fight osteoporosis",
    "link": "https://www.sciencedaily.com/releases/2026/12/261202040430.htm",
    "description": "Scientists have discovered a molecular switch that helps build stronger bones while preventing their breakdown, offering a promising new approach to treating osteoporosis. An experimental compound that activates this swi...",
    "abstract": "Scientists have discovered a molecular switch that helps build stronger bones while preventing their breakdown, offering a promising new approach to treating osteoporosis. An experimental compound that activates this switch strengthened bones in mice and has previously been shown to boost muscle strength.",
    "pubDate": "Fri, 04 Dec 2026 02:36:17 EST",
    "category": "longevity",
    "provider": "press",
    "source": "ScienceDaily Longevity"
  },
  {
    "title": "Cephalopod brain expansion is driven by neurogenic organs outside the central nervous system",
    "link": "https://www.science.org/doi/abs/10.1126/science.aee8374?af=R",
    "description": "Science, Volume 394, Issue 6828, December 2026.",
    "abstract": "Science, Volume 394, Issue 6828, December 2026.",
    "pubDate": "2026-12-04T08:47:59.487737",
    "category": "physics",
    "provider": "science",
    "source": "Science"
  },
  {
    "title": "Opposing regulation of emotional versus physical pain by oxytocin in the mouse insular cortex",
    "link": "https://www.science.org/doi/abs/10.1126/science.aee5904?af=R",
    "description": "Science, Volume 394, Issue 6828, December 2026.",
    "abstract": "Science, Volume 394, Issue 6828, December 2026.",
    "pubDate": "2026-12-04T08:47:59.487727",
    "category": "physics",
    "provider": "science",
    "source": "Science"
  },
  {
    "title": "A universal platform for semiconducting hydrogels and circuits",
    "link": "https://www.science.org/doi/abs/10.1126/science.aec6049?af=R",
    "description": "Science, Volume 394, Issue 6828, Page 1134-1139, December 2026.",
    "abstract": "Science, Volume 394, Issue 6828, Page 1134-1139, December 2026.",
    "pubDate": "2026-12-04T08:47:59.487716",
    "category": "physics",
    "provider": "science",
    "source": "Science"
  },
  {
    "title": "Genomic insights into population dynamics at the agropastoral crossroads of East Eurasia",
    "link": "https://www.science.org/doi/abs/10.1126/science.aeb5120?af=R",
    "description": "Science, Volume 394, Issue 6828, December 2026.",
    "abstract": "Science, Volume 394, Issue 6828, December 2026.",
    "pubDate": "2026-12-04T08:47:59.487705",
    "category": "physics",
    "provider": "science",
    "source": "Science"
  },
  {
    "title": "A trove of antiviral TRIM family E3 ligases in reptiles",
    "link": "https://www.science.org/doi/abs/10.1126/science.adz8341?af=R",
    "description": "Science, Volume 394, Issue 6828, Page 1090-1095, December 2026.",
    "abstract": "Science, Volume 394, Issue 6828, Page 1090-1095, December 2026.",
    "pubDate": "2026-12-04T08:47:59.487693",
    "category": "physics",
    "provider": "science",
    "source": "Science"
  },
  {
    "title": "Science must resist casting the public as passive",
    "link": "https://www.science.org/doi/abs/10.1126/science.aem2610?af=R",
    "description": "Science, Volume 394, Issue 6828, Page 1067-1068, December 2026.",
    "abstract": "Science, Volume 394, Issue 6828, Page 1067-1068, December 2026.",
    "pubDate": "2026-12-04T08:47:59.487668",
    "category": "physics",
    "provider": "science",
    "source": "Science"
  },
  {
    "title": "Jon Clardy obituary: virtuosic detective of natural molecules",
    "link": "https://www.nature.com/articles/d41586-026-03893-4",
    "description": "Nature, Published online: 03 December 2026; doi:10.1038/d41586-026-03893-4He pioneered chemical biology, and the structures he elucidated transformed fields from medicinal chemistry and neuroscience to microbiology.",
    "abstract": "Nature, Published online: 03 December 2026; doi:10.1038/d41586-026-03893-4He pioneered chemical biology, and the structures he elucidated transformed fields from medicinal chemistry and neuroscience to microbiology.",
    "pubDate": "2026-12-04T08:47:58.400629",
    "category": "bio",
    "provider": "nature",
    "source": "Nature"
  },
  {
    "title": "What is Lean? A guide to the software verifying AI maths breakthroughs",
    "link": "https://www.nature.com/articles/d41586-026-03876-5",
    "description": "Nature, Published online: 03 December 2026; doi:10.1038/d41586-026-03876-5The once-obscure system has been instrumental in validating proofs of groundbreaking maths problems.",
    "abstract": "Nature, Published online: 03 December 2026; doi:10.1038/d41586-026-03876-5The once-obscure system has been instrumental in validating proofs of groundbreaking maths problems.",
    "pubDate": "2026-12-04T08:47:58.400616",
    "category": "bio",
    "provider": "nature",
    "source": "Nature"
  },
  {
    "title": "Photochemical isomerization of alkyl pyridines",
    "link": "https://www.nature.com/articles/s41586-026-11500-9",
    "description": "Nature, Published online: 03 December 2026; doi:10.1038/s41586-026-11500-9Photochemical isomerization of alkyl pyridines",
    "abstract": "Nature, Published online: 03 December 2026; doi:10.1038/s41586-026-11500-9Photochemical isomerization of alkyl pyridines",
    "pubDate": "2026-12-04T08:47:58.400604",
    "category": "bio",
    "provider": "nature",
    "source": "Nature"
  },
  {
    "title": "A drug to help keep common breast tumours at bay",
    "link": "https://www.nature.com/articles/d41586-026-03902-6",
    "description": "Nature, Published online: 03 December 2026; doi:10.1038/d41586-026-03902-6The compound giredestrant leads to the destruction of oestrogen receptors, removing one driver of breast cancer growth.",
    "abstract": "Nature, Published online: 03 December 2026; doi:10.1038/d41586-026-03902-6The compound giredestrant leads to the destruction of oestrogen receptors, removing one driver of breast cancer growth.",
    "pubDate": "2026-12-04T08:47:58.400593",
    "category": "bio",
    "provider": "nature",
    "source": "Nature"
  },
  {
    "title": "Editorial Expression of Concern: The prolyl isomerase Pin1 reveals a mechanism to control p53 functions after genotoxic insults",
    "link": "https://www.nature.com/articles/s41586-026-11476-6",
    "description": "Nature, Published online: 03 December 2026; doi:10.1038/s41586-026-11476-6Editorial Expression of Concern: The prolyl isomerase Pin1 reveals a mechanism to control p53 functions after genotoxic insults",
    "abstract": "Nature, Published online: 03 December 2026; doi:10.1038/s41586-026-11476-6Editorial Expression of Concern: The prolyl isomerase Pin1 reveals a mechanism to control p53 functions after genotoxic insults",
    "pubDate": "2026-12-04T08:47:58.400579",
    "category": "bio",
    "provider": "nature",
    "source": "Nature"
  },
  {
    "title": "A rare runaway pulsar hurtles away from home",
    "link": "https://www.nature.com/articles/d41586-026-03915-1",
    "description": "Nature, Published online: 04 December 2026; doi:10.1038/d41586-026-03915-1A supernova propelled the object at such a high speed that it escaped its stellar habitat — and earned the nickname Speedy.",
    "abstract": "Nature, Published online: 04 December 2026; doi:10.1038/d41586-026-03915-1A supernova propelled the object at such a high speed that it escaped its stellar habitat — and earned the nickname Speedy.",
    "pubDate": "2026-12-04T08:47:58.400552",
    "category": "bio",
    "provider": "nature",
    "source": "Nature"
  },
  {
    "title": "Popular brain-boosting supplement ingredient linked to shorter lifespan in men",
    "link": "https://www.sciencedaily.com/releases/2026/11/261130220504.htm",
    "description": "Higher levels of tyrosine, an amino acid found in protein-rich foods and popular brain-boosting supplements, may shorten men's lifespan by nearly one year. The surprising absence of a similar effect in women points to an...",
    "abstract": "Higher levels of tyrosine, an amino acid found in protein-rich foods and popular brain-boosting supplements, may shorten men's lifespan by nearly one year. The surprising absence of a similar effect in women points to an overlooked biological difference in how men and women age.",
    "pubDate": "Thu, 03 Dec 2026 00:41:43 EST",
    "category": "longevity",
    "provider": "press",
    "source": "ScienceDaily Longevity"
  },
  {
    "title": "The Milky Way appears to stare back at Earth in a stunning cosmic illusion",
    "link": "https://www.sciencedaily.com/releases/2026/11/261129061045.htm",
    "description": "A spectacular photograph taken in Brazil captures the Milky Way forming what appears to be a giant cosmic eye. Colorful nebulae and dark dust lanes illuminate the sky above a landscape of white sand dunes and dark lagoon...",
    "abstract": "A spectacular photograph taken in Brazil captures the Milky Way forming what appears to be a giant cosmic eye. Colorful nebulae and dark dust lanes illuminate the sky above a landscape of white sand dunes and dark lagoons. Clever framing and wide-angle photography create the extraordinary illusion of an eye that is half celestial and half terrestrial.",
    "pubDate": "Wed, 02 Dec 2026 07:58:22 EST",
    "category": "astro",
    "provider": "press",
    "source": "ScienceDaily Space"
  },
  {
    "title": "NASA’s Europa Clipper is about to slingshot past Earth on its way to a hidden alien ocean",
    "link": "https://www.sciencedaily.com/releases/2026/11/261129061048.htm",
    "description": "NASA’s Europa Clipper is preparing for a high-speed flyby of Earth that will slingshot it toward Jupiter and one of the solar system’s most promising potentially habitable moons. The maneuver will conserve fuel while giv...",
    "abstract": "NASA’s Europa Clipper is preparing for a high-speed flyby of Earth that will slingshot it toward Jupiter and one of the solar system’s most promising potentially habitable moons. The maneuver will conserve fuel while giving scientists a rare opportunity to test and calibrate all nine of the spacecraft’s scientific instruments.",
    "pubDate": "Wed, 02 Dec 2026 07:40:02 EST",
    "category": "astro",
    "provider": "press",
    "source": "ScienceDaily Space"
  },
  {
    "title": "Galileo may have built a remarkable telescope that history forgot",
    "link": "https://www.sciencedaily.com/releases/2026/11/261129061051.htm",
    "description": "A forgotten 1666 manuscript may reveal a previously unknown technological achievement by Galileo Galilei. A researcher discovered detailed descriptions and drawings of a four-lens telescope explicitly attributed to the f...",
    "abstract": "A forgotten 1666 manuscript may reveal a previously unknown technological achievement by Galileo Galilei. A researcher discovered detailed descriptions and drawings of a four-lens telescope explicitly attributed to the famous scientist. If confirmed, the finding would push back the known history of four-lens telescopes by more than a decade. It could also provide unprecedented insight into Galileo’s experiments with optical technology.",
    "pubDate": "Wed, 02 Dec 2026 20:50:52 EST",
    "category": "astro",
    "provider": "press",
    "source": "ScienceDaily Space"
  },
  {
    "title": "Astronomers discover a triple-star system that should not exist just 28 light-years away",
    "link": "https://www.sciencedaily.com/releases/2026/11/261130075004.htm",
    "description": "Astronomers hunting for exoplanets have discovered a bizarre triple-star system just 28 light-years from Earth that seemingly should not exist. The system contains two dead stars and a red dwarf that somehow survived the...",
    "abstract": "Astronomers hunting for exoplanets have discovered a bizarre triple-star system just 28 light-years from Earth that seemingly should not exist. The system contains two dead stars and a red dwarf that somehow survived the dramatic transformation of its closest stellar companion. Its unexpected orbital arrangement challenges existing theories of stellar evolution.",
    "pubDate": "Thu, 03 Dec 2026 04:34:08 EST",
    "category": "astro",
    "provider": "press",
    "source": "ScienceDaily Space"
  },
  {
    "title": "Population aging and care system sustainability: understanding demand, supply and policy options",
    "link": "https://www.nature.com/articles/s43587-026-01289-7",
    "description": "Nature Aging, Published online: 02 December 2026; doi:10.1038/s43587-026-01289-7Health and long-term care systems are an important pillar of the social determinants of health that is challenged by population aging. This ...",
    "abstract": "Nature Aging, Published online: 02 December 2026; doi:10.1038/s43587-026-01289-7Health and long-term care systems are an important pillar of the social determinants of health that is challenged by population aging. This Review shows how coverage, care models, workforce and financing choices shape whether these systems can sustainably deliver quality, affordable care to older individuals.",
    "pubDate": "2026-12-03T15:25:03.147168",
    "category": "longevity",
    "provider": "nature",
    "source": "Nature Aging"
  },
  {
    "title": "APOE genotype modulates glial responses and myelin homeostasis during aging",
    "link": "https://www.nature.com/articles/s43587-026-01283-z",
    "description": "Nature Aging, Published online: 03 December 2026; doi:10.1038/s43587-026-01283-zIntegrating glial single-cell RNA sequencing and cell-type-specific proteomics, this study reveals distinct effects of APOE on aging: APOE2 ...",
    "abstract": "Nature Aging, Published online: 03 December 2026; doi:10.1038/s43587-026-01283-zIntegrating glial single-cell RNA sequencing and cell-type-specific proteomics, this study reveals distinct effects of APOE on aging: APOE2 fosters resilient glial responses and myelin preservation, whereas APOE4 drives proteomic and myelination disruption.",
    "pubDate": "2026-12-03T15:25:03.147143",
    "category": "longevity",
    "provider": "nature",
    "source": "Nature Aging"
  },
  {
    "title": "A T2T-CHM13 recombination map and globally diverse haplotype reference panel improve phasing and imputation",
    "link": "https://www.nature.com/articles/s41588-026-02860-z",
    "description": "Nature Genetics, Published online: 03 December 2026; doi:10.1038/s41588-026-02860-zA reference T2T-CHM13 recombination map and phased haplotype panel derived from 3,202 samples from the 1000 Genomes Project improve stati...",
    "abstract": "Nature Genetics, Published online: 03 December 2026; doi:10.1038/s41588-026-02860-zA reference T2T-CHM13 recombination map and phased haplotype panel derived from 3,202 samples from the 1000 Genomes Project improve statistical phasing and imputation for samples from diverse human populations.",
    "pubDate": "2026-12-03T15:25:01.879307",
    "category": "genetics",
    "provider": "nature",
    "source": "Nature Genetics"
  },
  {
    "title": "An ancient fusion gene harboring kinase and transcription factor domains confers stem rust resistance in wheat",
    "link": "https://www.nature.com/articles/s41588-026-02850-1",
    "description": "Nature Genetics, Published online: 03 December 2026; doi:10.1038/s41588-026-02850-1Wild ancestors of crops provide sources of disease resistance. This study identifies and characterizes an ancient kinase fusion gene, PKC...",
    "abstract": "Nature Genetics, Published online: 03 December 2026; doi:10.1038/s41588-026-02850-1Wild ancestors of crops provide sources of disease resistance. This study identifies and characterizes an ancient kinase fusion gene, PKCL1, originating from Aegilops speltoides, that confers broad-spectrum resistance to wheat stem rust.",
    "pubDate": "2026-12-03T15:25:01.879294",
    "category": "genetics",
    "provider": "nature",
    "source": "Nature Genetics"
  },
  {
    "title": "An ancient kinase fusion resists stem rust",
    "link": "https://www.nature.com/articles/s41588-026-02867-6",
    "description": "Nature Genetics, Published online: 03 December 2026; doi:10.1038/s41588-026-02867-6The wheat resistance genes Sr39 and Sr32 are shown to be variants of PKCL1, which encodes a protein kinase fused to a CBP60-like domain. ...",
    "abstract": "Nature Genetics, Published online: 03 December 2026; doi:10.1038/s41588-026-02867-6The wheat resistance genes Sr39 and Sr32 are shown to be variants of PKCL1, which encodes a protein kinase fused to a CBP60-like domain. PKCL1 accumulates in the nucleus after infection and activates salicylic acid defenses.",
    "pubDate": "2026-12-03T15:25:01.879261",
    "category": "genetics",
    "provider": "nature",
    "source": "Nature Genetics"
  },
  {
    "title": "Superstrong dynamics and directional emission of a giant atom in a structured bath",
    "link": "https://www.nature.com/articles/s41567-026-03481-3",
    "description": "Nature Physics, Published online: 03 December 2026; doi:10.1038/s41567-026-03481-3Engineering the coupling of a transmon qubit to a structured environment realizes a giant atom and breaks spatial inversion symmetry. This...",
    "abstract": "Nature Physics, Published online: 03 December 2026; doi:10.1038/s41567-026-03481-3Engineering the coupling of a transmon qubit to a structured environment realizes a giant atom and breaks spatial inversion symmetry. This enables access to the superstrong coupling crossover and directional photon emission.",
    "pubDate": "2026-12-03T15:25:01.822808",
    "category": "physics",
    "provider": "nature",
    "source": "Nature Physics"
  },
  {
    "title": "A Planckian clock",
    "link": "https://www.nature.com/articles/s41567-026-03550-7",
    "description": "Nature Physics, Published online: 03 December 2026; doi:10.1038/s41567-026-03550-7A fluctuating spin model reveals Planckian behaviour — a quantum limit on the lifetime of quasiparticles — in d.c. and optical transport f...",
    "abstract": "Nature Physics, Published online: 03 December 2026; doi:10.1038/s41567-026-03550-7A fluctuating spin model reveals Planckian behaviour — a quantum limit on the lifetime of quasiparticles — in d.c. and optical transport for a generic model of strongly correlated materials.",
    "pubDate": "2026-12-03T15:25:01.822783",
    "category": "physics",
    "provider": "nature",
    "source": "Nature Physics"
  },
  {
    "title": "Substantial hot Jupiter formation through galactic perturbations of old wide binary stars",
    "link": "https://www.nature.com/articles/s41550-026-03012-3",
    "description": "Nature Astronomy, Published online: 03 December 2026; doi:10.1038/s41550-026-03012-3Our Galaxy slowly perturbs wide stellar binaries, triggering hot Jupiter formation billions of years after their birth. This mechanism p...",
    "abstract": "Nature Astronomy, Published online: 03 December 2026; doi:10.1038/s41550-026-03012-3Our Galaxy slowly perturbs wide stellar binaries, triggering hot Jupiter formation billions of years after their birth. This mechanism provides a natural explanation for the substantial fraction of hot Jupiters found around old stars.",
    "pubDate": "2026-12-03T15:25:00.636314",
    "category": "astro",
    "provider": "nature",
    "source": "Nature Astronomy"
  },
  {
    "title": "A partial explosion of a white dwarf star produced the faintest supernova",
    "link": "https://www.nature.com/articles/s41550-026-03026-x",
    "description": "Nature Astronomy, Published online: 03 December 2026; doi:10.1038/s41550-026-03026-xA pre-explosion image from the Euclid space telescope shows that the type Iax supernova 2024vjm — one of the faintest supernovae — came ...",
    "abstract": "Nature Astronomy, Published online: 03 December 2026; doi:10.1038/s41550-026-03026-xA pre-explosion image from the Euclid space telescope shows that the type Iax supernova 2024vjm — one of the faintest supernovae — came from a faint, probably binary, white dwarf system. It seems that the weak explosion did not fully disrupt the star, but produced slowly expanding ejecta that explain why these faint thermonuclear supernovae fade slowly.",
    "pubDate": "2026-12-03T15:25:00.636270",
    "category": "astro",
    "provider": "nature",
    "source": "Nature Astronomy"
  },
  {
    "title": "Ice-age France witnessed various population influxes",
    "link": "https://www.nature.com/articles/d41586-026-03289-4",
    "description": "Nature, Published online: 02 December 2026; doi:10.1038/d41586-026-03289-4Genetic analysis of six individuals who lived around 23,000–13,000 years ago in what is now France has revealed that people from Southern Europe a...",
    "abstract": "Nature, Published online: 02 December 2026; doi:10.1038/d41586-026-03289-4Genetic analysis of six individuals who lived around 23,000–13,000 years ago in what is now France has revealed that people from Southern Europe and even Siberia moved to the region. This indicates that population movements in Europe were much more dynamic than previously thought.",
    "pubDate": "2026-12-03T15:25:00.585240",
    "category": "bio",
    "provider": "nature",
    "source": "Nature"
  },
  {
    "title": "Inverted shock waves turn gas physics upside down",
    "link": "https://www.nature.com/articles/d41586-026-03616-9",
    "description": "Nature, Published online: 02 December 2026; doi:10.1038/d41586-026-03616-9In a conventional compression shock wave, the pressure of a gas increases suddenly. The inverse effect — a rarefaction shock wave — has been obser...",
    "abstract": "Nature, Published online: 02 December 2026; doi:10.1038/d41586-026-03616-9In a conventional compression shock wave, the pressure of a gas increases suddenly. The inverse effect — a rarefaction shock wave — has been observed for the first time.",
    "pubDate": "2026-12-03T15:25:00.585225",
    "category": "bio",
    "provider": "nature",
    "source": "Nature"
  },
  {
    "title": "Second light",
    "link": "https://www.nature.com/articles/d41586-026-03524-y",
    "description": "Nature, Published online: 02 December 2026; doi:10.1038/d41586-026-03524-yAnother round?",
    "abstract": "Nature, Published online: 02 December 2026; doi:10.1038/d41586-026-03524-yAnother round?",
    "pubDate": "2026-12-03T15:25:00.585210",
    "category": "bio",
    "provider": "nature",
    "source": "Nature"
  },
  {
    "title": "‘Ghost’ ships revealed by microphone-toting seabirds",
    "link": "https://www.nature.com/articles/d41586-026-03903-5",
    "description": "Nature, Published online: 02 December 2026; doi:10.1038/d41586-026-03903-5Birds armed with audio recorders reveal the presence of vessels that lack functional transmitters.",
    "abstract": "Nature, Published online: 02 December 2026; doi:10.1038/d41586-026-03903-5Birds armed with audio recorders reveal the presence of vessels that lack functional transmitters.",
    "pubDate": "2026-12-03T15:25:00.585199",
    "category": "bio",
    "provider": "nature",
    "source": "Nature"
  },
  {
    "title": "Cracked: researchers solve the paradox of eggshells’ strength",
    "link": "https://www.nature.com/articles/d41586-026-03931-1",
    "description": "Nature, Published online: 02 December 2026; doi:10.1038/d41586-026-03931-1A new study helps explain why eggs can resist external damage while being weak enough for chicks to hatch — plus, how making cement in a microwave...",
    "abstract": "Nature, Published online: 02 December 2026; doi:10.1038/d41586-026-03931-1A new study helps explain why eggs can resist external damage while being weak enough for chicks to hatch — plus, how making cement in a microwave could slash construction emissions.",
    "pubDate": "2026-12-03T15:25:00.585186",
    "category": "bio",
    "provider": "nature",
    "source": "Nature"
  },
  {
    "title": "Meet the moth with a magnificent moustache — November’s best science images",
    "link": "https://www.nature.com/articles/d41586-026-03794-6",
    "description": "Nature, Published online: 03 December 2026; doi:10.1038/d41586-026-03794-6The month’s sharpest science shots, selected by Nature’s photo team.",
    "abstract": "Nature, Published online: 03 December 2026; doi:10.1038/d41586-026-03794-6The month’s sharpest science shots, selected by Nature’s photo team.",
    "pubDate": "2026-12-03T15:25:00.585159",
    "category": "bio",
    "provider": "nature",
    "source": "Nature"
  },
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
  }
];
