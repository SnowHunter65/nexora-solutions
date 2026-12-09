import express from "express";

const app = express();

app.set("view engine", "ejs");

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});


const employees = [
    {
        name: "Blaine Sterling",
        title: "Chief Executive Officer",
        description:
            "Providing strategic vision at a level of abstraction that prevents unnecessary details.",
        image: "/images/blaine.jpg"
    },
    {
        name: "Eli Mercer",
        title: "Senior Full-Stack Solutions Architect",
        description:
            "Builds the things management has already announced.",
        image: "/images/eli.jpg"
    },
    {
        name: "Madison Vale",
        title: "VP of People, Culture & Human Optimization",
        description:
            "Helping employees reach their full algorithmically determined potential.",
        image: "/images/madison.jpg"
    },
    {
        name: "Brent Chadwick",
        title: "Director of Strategic Alignment & Synergy",
        description:
            "Aligning strategic outcomes with other strategically aligned outcomes.",
        image: "/images/brent.jpg"
    },
    {
        name: "Taylor Brooks",
        title: "Director of Emerging Possibilities",
        description:
            "Responsible for identifying opportunities that may or may not exist.",
        image: "/images/eli.jpg"
    },
    {
    name: "Ryean Renoldas",
    title: "Head Chef Executor of Private Equity ",
    description:
        "Responsible for creating refined and delicious money moves.",
    image: "/images/brent.jpg"
    }


];


app.use((req, res, next) => {
    console.log(
        `[NEXORA IS ALWAYS WATCHING!!] ${req.method} ${req.path}`
    );

    next();
});



app.use(express.urlencoded({ extended: true }));

app.use(express.static("public"));

function requestLogger(req, res, next) {
    const time = new Date().toLocaleTimeString();

    console.log(
        `[Nexora] ${time} | ${req.method} ${req.path}`
    );

    next();
}

app.use(requestLogger);

function managementAnnouncement(req, res, next) {
    res.locals.announcement =
        "I hope everyone is having a great nexGOODRA day!.";

    next();
}

app.use(managementAnnouncement);

function teamPageTracker(req, res, next) {
    console.log(
        "[Brent] Leadership directory engagement detected."
    );

    next();
}



function escapeHTML(value) {
    return String(value)
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;")
        .replaceAll("'", "&#39;");
}


app.get("/request", (req, res) => {
    res.send(`
        <!DOCTYPE html>
        <html lang="en">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport"
                  content="width=device-width, initial-scale=1.0">
            <title>Contact Nexora</title>
            <link rel="stylesheet" href="/css/styles.css">
        </head>
        <body>
            <main>
                <section>
                    <h1>Strategic Service Experience
                    Optimization Request</h1>

                    <p>
                        Tell Nexora how we can help you
                        achieve your strategic objectives.
                    </p>

                    <form action="/request" method="POST">
                        <p>
                            <label for="name">Your Name</label><br>
                            <input type="text"
                                   id="name"
                                   name="name"
                                   required>
                        </p>

                        <p>
                            <label for="category">
                                Request Category
                            </label><br>

                            <select id="category"
                                    name="category"
                                    required>
                                <option value="">
                                    Select a category
                                </option>
                                <option value="General Question">
                                    General Question
                                </option>
                                <option value="Service Request">
                                    Service Request
                                </option>
                                <option value="Strategic Alignment">
                                    Strategic Alignment
                                </option>
                                <option value="Digital Transformation">
                                    Digital Transformation
                                </option>
                            </select>
                        </p>

                        <p>
                            <label for="message">
                                Your Message
                            </label><br>

                            <textarea id="message"
                                      name="message"
                                      rows="5"
                                      required></textarea>
                        </p>

                        <button type="submit">
                            Submit Request
                        </button>
                    </form>
                </section>
            </main>
        </body>
        </html>
    `);
});

app.post("/request", (req, res) => {
    const name = req.body.name;
    const category = req.body.category;
    const message = req.body.message;

    if (
        typeof name !== "string" ||
        typeof category !== "string" ||
        typeof message !== "string" ||
        !name.trim() ||
        !category.trim() ||
        !message.trim()
    ) {
        return res.status(400).send(
            "Please complete all required fields."
        );
    }

    console.log("New Nexora request received.");
    console.log("Category:", category);

    res.send(`
        <h1>Request Received</h1>

        <p>Thank you, ${escapeHTML(name)}!</p>

        <p>
            Your ${escapeHTML(category)}
            request has been received.
        </p>

        <p>
            A member of our strategic engagement team
            will review your request.
        </p>

        <a href="/request">Submit another request</a>
    `);
});




app.get("/api/team", (req, res) => {
    res.json(team);
});

