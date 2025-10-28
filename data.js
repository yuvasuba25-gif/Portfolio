const portfolioData = {
    education: [
        {
            degree: "Bachelor of Engineering (ECE)",
            institution: "Chettinad College of Engineering and Technology",
            year: "2022 - 2026",
            score: "8.092 CGPA",
            details: "Up to 6th Semester"
        },
        {
            degree: "Higher Secondary Certificate (HSC)",
            institution: "Modern Matriculation Higher Secondary School",
            year: "2022",
            score: "76.33%"
        },
        {
            degree: "Secondary School Leaving Certificate (SSLC)",
            institution: "Holy Cross Matric Higher Secondary School",
            year: "2020",
            score: "98.2%"
        }
    ],

    skills: [
        {
            category: "Programming Languages",
            items: [
                { name: "Python", proficiency: 85 },
                { name: "C", proficiency: 80 },
                { name: "C++", proficiency: 70 }
            ]
        },
        {
            category: "Hardware Skills",
            items: [
                { name: "Verilog", proficiency: 90 },
                { name: "System Verilog", proficiency: 85 },
                { name: "Embedded", proficiency: 90 },
                { name: "Digital Electronics", proficiency: 95 }
            ]
        },
        {
            category: "Tools & Software",
            items: [
                { name: "Vivado", proficiency: 85 },
                { name: "Xilinx", proficiency: 82 },
                { name: "MATLAB", proficiency: 75 },
                { name: "EDA Playground", proficiency: 80 },
                { name: "STM32CubeIDE", proficiency: 78 },
                { name: "Arduino IDE", proficiency: 85 }
            ]
        }
    ],

    projects: [
        {
            id: 1,
            title: "RISC Pipeline Processor Design",
            category: "vlsi",
            description: "Designed and simulated a 5-stage RISC pipeline processor using System Verilog, implementing instruction fetch, decode, execute, memory, and write-back stages. Verified functionality through testbenches and waveform analysis.",
            technologies: ["System Verilog", "RISC Architecture", "Pipeline Design", "Testbenches"],
            image: "https://images.pexels.com/photos/2582937/pexels-photo-2582937.jpeg?auto=compress&cs=tinysrgb&w=600"
        },
        {
            id: 2,
            title: "Automated VLSI Design Error Debugging",
            category: "vlsi",
            description: "Developed a software tool for automated debugging of digital VLSI circuits to identify and locate design errors efficiently. Implemented logic analysis and simulation-based techniques to detect functional faults.",
            technologies: ["VLSI Design", "RTL Verification", "Logic Analysis", "Debugging Tools"],
            image: "https://images.pexels.com/photos/356036/pexels-photo-356036.jpeg?auto=compress&cs=tinysrgb&w=600"
        },
        {
            id: 3,
            title: "Mario Run Game - Arduino",
            category: "embedded",
            description: "Developed a Mario Run-style game using Arduino UNO, where a buzzer is used for jump input and an LCD displays the score in real time. Programmed game mechanics in embedded C.",
            technologies: ["Arduino UNO", "Embedded C", "LCD Display", "Game Logic"],
            image: "https://images.pexels.com/photos/163100/circuit-circuit-board-resistor-computer-163100.jpeg?auto=compress&cs=tinysrgb&w=600"
        },
        {
            id: 4,
            title: "Retinal Disease Screening System",
            category: "ml",
            description: "Designed a retinal disease screening system using Local Binary Patterns (LBP) for texture extraction and Convolutional Neural Networks (CNN) for automated classification. Achieved accurate detection of retinal abnormalities.",
            technologies: ["Python", "CNN", "LBP", "Image Processing", "Deep Learning"],
            image: "https://images.pexels.com/photos/8438922/pexels-photo-8438922.jpeg?auto=compress&cs=tinysrgb&w=600"
        }
    ],

    internships: [
        {
            title: "Six-Month Industrial Training",
            organization: "TARAS System and Solution",
            duration: "6 Months",
            description: "Completed comprehensive industrial training in VLSI Design and Verification, gaining hands-on experience with RTL design, simulation, and verification methodologies.",
            skills: ["VLSI Design", "Verification", "RTL Design", "Simulation"]
        },
        {
            title: "VLSI Design & Verification and Embedded System Internship",
            organization: "TARAS System and Solution",
            duration: "1 Month",
            description: "Focused internship on VLSI Design & Verification and Embedded Systems, working on real-world projects and industry-standard tools.",
            skills: ["VLSI", "Embedded Systems", "Hardware Design"]
        }
    ],

    certificates: [
        {
            title: "AMD Certification",
            issuer: "Shooting Star",
            description: "Awarded for demonstrated technical competency in semiconductor design",
            year: "2024"
        },
        {
            title: "Dr. Kalam Young Achiever Award",
            issuer: "Technical Excellence Program",
            description: "Certificate of Participation for contribution and participation",
            year: "2024"
        },
        {
            title: "VLSI Design and Verification Training",
            issuer: "TARAS System and Solution",
            description: "Professional certification training conducted in association with Chettinad College of Engineering",
            year: "2024"
        },
        {
            title: "VLSI for Beginners Course",
            issuer: "NIELIT Calicut",
            description: "Certified course organized under Ministry of Electronics and IT, Government of India",
            year: "2024"
        },
        {
            title: "Microprocessors and Microcontrollers",
            issuer: "NPTEL - IIT Kharagpur",
            description: "Successfully completed online certification course with 53% score",
            year: "2025"
        },
        {
            title: "IoT and Sensors Workshop",
            issuer: "SASTRA University",
            description: "Hands-on workshop organized by School of Electrical & Electronics Engineering",
            year: "2024"
        },
        {
            title: "WWT All India Women-Only Hackathon",
            issuer: "Shooting Stars Foundation & WWT",
            description: "Participated in national-level hackathon",
            year: "2024"
        },
        {
            title: "Paper Presentation - UDHAYAM'25",
            issuer: "KIT - Kalaignarkarunanidhi Institute",
            description: "Certificate of Appreciation for research work presentation",
            year: "2025"
        }
    ],

    typewriterPhrases: [
        "Embedded Engineer ",
        "VLSI Design Engineer",
        "RTL Design Enthusiast",
        "Hardware Verification Specialist",
        "Digital Design Expert",
    
    ]
};

if (typeof module !== 'undefined' && module.exports) {
    module.exports = portfolioData;
}
