/* =====================================================
           CURSOR
        ===================================================== */

        const cursorGlow =
            document.getElementById("cursorGlow");

        document.addEventListener("mousemove", e => {

            cursorGlow.style.left = e.clientX + "px";

            cursorGlow.style.top = e.clientY + "px";

        });


        /* =====================================================
           SCROLL PROGRESS
        ===================================================== */

        window.addEventListener("scroll", () => {

            const scrollTop =
                window.scrollY;

            const height =
                document.documentElement.scrollHeight -
                window.innerHeight;

            const progress =
                (scrollTop / height) * 100;

            document.getElementById("progress")
                .style.width = progress + "%";

        });


        /* =====================================================
           COUNTERS
        ===================================================== */

        const counters =
            document.querySelectorAll(".counter");

        const observer =
            new IntersectionObserver(
                entries => {

                    entries.forEach(entry => {

                        if (!entry.isIntersecting)
                            return;

                        const counter =
                            entry.target;

                        const target =
                            Number(
                                counter.dataset.target
                            );

                        let current = 0;

                        const step =
                            Math.max(
                                1,
                                Math.ceil(target / 30)
                            );

                        const interval =
                            setInterval(() => {

                                current += step;

                                if (current >= target) {

                                    current = target;

                                    clearInterval(interval);

                                }

                                counter.textContent =
                                    current + "+";

                            }, 35);

                        observer.unobserve(counter);

                    });

                },
                {
                    threshold: .5
                }
            );


        counters.forEach(
            counter =>
                observer.observe(counter)
        );


        /* =====================================================
           PROJECT FILTER
        ===================================================== */

        const filters =
            document.querySelectorAll(".filter");

        const projects =
            document.querySelectorAll(".project");


        filters.forEach(filter => {

            filter.addEventListener("click", () => {

                filters.forEach(
                    f => f.classList.remove("active")
                );

                filter.classList.add("active");

                const selected =
                    filter.dataset.filter;


                projects.forEach(project => {

                    const category =
                        project.dataset.category;

                    if (
                        selected === "all" ||
                        category === selected
                    ) {

                        project.style.display = "flex";

                    } else {

                        project.style.display = "none";

                    }

                });

            });

        });


        /* =====================================================
           PROJECT MODAL DATA
        ===================================================== */

        const projectData = {

            code: {

                type: "GENERATIVE AI",

                title:
                    "Intelligent Code Review Assistant",

                description:
                    "A developer-focused system designed to analyze source code and provide structured feedback around quality, security, documentation and optimization.",

                features: [

                    "Source code analysis pipeline",

                    "Bug and security issue identification",

                    "Code optimization suggestions",

                    "Documentation assistance",

                    "Test generation workflow"

                ]

            },


            arogyam: {

                type: "HEALTHCARE",

                title:
                    "Arogyam.ai",

                description:
                    "A healthcare-oriented software platform focused on doctor-patient interaction and role-based workflows.",

                features: [

                    "Role-based user dashboards",

                    "Doctor-patient workflow",

                    "Secure communication",

                    "Specialization routing",

                    "Dockerized application"

                ]

            },


            attrition: {

                type: "MACHINE LEARNING",

                title:
                    "Employee Attrition Prediction",

                description:
                    "A supervised machine learning project using the IBM HR Analytics dataset to analyze factors associated with employee attrition.",

                features: [

                    "Data preprocessing",

                    "Feature engineering",

                    "Exploratory analysis",

                    "Model training",

                    "Model evaluation"

                ]

            },


            profile: {

                type: "DATA ANALYTICS",

                title:
                    "Profile Matrix",

                description:
                    "Resume analysis system that converts unstructured candidate resumes into structured information for easier candidate evaluation.",

                features: [

                    "Resume text extraction",

                    "Contact information extraction",

                    "Skill identification",

                    "Experience analysis",

                    "Structured candidate profiles"

                ]

            },


            chat: {

                type: "CONVERSATIONAL AI",

                title:
                    "ChatNexus",

                description:
                    "A conversational AI experiment focused on maintaining context and retrieving relevant information during interactions.",

                features: [

                    "Session memory",

                    "Context retrieval",

                    "Vector database integration",

                    "Conversation management"

                ]

            },


            crypto: {

                type: "WEB PLATFORM",

                title:
                    "Cryptoverse",

                description:
                    "Interactive cryptocurrency visualization platform for exploring market information and asset movements.",

                features: [

                    "Market information",

                    "Interactive charts",

                    "Asset tracking",

                    "Responsive interface"

                ]

            }

        };


        function openProject(id) {

            const project =
                projectData[id];

            if (!project)
                return;

            document.getElementById(
                "modalType"
            ).textContent =
                project.type;

            document.getElementById(
                "modalTitle"
            ).textContent =
                project.title;

            document.getElementById(
                "modalDescription"
            ).textContent =
                project.description;


            const featureContainer =
                document.getElementById(
                    "modalFeatures"
                );

            featureContainer.innerHTML = "";


            project.features.forEach(feature => {

                const div =
                    document.createElement("div");

                div.className =
                    "modal-feature";

                div.innerHTML =
                    `<i class="fas fa-check"></i>${feature}`;

                featureContainer.appendChild(div);

            });


            document.getElementById(
                "projectModal"
            ).classList.add("show");

        }


        function closeProject() {

            document.getElementById(
                "projectModal"
            ).classList.remove("show");

        }


        document.getElementById(
            "projectModal"
        ).addEventListener(
            "click",
            e => {

                if (
                    e.target.id === "projectModal"
                ) {

                    closeProject();

                }

            }
        );


        /* =====================================================
           COMMAND PALETTE
        ===================================================== */

        function openCommandPalette() {

            document.getElementById(
                "commandOverlay"
            ).classList.add("show");

            setTimeout(() => {

                document.getElementById(
                    "commandSearch"
                ).focus();

            }, 100);

        }


        function closeCommandPalette() {

            document.getElementById(
                "commandOverlay"
            ).classList.remove("show");

        }


        function closeCommandOutside(event) {

            if (
                event.target.id ===
                "commandOverlay"
            ) {

                closeCommandPalette();

            }

        }


        function commandGo(target) {

            closeCommandPalette();

            document.querySelector(target)
                ?.scrollIntoView({
                    behavior: "smooth"
                });

        }


        document.addEventListener(
            "keydown",
            e => {

                if (
                    (e.ctrlKey || e.metaKey) &&
                    e.key.toLowerCase() === "k"
                ) {

                    e.preventDefault();

                    openCommandPalette();

                }


                if (e.key === "Escape") {

                    closeCommandPalette();

                    closeProject();

                }

            }
        );


        /* =====================================================
           TERMINAL
        ===================================================== */

        const terminalInput =
            document.getElementById(
                "terminalInput"
            );

        const terminalOutput =
            document.getElementById(
                "terminalOutput"
            );


        terminalInput.addEventListener(
            "keydown",
            e => {

                if (e.key !== "Enter")
                    return;

                const command =
                    terminalInput.value
                    .trim()
                    .toLowerCase();


                if (!command)
                    return;


                const line =
                    document.createElement("div");

                line.className =
                    "terminal-line";

                line.textContent =
                    "$ " + command;

                terminalOutput.insertBefore(
                    line,
                    terminalInput.parentElement
                );


                let response = "";


                switch(command) {

                    case "help":

                        response =
                            "Commands: about | skills | projects | experience | contact | clear";

                        break;


                    case "about":

                        response =
                            "AI/ML + Data Analytics developer building practical intelligent systems.";

                        break;


                    case "skills":

                        response =
                            "Python | ML | GenAI | SQL | Streamlit | Flask | Django | Data Analytics";

                        break;


                    case "projects":

                        response =
                            "Projects loaded → Code Review Assistant | Arogyam.ai | Profile Matrix | ChatNexus";

                        break;


                    case "experience":

                        response =
                            "Sourcesys Technologies | V3 Analytics | CodSoft | RV Tech Learn";

                        break;


                    case "contact":

                        response =
                            "Email → nishanthangs209@gmail.com";

                        break;


                    case "clear":

                        terminalOutput.innerHTML =
                            `<div class="terminal-input">

                                <span>$</span>

                                <input
                                    id="terminalInput"
                                    autocomplete="off"
                                    placeholder="type a command...">

                            </div>`;

                        reconnectTerminal();

                        return;


                    default:

                        response =
                            `command not found: ${command}. Type "help".`;

                }


                const output =
                    document.createElement("div");

                output.className =
                    command === "clear"
                        ? "terminal-output"
                        : "terminal-output";

                output.textContent =
                    "→ " + response;


                terminalOutput.insertBefore(
                    output,
                    terminalInput.parentElement
                );


                terminalInput.value = "";

                terminalOutput.scrollTop =
                    terminalOutput.scrollHeight;

            }
        );


        function reconnectTerminal() {

            const newInput =
                document.getElementById(
                    "terminalInput"
                );

            newInput.addEventListener(
                "keydown",
                e => {

                    if (e.key === "Enter") {

                        location.reload();

                    }

                }
            );

            newInput.focus();

        }


        /* =====================================================
           ACTIVE NAVIGATION
        ===================================================== */

        const sections =
            document.querySelectorAll(
                "section[id]"
            );

        const navItems =
            document.querySelectorAll(
                ".nav-links a"
            );


        window.addEventListener(
            "scroll",
            () => {

                let current = "";

                sections.forEach(section => {

                    const top =
                        section.offsetTop - 180;

                    if (
                        window.scrollY >= top
                    ) {

                        current =
                            section.id;

                    }

                });


                navItems.forEach(link => {

                    link.classList.remove(
                        "active"
                    );

                    if (
                        link.getAttribute("href") ===
                        "#" + current
                    ) {

                        link.classList.add(
                            "active"
                        );

                    }

                });

            }
        );


        /* =====================================================
           COMMAND SEARCH
        ===================================================== */

        const commandSearch =
            document.getElementById(
                "commandSearch"
            );


        commandSearch.addEventListener(
            "input",
            () => {

                const value =
                    commandSearch.value
                    .toLowerCase();


                document
                    .querySelectorAll(".command")
                    .forEach(command => {

                        command.style.display =
                            command.textContent
                            .toLowerCase()
                            .includes(value)
                                ? "flex"
                                : "none";

                    });

            }
        );


        /* =====================================================
           NEURAL NETWORK BACKGROUND
        ===================================================== */

        const canvas =
            document.getElementById(
                "network"
            );

        const ctx =
            canvas.getContext("2d");


        let particles = [];

        let mouse = {
            x: null,
            y: null
        };


        function resizeCanvas() {

            canvas.width =
                window.innerWidth;

            canvas.height =
                window.innerHeight;

        }


        resizeCanvas();


        window.addEventListener(
            "resize",
            resizeCanvas
        );


        window.addEventListener(
            "mousemove",
            e => {

                mouse.x =
                    e.clientX;

                mouse.y =
                    e.clientY;

            }
        );


        class Particle {

            constructor() {

                this.x =
                    Math.random() *
                    canvas.width;

                this.y =
                    Math.random() *
                    canvas.height;

                this.vx =
                    (Math.random() - .5)
                    * .45;

                this.vy =
                    (Math.random() - .5)
                    * .45;

                this.size =
                    Math.random() * 1.5 + .6;

            }


            update() {

                this.x += this.vx;

                this.y += this.vy;


                if (
                    this.x < 0 ||
                    this.x > canvas.width
                ) {

                    this.vx *= -1;

                }


                if (
                    this.y < 0 ||
                    this.y > canvas.height
                ) {

                    this.vy *= -1;

                }


                if (mouse.x !== null) {

                    const dx =
                        mouse.x - this.x;

                    const dy =
                        mouse.y - this.y;

                    const distance =
                        Math.sqrt(
                            dx * dx +
                            dy * dy
                        );


                    if (distance < 140) {

                        this.x -=
                            dx / distance * .25;

                        this.y -=
                            dy / distance * .25;

                    }

                }

            }


            draw() {

                ctx.beginPath();

                ctx.arc(
                    this.x,
                    this.y,
                    this.size,
                    0,
                    Math.PI * 2
                );

                ctx.fillStyle =
                    "rgba(34,211,238,.75)";

                ctx.fill();

            }

        }


        function createParticles() {

            particles = [];

            const amount =
                window.innerWidth < 600
                    ? 35
                    : 80;


            for (
                let i = 0;
                i < amount;
                i++
            ) {

                particles.push(
                    new Particle()
                );

            }

        }


        createParticles();


        function animateNetwork() {

            ctx.clearRect(
                0,
                0,
                canvas.width,
                canvas.height
            );


            particles.forEach(
                particle => {

                    particle.update();

                    particle.draw();

                }
            );


            for (
                let i = 0;
                i < particles.length;
                i++
            ) {

                for (
                    let j = i + 1;
                    j < particles.length;
                    j++
                ) {

                    const dx =
                        particles[i].x -
                        particles[j].x;

                    const dy =
                        particles[i].y -
                        particles[j].y;

                    const distance =
                        Math.sqrt(
                            dx * dx +
                            dy * dy
                        );


                    if (distance < 120) {

                        const opacity =
                            1 -
                            distance / 120;


                        ctx.beginPath();

                        ctx.moveTo(
                            particles[i].x,
                            particles[i].y
                        );

                        ctx.lineTo(
                            particles[j].x,
                            particles[j].y
                        );

                        ctx.strokeStyle =
                            `rgba(34,211,238,${opacity * .12})`;

                        ctx.lineWidth =
                            .6;

                        ctx.stroke();

                    }

                }

            }


            requestAnimationFrame(
                animateNetwork
            );

        }


        animateNetwork();


        /* =====================================================
           INITIAL LOG
        ===================================================== */

        console.log(
            "%cNISHANTHAN GS",
            "color:#22d3ee;font-size:20px;font-weight:bold"
        );

        console.log(
            "%cWelcome to the portfolio system.",
            "color:#94a3b8;font-size:12px"
        );

        console.log(
            "%cTry the terminal commands or press Ctrl + K.",
            "color:#a78bfa;font-size:12px"
        );
