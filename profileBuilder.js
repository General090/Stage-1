const developers = [
  {
    id: 1,
    name: "Amara Johnson",
    track: "Frontend",
    skills: ["HTML", "CSS", "JavaScript", "React"],
    projects: { completed: 8, ongoing: 2 },
    isAvailable: true,
    mentor: { name: "Sarah Chen", specialty: "React" }
  },
  {
    id: 2,
    name: "Chidi Okafor",
    track: "Backend",
    skills: ["Python", "Django", "SQL"],
    projects: { completed: 5, ongoing: 3 },
    isAvailable: false,
    mentor: { name: "James Udo", specialty: "System Design" }
  },
  {
    id: 3,
    name: "Fatima Hassan",
    track: "Frontend",
    skills: ["HTML", "CSS", "JavaScript", "Vue", "TypeScript"],
    projects: { completed: 10, ongoing: 1 },
    isAvailable: true,
    mentor: null
  },
  {
    id: 4,
    name: "Emeka Nwosu",
    track: "Mobile",
    skills: ["Dart", "Flutter"],
    projects: { completed: 3, ongoing: 1 },
    isAvailable: true,
    mentor: { name: "Femi Adeyemi", specialty: "Mobile Architecture" }
  },
  {
    id: 5,
    name: "Zara Ahmed",
    track: "Backend",
    skills: ["Node.js", "Express", "MongoDB", "GraphQL"],
    projects: { completed: 7, ongoing: 2 },
    isAvailable: true,
    mentor: null
  },
  {
    id: 6,
    name: "Grace Eze",
    track: "Frontend",
    skills: [],
    projects: { completed: 0, ongoing: 0 },
    isAvailable: false,
    mentor: { name: "Sarah Chen", specialty: "React" }
  }
];

console.log("STEP 1: PROFILE CARDS");

const buildProfileCard = ({
  name,
  track,
  skills,
  projects,
  isAvailable,
  mentor
}) => {
  const status = isAvailable ? "Available" : "Not Available";

  const mentorName = mentor?.name ?? "No mentor assigned";

  const skillsText = skills.length
    ? skills.join(", ")
    : "No skills listed yet";

  return `
Name: ${name}
Track: ${track}
Skills: ${skillsText}
Completed Projects: ${projects.completed}
Ongoing Projects: ${projects.ongoing}
Status: ${status}
Mentor: ${mentorName}
`;
};

developers.forEach((dev) => {
  console.log(buildProfileCard(dev));
});

console.log("STEP 2: UNIQUE SKILLS");

const uniqueSkills = [
  ...new Set(developers.flatMap((dev) => dev.skills))
].sort();

console.log(uniqueSkills);

console.log("STEP 3: TRACK SUMMARY");

const tracks = [...new Set(developers.map((dev) => dev.track))];

const summary = tracks.map((track) => {
  const people = developers.filter((dev) => dev.track === track);

  const available = people.filter((dev) => dev.isAvailable).length;

  const completedProjects = people.reduce((total, dev) => {
    return total + dev.projects.completed;
  }, 0);

  return `
Track: ${track}
Developers: ${people.length}
Available: ${available}
Completed Projects: ${completedProjects}
`;
});

summary.forEach((item) => console.log(item));

console.log("STEP 4: ADD NEW DEVELOPER");

const addDeveloper = (list, newDev) => {
  return [...list, newDev];
};

const newDeveloper = {
  id: 7,
  name: "Tolu Adewale",
  track: "DevOps",
  skills: ["Docker", "AWS", "Kubernetes"],
  projects: { completed: 4, ongoing: 1 },
  isAvailable: true,
  mentor: { name: "David Kim", specialty: "Cloud Engineering" }
};

const newDevelopersList = addDeveloper(developers, newDeveloper);

console.log("Original length:", developers.length);
console.log("New length:", newDevelopersList.length);

console.log("STEP 5: UPDATE DEVELOPER");

const updateDeveloper = (list, id, updates) => {
  return list.map((dev) => {
    if (dev.id === id) {
      return { ...dev, ...updates };
    }

    return dev;
  });
};

const updatedDevelopers = updateDeveloper(developers, 4, {
  skills: ["Dart", "Flutter", "Firebase", "React Native"],
  isAvailable: false
});

const updatedEmeka = updatedDevelopers.find((dev) => dev.id === 4);

console.log("Updated Developer:");
console.log(updatedEmeka);

console.log("Original Developer:");
console.log(developers.find((dev) => dev.id === 4));

console.log("STEP 6: MENTOR WORKLOAD");

const mentorWorkload = developers.reduce((acc, dev) => {
  const mentorName = dev.mentor?.name ?? "Unassigned";

  acc[mentorName] = (acc[mentorName] || 0) + 1;

  return acc;
}, {});

console.log(mentorWorkload);

console.log("STEP 7: EXPERIENCE RANKING");

const rankedDevelopers = [...developers]
  .sort(
    ({ projects: a }, { projects: b }) =>
      (b.completed + b.ongoing) - (a.completed + a.ongoing)
  )
  .map((dev, index) => {
    const total = dev.projects.completed + dev.projects.ongoing;

    const medal =
      index === 0
        ? "🥇"
        : index === 1
        ? "🥈"
        : index === 2
        ? "🥉"
        : "";

    return `${index + 1}. ${medal} ${dev.name} - ${total} projects`;
  });

rankedDevelopers.forEach((dev) => {
  console.log(dev);
});