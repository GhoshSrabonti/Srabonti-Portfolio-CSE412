const express = require('express');
const cors = require('cors');
 
const app = express();
const PORT = process.env.PORT || 5000;
 
app.use(cors());
app.use(express.json());
 
const projects = [
  {
    id: 1,
    title: "Calculator",
    course: "CSE103",
    technologies: ["C"],
    description: "Console calculator implementing arithmetic operations.",
    github: "https://github.com/GhoshSrabonti",
    demo: ""
  },
  {
    id: 2,
    title: "Train Ticket Management System",
    course: "CSE110",
    technologies: ["Java"],
    description: "Train ticket reservation and passenger management system.",
    github: "https://github.com/GhoshSrabonti",
    demo: ""
  },
  {
    id: 3,
    title: "Old Dhaka Tour Guide",
    course: "CSE246 (Algorithms)",
    technologies: ["C", "BFS", "DFS", "Dijkstra", "Quick Sort", "Knapsack"],
    description: "A console application that helps tourists explore Old Dhaka while finding optimal travel routes using graph algorithms.",
    github: "https://github.com/GhoshSrabonti",
    demo: ""
  },
  {
    id: 4,
    title: "Restaurant Management System",
    course: "Database (Oracle)",
    technologies: ["Oracle SQL"],
    description: "Restaurant database with customer management, menu, orders and reports.",
    github: "https://github.com/GhoshSrabonti",
    demo: ""
  },
  {
    id: 5,
    title: "Smart Device Recommendation System",
    course: "",
    technologies: ["React", "Express", "Node.js", "MySQL"],
    description: "A full stack website that recommends smart devices based on budget, user preferences and requirements.",
    github: "https://github.com/GhoshSrabonti",
    demo: ""
  },
  {
    id: 6,
    title: "Online Consumer Behavior Prediction",
    course: "",
    technologies: ["Python", "Machine Learning"],
    description: "A small machine learning model that predicts online consumer purchasing behavior.",
    github: "https://github.com/GhoshSrabonti",
    demo: ""
  },
  {
    id: 7,
    title: "IR Spectrum Object Detector",
    course: "CSE209",
    technologies: ["Embedded Systems", "IR Sensor"],
    description: "Object detection circuit using infrared sensors.",
    github: "https://github.com/GhoshSrabonti",
    demo: ""
  },
  {
    id: 8,
    title: "3-bit Binary to Gray Code Converter",
    course: "CSE345",
    technologies: ["Digital Logic"],
    description: "Implementation of Binary to Gray Code Converter.",
    github: "https://github.com/GhoshSrabonti",
    demo: ""
  }
];
 
app.get('/projects', (req, res) => {
  res.json(projects);
});
 
app.post('/contact', (req, res) => {
  const { name, email, message } = req.body;
 
  if (!name || !email || !message) {
    return res.status(400).json({ error: "All fields are required." });
  }
 
  console.log("New contact message:", { name, email, message });
 
  res.status(200).json({ success: true, message: "Message received. Thank you!" });
});
 
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
