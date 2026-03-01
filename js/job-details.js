// =============================
// API CONFIGURATION
// =============================
const API_URL = 'http://localhost:5000/api';

// =============================
// AUTH HELPER FUNCTIONS
// =============================
function getAuthHeaders() {
    const token = localStorage.getItem('token');
    return {
        'Content-Type': 'application/json',
        'Authorization': token ? 'Bearer ${token} ': ''
    };
}

// =============================
// JOB DETAILS PAGE
// =============================
console.log('job-details.js LOADED');

// Job data - UPDATED WITH 8 COMPANIES (KEEPING FOR BACKUP/FALLBACK)
const jobsDatabase = {
    // Microsoft Pakistan (ID: 1) - 2 jobs
    '101': {
        id: 101,
        company_id: 1,
        title: 'Frontend Developer',
        location: 'Karachi',
        salary: 'PKR 120,000 - 180,000',
        type: 'Full-time',
        experience: '2-4 years',
        category: 'Software Development',
        posted: '2 days ago',
        description: 'We are looking for a skilled Frontend Developer to join our Microsoft Pakistan team. You will be responsible for developing user-facing features, optimizing applications for maximum speed and scalability, and collaborating with backend developers and designers to improve usability.',
        responsibilities: [
            'Develop new user-facing features using React.js',
            'Build reusable components and front-end libraries',
            'Translate designs and wireframes into high-quality code',
            'Optimize components for maximum performance across devices',
            'Collaborate with backend developers to integrate APIs',
            'Participate in code reviews and team meetings'
        ],
        requirements: [
            'Strong proficiency in HTML5, CSS3, and JavaScript (ES6+)',
            'Experience with React.js and its core principles',
            'Familiarity with state management libraries (Redux)',
            'Experience with responsive and mobile-first design',
            'Knowledge of modern authorization mechanisms',
            'Familiarity with code versioning tools (Git)'
        ],
        benefits: [
            'Competitive salary package',
            'Health insurance coverage',
            'Provident fund',
            'Annual bonuses',
            'Professional development allowance',
            'Flexible working hours'
        ]
    },
    '102': {
        id: 102,
        company_id: 1,
        title: 'Backend Engineer',
        location: 'Islamabad',
        salary: 'PKR 150,000 - 220,000',
        type: 'Full-time',
        experience: '3-5 years',
        category: 'Software Development',
        posted: '1 week ago',
        description: 'Join our backend engineering team at Microsoft Pakistan to build scalable and robust server-side applications. You will work on designing and implementing APIs, database architecture, and cloud infrastructure.',
        responsibilities: [
            'Design and develop server-side logic',
            'Build reusable code and libraries',
            'Implement data storage solutions',
            'Create and maintain APIs',
            'Optimize applications for maximum speed and scalability',
            'Implement security and data protection'
        ],
        requirements: [
            'Strong knowledge of C# and .NET framework',
            'Experience with Azure cloud services',
            'Proficiency in SQL Server and database design',
            'Understanding of RESTful API design',
            'Experience with microservices architecture',
            'Knowledge of Docker and containerization'
        ],
        benefits: [
            'Competitive salary package',
            'Health and dental insurance',
            'Stock options',
            'Learning and development budget',
            'Remote work options',
            'Annual company retreat'
        ]
    },
    
    // Systems Limited (ID: 2) - 2 jobs
    '201': {
        id: 201,
        company_id: 2,
        title: 'Java Developer',
        location: 'Lahore',
        salary: 'PKR 80,000 - 140,000',
        type: 'Full-time',
        experience: '2-4 years',
        category: 'Software Development',
        posted: '3 days ago',
        description: 'Join Systems Limited as a Java Developer to build enterprise-level applications for global clients. You will work on cutting-edge technologies and large-scale systems.',
        responsibilities: [
            'Develop robust Java applications using Spring Boot',
            'Design and implement microservices architecture',
            'Write clean, maintainable, and testable code',
            'Participate in Agile development processes',
            'Collaborate with cross-functional teams',
            'Troubleshoot and debug applications'
        ],
        requirements: [
            'Strong Java programming skills',
            'Experience with Spring Boot framework',
            'Knowledge of Hibernate/JPA',
            'Understanding of RESTful APIs',
            'Experience with SQL databases',
            'Familiarity with Git and CI/CD'
        ],
        benefits: [
            'Market competitive salary',
            'Health insurance',
            'Provident fund',
            'Training opportunities',
            'Performance bonuses',
            'Annual leaves'
        ]
    },
    '202': {
        id: 202,
        company_id: 2,
        title: 'DevOps Engineer',
        location: 'Lahore',
        salary: 'PKR 120,000 - 180,000',
        type: 'Full-time',
        experience: '2-4 years',
        category: 'DevOps',
        posted: '5 days ago',
        description: 'Systems Limited is looking for a DevOps Engineer to manage cloud infrastructure, CI/CD pipelines, and automate deployment processes.',
        responsibilities: [
            'Design and maintain CI/CD pipelines',
            'Manage cloud infrastructure on AWS/Azure',
            'Implement infrastructure as code',
            'Monitor system performance and reliability',
            'Automate deployment and scaling processes',
            'Ensure security best practices'
        ],
        requirements: [
            'Experience with AWS or Azure cloud services',
            'Knowledge of Docker and Kubernetes',
            'Familiarity with Jenkins or GitLab CI',
            'Scripting skills in Bash/Python',
            'Understanding of networking concepts',
            'Experience with Terraform or CloudFormation'
        ],
        benefits: [
            'Competitive salary',
            'Health insurance',
            'Provident fund',
            'Certification sponsorship',
            'Flexible work hours',
            'Annual bonus'
        ]
    },
    
    // Arbisoft (ID: 3) - 2 jobs
    '301': {
        id: 301,
        company_id: 3,
        title: 'Python Developer',
        location: 'Lahore',
        salary: 'PKR 90,000 - 150,000',
        type: 'Full-time',
        experience: '1-3 years',
        category: 'Software Development',
        posted: '2 days ago',
        description: 'Arbisoft is hiring a Python Developer to work on EdTech platforms and AI-driven solutions for international clients.',
        responsibilities: [
            'Develop backend services using Python and Django',
            'Design and implement RESTful APIs',
            'Work with relational and NoSQL databases',
            'Collaborate with frontend developers',
            'Write unit tests and documentation',
            'Participate in code reviews'
        ],
        requirements: [
            'Proficiency in Python programming',
            'Experience with Django or Flask framework',
            'Knowledge of PostgreSQL or MySQL',
            'Understanding of REST API design',
            'Familiarity with Git',
            'Problem-solving skills'
        ],
        benefits: [
            'Competitive salary',
            'Health insurance',
            'Provident fund',
            'Training programs',
            'Team outings',
            'Yearly bonus'
        ]
    },
    '302': {
        id: 302,
        company_id: 3,
        title: 'Full Stack Developer',
        location: 'Lahore',
        salary: 'PKR 100,000 - 160,000',
        type: 'Full-time',
        experience: '2-4 years',
        category: 'Software Development',
        posted: '1 week ago',
        description: 'We are looking for a Full Stack Developer to work on both frontend and backend development using modern technologies.',
        responsibilities: [
            'Develop responsive frontend interfaces with React',
            'Build scalable backend services with Django',
            'Integrate third-party APIs',
            'Optimize application performance',
            'Collaborate with design and product teams',
            'Deploy applications to cloud platforms'
        ],
        requirements: [
            'Experience with React.js or Vue.js',
            'Proficiency in Python and Django',
            'Knowledge of PostgreSQL and MongoDB',
            'Understanding of REST APIs',
            'Familiarity with Git and GitHub',
            'Experience with AWS is a plus'
        ],
        benefits: [
            'Market competitive salary',
            'Health insurance',
            'Provident fund',
            'Remote work options',
            'Professional development budget',
            'Annual bonus'
        ]
    },
    
    // 10Pearls (ID: 4) - 2 jobs
    '401': {
        id: 401,
        company_id: 4,
        title: 'Mobile App Developer',
        location: 'Karachi',
        salary: 'PKR 120,000 - 180,000',
        type: 'Full-time',
        experience: '2-4 years',
        category: 'Mobile Development',
        posted: '3 days ago',
        description: '10Pearls is seeking a Mobile App Developer to build cross-platform applications using React Native for global clients.',
        responsibilities: [
            'Develop mobile applications using React Native',
            'Write clean and maintainable code',
            'Optimize app performance for iOS and Android',
            'Collaborate with UI/UX designers',
            'Integrate REST APIs',
            'Test and debug applications'
        ],
        requirements: [
            'Experience with React Native',
            'Knowledge of JavaScript/TypeScript',
            'Understanding of iOS and Android platforms',
            'Familiarity with Redux or MobX',
            'Experience with Firebase',
            'Knowledge of native modules is a plus'
        ],
        benefits: [
            'Competitive salary package',
            'Health insurance',
            'Provident fund',
            'Training and certifications',
            'Flexible hours',
            'Annual bonus'
        ]
    },
    '402': {
        id: 402,
        company_id: 4,
        title: 'UI/UX Designer',
        location: 'Karachi',
        salary: 'PKR 90,000 - 140,000',
        type: 'Full-time',
        experience: '2-3 years',
        category: 'Design',
        posted: '4 days ago',
        description: '10Pearls is looking for a creative UI/UX Designer to create beautiful and intuitive user experiences for web and mobile applications.',
        responsibilities: [
            'Create user flows, wireframes, and prototypes',
            'Design high-fidelity UI mockups',
            'Conduct user research and usability testing',
            'Collaborate with developers',
            'Maintain design systems',
            'Present designs to stakeholders'
        ],
        requirements: [
            'Experience with Figma or Adobe XD',
            'Understanding of user-centered design',
            'Knowledge of design principles',
            'Portfolio showcasing previous work',
            'Experience with prototyping tools',
            'Good communication skills'
        ],
        benefits: [
            'Competitive salary',
            'Health insurance',
            'Provident fund',
            'Creative work environment',
            'Professional development',
            'Performance bonuses'
        ]
    },
    
    // Techlogix (ID: 5) - 2 jobs
    '501': {
        id: 501,
        company_id: 5,
        title: 'Business Analyst',
        location: 'Karachi',
        salary: 'PKR 80,000 - 130,000',
        type: 'Full-time',
        experience: '2-4 years',
        category: 'Business Analysis',
        posted: '1 week ago',
        description: 'Techlogix is hiring a Business Analyst to bridge the gap between business needs and technical solutions.',
        responsibilities: [
            'Gather and document business requirements',
            'Create functional specifications',
            'Work with stakeholders and development teams',
            'Analyze business processes',
            'Conduct user acceptance testing',
            'Prepare training materials'
        ],
        requirements: [
            'Experience in business analysis',
            'Understanding of SDLC and Agile',
            'Strong documentation skills',
            'Excellent communication skills',
            'Knowledge of UML and process modeling',
            'Experience with JIRA or similar tools'
        ],
        benefits: [
            'Competitive salary',
            'Health insurance',
            'Provident fund',
            'Professional development',
            'Flexible hours',
            'Annual bonus'
        ]
    },
    '502': {
        id: 502,
        company_id: 5,
        title: 'Cloud Architect',
        location: 'Islamabad',
        salary: 'PKR 200,000 - 280,000',
        type: 'Full-time',
        experience: '5-7 years',
        category: 'Cloud Computing',
        posted: '2 days ago',
        description: 'Techlogix is seeking an experienced Cloud Architect to design and implement cloud solutions for enterprise clients.',
        responsibilities: [
            'Design cloud infrastructure architecture',
            'Implement migration strategies',
            'Ensure security and compliance',
            'Optimize cloud costs',
            'Lead technical discussions with clients',
            'Mentor junior team members'
        ],
        requirements: [
            'AWS or Azure certifications',
            'Experience with infrastructure as code',
            'Knowledge of Kubernetes and Docker',
            'Understanding of networking and security',
            'Experience with high-availability systems',
            '5+ years of relevant experience'
        ],
        benefits: [
            'Executive-level salary',
            'Comprehensive health insurance',
            'Stock options',
            'Annual bonus',
            'International travel opportunities',
            'Leadership training'
        ]
    },
    
    // Confiz (ID: 6) - 2 jobs
    '601': {
        id: 601,
        company_id: 6,
        title: '.NET Developer',
        location: 'Lahore',
        salary: 'PKR 90,000 - 150,000',
        type: 'Full-time',
        experience: '2-4 years',
        category: 'Software Development',
        posted: '3 days ago',
        description: 'Confiz is looking for a .NET Developer to build enterprise applications for clients in retail and supply chain sectors.',
        responsibilities: [
            'Develop applications using .NET Core/C#',
            'Design and implement SQL databases',
            'Create RESTful APIs',
            'Collaborate with frontend developers',
            'Write unit and integration tests',
            'Participate in Agile ceremonies'
        ],
        requirements: [
            'Experience with .NET Core and C#',
            'Knowledge of Entity Framework',
            'Proficiency in SQL Server',
            'Understanding of REST APIs',
            'Experience with Angular or React',
            'Familiarity with Git and Azure DevOps'
        ],
        benefits: [
            'Competitive salary',
            'Health insurance',
            'Provident fund',
            'Training programs',
            'Flexible work hours',
            'Performance bonuses'
        ]
    },
    '602': {
        id: 602,
        company_id: 6,
        title: 'Project Manager',
        location: 'Lahore',
        salary: 'PKR 150,000 - 220,000',
        type: 'Full-time',
        experience: '5-7 years',
        category: 'Project Management',
        posted: '1 week ago',
        description: 'Confiz is seeking an experienced Project Manager to lead software development projects and manage client relationships.',
        responsibilities: [
            'Lead cross-functional project teams',
            'Define project scope and objectives',
            'Create and maintain project plans',
            'Manage client expectations',
            'Track project progress and risks',
            'Ensure timely delivery of quality products'
        ],
        requirements: [
            'PMP or CSM certification preferred',
            '5+ years of project management experience',
            'Strong leadership and communication skills',
            'Experience with Agile methodologies',
            'Knowledge of JIRA and project tools',
            'Client management experience'
        ],
        benefits: [
            'Competitive salary package',
            'Health insurance',
            'Provident fund',
            'Annual bonus',
            'Leadership development',
            'Company car program'
        ]
    },
    
    // Tintash (ID: 7) - 2 jobs
    '701': {
        id: 701,
        company_id: 7,
        title: 'Game Developer',
        location: 'Lahore',
        salary: 'PKR 100,000 - 160,000',
        type: 'Full-time',
        experience: '2-4 years',
        category: 'Game Development',
        posted: '4 days ago',
        description: 'Tintash is hiring a Game Developer to create engaging mobile games using Unity engine.',
        responsibilities: [
            'Develop mobile games using Unity 3D',
            'Implement game mechanics and physics',
            'Optimize games for mobile performance',
            'Collaborate with artists and designers',
            'Debug and fix game issues',
            'Participate in playtesting sessions'
        ],
        requirements: [
            'Experience with Unity 3D engine',
            'Strong C# programming skills',
            'Knowledge of 2D and 3D game physics',
            'Understanding of mobile optimization',
            'Experience with animation systems',
            'Portfolio of published games preferred'
        ],
        benefits: [
            'Competitive salary',
            'Health insurance',
            'Provident fund',
            'Creative work environment',
            'Game development conferences',
            'Performance bonuses'
        ]
    },
    '702': {
        id: 702,
        company_id: 7,
        title: 'QA Engineer',
        location: 'Lahore',
        salary: 'PKR 60,000 - 90,000',
        type: 'Full-time',
        experience: '1-2 years',
        category: 'Quality Assurance',
        posted: '2 days ago',
        description: 'Tintash is looking for a QA Engineer to test mobile games and ensure high quality standards.',
        responsibilities: [
            'Create and execute test cases',
            'Identify and document bugs',
            'Perform regression testing',
            'Test on multiple devices',
            'Collaborate with developers',
            'Ensure quality throughout development'
        ],
        requirements: [
            'Manual testing experience',
            'Attention to detail',
            'Understanding of testing methodologies',
            'Bug tracking tools experience',
            'Mobile testing experience',
            'Game testing experience preferred'
        ],
        benefits: [
            'Competitive salary',
            'Health insurance',
            'Provident fund',
            'Training opportunities',
            'Flexible hours',
            'Annual bonus'
        ]
    },
    
    // Airlift (ID: 8) - 2 jobs
    '801': {
        id: 801,
        company_id: 8,
        title: 'Backend Engineer',
        location: 'Lahore',
        salary: 'PKR 130,000 - 200,000',
        type: 'Full-time',
        experience: '3-5 years',
        category: 'Software Development',
        posted: '3 days ago',
        description: 'Airlift is seeking a Backend Engineer to build scalable systems for our ride-hailing and logistics platform.',
        responsibilities: [
            'Design and develop backend services',
            'Build high-performance APIs',
            'Optimize database queries',
            'Handle millions of requests',
            'Ensure system reliability',
            'Implement security measures'
        ],
        requirements: [
            'Experience with Node.js or Go',
            'Knowledge of PostgreSQL and MongoDB',
            'Understanding of message queues',
            'Experience with Redis',
            'Distributed systems knowledge',
            'Cloud platform experience'
        ],
        benefits: [
            'Competitive salary',
            'Health insurance',
            'Stock options',
            'Provident fund',
            'Free rides credit',
            'Annual bonus'
        ]
    },
    '802': {
        id: 802,
        company_id: 8,
        title: 'Product Manager',
        location: 'Karachi',
        salary: 'PKR 180,000 - 250,000',
        type: 'Full-time',
        experience: '4-6 years',
        category: 'Product Management',
        posted: '1 week ago',
        description: 'Airlift is looking for a Product Manager to define product strategy and roadmap for our transport solutions.',
        responsibilities: [
            'Define product vision and strategy',
            'Create and manage product roadmap',
            'Gather and prioritize requirements',
            'Work with engineering and design teams',
            'Analyze product metrics',
            'Conduct user research'
        ],
        requirements: [
            '4+ years of product management experience',
            'Understanding of logistics industry',
            'Experience with Agile development',
            'Strong analytical skills',
            'Excellent communication skills',
            'Data-driven decision making'
        ],
        benefits: [
            'Competitive salary package',
            'Health insurance',
            'Stock options',
            'Provident fund',
            'Flexible work hours',
            'Performance bonuses'
        ]
    }
};

