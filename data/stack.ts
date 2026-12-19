/* La stack est présentée comme le trajet d'une requête : interface → serveur → données → cloud.
   Les technos mises en avant sont listées dans data/tech-icons.ts (MASTERED). */
export const stackLanes = [
  { id: "ui",   title: "stack_lane1", desc: "stack_lane1_d",
    items: ["Angular", "React", "Next.js", "Flutter", "TypeScript", "JavaScript", "Dart", "HTML", "CSS"] },
  { id: "api",  title: "stack_lane2", desc: "stack_lane2_d",
    items: ["Spring Boot", "Java", "Python", "Flask", "Node.js", "Express", "REST APIs", "JWT", "C", "C++"] },
  { id: "data", title: "stack_lane3", desc: "stack_lane3_d",
    items: ["SQL", "PostgreSQL", "MongoDB", "Neo4j", "SQLite", "Firebase"] },
  { id: "ops",  title: "stack_lane4", desc: "stack_lane4_d",
    items: ["Docker", "AWS", "Google Cloud", "Vertex AI", "Git", "JMeter", "GitLab", "Jenkins", "Kubernetes", "Terraform", "Ansible", "Prometheus", "Grafana", "Jira"] },
] as const;