const team = [
    {
        id: 1,
        name: "Blaine Sterling",
        title: "Chief Executive Officer",
        department: "Executive",
        status: "Active"
    },
    {
        id: 2,
        name: "Eli Mercer",
        title: "Senior Full-Stack Solutions Architect",
        department: "Development",
        status: "Active"
    },
    {
        id: 3,
        name: "Madison Vale",
        title: "Vice President of People, Culture & Human Optimization",
        department: "Human Optimization",
        status: "Active"
    },
    {
        id: 4,
        name: "Brent Chadwick",
        title: "Director of Strategic Alignment & Synergy",
        department: "Strategy",
        status: "Active"
    }
];

app.get("/api/services", (req, res) => {
    res.json(services);
});


const services = [
    {
        id: 1,
        name: "AI Strategy",
        category: "Consulting",
        hours: "9-5"
    },
    {
        id: 2,
        name: "Digital Transformation",
        category: "Technology",
        hours: "5-3"
    },
    {
        id: 3,
        name: "Strategic Alignment",
        category: "Apparently a Service",
        hours: "6-7"
    }
];


app.get("/home", (req, res) => {
    res.render('home', {
        pageTitle: "Welcome to Nexora Solutions",
        companyMessage: "Innovating Tomorrow. Today.",

        activePage: "home"

    });
});



app.get("/about", (req, res) => {
    res.render("about", {
        pageTitle: "About Nexora",
        companyMessage:
            "Empowering innovation through strategic synergy.",

        activePage: "about"

    });
});


app.get("/team", teamPageTracker, (req, res) => {

    res.render("team", {
        
        pageTitle: "Meet the Nexora Leadership Team",

        departmentMessage:
            "Strategically aligned for maximum innovation.",

        managementName: "Brent Chadwick",

        managementMessage:
            "Our alignment strategy is strategically aligned with our ongoing alignment initiatives.",

        employees: employees,

        activePage: "team"

    });
});




            

app.get("/services", (req, res) => {
  console.log(`We deliver scalable, AI-powered solutions that transform tomorrow's challenges into today's strategic opportunities.`);
  res.send(`
        <link rel="stylesheet" href="/css/styles.css">

        <h1>Welcome to Nexora's Service page!</h1>

        <h2>Take a second to learn more about what we do!</h2>

        <p>
            Nexora Solutions helps organizations transform, innovate, optimize, synergize, and several other things management is still defining
        </p>

        <ul>
            "We deliver scalable, AI-powered solutions that transform tomorrow's challenges into today's strategic opportunities."
        </ul>
    `); 
});

app.get("/donations", (req, res) => {
  console.log(`You should see the donations page.`);
   res.send(`
        <link rel="stylesheet" href="/css/styles.css">
        <h1>Donations</h1>

        <h2>Innovating Tomorrow. Today.</h2>

        <p>
            At Nexora we try our absolute hardest
            making sure we preform our best for YOU!
            If you feel going like going beyond we do accept multiple 
            forms of donations!
        </p>

        <h2>Click the links below to donate.</h2>

        <ul>
            <li>www.totally_Venmo.com</li>

            <li>www.legitNexora_bank.som</li>

            <li>wlw.notspammingyou.com</li>

            <li>w.plsweneeedhlep.gofundme</li>
        </ul>
    `);
});

app.get("/innovation", (req, res) => {
  console.log(`Nexora transforms emerging possibilities into scalable innovation ecosystems designed for tomorrow's opportunities.`);
   res.send("Nexora transforms emerging possibilities into scalable innovation ecosystems designed for tomorrow's opportunities.");
});

app.get("/careers", (req, res) => {
  console.log(`Join Nexora and become part of a future-focused culture where human potential and intelligent systems grow together.`);
   res.send("Join Nexora and become part of a future-focused culture where human potential and intelligent systems grow together.");
});

app.get("/synergy", (req, res) => {
  console.log(`Synergy happens when aligned stakeholders leverage cross-functional momentum toward shared strategic outcomes.`);
   res.send("Synergy happens when aligned stakeholders leverage cross-functional momentum toward shared strategic outcomes.");
});

app.get("/leadership", (req, res) => {
  console.log(`Meet the leadership team at Nexora Solutions.`);
    res.send("Meet the leadership team at Nexora Solutions.")
});

app.get("/help", (req, res) => {
  console.log(`If you are having issues pls go to the help.`);
    res.send("If you are having issues pls go to the help.")
});

app.listen(PORT, (req,  res) => {
  console.log(`Nexora server running at http://localhost:${PORT}`);
});

//app.get("/test-error", (req, res, next) => {
//    next(new Error("Nexora test incident"));
//});


app.use((req, res) => {
    res.status(404).render("404", {
        pageTitle: "Page Not Found"
    });
});

app.use((err, req, res, next) => {
    console.error("[Nexora Error]", err);

    if (res.headersSent) {
        return next(err);
    }

    res.status(500).render("500", {
        pageTitle: "Something Went Wrong"
    });
});