// Company data - UPDATED WITH ALL 8 COMPANIES
const companiesData = {
    1: {
        name: 'Microsoft Pakistan',
        industry: 'Software & IT',
        logo: '🏢',
        overview: 'Global technology company specializing in software, cloud, and AI solutions. Microsoft Pakistan has been operating for over 30 years and continues to innovate.'
    },
    2: {
        name: 'Systems Limited',
        industry: 'IT Services & Consulting',
        logo: '🏛️',
        overview: 'Pakistan\'s leading IT company providing enterprise software development, digital transformation, and IT consulting services to global clients since 1977.'
    },
    3: {
        name: 'Arbisoft',
        industry: 'Software Development',
        logo: '💻',
        overview: 'Leading software development company specializing in EdTech, AI solutions, and enterprise applications for clients around the world.'
    },
    4: {
        name: '10Pearls',
        industry: 'Digital Transformation',
        logo: '🔮',
        overview: 'Digital transformation partner helping businesses innovate through user-centered design, development, and cutting-edge technology solutions.'
    },
    5: {
        name: 'Techlogix',
        industry: 'IT Consulting',
        logo: '⚙️',
        overview: 'Global technology consulting firm providing strategy, design, and implementation services for enterprise digital transformation.'
    },
    6: {
        name: 'Confiz',
        industry: 'Software Solutions',
        logo: '🎯',
        overview: 'End-to-end software development services specializing in enterprise solutions, mobile apps, and cloud-based platforms.'
    },
    7: {
        name: 'Tintash',
        industry: 'Gaming & Apps',
        logo: '🎮',
        overview: 'Specializes in mobile game development, educational apps, and interactive digital experiences for global audiences.'
    },
    8: {
        name: 'Airlift',
        industry: 'Logistics & Transport',
        logo: '🚌',
        overview: 'Revolutionary transport and logistics platform connecting riders and drivers through innovative technology solutions.'
    }
};

