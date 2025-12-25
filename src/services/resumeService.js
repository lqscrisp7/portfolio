export const resumeData = {
    profile: {
        name: "Chuah Jia Xuan",
        title: "Frontend Developer",
        summary: "Experienced frontend developer with a passion for building scalable, accessible, and performant web and mobile applications using the latest React, Next, React Native, Expo and Flutter ecosystem technologies.",
        location: "Kuala Lumpur, Malaysia",
        email: "jiaxuanchuah@gmail.com"
    },
    experience: [
        {
            id: 1,
            role: "Software Engineer",
            company: "Felix Digital Sdn.Bhd.",
            period: "August 2023 - Present",
            description: "Developed and maintained a livescore web and mobile applications using React and Next JS. Speareheaded the development of 3 new mobile applications from 0 to 1 using React Native, Expo and Flutter."
        },
    ],
    education: [
        {
            id: 1,
            degree: "B.S. Computer Science in Software Engineering",
            school: "Tunku Abdul Rahman University of Management and Technology",
            cgpa: "3.9610",
            year: "2019 - 2022"
        }
    ],
    skills: [
        "React.js", "Next.js", "React Native", "Expo", "Flutter", "JavaScript (ES6+)", "TypeScript", "HTML5/CSS3", "Git", "RESTful APIs", "Redux", "SCSS", "Axios", "React Context/Hooks", "Azure DevOps", "Antigravity"
    ]
};

export const fetchResumeData = () => {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(resumeData);
        }, 500); // Simulate network delay
    });
};
