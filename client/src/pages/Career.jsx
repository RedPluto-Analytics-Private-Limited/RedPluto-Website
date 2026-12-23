import { useState } from "react";
import {
  Briefcase,
  MapPin,
  Clock,
  ChevronDown,
  ChevronUp,
  Upload,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { Link } from "wouter";


export default function Career() {
  const [expandedJob, setExpandedJob] = useState(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [selectedJob, setSelectedJob] = useState(null);
  const [resumeFile, setResumeFile] = useState(null);
  const { toast } = useToast();

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    linkedIn: "",
    coverLetter: "",
  });

  const jobs = [
    {
      id: 1,
      title: "Data Engineer",
      department: "Engineering",
      location: "Remote / Hybrid",
      type: "Full-time",
      experience: "3-5 years",
      description:
        "We are seeking a talented Data Engineer to design, build, and maintain scalable data pipelines and infrastructure. You'll work with cutting-edge technologies to enable data-driven decision making across the organization.",
      responsibilities: [
        "Design and implement robust data pipelines using modern ETL/ELT frameworks",
        "Build and maintain data warehouses and lakes on cloud platforms",
        "Collaborate with data scientists and analysts to understand data requirements",
        "Optimize data processing workflows for performance and cost efficiency",
        "Implement data quality checks and monitoring systems",
        "Document data architecture and processes",
      ],
      requirements: [
        "Strong experience with Python, SQL, and data processing frameworks (Spark, Airflow)",
        "Hands-on experience with cloud platforms (AWS, Azure, or GCP)",
        "Knowledge of data warehousing concepts and tools (Snowflake, Redshift, BigQuery)",
        "Experience with version control systems (Git) and CI/CD pipelines",
        "Strong problem-solving and analytical skills",
        "Bachelor's degree in Computer Science or related field",
      ],
    },
    {
      id: 2,
      title: "Power BI Developer",
      department: "Business Intelligence",
      location: "Remote / On-site",
      type: "Full-time",
      experience: "2-4 years",
      description:
        "Join our BI team as a Power BI Developer to create impactful data visualizations and interactive dashboards that drive business insights and strategic decisions.",
      responsibilities: [
        "Design and develop interactive Power BI dashboards and reports",
        "Transform complex data into clear, actionable visualizations",
        "Collaborate with stakeholders to understand reporting requirements",
        "Optimize DAX queries and data models for performance",
        "Implement row-level security and data governance practices",
        "Train end-users on Power BI best practices and functionality",
      ],
      requirements: [
        "Expert knowledge of Power BI Desktop, Service, and DAX",
        "Strong SQL skills and data modeling experience",
        "Experience with data transformation using Power Query",
        "Understanding of data visualization best practices",
        "Ability to translate business requirements into technical solutions",
        "Excellent communication and stakeholder management skills",
      ],
    },
    {
      id: 3,
      title: "Business Development Specialist",
      department: "Sales & Marketing",
      location: "Hybrid",
      type: "Full-time",
      experience: "3-6 years",
      description:
        "We're looking for a dynamic Business Development Specialist to identify new business opportunities, build client relationships, and drive revenue growth in the data analytics and consulting space.",
      responsibilities: [
        "Identify and pursue new business opportunities in target markets",
        "Build and maintain strong relationships with clients and partners",
        "Develop and deliver compelling presentations and proposals",
        "Collaborate with technical teams to understand service offerings",
        "Negotiate contracts and close deals to meet revenue targets",
        "Track market trends and competitive landscape",
      ],
      requirements: [
        "Proven track record in B2B sales, preferably in tech or consulting",
        "Strong understanding of data analytics and business intelligence solutions",
        "Excellent communication, negotiation, and presentation skills",
        "Ability to understand technical concepts and translate to business value",
        "Self-motivated with a results-driven approach",
        "Bachelor's degree in Business, Marketing, or related field",
      ],
    },
    {
      id: 4,
      title: "Python Developer",
      department: "Engineering",
      location: "Remote",
      type: "Full-time",
      experience: "2-5 years",
      description:
        "We're seeking a skilled Python Developer to build scalable applications, automate processes, and develop machine learning solutions that power our data analytics platform.",
      responsibilities: [
        "Develop and maintain Python applications and APIs",
        "Build automation scripts for data processing and analysis",
        "Implement machine learning models and algorithms",
        "Write clean, maintainable, and well-documented code",
        "Collaborate with cross-functional teams on technical solutions",
        "Participate in code reviews and contribute to best practices",
      ],
      requirements: [
        "Strong proficiency in Python and its ecosystem (pandas, numpy, scikit-learn)",
        "Experience with web frameworks (Flask, Django, or FastAPI)",
        "Knowledge of RESTful API design and development",
        "Familiarity with databases (SQL and NoSQL)",
        "Understanding of software development best practices and design patterns",
        "Experience with Git and agile development methodologies",
      ],
    },
  ];

  const toggleJob = (jobId) => {
    setExpandedJob(expandedJob === jobId ? null : jobId);
  };

  const openApplicationDialog = (job) => {
    setSelectedJob(job);
    setIsDialogOpen(true);
  };

  const closeDialog = () => {
    setIsDialogOpen(false);
    setSelectedJob(null);
    setFormData({
      fullName: "",
      email: "",
      phone: "",
      linkedIn: "",
      coverLetter: "",
    });
    setResumeFile(null);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        toast({
          title: "File too large",
          description: "Please upload a file smaller than 5MB",
          variant: "destructive",
        });
        return;
      }
      setResumeFile(file);
    }
  };

  const removeFile = () => {
    setResumeFile(null);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !formData.fullName ||
      !formData.email ||
      !formData.phone ||
      !resumeFile
    ) {
      toast({
        title: "Missing Information",
        description:
          "Please fill in all required fields and upload your resume",
        variant: "destructive",
      });
      return;
    }

    // Simulate form submission
    toast({
      title: "Application Submitted Successfully!",
      description: `Your application for ${selectedJob?.title} has been received. We'll contact you soon.`,
    });

    closeDialog();
  };

  return (
    <div className="bg-[hsl(var(--background))] text-[hsl(var(--foreground))] min-h-screen transition-colors duration-300">
      {/* Hero Section */}
      <section className="text-center py-20 px-6">
        <h1 className="text-4xl md:text-5xl font-extrabold bg-gradient-to-r from-blue-700 to-indigo-500 text-transparent bg-clip-text">
          Join Our Team
        </h1>
        <p className="max-w-3xl mx-auto mt-6 text-[hsl(var(--muted-foreground))] leading-relaxed">
          Build your career with RedPluto Analytics. We're looking for talented
          individuals who are passionate about data, technology, and innovation.
          Join us in transforming businesses through data-driven insights.
        </p>
      </section>

      {/* Open Positions Section */}
      <section className="max-w-6xl mx-auto px-6 py-16">
        <h2 className="text-3xl font-bold text-[hsl(var(--foreground))] mb-10 text-center">
          Open Positions
        </h2>

        <div className="space-y-6">
          {jobs.map((job) => (
            <Card
              key={job.id}
              className="border border-[hsl(var(--card-border))] hover:shadow-lg transition-shadow"
              data-testid={`card-job-${job.id}`}
            >
              <CardHeader>
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                  <div className="flex-1">
                    <CardTitle className="text-2xl font-bold text-[hsl(var(--foreground))] mb-2">
                      {job.title}
                    </CardTitle>
                    <CardDescription className="text-[hsl(var(--muted-foreground))]">
                      {job.department}
                    </CardDescription>
                  </div>
                  <Button
                    variant="default"
                    size="default"
                    onClick={() => openApplicationDialog(job)}
                    data-testid={`button-apply-${job.id}`}
                    className="sm:self-start"
                  >
                    Apply Now
                  </Button>
                </div>

                <div className="flex flex-wrap gap-3 mt-4">
                  <Badge
                    variant="secondary"
                    className="flex items-center gap-1"
                    data-testid={`badge-location-${job.id}`}
                  >
                    <MapPin className="w-3 h-3" />
                    {job.location}
                  </Badge>
                  <Badge
                    variant="secondary"
                    className="flex items-center gap-1"
                    data-testid={`badge-type-${job.id}`}
                  >
                    <Clock className="w-3 h-3" />
                    {job.type}
                  </Badge>
                  <Badge
                    variant="secondary"
                    className="flex items-center gap-1"
                    data-testid={`badge-experience-${job.id}`}
                  >
                    <Briefcase className="w-3 h-3" />
                    {job.experience}
                  </Badge>
                </div>
              </CardHeader>

              <CardContent>
                <p className="text-[hsl(var(--muted-foreground))] mb-4">
                  {job.description}
                </p>

                <button
                  onClick={() => toggleJob(job.id)}
                  className="flex items-center gap-2 text-[hsl(var(--primary))] hover:underline font-medium"
                  data-testid={`button-toggle-${job.id}`}
                >
                  {expandedJob === job.id ? (
                    <>
                      Show Less <ChevronUp className="w-4 h-4" />
                    </>
                  ) : (
                    <>
                      View Details <ChevronDown className="w-4 h-4" />
                    </>
                  )}
                </button>

                {expandedJob === job.id && (
                  <div
                    className="mt-6 space-y-6 animate-in slide-in-from-top-2"
                    data-testid={`section-details-${job.id}`}
                  >
                    <div>
                      <h4 className="text-lg font-semibold text-[hsl(var(--foreground))] mb-3">
                        Key Responsibilities
                      </h4>
                      <ul className="space-y-2">
                        {job.responsibilities.map((item, index) => (
                          <li
                            key={index}
                            className="flex items-start gap-2 text-[hsl(var(--muted-foreground))]"
                          >
                            <span className="text-[hsl(var(--primary))] mt-1">
                              •
                            </span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h4 className="text-lg font-semibold text-[hsl(var(--foreground))] mb-3">
                        Requirements
                      </h4>
                      <ul className="space-y-2">
                        {job.requirements.map((item, index) => (
                          <li
                            key={index}
                            className="flex items-start gap-2 text-[hsl(var(--muted-foreground))]"
                          >
                            <span className="text-[hsl(var(--primary))] mt-1">
                              •
                            </span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="pt-4 border-t border-[hsl(var(--border))]">
                      <Button
                        variant="default"
                        size="default"
                        onClick={() => openApplicationDialog(job)}
                        className="w-full sm:w-auto"
                        data-testid={`button-apply-expanded-${job.id}`}
                      >
                        Apply for this Position
                      </Button>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Application Dialog */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent
          className="max-w-2xl max-h-[90vh] overflow-y-auto"
          data-testid="dialog-application"
        >
          <DialogHeader>
            <DialogTitle className="text-2xl">
              Apply for {selectedJob?.title}
            </DialogTitle>
            <DialogDescription>
              Fill out the form below to submit your application. All fields
              marked with * are required.
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="fullName">Full Name *</Label>
                <Input
                  id="fullName"
                  name="fullName"
                  placeholder="John Doe"
                  value={formData.fullName}
                  onChange={handleInputChange}
                  required
                  data-testid="input-fullname"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">Email Address *</Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="john.doe@example.com"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                  data-testid="input-email"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="phone">Phone Number *</Label>
                <Input
                  id="phone"
                  name="phone"
                  type="tel"
                  placeholder="+1 (555) 123-4567"
                  value={formData.phone}
                  onChange={handleInputChange}
                  required
                  data-testid="input-phone"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="linkedIn">LinkedIn Profile (Optional)</Label>
                <Input
                  id="linkedIn"
                  name="linkedIn"
                  placeholder="https://linkedin.com/in/johndoe"
                  value={formData.linkedIn}
                  onChange={handleInputChange}
                  data-testid="input-linkedin"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="resume">Resume/CV *</Label>
                <div className="flex items-center gap-2">
                  <Input
                    id="resume"
                    type="file"
                    accept=".pdf,.doc,.docx"
                    onChange={handleFileChange}
                    className="hidden"
                    data-testid="input-resume"
                  />
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => document.getElementById("resume")?.click()}
                    className="w-full"
                    data-testid="button-upload"
                  >
                    <Upload className="w-4 h-4 mr-2" />
                    {resumeFile ? "Change File" : "Upload Resume"}
                  </Button>
                </div>
                {resumeFile && (
                  <div className="flex items-center justify-between p-3 bg-[hsl(var(--secondary))] rounded-md">
                    <span className="text-sm text-[hsl(var(--foreground))] truncate flex-1">
                      {resumeFile.name}
                    </span>
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={removeFile}
                      data-testid="button-remove-file"
                    >
                      <X className="w-4 h-4" />
                    </Button>
                  </div>
                )}
                <p className="text-xs text-[hsl(var(--muted-foreground))]">
                  Accepted formats: PDF, DOC, DOCX (Max 5MB)
                </p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="coverLetter">Cover Letter (Optional)</Label>
                <Textarea
                  id="coverLetter"
                  name="coverLetter"
                  placeholder="Tell us why you're a great fit for this role..."
                  value={formData.coverLetter}
                  onChange={handleInputChange}
                  rows={5}
                  data-testid="textarea-coverletter"
                />
              </div>
            </div>

            <DialogFooter className="gap-2">
              <Button
                type="button"
                variant="outline"
                onClick={closeDialog}
                data-testid="button-cancel"
              >
                Cancel
              </Button>
              <Button type="submit" data-testid="button-submit">
                Submit Application
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* Why Join Us Section */}
      <section className="max-w-6xl mx-auto px-6 py-16 text-center">
        <h2 className="text-3xl font-bold text-[hsl(var(--foreground))] mb-10">
          Why Join RedPluto Analytics?
        </h2>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8">
          {[
            {
              title: "Innovation First",
              text: "Work with cutting-edge technologies and contribute to innovative data solutions that make a real impact.",
            },
            {
              title: "Growth Opportunities",
              text: "Continuous learning and development programs to help you advance your career and skills.",
            },
            {
              title: "Work-Life Balance",
              text: "Flexible work arrangements and a supportive culture that values your well-being.",
            },
            {
              title: "Collaborative Culture",
              text: "Join a team of passionate professionals who believe in collaboration and knowledge sharing.",
            },
            {
              title: "Competitive Benefits",
              text: "Comprehensive compensation package including health benefits, retirement plans, and more.",
            },
            {
              title: "Meaningful Work",
              text: "Help organizations transform their data into actionable insights that drive business success.",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="bg-[hsl(var(--card))] border border-[hsl(var(--card-border))] rounded-xl shadow-md p-8 hover:shadow-lg transition"
              data-testid={`card-benefit-${i}`}
            >
              <h3 className="font-semibold text-lg text-[hsl(var(--foreground))] mb-3">
                {item.title}
              </h3>
              <p className="text-[hsl(var(--muted-foreground))] text-sm">
                {item.text}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-4xl mx-auto px-6 py-16 text-center">
        <div className="bg-gradient-to-r from-blue-700 to-indigo-500 rounded-xl text-white p-12">
          <h3 className="text-3xl font-bold mb-4">
            Don't See the Right Position?
          </h3>
          <p className="text-lg mb-6 opacity-90">
            We're always looking for talented individuals. Send us your resume
            and we'll keep you in mind for future opportunities.
          </p>
          <Link to="/contact">
          <Button
            variant="secondary"
            size="lg"
            className="bg-white text-blue-700 hover:bg-gray-100"
            data-testid="button-general-inquiry"
          >
            Send General Inquiry
          </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