// =============================
// MAIN FUNCTION TO LOAD JOB DETAILS
// =============================
async function loadJobDetails() {
    console.log('loadJobDetails() called');
    
    try {
        // Get job ID from URL
        const urlParams = new URLSearchParams(window.location.search);
        const jobId = urlParams.get('id') || urlParams.get('job_id');
        
        console.log('Job ID from URL:', jobId);
        
        if (!jobId) {
            showError('Job ID not found in URL');
            return;
        }

        // Show loading state
        showLoading(true);

        // REAL API CALL (COMMENTED OUT FOR NOW - USING MOCK DATA)
        // const response = await fetch(${API_URL}/jobs/${jobId}, {
        //     method: 'GET',
        //     headers: getAuthHeaders()
        // });
        // const data = await response.json();
        
        // console.log('API Response:', data);
        
        // if (data.success && data.job) {
        //     displayJobDetails(data.job);
        // } else {
        //     showError(data.message || 'Job not found');
        // }

        // USING MOCK DATA FOR NOW
        const job = jobsDatabase[jobId];
        
        if (!job) {
            showLoading(false);
            showError('Job not found in database');
            return;
        }
        
        const company = companiesData[job.company_id];
        
        if (!company) {
            showLoading(false);
            showError('Company information not available');
            return;
        }
        
        // Update page with job data
        updatePageWithJobData(job, company);
        
        // Hide loading state
        showLoading(false);
        
    } catch (error) {
        console.error('Error loading job details:', error);
        showLoading(false);
        showError('Error loading job details');
    }
}

