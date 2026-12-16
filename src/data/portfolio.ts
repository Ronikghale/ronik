export type Project = { title: string; description: string; category: string; image: string; technologies: string[]; screenshots: string[]; github?: string; live?: string };
export const portfolio = {
 name: 'Ronik Ghale', profession: 'AI Engineer', location: 'Kathmandu, Nepal', email: 'ronikghale@gmail.com',
 roles: ['AI Engineer', 'Machine Learning Enthusiast', 'Full Stack Developer', 'Public Speaker'],
 intro: "I'm an AI Engineer based in Kathmandu, Nepal, with a passion for machine learning, full-stack development, and building intelligent solutions to real-world problems.",
 interests: ['Artificial Intelligence & Machine Learning', 'Full Stack Development', 'Public Speaking & Community Engagement'],
 projects: [] as Project[],
 achievements: [{ title: 'Artificial Intelligence Presentation in Ilam', role: 'Presenter', organization: 'NCDC Ilam', location: 'Ilam, Nepal', years: '2025 & 2026', description: 'Delivered educational presentations on artificial intelligence to general audiences, explaining real-world applications and emerging technologies in accessible terms.', images: ['/achievements/presentation.jpg'] as string[], certificates: [] as string[] }],
 skills: [
  {title:'Programming languages', items:['Python','Java','JavaScript','HTML','CSS','SQL']},
  {title:'Frameworks & technologies', items:['Django','React.js','REST APIs','JSP','Servlets','JDBC','MVC Architecture']},
  {title:'Artificial intelligence & machine learning', items:['PyTorch','Scikit-learn','OpenCV','NumPy','Pandas','Matplotlib','CNN','ResNet18','Logistic Regression','TF-IDF','Jupyter Notebook']},
  {title:'Databases', items:['MySQL','PostgreSQL']},
  {title:'Tools & software', items:['Git','GitHub','VS Code','IntelliJ IDEA','Google Colab','Figma','Draw.io']},
  {title:'Operating systems', items:['Windows','macOS']},
  {title:'People & practice', items:['Communication and Teamwork','Leadership','Presentation Skills','Public Speaking','Event Anchoring','Problem Solving','Critical Thinking','Time Management','Adaptability','Quick Learning','Interpersonal Skills','Project Management']}
 ],
 social: { instagram:'', github:'', linkedin:'', cv:'' }
};
