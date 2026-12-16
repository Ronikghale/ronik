export type DetailSection = {heading:string; body:string};
export type FlagshipProject = {
  id: 'complaint-box' | 'pneumonia'; number: string; name: string; title: string; badge: string;
  category: string; description: string; repository?: string; sourceAvailable: boolean;
  technologies: string[]; screenshots: string[]; filters?: ProjectFilter[]; overview?: string; problem?: string;
  objectives?: string[]; architecture?: string; methodology?: string; features?: string[];
  results?: string; challenges?: string; future?: string; detailSections?: DetailSection[];
};
export const featuredProjects: FlagshipProject[] = [
  {id:'complaint-box',number:'01',name:'Complaint Box',title:'AI-Based Complaint Prioritization and Budget Management System',badge:'Final Year Project',category:'Artificial Intelligence / Intelligent Management Systems',description:'Complaint Box explores how intelligent technologies could make complaint handling and resource planning more structured. The proposed system brings complaint intake, priority assessment and budget considerations into a single management workflow, helping organizations consider which requests need attention and how to plan a response. The interactive preview illustrates this concept with sample data; the public repository does not yet contain implementation files.',repository:'https://github.com/Ronikghale/Complaint-Box',sourceAvailable:false,technologies:[],screenshots:[],filters:['Featured','Artificial Intelligence']},
  {id:'pneumonia',number:'02',name:'Pneumonia Detection Using Computer Vision',title:'Pneumonia Detection Using Computer Vision',badge:'Featured AI Project',category:'Deep Learning / Computer Vision / Healthcare AI',description:'This educational computer vision project explores the application of deep learning to chest X-ray image analysis. It considers how image processing, feature extraction and classification can contribute to research into patterns associated with pneumonia. The visualization presents a conceptual processing pipeline using stylized illustrations; it does not run a model or provide a diagnosis, and implementation and evaluation details are awaiting verification.',sourceAvailable:false,technologies:[],screenshots:[],filters:['Featured','Artificial Intelligence','Machine Learning','Computer Vision'] }
];

export type ProjectFilter = 'Featured' | 'Artificial Intelligence' | 'Machine Learning' | 'Computer Vision' | 'Data Science' | 'Web Development' | 'Java';
export type OtherProject = {
  id: 'news' | 'wine' | 'tea' | 'service' | 'algorithms'; number: string; name: string;
  category: string; description: string; technologies: string[]; repository: string;
  filters: ProjectFilter[]; screenshots: string[]; detailSections?: DetailSection[];
};
export const otherProjects: OtherProject[] = [
 {id:'news',number:'03',name:'News Classification',category:'Natural Language Processing',description:'This natural language processing project explores how unstructured news text can be organized into useful categories. Using the AG News dataset, the notebook transforms articles into TF-IDF features and trains a logistic regression classifier for World, Sports, Business and Sci/Tech. It also includes a separate BERT workflow and evaluation, illustrating two approaches to text classification rather than a live prediction service.',technologies:['Python','NLP','TF-IDF','Logistic Regression','Scikit-learn','Pandas'],repository:'https://github.com/Ronikghale/News-Classification',filters:['Artificial Intelligence','Machine Learning','Data Science'],screenshots:[]},
 {id:'wine',number:'04',name:'Wine Quality Prediction',category:'Machine Learning',description:'This machine learning project investigates the relationship between physicochemical measurements and wine quality for red and white samples. Separate notebooks group quality scores into three classes and compare Random Forest, linear regression and SVM approaches. The recorded evaluation is exploratory: the notebooks scale features before the train/test split, which can introduce test-set leakage and warrants a revised evaluation.',technologies:['Python','Random Forest','SVM','Scikit-learn','NumPy'],repository:'https://github.com/Ronikghale/Wine-Quality-Predection',filters:['Machine Learning','Data Science'],screenshots:[]},
 {id:'tea',number:'05',name:'Hattey Patti — Tea Production Management System',category:'Web Development',description:'Hattey Patti is a Java web application exploring the management of tea products and administrative operations. Its repository contains JSP pages, servlet controllers, service classes, domain models and MySQL connectivity through JDBC. The source brings together user-facing pages and data-management components in a layered structure, illustrating how a Java web application can organize its interface, business logic and persistence.',technologies:['Java','JSP','Servlets','JDBC','MVC Architecture'],repository:'https://github.com/Ronikghale/Tea-Production-Management-System',filters:['Web Development','Java'],screenshots:[]},
 {id:'service',number:'06',name:'Customer Service Request Analysis',category:'Data Science',description:'This applied data science project examines customer service request records with Python and Pandas. The exported notebook loads and inspects request fields, removes missing values, counts complaint categories and calculates closing times for grouped analysis. Visualizations support exploration of the dataset; the preview uses clearly labelled illustrative values instead of presenting invented findings as results.',technologies:['Python','Pandas','Data Analysis'],repository:'https://github.com/Ronikghale/Applied-Data-Science-Project',filters:['Data Science'],screenshots:[]},
 {id:'algorithms',number:'07',name:'Data Structures and Algorithms',category:'Algorithms / Java',description:'This Java tea-record management application demonstrates practical use of data structures and algorithms. Its source includes a custom queue, binary search by tea name, and selection, insertion and merge sorting implementations. The interactive preview demonstrates the selection-sort and binary-search ideas with sample values, letting visitors step through the operations without running the original Java application.',technologies:['Java','Data Structures'],repository:'https://github.com/Ronikghale/data-structure',filters:['Java'],screenshots:[]}
];