// Function to update page with job data
function updatePageWithJobData(job, company) {
    console.log('Displaying job:', job.title);
    
    // Update page title
    document.title = '${job.title} - ${company.name} | SkillLink';
    
    // Update job header
    const titleEl = document.getElementById('jobTitle');
    if (titleEl) titleEl.textContent = job.title;
    
    // Update company link
    const companyLink = document.getElementById('companyLink');
    if (companyLink) {
        companyLink.textContent = company.name;
        companyLink.href = 'company-details.html?id=${job.company_id}';
    }
    
    // Update meta information
    const locationEl = document.getElementById('jobLocation');
    if (locationEl) locationEl.textContent = job.location;
    
    const salaryEl = document.getElementById('jobSalary');
    if (salaryEl) salaryEl.textContent = job.salary;
    
    const typeEl = document.getElementById('jobType');
    if (typeEl) typeEl.textContent = job.type;
    
    const experienceEl = document.getElementById('jobExperience');
    if (experienceEl) experienceEl.textContent = job.experience;
    
    const categoryEl = document.getElementById('jobCategory');
    if (categoryEl) categoryEl.textContent = job.category;
    
    const postedEl = document.getElementById('jobPosted');
    if (postedEl) postedEl.textContent = job.posted;
    
    // Update job description
    const descEl = document.getElementById('jobDescription');
    if (descEl) {
        descEl.innerHTML = `
            <p>${job.description}</p>
            <h4 style="margin-top: 20px; color: #374151;">What You'll Do:</h4>
            <ul style="margin-top: 10px; padding-left: 20px;">
                ${job.responsibilities.map(resp => `<li>${resp}</li>`).join('')}
            </ul>        
        `;
    }
    
    // Update job responsibilities
    const respEl = document.getElementById('jobResponsibilities');
    if (respEl) {
        respEl.innerHTML = `<ul style="padding-left: 20px;">'${job.responsibilities.map(resp => `<li>${resp}</li>`).join('')}</ul>`;
    }''
    
    // Update requirements
    const reqEl = document.getElementById('jobRequirements');
    if (reqEl) {
        reqEl.innerHTML = '';
        job.requirements.forEach(req => {
            const li = document.createElement('li');
            li.textContent = req;
            reqEl.appendChild(li);
        });
    }
    
    // Update company overview
    const logoEl = document.getElementById('companyLogoSmall');
    if (logoEl) logoEl.textContent = company.logo;
    
    const nameEl = document.getElementById('companyNameOverview');
    if (nameEl) nameEl.textContent = company.name;
    
    const industryEl = document.getElementById('companyIndustryOverview');
    if (industryEl) industryEl.textContent = company.industry;
    
    const overviewEl = document.getElementById('companyOverview');
    if (overviewEl) overviewEl.textContent = company.overview;
    
    // Update company profile link
    const viewCompanyBtn = document.getElementById('viewCompanyBtn');
    if (viewCompanyBtn) viewCompanyBtn.href = 'company-details.html?id=${job.company_id}';
    
    // Update back button
    const backBtn = document.getElementById('backToCompanyBtn');
    if (backBtn) backBtn.href = 'company-details.html?id=${job.company_id}';
    
    // Setup event listeners
    setupEventListeners(job, company);
}

