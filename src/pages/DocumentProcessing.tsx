import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Sidebar } from "@/components/layout/Sidebar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { 
  ArrowLeft, 
  Search, 
  Filter, 
  FileText, 
  Eye, 
  Download, 
  CheckCircle2,
  Clock,
  AlertCircle
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface Document {
  id: string;
  name: string;
  type: string;
  size: string;
  uploadDate: string;
  status: "processed" | "processing" | "pending";
  piiFound: number;
  confidenceScore: number;
}

export default function DocumentProcessing() {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [searchTerm, setSearchTerm] = useState("");
  const [documents] = useState<Document[]>([
    {
      id: "1",
      name: "Patient_Records_2024_Q1.pdf",
      type: "Clinical Records",
      size: "2.4 MB",
      uploadDate: "2024-01-15",
      status: "processed",
      piiFound: 47,
      confidenceScore: 99.2
    },
    {
      id: "2", 
      name: "Insurance_Claims_Summary.xlsx",
      type: "Billing Records",
      size: "890 KB",
      uploadDate: "2024-01-14",
      status: "processed",
      piiFound: 23,
      confidenceScore: 98.7
    },
    {
      id: "3",
      name: "Lab_Results_Batch_0891.pdf",
      type: "Laboratory Data",
      size: "1.2 MB", 
      uploadDate: "2024-01-14",
      status: "processing",
      piiFound: 0,
      confidenceScore: 0
    },
    {
      id: "4",
      name: "Physician_Notes_Jan2024.docx", 
      type: "Clinical Notes",
      size: "567 KB",
      uploadDate: "2024-01-13",
      status: "processed",
      piiFound: 89,
      confidenceScore: 99.8
    }
  ]);

  const filteredDocuments = documents.filter(doc =>
    doc.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    doc.type.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "processed":
        return <Badge className="privacy-badge-safe">Processed</Badge>;
      case "processing":
        return <Badge className="privacy-badge-medium">Processing</Badge>;
      case "pending":
        return <Badge className="privacy-badge-critical">Pending</Badge>;
      default:
        return <Badge>Unknown</Badge>;
    }
  };

  const handleViewDocument = (doc: Document) => {
    toast({
      title: "Opening Document Viewer",
      description: `Loading ${doc.name} in secure viewer...`,
    });
  };

  const handleDownloadRedacted = (doc: Document) => {
    toast({
      title: "Downloading Redacted Document",
      description: `${doc.name} (Redacted) is being prepared for download.`,
    });
  };

  return (
    <div className="min-h-screen flex w-full bg-background">
      <Sidebar />
      
      <main className="flex-1 overflow-auto">
        {/* Header */}
        <div className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-10">
          <div className="px-6 py-4">
            <Button
              variant="ghost"
              onClick={() => navigate("/")}
              className="flex items-center space-x-2 mb-3"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Back to Dashboard</span>
            </Button>
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-bold">Document Processing</h1>
                <p className="text-muted-foreground">
                  Manage and monitor healthcare document privacy processing
                </p>
              </div>
              <Badge className="privacy-badge-safe animate-pulse-soft">HIPAA Secure Processing</Badge>
            </div>
          </div>
        </div>

        <div className="p-6 space-y-6">
          {/* Search and Filters */}
          <Card className="shadow-soft">
            <CardContent className="p-4">
              <div className="flex items-center space-x-4">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search documents by name or type..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
                <Button variant="outline" className="flex items-center space-x-2">
                  <Filter className="h-4 w-4" />
                  <span>Filter</span>
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Documents Table */}
          <Card className="shadow-medium">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <FileText className="h-5 w-5 text-primary" />
                <span>Document Queue ({filteredDocuments.length})</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {filteredDocuments.map((doc) => (
                  <div
                    key={doc.id}
                    className="flex items-center justify-between p-4 rounded-lg border bg-card/50 hover:bg-card transition-colors"
                  >
                    <div className="flex items-center space-x-4">
                      <FileText className="h-8 w-8 text-primary" />
                      <div>
                        <h3 className="font-medium">{doc.name}</h3>
                        <p className="text-sm text-muted-foreground">
                          {doc.type}
                          <span className="mx-1">•</span>
                          {doc.size}
                          <span className="mx-1">•</span>
                          Uploaded {new Date(doc.uploadDate).toLocaleDateString()}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center space-x-6">
                      <div className="text-right">
                        <p className="text-sm font-medium">
                          {doc.status === "processed" ? `${doc.piiFound} PII entities` : "—"}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {doc.status === "processed" ? `${doc.confidenceScore}% confidence` : "Processing..."}
                        </p>
                      </div>

                      <div className="flex items-center space-x-2">
                        {getStatusBadge(doc.status)}
                      </div>

                      <div className="flex items-center space-x-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleViewDocument(doc)}
                          disabled={doc.status !== "processed"}
                        >
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleDownloadRedacted(doc)}
                          disabled={doc.status !== "processed"}
                        >
                          <Download className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Summary Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <Card className="shadow-soft bg-gradient-card">
              <CardContent className="p-4 text-center">
                <div className="text-2xl font-bold font-mono">127</div>
                <div className="text-sm text-muted-foreground">Total Documents</div>
              </CardContent>
            </Card>
            <Card className="shadow-soft bg-gradient-card">
              <CardContent className="p-4 text-center">
                <div className="text-2xl font-bold font-mono text-privacy-safe">124</div>
                <div className="text-sm text-muted-foreground">Processed</div>
              </CardContent>
            </Card>
            <Card className="shadow-soft bg-gradient-card">
              <CardContent className="p-4 text-center">
                <div className="text-2xl font-bold font-mono text-privacy-medium">2</div>
                <div className="text-sm text-muted-foreground">Processing</div>
              </CardContent>
            </Card>
            <Card className="shadow-soft bg-gradient-card">
              <CardContent className="p-4 text-center">
                <div className="text-2xl font-bold font-mono text-privacy-critical">1</div>
                <div className="text-sm text-muted-foreground">Pending</div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}