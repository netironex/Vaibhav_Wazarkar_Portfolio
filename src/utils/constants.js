// Professional & Experience Data
export const RESUME_DATA = {
  name: 'Vaibhav Wazarkar',
  title: 'Cloud & DevSecOps Engineer',
  tagline: 'Architecting Secure, Scalable Infrastructure',
  location: 'India',
  email: 'vaibhav.wazarkar@example.com',
  github: 'https://github.com/vaibhavwazarkar',
  linkedin: 'https://linkedin.com/in/vaibhavwazarkar',
  availability: 'Available for Opportunities',
  experience: '4+ Years',

  summary: `Cloud & DevSecOps Engineer with 4+ years of experience architecting secure, scalable infrastructure solutions. 
    Specialized in Azure ecosystem (AKS, App Service, VMs), Kubernetes orchestration, Infrastructure as Code (Terraform), 
    and DevSecOps practices. Proven track record delivering enterprise-grade solutions in pharma, consulting, and eCommerce domains. 
    Passionate about automation, security-first architecture, and building reliable systems.`,

  // Professional Experience
  experience_timeline: [
    {
      company: 'I2E Consulting',
      position: 'Cloud & DevSecOps Engineer',
      period: '2020 - Present',
      duration: '4+ Years',
      description: 'Lead cloud infrastructure and DevSecOps initiatives',
      responsibilities: [
        'Architected and deployed multi-region Azure infrastructure supporting 99.95% uptime SLA',
        'Migrated legacy applications to containerized environments using Docker and Azure Container Registry',
        'Implemented and maintained Kubernetes (AKS) clusters with advanced networking and security policies',
        'Designed and implemented CI/CD pipelines using Azure Pipelines and GitHub Actions',
        'Integrated security scanning tools (Snyk, Mend Bolt) across development lifecycle',
        'Developed Infrastructure as Code (Terraform) for reproducible deployments',
        'Reduced infrastructure costs by 50% through optimization and right-sizing',
        'Automated operational tasks using Python and PowerShell scripts',
      ],
      domains: ['Pharma & Healthcare', 'Consulting & Enterprise', 'eCommerce & SaaS'],
      technologies: ['Azure', 'Kubernetes', 'Terraform', 'Docker', 'Azure Pipelines', 'GitHub Actions', 'Python', 'PowerShell'],
    },
  ],

  education: [
    {
      institution: 'RTM Nagpur University',
      degree: 'Bachelor of Engineering',
      field: 'Computer Science & Engineering',
      year: '2016 - 2020',
      achievements: ['Strong foundation in system design and distributed systems'],
    },
  ],

  // Certifications
  certifications: [
    {
      id: 'az-104',
      title: 'AZ-104: Azure Administrator Associate',
      issuer: 'Microsoft',
      date_earned: '2023',
      skills: ['Azure VMs', 'Storage', 'Networking', 'Identity', 'Security'],
      validation_url: 'https://learn.microsoft.com/en-us/certifications/azure-administrator/',
    },
    {
      id: 'az-900',
      title: 'AZ-900: Azure Fundamentals',
      issuer: 'Microsoft',
      date_earned: '2022',
      skills: ['Cloud Concepts', 'Azure Services', 'Governance', 'Pricing'],
      validation_url: 'https://learn.microsoft.com/en-us/certifications/azure-fundamentals/',
    },
    {
      id: 'az-400',
      title: 'AZ-400: DevOps Engineer Expert',
      issuer: 'Microsoft',
      date_earned: '2024',
      skills: ['CI/CD', 'Infrastructure as Code', 'Monitoring', 'Release Management'],
      validation_url: 'https://learn.microsoft.com/en-us/certifications/devops-engineer/',
    },
  ],

  // Infrastructure Projects
  infrastructure_projects: [
    {
      id: 'multi-region-azure',
      title: 'Multi-Region Azure Infrastructure Deployment',
      category: 'Infrastructure',
      description: 'Designed and deployed highly available infrastructure across multiple Azure regions with advanced networking and disaster recovery capabilities.',
      detailed_description: `Architected a resilient, multi-region Azure infrastructure supporting enterprise-scale applications:
        • Deployed VMs, load balancers, and VNets across 3+ Azure regions
        • Implemented Azure Traffic Manager for global load balancing
        • Configured Azure ExpressRoute for hybrid connectivity
        • Designed disaster recovery with automated failover mechanisms
        • Achieved 99.95% uptime SLA with geo-redundancy`,
      technologies: ['Azure VMs', 'Azure Load Balancer', 'Virtual Networks', 'ExpressRoute', 'Traffic Manager', 'Azure Backup'],
      business_impact: '99.95% uptime SLA • 40% latency reduction • Improved disaster recovery RPO/RTO',
      metrics: {
        uptime: '99.95%',
        latency_improvement: '40%',
        regions: '3+',
        cost_savings: '30%',
      },
      github_link: 'https://github.com/vaibhavwazarkar',
      featured: true,
    },
    {
      id: 'azure-app-migration',
      title: 'Azure App Service Migration & Containerization',
      category: 'Infrastructure',
      description: 'Migrated legacy applications to containerized Azure App Services with zero downtime deployment strategy.',
      detailed_description: `Successfully migrated 5+ legacy applications to modern Azure App Services:
        • Containerized applications using Docker with multi-stage builds
        • Set up Azure Container Registry with image scanning
        • Implemented blue-green deployment strategy for zero-downtime updates
        • Configured auto-scaling based on CPU and memory metrics
        • Integrated application insights for monitoring`,
      technologies: ['Azure App Service', 'Docker', 'Azure Container Registry', 'CI/CD', 'Application Insights'],
      business_impact: '60% cost reduction • 5x faster deployments • Improved maintainability',
      metrics: {
        cost_reduction: '60%',
        deployment_speed: '5x',
        applications_migrated: '5+',
        downtime: '0',
      },
      github_link: 'https://github.com/vaibhavwazarkar',
      featured: true,
    },
    {
      id: 'aks-kubernetes',
      title: 'Kubernetes (AKS) Cluster Orchestration & Management',
      category: 'Infrastructure',
      description: 'Architected and managed production-grade AKS clusters for microservices deployment with advanced networking and security.',
      detailed_description: `Deployed and managed multi-node AKS clusters for microservices architecture:
        • Created 3+ production AKS clusters with node auto-scaling
        • Implemented Helm charts for application package management
        • Configured network policies for micro-segmentation
        • Set up ArgoCD for GitOps-based continuous deployment
        • Integrated Azure Monitor for cluster observability`,
      technologies: ['AKS', 'Kubernetes', 'Helm', 'ArgoCD', 'Network Policies', 'Container Networking'],
      business_impact: 'Improved deployment frequency • Enhanced security posture • Better resource utilization',
      metrics: {
        clusters_managed: '3+',
        applications_deployed: '50+',
        security_policies: 'Advanced',
        uptimePercentage: '99.9%',
      },
      github_link: 'https://github.com/vaibhavwazarkar',
    },
  ],

  // DevSecOps & Automation Projects
  devsecops_projects: [
    {
      id: 'ci-cd-pipeline',
      title: 'Enterprise CI/CD Pipeline Architecture',
      category: 'DevSecOps',
      description: 'Designed and implemented comprehensive CI/CD pipeline architecture using Azure Pipelines and GitHub Actions.',
      detailed_description: `Built enterprise-grade CI/CD infrastructure:
        • Configured Azure Pipelines with multi-stage YAML pipeline-as-code
        • Implemented GitHub Actions workflows for source control integration
        • Automated testing, building, and artifact management
        • Integrated security scanning and compliance checks
        • Implemented deployment approval workflows and gates`,
      technologies: ['Azure Pipelines', 'GitHub Actions', 'Docker', 'YAML', 'Git', 'Artifact Management'],
      business_impact: '10x faster deployments • Improved code quality • Reduced manual errors',
      metrics: {
        deployment_speed: '10x',
        pipeline_success_rate: '98%',
        automated_tests: '1000+',
      },
      github_link: 'https://github.com/vaibhavwazarkar',
      featured: true,
    },
    {
      id: 'security-scanning',
      title: 'DevSecOps Security Scanning Integration (Snyk & Mend Bolt)',
      category: 'DevSecOps',
      description: 'Implemented comprehensive security scanning across the entire development lifecycle using Snyk and Mend Bolt.',
      detailed_description: `Integrated security tools into development pipeline:
        • Deployed Snyk for SAST (Static Application Security Testing)
        • Integrated Mend Bolt for Software Composition Analysis (SCA)
        • Set up container image scanning in CI/CD pipelines
        • Configured automated vulnerability reporting and remediation
        • Implemented security gates to prevent vulnerable deployments`,
      technologies: ['Snyk', 'Mend Bolt', 'SAST', 'SCA', 'Container Security', 'Vulnerability Management'],
      business_impact: 'Eliminated vulnerable dependencies • Reduced security incidents • Improved compliance',
      metrics: {
        vulnerabilities_fixed: '500+',
        coverage_percentage: '95%',
        time_to_remediate: '24hrs',
      },
      github_link: 'https://github.com/vaibhavwazarkar',
    },
    {
      id: 'infrastructure-as-code',
      title: 'Infrastructure as Code (Terraform) & GitOps',
      category: 'DevSecOps',
      description: 'Implemented Terraform-based Infrastructure as Code with GitOps principles for reproducible and version-controlled deployments.',
      detailed_description: `Established IaC framework for Azure resources:
        • Created modular Terraform configurations for Azure resources
        • Implemented remote state management with Azure Storage
        • Set up GitOps workflow with Git as single source of truth
        • Automated infrastructure provisioning through CI/CD
        • Developed Terraform modules for reusability and standardization`,
      technologies: ['Terraform', 'Azure Resource Manager', 'GitOps', 'Git', 'Bicep', 'State Management'],
      business_impact: 'Reproducible deployments • Reduced provisioning time • Improved infrastructure consistency',
      metrics: {
        resources_managed: '500+',
        provisioning_time_reduction: '80%',
        modules_created: '20+',
      },
      github_link: 'https://github.com/vaibhavwazarkar',
    },
    {
      id: 'automation-scripting',
      title: 'Infrastructure & Operational Automation (Python & PowerShell)',
      category: 'DevSecOps',
      description: 'Developed automation scripts in Python and PowerShell for operational tasks, monitoring, and infrastructure management.',
      detailed_description: `Created automation framework for operational efficiency:
        • Developed Python scripts for Azure resource management
        • Implemented PowerShell automation for Windows infrastructure
        • Created monitoring and alerting automation
        • Automated backup and disaster recovery procedures
        • Built self-service infrastructure provisioning tools`,
      technologies: ['Python', 'PowerShell', 'Azure SDK', 'Bash', 'Scheduling', 'Logging'],
      business_impact: 'Reduced manual tasks by 70% • Improved response time • Enhanced operational efficiency',
      metrics: {
        scripts_deployed: '30+',
        manual_work_reduction: '70%',
        automation_coverage: '90%',
      },
      github_link: 'https://github.com/vaibhavwazarkar',
    },
  ],

  // Technical Skills
  skills: {
    'Cloud Platforms': {
      items: ['Azure (Expert)', 'AWS (Intermediate)', 'GCP (Fundamentals)'],
      level: 'Expert',
      icon: 'Cloud',
    },
    'Container & Orchestration': {
      items: ['Docker', 'Kubernetes (AKS)', 'Helm', 'Container Registry', 'Docker Compose'],
      level: 'Expert',
      icon: 'Package',
    },
    'Infrastructure & Automation': {
      items: ['Terraform', 'Ansible', 'PowerShell', 'Bicep', 'ARM Templates', 'Bash'],
      level: 'Expert',
      icon: 'Zap',
    },
    'DevSecOps & Monitoring': {
      items: ['Azure Pipelines', 'GitHub Actions', 'Snyk', 'Mend Bolt', 'Azure Sentinel', 'Application Insights'],
      level: 'Advanced',
      icon: 'Shield',
    },
    'Programming Languages': {
      items: ['Python', 'PowerShell', 'Bash', 'YAML', 'JSON', 'Go (Basics)'],
      level: 'Advanced',
      icon: 'Code',
    },
    'Databases & Data': {
      items: ['SQL Server', 'Azure SQL Database', 'Cosmos DB', 'Azure Blob Storage', 'Databricks'],
      level: 'Intermediate',
      icon: 'Database',
    },
    'Version Control & Tools': {
      items: ['Git', 'GitHub', 'Azure Repos', 'GitOps', 'Jira', 'Azure DevOps'],
      level: 'Expert',
      icon: 'GitBranch',
    },
    'Other Tools & Platforms': {
      items: ['Linux', 'Windows Server', 'VirtualBox', 'ArgoCD', 'Prometheus', 'Grafana'],
      level: 'Intermediate',
      icon: 'Wrench',
    },
  },

  // Quick Facts
  stats: {
    'Years of Experience': '4+',
    'Projects Delivered': '20+',
    'Infrastructure Managed': '500+ Azure Resources',
    'Team Size Collaborated': '30+ Engineers',
    'Lines of Code': '10,000+',
    'Cloud Certifications': '3',
  },
};

// Navigation structure
export const NAVIGATION = [
  { name: 'About', href: '/#home', icon: 'User' },
  { name: 'Portfolio', href: '/#portfolio', icon: 'Grid3X3' },
  { name: 'Resume', href: '/#resume', icon: 'FileText' },
  { name: 'Skills', href: '/#skills', icon: 'Zap' },
  { name: 'Contact', href: '/#contact', icon: 'Mail' },
];

// Social Links
export const SOCIAL_LINKS = [
  {
    name: 'GitHub',
    url: 'https://github.com/vaibhavwazarkar',
    icon: 'Github',
  },
  {
    name: 'LinkedIn',
    url: 'https://linkedin.com/in/vaibhavwazarkar',
    icon: 'Linkedin',
  },
  {
    name: 'Email',
    url: 'mailto:vaibhav.wazarkar@example.com',
    icon: 'Mail',
  },
];