// Setup event listeners
function setupEventListeners(job, company) {
    // Apply button functionality
    const applyButtons = document.querySelectorAll('.apply-btn, #mainApplyBtn, #applyNowBtn');
    
    applyButtons.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            applyForJob(job, company);
        });
    });
    
    // Save job button
    const saveBtn = document.getElementById('saveJobBtn');
    if (saveBtn) {
        saveBtn.addEventListener('click', function(e) {
            e.preventDefault();
            saveJob(job);
        });
    }
    
    // Share job button
    const shareBtn = document.getElementById('shareJobBtn');
    if (shareBtn) {
        shareBtn.addEventListener('click', function(e) {
            e.preventDefault();
            shareJob(job);
        });
    }
}

// Apply for job function
function applyForJob(job, company) {
    console.log('Applying for job:', job.title);
    
    // Redirect to apply-job.html
    const companyId = job.company_id;
    let jobIndex = 0;
    
    // Find the index of this job in company's jobs
    const companyJobs = Object.values(jobsDatabase).filter(j => j.company_id === companyId);
    
    companyJobs.forEach((j, index) => {
        if (j.id === job.id) {
            jobIndex = index;
        }
    });
    
    window.location.href = 'apply-job.html?company=${companyId}&job=${jobIndex}';
}

// Save job function
function saveJob(job) {
    console.log('Saving job:', job.title);
    
    // Get saved jobs from localStorage
    let savedJobs = JSON.parse(localStorage.getItem('savedJobs')) || [];
    
    // Check if job is already saved
    const isAlreadySaved = savedJobs.some(savedJob => savedJob.id === job.id);
    
    if (isAlreadySaved) {
        alert('This job is already in your saved list!');
        return;
    }
    
    // Add job to saved list
    savedJobs.push({
        id: job.id,
        title: job.title,
        company: companiesData[job.company_id] ? companiesData[job.company_id].name : 'Unknown Company',
        location: job.location,
        salary: job.salary,
        dateSaved: new Date().toLocaleDateString()
    });
    
    // Save to localStorage
    localStorage.setItem('savedJobs', JSON.stringify(savedJobs));
    
    'alert("${job.title}" has been saved to your list!\n\nYou can view saved jobs in your profile.)';
}