// Recorded notebook outputs. These are historical test-split results, not live predictions.
export const wineEvaluation = {
 red: [{model:'Random Forest',accuracy:87.8125},{model:'Linear Regression',accuracy:83.125},{model:'SVM',accuracy:76.25}],
 white: [{model:'Random Forest',accuracy:84.48979591836735},{model:'Linear Regression',accuracy:77.44897959183673},{model:'SVM',accuracy:72.24489795918367}],
 caveat:'The notebooks fit the scaler before the train/test split. This can leak information from the test set, so these recorded figures are exploratory and should be re-evaluated with preprocessing fitted on the training set only.'
};

// Descriptions below distinguish verified source observations from ideas left for future updates.
const detailById: Record<FlagshipProject['id'] | OtherProject['id'], DetailSection[]> = {
 'complaint-box': [
  {heading:'Purpose',body:'Complaint Box explores how an organization might structure complaint handling, consider which requests need attention, and plan responses alongside available financial resources. The intended workflow connects intake, prioritization and budget planning.'},
  {heading:'Current documentation',body:'The public repository is currently empty. The interface shown here is a conceptual demonstration based on the project brief; the model, architecture, datasets and evaluation results have not been verified from source.'}
 ],
 'pneumonia': [
  {heading:'Purpose',body:'This educational computer vision project explores how image classification can be applied to chest X-ray images and patterns associated with pneumonia. It presents image analysis as a research problem, not a clinical decision tool.'},
  {heading:'Current documentation',body:'A public notebook, trained model and evaluation results have not been verified for this project. The imaging preview is a stylized illustration and does not run a model, identify a condition, or represent an actual patient.'}
 ],
 'news': [
  {heading:'Dataset and objective',body:'The notebook loads the AG News dataset and works with four categories: World, Sports, Business and Sci/Tech. Its goal is to explore how machine learning can organize unstructured news text into these categories.'},
  {heading:'Methodology',body:'For the classical pipeline, the notebook creates a stratified 80/20 split of the training data, fits a TF-IDF vectorizer on the training text with up to 5,000 features and English stop words, then trains logistic regression. It also contains a separate BERT workflow; its evaluation uses a different test set and should not be treated as a directly controlled comparison.'},
  {heading:'Recorded evaluation',body:'The notebook records 91.025% accuracy for logistic regression on its 24,000-item held-out split. This is the notebook’s reported result for that specific split, not a guarantee of performance on other news.'}
 ],
 'wine': [
  {heading:'Dataset and objective',body:'The two notebooks investigate red and white wine quality using physicochemical features. The red notebook reports 1,599 records; the white notebook reports 4,898. Both group quality scores into low, medium and high classes and use 11 input features.'},
  {heading:'Methodology',body:'Each notebook standardizes features, creates a stratified 80/20 train/test split, and compares Random Forest, linear regression with rounded and clipped class predictions, and an RBF-kernel SVM. Classification reports and confusion matrices are used to inspect the models.'},
  {heading:'Evaluation limitation',body:wineEvaluation.caveat},
  {heading:'Recorded evaluation',body:'The comparison in the interactive preview reproduces accuracy values printed in the notebooks. These are exploratory results for the specific splits; class imbalance and the preprocessing order limit their interpretation.'}
 ],
 'tea': [
  {heading:'System structure',body:'The repository contains JSP pages for the site and administrative dashboard, Java servlet controllers, service classes, domain models and a JDBC database configuration. Together these files illustrate a layered Java web application.'},
  {heading:'Data and interface',body:'The source includes models for tea, inventory, orders and customers, alongside product and registration pages. Its database configuration connects to MySQL through JDBC. The interactive diagram is explanatory and does not connect to the application or a database.'}
 ],
 'service': [
  {heading:'Dataset',body:'The exported notebook examines customer service request records with fields including creation and closing dates, agency, complaint type and borough. It uses Pandas to load and inspect the data.'},
  {heading:'Analysis',body:'The notebook includes missing-value removal, frequency counts for complaint types, and a calculation of request closing time in hours. It groups records by complaint type and uses plots to explore patterns. The preview uses illustrative bars rather than presenting unverified values as findings.'}
 ],
 'algorithms': [
  {heading:'Implementation',body:'The repository contains a Java tea-record management application with a custom queue and implementations of binary search, insertion sort, merge sort and selection sort. The code separates model, controller and view packages.'},
  {heading:'How the preview works',body:'The selection-sort illustration repeatedly finds the smallest remaining sample value and moves it into the next position. The binary-search illustration follows the repository’s idea of searching a list sorted by tea name, comparing a midpoint and narrowing the search range.'}
 ]
};
featuredProjects.forEach(project=>{project.detailSections=detailById[project.id]});
otherProjects.forEach(project=>{project.detailSections=detailById[project.id]});