// Share job function
function shareJob(job) {
    const company = companiesData[job.company_id];
    const shareText = `Check out this job opportunity:\n\n${job.title}\nat ${company ? company.name : ''}\n\nLocation: ${job.location}\nSalary: ${job.salary}\n\nView details: ${window.location.href}`;
    
    // Try to use Web Share API if available
    if (navigator.share) {
        navigator.share({
            title: `${job.title} - ${company ? company.name : ''}`,
            text: shareText,
            url: window.location.href
        });
    } else {
        // Fallback: Copy to clipboard
        navigator.clipboard.writeText(shareText).then(() => {
            alert('Job details copied to clipboard! You can now share it.');
        }).catch(err => {
            console.error('Failed to copy:', err);
            alert('Job details copied to console. Share URL: ${window.location.href}');
        });
    }
}

// Show/hide loading
function showLoading(show) {
    const loadingEl = document.getElementById('loadingIndicator');
    if (loadingEl) {
        loadingEl.style.display = show ? 'block' : 'none';
    }
    
    const contentEl = document.getElementById('jobContent');
    if (contentEl) {
        contentEl.style.display = show ? 'none' : 'block';
    }
}

// Show error message
function showError(message) {
    console.error('Error:', message);
    
    const titleEl = document.getElementById('jobTitle');
    if (titleEl) titleEl.textContent = 'Error';
    
    const descEl = document.getElementById('jobDescription');
    if (descEl) descEl.innerHTML = <p style="color: red;">${message}</p>;
    
    const container = document.querySelector('.job-details-container');
    if (container) {
        container.innerHTML = `
            <div class="error-message" style="text-align: center; padding: 50px;">
                <h2>❌ Error</h2>
                <p>${message}</p>
                <button onclick="window.location.href='company-browse.html'" style="
                    padding: 10px 20px;
                    background: #667eea;
                    color: white;
                    border: none;
                    border-radius: 5px;
                    cursor: pointer;
                    margin-top: 20px;
                ">Browse Jobs</button>
            </div>
        `;
    }
    
    showLoading(false);
}

// Update recent jobs in localStorage (for "Similar Jobs" section)
function updateRecentJobs(job) {
    try {
        let recentJobs = JSON.parse(localStorage.getItem('recentJobs') || '[]');
        
        // Add current job to recent list (avoid duplicates)
        recentJobs = recentJobs.filter(j => j.id !== job.id);
        recentJobs.unshift({
            id: job.id,
            title: job.title,
            company: companiesData[job.company_id] ? companiesData[job.company_id].name : 'Unknown',
            location: job.location
        });
        
        // Keep only last 5
        recentJobs = recentJobs.slice(0, 5);
        
        localStorage.setItem('recentJobs', JSON.stringify(recentJobs));
    } catch (error) {
        console.error('Error updating recent jobs:', error);
    }
}

// =============================
// INITIALIZATION
// =============================
document.addEventListener('DOMContentLoaded', function() {
    // Check if user is logged in
    const token = localStorage.getItem('token');
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    
    if (!token || !currentUser) {
        window.location.href = 'login.html';
        return;
    }
    
    // Load job details
    loadJobDetails();
});

// Fallback if DOM already loaded
if (document.readyState === 'complete' || document.readyState === 'interactive') {
    setTimeout(loadJobDetails, 100);
}

console.log('Script initialization complete');